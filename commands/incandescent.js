const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0xe48308 => {
  const _0x542ecf = {
      'CedcY': function (_0x492f4b, _0x82a81b) {
        return _0x492f4b(_0x82a81b);
      },
      'MfQxE': "\u274C Please provide text!\n\nExample: .incandescent \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'KmeTT': function (_0x2e7fda, _0x6422a2) {
        return _0x2e7fda > _0x6422a2;
      },
      'rlSzn': "\u274C Text too long! Maximum 60 characters.",
      'KEdVb': function (_0x44e24a, _0x55cc4b, _0x55712f, _0x10eec9) {
        return _0x44e24a(_0x55cc4b, _0x55712f, _0x10eec9);
      },
      'YHBGk': "incandescent"
    },
    {
      args: _0xc209c,
      reply: _0x443866
    } = _0xe48308,
    _0xfe73f1 = _0xc209c["join"]('\x20')["trim"]();
  if (!_0xfe73f1) return _0x542ecf["CedcY"](_0x443866, _0x542ecf["MfQxE"]);
  if (_0x542ecf["KmeTT"](_0xfe73f1["length"], 60)) return _0x542ecf["CedcY"](_0x443866, _0x542ecf["rlSzn"]);
  await _0x542ecf["KEdVb"](ephoto, _0xe48308, _0x542ecf["YHBGk"], _0xfe73f1);
};
