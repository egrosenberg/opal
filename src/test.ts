import Audic from "audic";
import type { Song } from "@db/services/audio/types";
import { inspect } from "node:util";

const playlist: Song[] = [
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Apparitions.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Bloodline.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Call to Arms.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Dark Horizons.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Eden.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Escape the Abyss.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Eye of the Storm.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Forgotten Wounds.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Hashladûn’s Fall.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Heretical Omen.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Necropolis.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\On the Hunt.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Respite.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Salvation.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Shadowkeep.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Solitude.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Storm the Keep.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Temptation.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Terroris Somnum.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\The Sanctified Mind.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Unworthy.mp3",
  },
  {
    path: "C:\\Users\\ethan\\Music\\Youtube\\Destiny 2_ Shadowkeep Original Soundtrack\\Whispers in the Dark.mp3",
  },
];

const audic = new Audic(playlist[0]?.path) as Audic & AudioNode;
console.log(audic.src, audic.duration, audic.context);

const timeout = Date.now() + 10000;
function resolveAudic() {
  return new Promise(async (resolve, reject) => {
    while (Date.now() < timeout) {
      if (audic?.duration) resolve(audic);
      await new Promise((resolve) => setTimeout(() => resolve(true), 50));
    }
    audic?.destroy();
    reject("Audic failed to load in time");
  });
}
(async () => await audic.play())();
(async () => {
  try {
    await resolveAudic();
    console.log("Resolved audic: ", {
      context: audic?.context,
      playing: audic?.playing,
      duration: audic?.duration,
      currentTime: audic?.currentTime,
      src: audic?.src,
    });
  } catch (e) {
    console.error(e);
  }
})();

audic.addEventListener("canplaythrough", () => console.log("canplaythrough"));
audic.addEventListener("canplay", () => console.log("canplay"));

console.log(Object.keys(audic));

setTimeout(() => {
  console.log(audic?.playing, audic?.duration, audic?.currentTime, audic?.src);
  console.log("destroying audic");
  audic?.destroy();
}, 5000);
