const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x47040f => {
  const _0x16e699 = {
      'EwyhR': function (_0x44cf0e, _0x1e7bb6) {
        return _0x44cf0e(_0x1e7bb6);
      },
      'AiYRB': "\u274C Please provide text!\n\nExample: .neonglitch \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'nTnKi': function (_0x1762c2, _0x2b731b) {
        return _0x1762c2 > _0x2b731b;
      },
      'mXxup': function (_0xc62fe3, _0x2972bc) {
        return _0xc62fe3(_0x2972bc);
      },
      'wdJPi': "\u274C Text too long! Maximum 60 characters.",
      'KXVqJ': function (_0x4a3273, _0x6862ea, _0x1fc275, _0x445c8e) {
        return _0x4a3273(_0x6862ea, _0x1fc275, _0x445c8e);
      },
      'plSUv': "neonglitch"
    },
    {
      args: _0x35f3c0,
      reply: _0x28c19f
    } = _0x47040f,
    _0x41c03c = _0x35f3c0["join"]('\x20')["trim"]();
  if (!_0x41c03c) return _0x16e699["EwyhR"](_0x28c19f, _0x16e699["AiYRB"]);
  if (_0x16e699["nTnKi"](_0x41c03c["length"], 60)) return _0x16e699["mXxup"](_0x28c19f, _0x16e699["wdJPi"]);
  await _0x16e699["KXVqJ"](ephoto, _0x47040f, _0x16e699["plSUv"], _0x41c03c);
};
