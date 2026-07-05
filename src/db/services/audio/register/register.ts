import Audic from "audic";
import { fade } from "../transition/lib/fade";
import type { FaderShape } from "../transition/lib/types";
import type { Song } from "../types";
import sleep from "src/lib/sleep";
import { resolveAudic } from "../lib/resolve-audic";

export class Register {
  _playing: boolean = false;
  _active: boolean = false;
  _queue: Song[] = [];
  _currentIndex: number | undefined;
  _current: (Audic & AudioNode) | undefined;
  _audics: Map<string, Audic & AudioNode>;

  loop: boolean;
  fadeDuration: number;
  fadeShape: FaderShape | undefined;

  constructor({
    songs = [],
    fadeDuration = 0,
    fadeShape,
    loop = true,
  }: {
    songs?: Song[];
    fadeDuration?: number;
    fadeShape?: FaderShape;
    loop?: boolean;
  }) {
    this._queue = songs;
    this.fadeDuration = fadeDuration;
    this.fadeShape = fadeShape;
    this.loop = loop;
    this._audics = new Map();

    // this._loadList(songs);
    this._heartbeat();
  }

  get playing() {
    return this._playing;
  }

  async _loadList(songs: Song[]) {
    for (const song of songs) {
      const audic = new Audic(song?.path) as Audic & AudioNode;
      await resolveAudic(audic);
      this._audics.set(song.path, audic);
      console.log(`Loaded audic for src: ${audic.src}`);
    }
  }

  async _play() {
    this._active = true;
    this._playing = true;
    if (this._current !== undefined) {
      return this._current.play();
    }
    this._currentIndex ??= 0;
    const path = this._queue[this._currentIndex]?.path;
    if (!path) return;
    this._current = await resolveAudic(new Audic(path));

    console.log(`Now playing: ${this._current?.src}`);

    return this._current?.play();
  }

  _pause() {
    if (!this._current) return;
    return this._current.pause();
  }

  fadeOut() {
    const prev = this._current;
    return new Promise(async (resolve) => {
      if (prev) {
        await fade({
          duration: this.fadeDuration,
          direction: "out",
          callback: (volume) => {
            prev.volume = volume;
          },
        });
        resolve(true);
      }
    });
  }

  async _transition(to?: number) {
    if (to !== undefined && (to >= this._queue.length || to < 0)) {
      throw new Error(
        `Invalid transition-to index '${to}'.` +
          `(must be greater than -1 and less than length (${this._queue.length}))`,
      );
    }

    if (to === undefined) {
      if (this._currentIndex !== undefined) {
        to = this._currentIndex + 1;
      } else {
        to = 0;
      }
    }

    const prev = this._current;

    // loop if needed
    if (to >= this._queue.length) {
      if (this.loop) to = 0;
      else return;
    }

    const nextPath = this._queue[to]?.path;
    if (!nextPath) return;
    const next = this._audics.get(nextPath);
    if (!next) return;

    const fadeOut = new Promise(async (resolve) => {
      if (prev) {
        await fade({
          duration: this.fadeDuration,
          direction: "out",
          callback: (volume) => {
            prev.volume = volume;
          },
        });
        resolve(true);
      }
    });

    // Currently isn't a fade in and instead just cuts in
    // (in the future this will be conditional)
    const fadeIn = new Promise(async (resolve) => {
      const delay = prev ? this.fadeDuration / 2 : 0;
      await sleep(Math.floor(delay * 1000));
      this._current = next as Audic & AudioNode;
      await next.play();
      resolve(true);
    });

    return Promise.all([fadeOut, fadeIn]);
  }

  _heartbeat() {
    console.log(`Heartbeat for ${this._current?.src}: `, {
      duration: this._current?.duration,
      time: this._current?.currentTime,
      playing: this._current?.playing,
      numberOfOutputs: this._current?.numberOfOutputs,
    });
    if (!this._playing) setTimeout(() => this._heartbeat(), 50);
    console.log(`Heartbeat for ${this._current?.src}: `, {
      duration: this._current?.duration,
      time: this._current?.currentTime,
      audic: this._current,
    });
    const current = this._current;
    if (!current) {
      this._active = false;
      return setTimeout(() => this._heartbeat(), 50);
    }
    // Is it time to transition?
    if (current.currentTime + this.fadeDuration >= current.duration) {
      this._transition();
    }

    setTimeout(() => this._heartbeat(), 50);
  }

  skip() {
    return this._transition();
  }

  playIndex(index: number) {
    return this._transition(index);
  }

  play() {
    return this._play();
  }

  pause() {
    return this._pause();
  }
}
