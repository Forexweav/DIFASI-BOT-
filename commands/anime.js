const axios = require("axios"),
  supportedAnimes = ["akira", "akiyama", "anna", "asuna", "ayuzawa", "boruto", "chiho", "chitoge", "deidara", "erza", "elaina", "eba", "emilia", "hestia", "hinata", "inori", "isuzu", "itachi", "itori", "kaga", "kagura", "kaori", "keneki", "kotori", "kurumi", "madara", "mikasa", "miku", "minato", "naruto", "nezuko", "sagiri", "sasuke", "sakura"];
module["exports"] = async _0x239599 => {
  const _0x5350d3 = {
      'Ddvxj': function (_0x3a39f0, _0x9e6222) {
        return _0x3a39f0 < _0x9e6222;
      },
      'HuLvP': function (_0x5395ee, _0x18ae43) {
        return _0x5395ee + _0x18ae43;
      },
      'OOyEK': " | ",
      'wrGPr': function (_0x272a49, _0x5a510f) {
        return _0x272a49(_0x5a510f);
      },
      'JWKZt': function (_0x3ab194, _0x4f7183) {
        return _0x3ab194 === _0x4f7183;
      },
      'YJuCQ': "Database is empty for this character.",
      'nfCgw': "arraybuffer",
      'yYJcY': "Anime command error:",
      'QtrDf': function (_0x320d62, _0x641898) {
        return _0x320d62(_0x641898);
      }
    },
    {
      reply: _0x37fe04,
      sock: _0x3c0815,
      jid: _0x34675a,
      msg: _0x5d7d82,
      args: _0x38d35a,
      prefix: _0x336b76,
      command: _0x49d36f
    } = _0x239599,
    _0x50a546 = _0x38d35a[0]?.["toLowerCase"]();
  if (!_0x50a546 || !supportedAnimes["includes"](_0x50a546)) {
    let _0x8b22f5 = '\x0a';
    _0x8b22f5 += "\uD83C\uDF80 *VANGUARD ANIME WALLS*\n", _0x8b22f5 += '\x0a', _0x8b22f5 += "*Available Characters:*\n";
    const _0x4400d0 = [];
    for (let _0x51268f = 0; _0x5350d3["Ddvxj"](_0x51268f, supportedAnimes["length"]); _0x51268f += 3) {
      _0x4400d0["push"](supportedAnimes["slice"](_0x51268f, _0x5350d3["HuLvP"](_0x51268f, 3))["join"](_0x5350d3["OOyEK"]));
    }
    return _0x8b22f5 += _0x4400d0["join"]('\x0a') + '\x0a', _0x8b22f5 += '\x0a', _0x8b22f5 += "\uD83D\uDCCC *Usage:* `" + _0x336b76 + _0x49d36f + " <name>`\n", _0x8b22f5 += "\uD83D\uDCA1 *Example:* `" + _0x336b76 + _0x49d36f + " hinata`\n", _0x8b22f5 += '\x0a', _0x8b22f5 += "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_", _0x5350d3["wrGPr"](_0x37fe04, _0x8b22f5);
  }
  await _0x5350d3["wrGPr"](_0x37fe04, "\uD83D\uDCE1 *Fetching random " + _0x50a546 + " images...*");
  try {
    const _0x4991ba = "https://raw.githubusercontent.com/Guru322/api/Guru/BOT-JSON/anime-" + _0x50a546 + ".json",
      _0x652470 = await axios["get"](_0x4991ba, {
        'timeout': 0x3a98
      }),
      _0x58024b = _0x652470["data"];
    if (!Array["isArray"](_0x58024b) || _0x5350d3["JWKZt"](_0x58024b["length"], 0)) throw new Error(_0x5350d3["YJuCQ"]);
    const _0xa21b44 = _0x58024b["sort"](() => 0.5 - Math["random"]()),
      _0xb8ddb7 = _0xa21b44["slice"](0, 3);
    for (const _0x5702b5 of _0xb8ddb7) {
      try {
        const _0x290945 = await axios["get"](_0x5702b5, {
          'responseType': _0x5350d3["nfCgw"],
          'timeout': 0x2710
        });
        await _0x3c0815["sendMessage"](_0x34675a, {
          'image': Buffer["from"](_0x290945["data"]),
          'caption': "\u2728 *Character:* " + _0x50a546["toUpperCase"]() + "\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_"
        }, {
          'quoted': _0x5d7d82
        });
      } catch (_0x34d3a1) {
        console["error"]("Failed to load image: " + _0x5702b5);
      }
    }
  } catch (_0x1b4a93) {
    console["error"](_0x5350d3["yYJcY"], _0x1b4a93), await _0x5350d3["QtrDf"](_0x37fe04, "\u274C *Database Error:* " + _0x1b4a93["message"]);
  }
};
