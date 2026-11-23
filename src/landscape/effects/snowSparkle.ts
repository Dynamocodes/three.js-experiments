import * as THREE from 'three';

// Snow glitter: tiny ice facets that flash when they catch the moonlight.
//
// Patched into every MeshStandardMaterial in the scene, but it only shows
// on snow: the shader looks at each pixel's colour and only bright, cool
// white surfaces sparkle (terrain snow, the snow on trees and roofs, the
// snowman). Space is cut into small cells; each holds at most one glint
// point with its own randomly tilted facet. A glint flashes when its facet
// sits right between a light and the eye (the half vector). Nothing else
// moves them: with a still camera and light they hold steady, and they come
// and go only as the camera sways. Up to two lights: the moon, and the aurora
// behind the camera for a few green glints. Glints fade out with distance,
// where they'd be smaller than a pixel and only flicker.

const MAX_LIGHTS = 2;

const commonChunk = /* glsl */ `
  #define SPARKLE_LIGHTS ${MAX_LIGHTS}
  uniform float uSparkleGain;
  uniform vec3 uSparkleDirs[SPARKLE_LIGHTS];
  uniform vec3 uSparkleColors[SPARKLE_LIGHTS];
  varying vec3 vSparkleWorld;
`;

const functionChunk = /* glsl */ `
  #define SPARKLE_CELL 0.085     // world units per glint cell
  #define SPARKLE_NEAR 24.0      // full strength up to here...
  #define SPARKLE_FAR 60.0       // ...gone by here

  vec3 sparkleHash(vec3 p) {
    p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)));
    return fract(sin(p) * 43758.5453123);
  }

  vec3 snowSparkle(vec3 albedo, vec3 viewNormal) {
    // Only bright, cool white: snow, not trim paint or lit wood.
    float luma = dot(albedo, vec3(0.299, 0.587, 0.114));
    float snow = smoothstep(0.62, 0.8, luma) * step(albedo.r, albedo.b + 0.03);
    if (snow <= 0.0) return vec3(0.0);

    vec3 toEye = cameraPosition - vSparkleWorld;
    float dist = length(toEye);
    float fade = 1.0 - smoothstep(SPARKLE_NEAR, SPARKLE_FAR, dist);
    if (fade <= 0.0) return vec3(0.0);
    vec3 V = toEye / dist;

    // One candidate glint per cell, kept off the cell edges so it isn't cut.
    vec3 p = vSparkleWorld / SPARKLE_CELL;
    vec3 cell = floor(p);
    vec3 h = sparkleHash(cell);
    float d = length(p - (cell + 0.2 + 0.6 * h)) * SPARKLE_CELL;
    // About a pixel across with a sharp core, however far away.
    float radius = max(0.006, dist * 0.001);
    float spot = 1.0 - smoothstep(radius * 0.2, radius, d);
    if (spot <= 0.0) return vec3(0.0);

    vec3 N = normalize((vec4(viewNormal, 0.0) * viewMatrix).xyz); // view -> world
    vec3 h2 = sparkleHash(cell + 17.31) * 2.0 - 1.0;
    // Ice crystals face almost any way (biased a little toward the surface
    // normal), and stay put: only the eye and the light decide a glint.
    vec3 facet = normalize(N + h2 * 1.15);

    vec3 sum = vec3(0.0);
    for (int i = 0; i < SPARKLE_LIGHTS; i++) {
      vec3 L = uSparkleDirs[i];
      if (dot(N, L) <= 0.0) continue; // surface in its own shadow
      float a = dot(facet, normalize(L + V));
      sum += uSparkleColors[i] * smoothstep(0.976, 0.995, a);
    }
    return sum * spot * snow * fade * uSparkleGain;
  }
`;

interface SparkleLight {
  light: THREE.DirectionalLight;
  /** Glint brightness for this light, on top of the light's own intensity. */
  gain: number;
}

export function createSnowSparkle(lights: SparkleLight[], { gain = 4 } = {}) {
  const uniforms = {
    uSparkleGain: { value: gain },
    uSparkleDirs: { value: Array.from({ length: MAX_LIGHTS }, () => new THREE.Vector3(0, 1, 0)) },
    uSparkleColors: { value: Array.from({ length: MAX_LIGHTS }, () => new THREE.Color(0, 0, 0)) },
  };

  function patch(material: THREE.MeshStandardMaterial) {
    if (material.userData.snowSparkle) return;
    material.userData.snowSparkle = true;
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${commonChunk}`)
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 sparkleWorld = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            sparkleWorld = instanceMatrix * sparkleWorld;
          #endif
          vSparkleWorld = (modelMatrix * sparkleWorld).xyz;`);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', `#include <common>\n${commonChunk}\n${functionChunk}`)
        .replace('#include <opaque_fragment>', `outgoingLight += snowSparkle(diffuseColor.rgb, normal);\n#include <opaque_fragment>`);
    };
    // Every patched material compiles to the same extra code.
    material.customProgramCacheKey = () => 'snowSparkle';
    material.needsUpdate = true;
  }

  return {
    /** Adds sparkle to every standard material under `root` (only snow shows it). */
    apply(root: THREE.Object3D) {
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) if (m instanceof THREE.MeshStandardMaterial) patch(m);
      });
    },
    /** Glint brightness (0 turns sparkle off). */
    get gain() { return uniforms.uSparkleGain.value; },
    set gain(v: number) { uniforms.uSparkleGain.value = v; },
    /** Follows the lights (direction and brightness). */
    update() {
      const from = new THREE.Vector3(), to = new THREE.Vector3();
      for (let i = 0; i < MAX_LIGHTS; i++) {
        const l = lights[i];
        if (!l) { uniforms.uSparkleColors.value[i].setRGB(0, 0, 0); continue; }
        // A directional light shines from its position toward its target.
        l.light.getWorldPosition(from);
        l.light.target.getWorldPosition(to);
        uniforms.uSparkleDirs.value[i].subVectors(from, to).normalize();
        uniforms.uSparkleColors.value[i].copy(l.light.color).multiplyScalar(l.light.intensity * l.gain);
      }
    },
  };
}
