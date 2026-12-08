const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x3f0e37 => {
  const _0x50a6fc = {
      'ncjfV': function (_0x117b2a, _0x2aa0ba) {
        return _0x117b2a(_0x2aa0ba);
      },
      'VnBFc': "\u274C Please provide text!\n\nExample: .effectclouds \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'hwchO': function (_0x191321, _0x408404) {
        return _0x191321 > _0x408404;
      },
      'SMIDq': function (_0x336ed4, _0x313b97) {
        return _0x336ed4(_0x313b97);
      },
      'lqClP': "\u274C Text too long! Maximum 60 characters.",
      'Yzwpp': function (_0x292bd4, _0x33e572, _0x3297c9, _0x3fc614) {
        return _0x292bd4(_0x33e572, _0x3297c9, _0x3fc614);
      },
      'QVbna': "effectclouds"
    },
    {
      args: _0xac0541,
      reply: _0x3952b8
    } = _0x3f0e37,
    _0x4383be = _0xac0541["join"]('\x20')["trim"]();
  if (!_0x4383be) return _0x50a6fc["ncjfV"](_0x3952b8, _0x50a6fc["VnBFc"]);
  if (_0x50a6fc["hwchO"](_0x4383be["length"], 60)) return _0x50a6fc["SMIDq"](_0x3952b8, _0x50a6fc["lqClP"]);
  await _0x50a6fc["Yzwpp"](ephoto, _0x3f0e37, _0x50a6fc["QVbna"], _0x4383be);
};
