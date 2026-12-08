'use strict';

const axios = require("axios"),
  {
    exec
  } = require("child_process"),
  fs = require('fs'),
  path = require("path"),
  webp = require("node-webpmux"),
  crypto = require("crypto"),
  ANIMU_BASE = "https://api.some-random-api.com/animu";
async function convertMediaToSticker(_0x4a5317, _0x4ea66a) {
  const _0x50063f = {
      'VuBnL': function (_0x368c5c, _0x102f9b, _0x45dc24) {
        return _0x368c5c(_0x102f9b, _0x45dc24);
      },
      'PBpNb': "tmp",
      'oOxQZ': "gif",
      'YBQsI': "jpg",
      'DJgff': "ffmpeg",
      'kcISx': "hex",
      'EXcrU': "Vanguard Anime",
      'bZWTg': "utf8"
    },
    _0x259489 = path["join"](process["cwd"](), _0x50063f["PBpNb"]);
  if (!fs["existsSync"](_0x259489)) fs["mkdirSync"](_0x259489, {
    'recursive': !![]
  });
  const _0x107c14 = _0x4ea66a ? _0x50063f["oOxQZ"] : _0x50063f["YBQsI"],
    _0xa8e994 = path["join"](_0x259489, "animu_" + Date["now"]() + '.' + _0x107c14),
    _0x56a58d = path["join"](_0x259489, "animu_" + Date["now"]() + ".webp"),
    _0x57f308 = path["join"](_0x259489, "animu_final_" + Date["now"]() + ".webp");
  fs["writeFileSync"](_0xa8e994, _0x4a5317);
  const _0x4c2b24 = process["env"]["FFMPEG_PATH"] || _0x50063f["DJgff"],
    _0x3807c4 = _0x4ea66a ? '\x22' + _0x4c2b24 + "\" -y -i \"" + _0xa8e994 + "\" -vf \"scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000,fps=15\" -c:v libwebp -preset default -loop 0 -vsync 0 -pix_fmt yuva420p -quality 60 -compression_level 6 \"" + _0x56a58d + '\x22' : '\x22' + _0x4c2b24 + "\" -y -i \"" + _0xa8e994 + "\" -vf \"scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000\" -c:v libwebp -preset default -loop 0 -vsync 0 -pix_fmt yuva420p -quality 75 -compression_level 6 \"" + _0x56a58d + '\x22';
  await new Promise((_0x2d20ac, _0x5ce166) => {
    _0x50063f["VuBnL"](exec, _0x3807c4, _0x24187c => _0x24187c ? _0x5ce166(_0x24187c) : _0x2d20ac());
  });
  let _0x205eb6 = fs["readFileSync"](_0x56a58d);
  const _0x732cf6 = new webp["Image"]();
  await _0x732cf6["load"](_0x205eb6);
  const _0x3366f4 = {
      'sticker-pack-id': crypto["randomBytes"](32)["toString"](_0x50063f["kcISx"]),
      'sticker-pack-name': _0x50063f["EXcrU"],
      'emojis': ['🎌']
    },
    _0x14ddf4 = Buffer["from"]([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
    _0x4622f5 = Buffer["from"](JSON["stringify"](_0x3366f4), _0x50063f["bZWTg"]),
    _0x360f45 = Buffer["concat"]([_0x14ddf4, _0x4622f5]);
  _0x360f45["writeUIntLE"](_0x4622f5["length"], 14, 4), _0x732cf6["exif"] = _0x360f45, await _0x732cf6["save"](_0x57f308);
  const _0x553ea4 = fs["readFileSync"](_0x57f308);
  try {
    fs["unlinkSync"](_0xa8e994);
  } catch {}
  try {
    fs["unlinkSync"](_0x56a58d);
  } catch {}
  try {
    fs["unlinkSync"](_0x57f308);
  } catch {}
  return _0x553ea4;
}
async function fetchAnimu(_0x48dc8a) {
  const _0x108ca1 = {
      'qvYrF': ".gif",
      'tsCTD': "arraybuffer",
      'aQhei': "Mozilla/5.0",
      'GOinx': function (_0x3b209a, _0x39adb0, _0x27d8c3) {
        return _0x3b209a(_0x39adb0, _0x27d8c3);
      },
      'muQnP': "sticker",
      'UVHvO': "text",
      'MwAXx': "No media or quote returned"
    },
    _0x31d893 = await axios["get"]("https://api.some-random-api.com/animu/" + _0x48dc8a),
    _0x1899a7 = _0x31d893["data"] || {};
  if (_0x1899a7["link"]) {
    const _0x40e583 = _0x1899a7["link"],
      _0x4658e7 = _0x40e583["toLowerCase"]()["endsWith"](_0x108ca1["qvYrF"]),
      _0x5bf9dd = await axios["get"](_0x40e583, {
        'responseType': _0x108ca1["tsCTD"],
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x108ca1["aQhei"]
        }
      }),
      _0x4d0cbb = Buffer["from"](_0x5bf9dd["data"]),
      _0x39fb6d = await _0x108ca1["GOinx"](convertMediaToSticker, _0x4d0cbb, _0x4658e7);
    return {
      'type': _0x108ca1["muQnP"],
      'buffer': _0x39fb6d
    };
  }
  if (_0x1899a7["quote"]) return {
    'type': _0x108ca1["UVHvO"],
    'text': _0x1899a7["quote"]
  };
  throw new Error(_0x108ca1["MwAXx"]);
}
module["exports"] = {
  'fetchAnimu': fetchAnimu
};
