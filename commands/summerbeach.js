const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x444aa4 => {
  const _0x180e36 = {
      'cBtcp': function (_0x229225, _0x20a7f5) {
        return _0x229225(_0x20a7f5);
      },
      'sgeyc': "\u274C Please provide text!\n\nExample: .summerbeach \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'Wkalv': function (_0x8c08a5, _0x55a798) {
        return _0x8c08a5 > _0x55a798;
      },
      'EhXlA': function (_0x2bca68, _0x3471fc) {
        return _0x2bca68(_0x3471fc);
      },
      'ojTmo': "\u274C Text too long! Maximum 60 characters.",
      'wmbGn': function (_0x29e368, _0x5ba5fb, _0x1f0a98, _0x4a57cb) {
        return _0x29e368(_0x5ba5fb, _0x1f0a98, _0x4a57cb);
      },
      'CMJzC': "summerbeach"
    },
    {
      args: _0x5997ff,
      reply: _0x2ba0fa
    } = _0x444aa4,
    _0xf00a12 = _0x5997ff["join"]('\x20')["trim"]();
  if (!_0xf00a12) return _0x180e36["cBtcp"](_0x2ba0fa, _0x180e36["sgeyc"]);
  if (_0x180e36["Wkalv"](_0xf00a12["length"], 60)) return _0x180e36["EhXlA"](_0x2ba0fa, _0x180e36["ojTmo"]);
  await _0x180e36["wmbGn"](ephoto, _0x444aa4, _0x180e36["CMJzC"], _0xf00a12);
};
