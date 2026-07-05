import type { Song } from "../types";
import { Register } from "./register";

const globalRegister = globalThis as unknown as { __register?: Register };

const playlist: Song[] = [
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Apparitions.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Bloodline.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Call to Arms.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Dark Horizons.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Eden.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Escape the Abyss.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Eye of the Storm.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Forgotten Wounds.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Hashladûn’s Fall.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Heretical Omen.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Necropolis.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/On the Hunt.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Respite.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Salvation.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Shadowkeep.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Solitude.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Storm the Keep.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Temptation.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Terroris Somnum.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/The Sanctified Mind.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Unworthy.mp3",
  },
  {
    path: "C:/Users/ethan/Music/Youtube/Destiny 2_ Shadowkeep Original Soundtrack/Whispers in the Dark.mp3",
  },
];

export function getRegistry() {
  if (!globalRegister.__register) {
    const register = new Register({ songs: playlist, fadeDuration: 5 });

    globalRegister.__register = register;
  }
  return globalRegister.__register;
}
