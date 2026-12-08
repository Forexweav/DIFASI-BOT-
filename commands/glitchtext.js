const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x1b0d14 => {
  const _0x4f57a3 = {
      'OCjYr': function (_0x37fb5d, _0x1c7c6c) {
        return _0x37fb5d(_0x1c7c6c);
      },
      'GgRUv': "\u274C Please provide text!\n\nExample: .glitchtext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'zaBnz': function (_0x549fc3, _0x52d95e) {
        return _0x549fc3 > _0x52d95e;
      },
      'AzimW': "\u274C Text too long! Maximum 60 characters.",
      'npMtH': function (_0x3c87a6, _0x25d7fb, _0x2eedaf, _0x5d48c1) {
        return _0x3c87a6(_0x25d7fb, _0x2eedaf, _0x5d48c1);
      },
      'fYlqj': "glitchtext"
    },
    {
      args: _0x253f8a,
      reply: _0x16a237
    } = _0x1b0d14,
    _0x42eb15 = _0x253f8a["join"]('\x20')["trim"]();
  if (!_0x42eb15) return _0x4f57a3["OCjYr"](_0x16a237, _0x4f57a3["GgRUv"]);
  if (_0x4f57a3["zaBnz"](_0x42eb15["length"], 60)) return _0x4f57a3["OCjYr"](_0x16a237, _0x4f57a3["AzimW"]);
  await _0x4f57a3["npMtH"](ephoto, _0x1b0d14, _0x4f57a3["fYlqj"], _0x42eb15);
};
