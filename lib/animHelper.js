const axios = require("axios");
module["exports"] = async (_0x38a9a6, _0xede2eb) => {
  const _0x51e5f3 = {
      'jdLAH': function (_0x1a4c22, _0x580783) {
        return _0x1a4c22(_0x580783);
      },
      'puGfv': function (_0x865361, _0x5028cc) {
        return _0x865361 === _0x5028cc;
      },
      'gXwoU': function (_0x8fc9e0, _0x88e4ba) {
        return _0x8fc9e0(_0x88e4ba);
      },
      'HSotl': "arraybuffer"
    },
    {
      sock: _0x27f754,
      jid: _0xf64349,
      msg: _0x2d7fdb,
      reply: _0x1f4257
    } = _0x38a9a6,
    _0xbc0e03 = _0xede2eb["toLowerCase"]();
  await _0x51e5f3["jdLAH"](_0x1f4257, "\uD83D\uDCE1 *fetching images of *" + _0xbc0e03["toUpperCase"]() + "*...");
  try {
    const _0xefd71b = "https://raw.githubusercontent.com/Guru322/api/Guru/BOT-JSON/anime-" + _0xbc0e03 + ".json",
      _0x50928a = await axios["get"](_0xefd71b, {
        'timeout': 0x3a98
      }),
      _0x36a6ac = _0x50928a["data"];
    if (!Array["isArray"](_0x36a6ac) || _0x51e5f3["puGfv"](_0x36a6ac["length"], 0)) return _0x51e5f3["gXwoU"](_0x1f4257, "\u274C No images found for " + _0xbc0e03 + " in the database.");
    const _0x1eb469 = _0x36a6ac["sort"](() => 0.5 - Math["random"]())["slice"](0, 3);
    for (const _0x363436 of _0x1eb469) {
      try {
        const _0x3e9257 = await axios["get"](_0x363436, {
          'responseType': _0x51e5f3["HSotl"],
          'timeout': 0x2710
        });
        await _0x27f754["sendMessage"](_0xf64349, {
          'image': Buffer["from"](_0x3e9257["data"]),
          'caption': "\u2728 *Character:* " + _0xbc0e03["toUpperCase"]() + "\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_"
        }, {
          'quoted': _0x2d7fdb
        });
      } catch (_0x52a86f) {
        continue;
      }
    }
  } catch (_0x52a16b) {
    _0x51e5f3["jdLAH"](_0x1f4257, "\u274C *Database Error:* Could not connect to the anime vault.");
  }
};
