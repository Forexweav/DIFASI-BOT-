const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x413d5a => {
  const _0x4bdbdc = {
      'RJOZE': function (_0x3033b9, _0x22e2a0) {
        return _0x3033b9(_0x22e2a0);
      },
      'kqVtM': "\u274C Please provide text!\n\nExample: .flag3dtext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'xpIHK': function (_0x50d413, _0x50210e) {
        return _0x50d413 > _0x50210e;
      },
      'kCNDj': "\u274C Text too long! Maximum 60 characters.",
      'GtUKh': function (_0x1edff5, _0x1b18dd, _0x3e4ffc, _0x508e32) {
        return _0x1edff5(_0x1b18dd, _0x3e4ffc, _0x508e32);
      },
      'bDAEw': "flag3dtext"
    },
    {
      args: _0x29a27b,
      reply: _0x54183e
    } = _0x413d5a,
    _0xd20565 = _0x29a27b["join"]('\x20')["trim"]();
  if (!_0xd20565) return _0x4bdbdc["RJOZE"](_0x54183e, _0x4bdbdc["kqVtM"]);
  if (_0x4bdbdc["xpIHK"](_0xd20565["length"], 60)) return _0x4bdbdc["RJOZE"](_0x54183e, _0x4bdbdc["kCNDj"]);
  await _0x4bdbdc["GtUKh"](ephoto, _0x413d5a, _0x4bdbdc["bDAEw"], _0xd20565);
};
