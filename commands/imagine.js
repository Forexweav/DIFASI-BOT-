const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x57fa46 => {
  const _0x1252f9 = {
      'qCtMb': function (_0x4b86a3, _0x4ab4b6) {
        return _0x4b86a3(_0x4ab4b6);
      },
      'VqLqx': "\u274C Please provide a prompt for the image.\n\nExample:\n.imagine a beautiful cyberpunk city at night",
      'yxNzv': function (_0x58e736, _0x55d74d) {
        return _0x58e736(_0x55d74d);
      },
      'LALOQ': "\uD83C\uDFA8 Generating your image...\nPlease wait a moment.",
      'VlXtP': function (_0x4bef45, _0x5ee343) {
        return _0x4bef45(_0x5ee343);
      },
      'TMeRX': function (_0x335b01, _0xf6fb0e) {
        return _0x335b01 * _0xf6fb0e;
      },
      'kzsaL': function (_0x6bad13, _0x2c0385) {
        return _0x6bad13(_0x2c0385);
      },
      'DNTGs': "arraybuffer",
      'mxqrp': "Imagine Error:",
      'gCSzO': "\u274C Failed to generate image.\nPlease try again later."
    },
    {
      sock: _0x18d078,
      jid: _0x4c885a,
      msg: _0xcfe137,
      reply: _0x31c0d0,
      args: _0x524764
    } = _0x57fa46,
    _0x2dd94c = _0x524764["join"]('\x20')["trim"]();
  if (!_0x2dd94c) return _0x1252f9["qCtMb"](_0x31c0d0, _0x1252f9["VqLqx"]);
  await _0x1252f9["yxNzv"](_0x31c0d0, _0x1252f9["LALOQ"]);
  try {
    const _0x46a5ec = _0x1252f9["VlXtP"](enhancePrompt, _0x2dd94c),
      _0x48a04d = Math["floor"](_0x1252f9["TMeRX"](Math["random"](), 9999999)),
      _0x3e400d = "https://image.pollinations.ai/prompt/" + _0x1252f9["kzsaL"](encodeURIComponent, _0x46a5ec) + "?seed=" + _0x48a04d + "&width=1024&height=1024&nologo=true&enhance=true&model=flux",
      _0x1011ac = await axios["get"](_0x3e400d, {
        'responseType': _0x1252f9["DNTGs"],
        'timeout': 0xea60
      }),
      _0x13f66f = Buffer["from"](_0x1011ac["data"]);
    await _0x18d078["sendMessage"](_0x4c885a, {
      'image': _0x13f66f,
      'caption': "\u2705 Generated for: \"" + _0x2dd94c + '\x22'
    }, {
      'quoted': _0xcfe137
    });
  } catch (_0x183214) {
    return console["error"](_0x1252f9["mxqrp"], _0x183214["message"]), _0x1252f9["VlXtP"](_0x31c0d0, _0x1252f9["gCSzO"]);
  }
};
function enhancePrompt(_0x2aeb80) {
  const _0x906072 = {
      'RIrmB': "high quality",
      'DrCmh': "detailed",
      'WljAQ': "masterpiece",
      'vNtUK': "best quality",
      'pixEA': "ultra realistic",
      'AmukU': "highly detailed",
      'igyiH': "sharp focus",
      'UjxGt': "cinematic lighting",
      'UIsEW': "professional photography",
      'CyppT': function (_0x3b282f, _0x18f0b3) {
        return _0x3b282f + _0x18f0b3;
      },
      'tqSxz': function (_0xb3f2f2, _0x418a76) {
        return _0xb3f2f2 * _0x418a76;
      }
    },
    _0x22f2ad = [_0x906072["RIrmB"], _0x906072["DrCmh"], _0x906072["WljAQ"], _0x906072["vNtUK"], _0x906072["pixEA"], '4k', _0x906072["AmukU"], _0x906072["igyiH"], _0x906072["UjxGt"], _0x906072["UIsEW"]],
    _0x5e8719 = _0x906072["CyppT"](Math["floor"](_0x906072["tqSxz"](Math["random"](), 2)), 3),
    _0x1cb7c3 = _0x22f2ad["sort"](() => Math["random"]() - 0.5)["slice"](0, _0x5e8719);
  return _0x2aeb80 + ',\x20' + _0x1cb7c3["join"](',\x20');
}
