const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x11664f => {
  const _0x261daf = {
      'EbNfD': function (_0x3a8661, _0x389d31) {
        return _0x3a8661(_0x389d31);
      },
      'FUKxR': "\u274C Please provide text!\n\nExample: .lighteffects \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'qpMMA': function (_0x413a65, _0x5b61a0) {
        return _0x413a65 > _0x5b61a0;
      },
      'GNfbc': "\u274C Text too long! Maximum 60 characters.",
      'VnPXI': function (_0x573c9a, _0x31b6e1, _0x496e1f, _0x41c196) {
        return _0x573c9a(_0x31b6e1, _0x496e1f, _0x41c196);
      },
      'WWsSn': "lighteffects"
    },
    {
      args: _0x247d8d,
      reply: _0xc91376
    } = _0x11664f,
    _0x4d65e5 = _0x247d8d["join"]('\x20')["trim"]();
  if (!_0x4d65e5) return _0x261daf["EbNfD"](_0xc91376, _0x261daf["FUKxR"]);
  if (_0x261daf["qpMMA"](_0x4d65e5["length"], 60)) return _0x261daf["EbNfD"](_0xc91376, _0x261daf["GNfbc"]);
  await _0x261daf["VnPXI"](ephoto, _0x11664f, _0x261daf["WWsSn"], _0x4d65e5);
};
