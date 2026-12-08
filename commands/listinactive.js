const {
  isActive,
  getInactiveUsers,
  cleanNum
} = require("../lib/activeHelper");
module["exports"] = async _0x53f74a => {
  const _0x2316b7 = {
      'OZpdS': function (_0x444f58, _0x1f56eb) {
        return _0x444f58(_0x1f56eb);
      },
      'Qrprw': function (_0x43baf5, _0x3b0d55) {
        return _0x43baf5 + _0x3b0d55;
      },
      'OfbMs': "\u274C This command can only be used in groups!",
      'NXKeZ': "\u23F8\uFE0F *Active counter is OFF*\nUse `.active on` to enable tracking first.",
      'cSnTp': function (_0x41f5d7, _0x54c72c, _0x28fe8d) {
        return _0x41f5d7(_0x54c72c, _0x28fe8d);
      },
      'BuSBu': function (_0x2f7618, _0x114727) {
        return _0x2f7618 === _0x114727;
      },
      'DXTyH': function (_0x5674bf, _0x50c636) {
        return _0x5674bf(_0x50c636);
      },
      'wEJaq': "\u2705 Everyone has sent at least one message!\n\uD83C\uDF89 No inactive users found.",
      'JEhUK': "\n\uD83D\uDE34 *INACTIVE USERS*\n(No messages recorded)\n\n"
    },
    {
      reply: _0x595868,
      sock: _0x17bcf8,
      jid: _0x35a3ab,
      fromGroup: _0x46cd4
    } = _0x53f74a;
  if (!_0x46cd4) return _0x2316b7["OZpdS"](_0x595868, _0x2316b7["OfbMs"]);
  if (!_0x2316b7["OZpdS"](isActive, _0x35a3ab)) return _0x2316b7["OZpdS"](_0x595868, _0x2316b7["NXKeZ"]);
  const _0x111415 = await _0x2316b7["cSnTp"](getInactiveUsers, _0x17bcf8, _0x35a3ab);
  if (_0x2316b7["BuSBu"](_0x111415["length"], 0)) return _0x2316b7["DXTyH"](_0x595868, _0x2316b7["wEJaq"]);
  let _0x168280 = _0x2316b7["JEhUK"];
  const _0x492606 = [];
  _0x111415["forEach"]((_0x6cf610, _0x58b06b) => {
    const _0x457c44 = _0x2316b7["OZpdS"](cleanNum, _0x6cf610["num"]);
    _0x492606["push"](_0x6cf610["jid"]), _0x168280 += _0x2316b7["Qrprw"](_0x58b06b, 1) + ". \u26AA @" + _0x457c44 + " \uD83D\uDCAC0 msgs\n";
  }), _0x168280 += "\n_Total: " + _0x111415["length"] + " inactive members_", await _0x2316b7["DXTyH"](_0x595868, {
    'text': _0x168280,
    'mentions': _0x492606
  });
};
