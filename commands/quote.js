const fs = require('fs'),
  path = require("path"),
  QUOTES_FILE = path["join"](__dirname, '..', "data", "quotes.json");
module["exports"] = async _0x610f7e => {
  const _0x458009 = {
      'MPTEc': "utf8",
      'lRRqC': function (_0xa0f6bc, _0x5659ff) {
        return _0xa0f6bc(_0x5659ff);
      },
      'ASQSr': "\u274C No quotes found!",
      'uxcBA': function (_0x19b136, _0x791a6c) {
        return _0x19b136 * _0x791a6c;
      },
      'meeFt': function (_0x287c8e, _0x3078e0) {
        return _0x287c8e(_0x3078e0);
      }
    },
    {
      reply: _0x257f0e
    } = _0x610f7e;
  let _0x79544d = [];
  try {
    if (fs["existsSync"](QUOTES_FILE)) {
      const _0x4743bb = JSON["parse"](fs["readFileSync"](QUOTES_FILE, _0x458009["MPTEc"]));
      if (Array["isArray"](_0x4743bb)) _0x79544d = _0x4743bb;
    }
  } catch (_0x5101dd) {}
  if (!_0x79544d["length"]) return _0x458009["lRRqC"](_0x257f0e, _0x458009["ASQSr"]);
  const _0x457c7c = Math["floor"](_0x458009["uxcBA"](Math["random"](), _0x79544d["length"])),
    {
      quote: _0x448b6f,
      author: _0x60cf35
    } = _0x79544d[_0x457c7c];
  await _0x458009["meeFt"](_0x257f0e, "\uD83D\uDCAC *Quote*\n\n_\"" + _0x448b6f + "\"_\n\n\u2014 *" + _0x60cf35 + '*');
};
