const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x9d4c20 => {
  const _0x410684 = {
      'bmcKv': function (_0x5708c9, _0x2b8f1e) {
        return _0x5708c9(_0x2b8f1e);
      },
      'wwKeq': "\u274C Please provide text!\n\nExample: .blackpinkstyle \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'UNwNu': function (_0x2df1af, _0x299bf4) {
        return _0x2df1af > _0x299bf4;
      },
      'hVTVg': "\u274C Text too long! Maximum 60 characters.",
      'gBCve': function (_0x4be7b8, _0x2f80b3, _0x25253c, _0x6ca5a9) {
        return _0x4be7b8(_0x2f80b3, _0x25253c, _0x6ca5a9);
      },
      'Khpif': "blackpinkstyle"
    },
    {
      args: _0x53475e,
      reply: _0x67ef88
    } = _0x9d4c20,
    _0x3efe94 = _0x53475e["join"]('\x20')["trim"]();
  if (!_0x3efe94) return _0x410684["bmcKv"](_0x67ef88, _0x410684["wwKeq"]);
  if (_0x410684["UNwNu"](_0x3efe94["length"], 60)) return _0x410684["bmcKv"](_0x67ef88, _0x410684["hVTVg"]);
  await _0x410684["gBCve"](ephoto, _0x9d4c20, _0x410684["Khpif"], _0x3efe94);
};
