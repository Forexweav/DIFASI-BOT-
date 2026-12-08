const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x51b22e => {
  const _0x212b6f = {
      'NZEFN': function (_0x21dd7c, _0x5b66bf) {
        return _0x21dd7c(_0x5b66bf);
      },
      'FdpsR': "\u274C Please provide text!\n\nExample: .matrix \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'pmBiJ': function (_0x2d6558, _0x3ee3c6) {
        return _0x2d6558 > _0x3ee3c6;
      },
      'LKwlR': function (_0x30e778, _0x2900ba) {
        return _0x30e778(_0x2900ba);
      },
      'mSZhU': "\u274C Text too long! Maximum 60 characters.",
      'kzVwD': function (_0x1f59d7, _0x1a5f09, _0x1d6c73, _0x45e5ec) {
        return _0x1f59d7(_0x1a5f09, _0x1d6c73, _0x45e5ec);
      },
      'NMtis': "matrix"
    },
    {
      args: _0x347f8f,
      reply: _0x2ff513
    } = _0x51b22e,
    _0x3361d7 = _0x347f8f["join"]('\x20')["trim"]();
  if (!_0x3361d7) return _0x212b6f["NZEFN"](_0x2ff513, _0x212b6f["FdpsR"]);
  if (_0x212b6f["pmBiJ"](_0x3361d7["length"], 60)) return _0x212b6f["LKwlR"](_0x2ff513, _0x212b6f["mSZhU"]);
  await _0x212b6f["kzVwD"](ephoto, _0x51b22e, _0x212b6f["NMtis"], _0x3361d7);
};
