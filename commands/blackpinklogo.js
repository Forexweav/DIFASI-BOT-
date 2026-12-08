const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x4adc7b => {
  const _0xf01c07 = {
      'rfRVe': function (_0x2a0a0d, _0x3d7892) {
        return _0x2a0a0d(_0x3d7892);
      },
      'lIAgd': "\u274C Please provide text!\n\nExample: .blackpinklogo \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'VvWzk': function (_0x2d9de0, _0x49f315) {
        return _0x2d9de0 > _0x49f315;
      },
      'MSgST': function (_0x4d3ea1, _0x40edcf) {
        return _0x4d3ea1(_0x40edcf);
      },
      'FFIbw': "\u274C Text too long! Maximum 60 characters.",
      'XYiDS': function (_0xa6c6a4, _0x55b446, _0x59b244, _0x5b6585) {
        return _0xa6c6a4(_0x55b446, _0x59b244, _0x5b6585);
      },
      'gHLMA': "blackpinklogo"
    },
    {
      args: _0x121ed7,
      reply: _0x528d90
    } = _0x4adc7b,
    _0x4117c4 = _0x121ed7["join"]('\x20')["trim"]();
  if (!_0x4117c4) return _0xf01c07["rfRVe"](_0x528d90, _0xf01c07["lIAgd"]);
  if (_0xf01c07["VvWzk"](_0x4117c4["length"], 60)) return _0xf01c07["MSgST"](_0x528d90, _0xf01c07["FFIbw"]);
  await _0xf01c07["XYiDS"](ephoto, _0x4adc7b, _0xf01c07["gHLMA"], _0x4117c4);
};
