The Mission Uplink Control Facility (MUCF) monitors and schedules navigation data sent to Galileo satellites. That data includes clock corrections and ephemerides, which describe the satellites’ orbits. I worked on the ground software across development, validation and integration.

## Tracing a timing error

An anomaly in the data processing pipeline produced incorrect clock corrections and ephemeris values. I reproduced it on a dedicated multi-server deployment and traced it to an erroneous factor of 60 in a time calculation.

I corrected the calculation and checked the fix through unit, functional and integration tests. I also ran client-approved test procedures against the functional specifications on a local deployment.

## Reproducible development environments

Setting up a new virtual machine meant cloning each component and checking out the correct branches by hand. I wrote a `Bash` script that performed those steps with a single command for the team.

## Replacing JavaHelp

The platform relied on a deprecated version of `JavaHelp` for embedded documentation. I selected a replacement and led its integration across the affected components so users could continue accessing help inside the applications.
