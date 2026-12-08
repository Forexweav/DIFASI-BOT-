const {
  hasPendingKick,
  getPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module["exports"] = async _0xca0a12 => {
  const _0x3f30e7 = {
      'AJtst': function (_0x3eb864, _0x407b3d) {
        return _0x3eb864(_0x407b3d);
      },
      'knUNG': "\u274C This command can only be used in groups!",
      'FnXAH': function (_0x42fd2f, _0x399b95) {
        return _0x42fd2f(_0x399b95);
      },
      'XOHRD': function (_0x300bdb, _0x3631df) {
        return _0x300bdb(_0x3631df);
      },
      'ZgneQ': function (_0x5c099a, _0x25fb85) {
        return _0x5c099a(_0x25fb85);
      },
      'oPTcO': "\u2705 No pending kick operation to cancel.",
      'cPJuU': function (_0x11901e, _0x4be384) {
        return _0x11901e(_0x4be384);
      },
      'jYkPf': function (_0x2af00b, _0x14ce0e) {
        return _0x2af00b + _0x14ce0e;
      },
      'BLhIS': "\u2705 *Kick operation cancelled!*\n\uD83D\uDE2E\u200D\uD83D\uDCA8 Those inactive users are safe... for now.\n*Note:* ",
      'pNZFx': " users were spared."
    },
    {
      reply: _0x472dc5,
      jid: _0x241fc7,
      fromGroup: _0x50fc8f
    } = _0xca0a12;
  if (!_0x50fc8f) return _0x3f30e7["AJtst"](_0x472dc5, _0x3f30e7["knUNG"]);
  const _0x854420 = _0x3f30e7["FnXAH"](normalizeJid, _0x241fc7);
  if (!_0x3f30e7["XOHRD"](hasPendingKick, _0x854420)) return _0x3f30e7["ZgneQ"](_0x472dc5, _0x3f30e7["oPTcO"]);
  const _0x4b9170 = _0x3f30e7["ZgneQ"](getPendingKick, _0x854420);
  _0x3f30e7["FnXAH"](clearTimeout, _0x4b9170["timeout"]), _0x3f30e7["cPJuU"](removePendingKick, _0x854420), await _0x3f30e7["FnXAH"](_0x472dc5, _0x3f30e7["jYkPf"](_0x3f30e7["jYkPf"](_0x3f30e7["BLhIS"], _0x4b9170["count"]), _0x3f30e7["pNZFx"]));
};
