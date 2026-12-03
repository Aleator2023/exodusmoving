// Photos for the city pages, by city slug and photo key.
// Kept apart from cityPages.js, which must stay plain data (vite.config.js
// reads it at build time and cannot import images).

import givatayimBuilding from '../assets/cities/givatayim/building.webp';
import givatayimTruck from '../assets/cities/givatayim/truck.webp';
import givatayimCraneArrives from '../assets/cities/givatayim/crane-arrives.webp';
import givatayimCraneExtended from '../assets/cities/givatayim/crane-extended.webp';
import givatayimPlatformLowering from '../assets/cities/givatayim/platform-lowering.webp';
import givatayimCraneAndTruck from '../assets/cities/givatayim/crane-and-truck.webp';

export const cityPhotos = {
  givatayim: {
    building: givatayimBuilding,
    truck: givatayimTruck,
    craneArrives: givatayimCraneArrives,
    craneExtended: givatayimCraneExtended,
    platformLowering: givatayimPlatformLowering,
    craneAndTruck: givatayimCraneAndTruck,
  },
};
