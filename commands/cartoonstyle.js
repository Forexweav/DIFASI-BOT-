const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x1e5ea7 => {
  const _0x2fd73b = {
      'ASmTh': function (_0x4f0a3f, _0x12fd06) {
        return _0x4f0a3f(_0x12fd06);
      },
      'Dewlo': "\u274C Please provide text!\n\nExample: .cartoonstyle \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'vPcfD': function (_0x778278, _0x2c34a0) {
        return _0x778278 > _0x2c34a0;
      },
      'bwEVT': "\u274C Text too long! Maximum 60 characters.",
      'ineBS': function (_0x16bd29, _0xb99515, _0x5d6d20, _0x3fa1e0) {
        return _0x16bd29(_0xb99515, _0x5d6d20, _0x3fa1e0);
      },
      'pNZeA': "cartoonstyle"
    },
    {
      args: _0x5ab13e,
      reply: _0x1e35c4
    } = _0x1e5ea7,
    _0x20e16f = _0x5ab13e["join"]('\x20')["trim"]();
  if (!_0x20e16f) return _0x2fd73b["ASmTh"](_0x1e35c4, _0x2fd73b["Dewlo"]);
  if (_0x2fd73b["vPcfD"](_0x20e16f["length"], 60)) return _0x2fd73b["ASmTh"](_0x1e35c4, _0x2fd73b["bwEVT"]);
  await _0x2fd73b["ineBS"](ephoto, _0x1e5ea7, _0x2fd73b["pNZeA"], _0x20e16f);
};
