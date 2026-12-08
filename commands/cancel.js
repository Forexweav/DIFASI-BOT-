const {
  hasPendingKick,
  getPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module["exports"] = async _0x33bb45 => {
  const _0x370dd7 = {
      'APqdl': function (_0x57177d, _0x5522f1) {
        return _0x57177d(_0x5522f1);
      },
      'cSLBJ': "\u274C This command can only be used in groups!",
      'TMaRg': function (_0x260268, _0x5dfea3) {
        return _0x260268(_0x5dfea3);
      },
      'dhVeq': function (_0x12dc9f, _0x5b451a) {
        return _0x12dc9f(_0x5b451a);
      },
      'jSNYE': function (_0x438da7, _0x56565d) {
        return _0x438da7(_0x56565d);
      },
      'wNBQA': "\u2705 No pending kick operation to cancel.",
      'aAZtH': function (_0x50d57a, _0x2dadd8) {
        return _0x50d57a(_0x2dadd8);
      },
      'BFoWt': function (_0x12cc2c, _0x1ef1f8) {
        return _0x12cc2c + _0x1ef1f8;
      },
      'fdqyy': function (_0x10e6b4, _0x22c39b) {
        return _0x10e6b4 + _0x22c39b;
      },
      'jBwIz': "\u2705 *Kick operation cancelled!*\n\uD83D\uDE2E\u200D\uD83D\uDCA8 Those inactive users are safe... for now.\n*Note:* ",
      'qzigl': " users were spared."
    },
    {
      reply: _0x319650,
      jid: _0x1a1b59,
      fromGroup: _0x2bc064
    } = _0x33bb45;
  if (!_0x2bc064) return _0x370dd7["APqdl"](_0x319650, _0x370dd7["cSLBJ"]);
  const _0x1d4563 = _0x370dd7["TMaRg"](normalizeJid, _0x1a1b59);
  if (!_0x370dd7["dhVeq"](hasPendingKick, _0x1d4563)) return _0x370dd7["jSNYE"](_0x319650, _0x370dd7["wNBQA"]);
  const _0xa4420a = _0x370dd7["aAZtH"](getPendingKick, _0x1d4563);
  _0x370dd7["aAZtH"](clearTimeout, _0xa4420a["timeout"]), _0x370dd7["jSNYE"](removePendingKick, _0x1d4563), await _0x370dd7["APqdl"](_0x319650, _0x370dd7["BFoWt"](_0x370dd7["fdqyy"](_0x370dd7["jBwIz"], _0xa4420a["count"]), _0x370dd7["qzigl"]));
};
