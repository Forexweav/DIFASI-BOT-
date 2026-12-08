const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x3bc575 => {
  const _0x1bfe2f = {
      'eOqJy': function (_0x4478d5, _0x1235f4) {
        return _0x4478d5(_0x1235f4);
      },
      'eAwBK': "\u274C Please provide text!\n\nExample: .topography \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'gtNRg': function (_0x9e04e7, _0x405a49) {
        return _0x9e04e7 > _0x405a49;
      },
      'SdDNo': function (_0x2ce822, _0x41dea4) {
        return _0x2ce822(_0x41dea4);
      },
      'MuEFK': "\u274C Text too long! Maximum 60 characters.",
      'MBWzi': function (_0x382ff3, _0x1d5f5b, _0x30f56a, _0x4d6bc6) {
        return _0x382ff3(_0x1d5f5b, _0x30f56a, _0x4d6bc6);
      },
      'zLHdl': "topography"
    },
    {
      args: _0x20d457,
      reply: _0x1ee257
    } = _0x3bc575,
    _0x46618b = _0x20d457["join"]('\x20')["trim"]();
  if (!_0x46618b) return _0x1bfe2f["eOqJy"](_0x1ee257, _0x1bfe2f["eAwBK"]);
  if (_0x1bfe2f["gtNRg"](_0x46618b["length"], 60)) return _0x1bfe2f["SdDNo"](_0x1ee257, _0x1bfe2f["MuEFK"]);
  await _0x1bfe2f["MBWzi"](ephoto, _0x3bc575, _0x1bfe2f["zLHdl"], _0x46618b);
};
