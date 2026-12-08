const {
  hasPendingKick,
  getPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module["exports"] = async _0x21acdf => {
  const _0x5d1723 = {
      'TQsou': function (_0x2636d2, _0x5f233a) {
        return _0x2636d2(_0x5f233a);
      },
      'fCycV': "\u274C This command can only be used in groups!",
      'KmBae': "\u2705 No pending kick operation to cancel.",
      'yRRmZ': function (_0x548539, _0x4fa6f4) {
        return _0x548539(_0x4fa6f4);
      },
      'kUstR': function (_0x2ca7d3, _0x48007d) {
        return _0x2ca7d3(_0x48007d);
      },
      'VLESK': function (_0x3da42c, _0x4d4a57) {
        return _0x3da42c + _0x4d4a57;
      },
      'oiBaz': function (_0x55d6e9, _0x5d14d1) {
        return _0x55d6e9 + _0x5d14d1;
      },
      'oGXAF': "\u2705 *Kick operation cancelled!*\n\uD83D\uDE2E\u200D\uD83D\uDCA8 Those inactive users are safe... for now.\n*Note:* ",
      'EGfqh': " users were spared."
    },
    {
      reply: _0x28e100,
      jid: _0x38ac29,
      fromGroup: _0x5eb3b7
    } = _0x21acdf;
  if (!_0x5eb3b7) return _0x5d1723["TQsou"](_0x28e100, _0x5d1723["fCycV"]);
  const _0x45a2a1 = _0x5d1723["TQsou"](normalizeJid, _0x38ac29);
  if (!_0x5d1723["TQsou"](hasPendingKick, _0x45a2a1)) return _0x5d1723["TQsou"](_0x28e100, _0x5d1723["KmBae"]);
  const _0x29eb67 = _0x5d1723["yRRmZ"](getPendingKick, _0x45a2a1);
  _0x5d1723["kUstR"](clearTimeout, _0x29eb67["timeout"]), _0x5d1723["TQsou"](removePendingKick, _0x45a2a1), await _0x5d1723["yRRmZ"](_0x28e100, _0x5d1723["VLESK"](_0x5d1723["oiBaz"](_0x5d1723["oGXAF"], _0x29eb67["count"]), _0x5d1723["EGfqh"]));
};
