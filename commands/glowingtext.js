const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x18f530 => {
  const _0x3bceaf = {
      'RCiDz': function (_0x4e73f2, _0x7e2313) {
        return _0x4e73f2(_0x7e2313);
      },
      'zKVlR': "\u274C Please provide text!\n\nExample: .glowingtext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'IzFcv': function (_0x1a481f, _0x5c8bbb) {
        return _0x1a481f > _0x5c8bbb;
      },
      'GMHDF': function (_0x5a7274, _0xd67b0c) {
        return _0x5a7274(_0xd67b0c);
      },
      'YGsNa': "\u274C Text too long! Maximum 60 characters.",
      'UTSmr': function (_0x546aed, _0x4fc69b, _0x2ddfd7, _0x14221b) {
        return _0x546aed(_0x4fc69b, _0x2ddfd7, _0x14221b);
      },
      'xvAZc': "glowingtext"
    },
    {
      args: _0x469015,
      reply: _0x2b248b
    } = _0x18f530,
    _0x378ede = _0x469015["join"]('\x20')["trim"]();
  if (!_0x378ede) return _0x3bceaf["RCiDz"](_0x2b248b, _0x3bceaf["zKVlR"]);
  if (_0x3bceaf["IzFcv"](_0x378ede["length"], 60)) return _0x3bceaf["GMHDF"](_0x2b248b, _0x3bceaf["YGsNa"]);
  await _0x3bceaf["UTSmr"](ephoto, _0x18f530, _0x3bceaf["xvAZc"], _0x378ede);
};
