// Photos for the city pages, by city slug and photo key.
// Kept apart from cityPages.js, which must stay plain data (vite.config.js
// reads it at build time and cannot import images).

import givatayimBuilding from '../assets/cities/givatayim/building.webp';
import givatayimTruck from '../assets/cities/givatayim/truck.webp';
import givatayimCraneArrives from '../assets/cities/givatayim/crane-arrives.webp';
import givatayimCraneExtended from '../assets/cities/givatayim/crane-extended.webp';
import givatayimPlatformLowering from '../assets/cities/givatayim/platform-lowering.webp';
import givatayimCraneAndTruck from '../assets/cities/givatayim/crane-and-truck.webp';

import rishonVilla from '../assets/cities/rishon-lezion/villa.webp';
import rishonLivingRoomPacked from '../assets/cities/rishon-lezion/living-room-packed.webp';
import rishonSofasBefore from '../assets/cities/rishon-lezion/sofas-before.webp';
import rishonSofasWrapped from '../assets/cities/rishon-lezion/sofas-wrapped.webp';
import rishonFridgeWrapped from '../assets/cities/rishon-lezion/fridge-wrapped.webp';

export const cityPhotos = {
  'rishon-lezion': {
    villa: rishonVilla,
    livingRoomPacked: rishonLivingRoomPacked,
    sofasBefore: rishonSofasBefore,
    sofasWrapped: rishonSofasWrapped,
    fridgeWrapped: rishonFridgeWrapped,
  },
  givatayim: {
    building: givatayimBuilding,
    truck: givatayimTruck,
    craneArrives: givatayimCraneArrives,
    craneExtended: givatayimCraneExtended,
    platformLowering: givatayimPlatformLowering,
    craneAndTruck: givatayimCraneAndTruck,
  },
};
