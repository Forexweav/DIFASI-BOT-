const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x1bc39f => {
  const _0x336084 = {
      'RNAHp': function (_0xc1e37c, _0x2b0ee0) {
        return _0xc1e37c(_0x2b0ee0);
      },
      'KvquW': "\u274C Please provide text!\n\nExample: .watercolortext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'HrjsH': function (_0x40f7f8, _0x5cf286) {
        return _0x40f7f8 > _0x5cf286;
      },
      'YRXnh': "\u274C Text too long! Maximum 60 characters.",
      'BjgJb': function (_0x5c3d2a, _0x2876ae, _0x473212, _0x25e10f) {
        return _0x5c3d2a(_0x2876ae, _0x473212, _0x25e10f);
      },
      'cDlRW': "watercolortext"
    },
    {
      args: _0x476098,
      reply: _0x179865
    } = _0x1bc39f,
    _0x3b5ccc = _0x476098["join"]('\x20')["trim"]();
  if (!_0x3b5ccc) return _0x336084["RNAHp"](_0x179865, _0x336084["KvquW"]);
  if (_0x336084["HrjsH"](_0x3b5ccc["length"], 60)) return _0x336084["RNAHp"](_0x179865, _0x336084["YRXnh"]);
  await _0x336084["BjgJb"](ephoto, _0x1bc39f, _0x336084["cDlRW"], _0x3b5ccc);
};
