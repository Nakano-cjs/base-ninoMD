/**
 * Library native/berat yang baru di-require saat pertama kali dipakai,
 * bukan saat bot start. Dipakai seperti import biasa:
 *   import { sharp, ffmpeg, archiver } from "./nakano-lazy.js";
 *   await sharp(buf).resize(...).toBuffer();
 */
import { createRequire } from "module";

const require = createRequire(import.meta.url);

function lazyRequire(load) {
  let mod;
  const get = () => (mod ??= load());
  return new Proxy(function () {}, {
    apply: (_t, thisArg, args) => Reflect.apply(get(), thisArg, args),
    construct: (_t, args) => Reflect.construct(get(), args),
    get: (_t, prop) => {
      const m = get();
      const v = m[prop];
      return typeof v === "function" ? v.bind(m) : v;
    },
    set: (_t, prop, value) => {
      get()[prop] = value;
      return true;
    },
    has: (_t, prop) => prop in get(),
  });
}

export const sharp = lazyRequire(() => require("sharp"));

export const archiver = lazyRequire(() => require("archiver"));

// @napi-rs/canvas (Skia): baru dimuat saat createCanvas/loadImage pertama dipanggil
export const canvasLib = lazyRequire(() => require("@napi-rs/canvas"));

// fluent-ffmpeg: path binary ffmpeg di-set sekali saat pertama dipakai
export const ffmpeg = lazyRequire(() => {
  const f = require("fluent-ffmpeg");
  try {
    f.setFfmpegPath(require("@ffmpeg-installer/ffmpeg").path);
  } catch {}
  return f;
});
