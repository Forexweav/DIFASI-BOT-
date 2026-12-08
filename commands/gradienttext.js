const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x19d7df => {
  const _0xeffc2 = {
      'Hmeld': function (_0x5a6d7e, _0x29e53b) {
        return _0x5a6d7e(_0x29e53b);
      },
      'EMrfY': "\u274C Please provide text!\n\nExample: .gradienttext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'rWZqZ': function (_0x5ef898, _0x3a28d9) {
        return _0x5ef898 > _0x3a28d9;
      },
      'vTqUq': function (_0x35d4f5, _0x1943dd) {
        return _0x35d4f5(_0x1943dd);
      },
      'utjTJ': "\u274C Text too long! Maximum 60 characters.",
      'QTBrQ': function (_0x4e6de6, _0x2b89f4, _0x4fb845, _0x292908) {
        return _0x4e6de6(_0x2b89f4, _0x4fb845, _0x292908);
      },
      'qojkp': "gradienttext"
    },
    {
      args: _0x13f410,
      reply: _0x2561b3
    } = _0x19d7df,
    _0x3f9536 = _0x13f410["join"]('\x20')["trim"]();
  if (!_0x3f9536) return _0xeffc2["Hmeld"](_0x2561b3, _0xeffc2["EMrfY"]);
  if (_0xeffc2["rWZqZ"](_0x3f9536["length"], 60)) return _0xeffc2["vTqUq"](_0x2561b3, _0xeffc2["utjTJ"]);
  await _0xeffc2["QTBrQ"](ephoto, _0x19d7df, _0xeffc2["qojkp"], _0x3f9536);
};
