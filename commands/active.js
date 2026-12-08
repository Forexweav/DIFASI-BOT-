const {
    isBotAdmin,
    isSenderAdmin
  } = require("../lib/utils"),
  {
    isActive,
    setActive
  } = require("../lib/activeHelper");
module["exports"] = async _0x521586 => {
  const _0x4d0eb4 = {
      'QzPzU': function (_0x2ace36, _0x2d32d1) {
        return _0x2ace36(_0x2d32d1);
      },
      'UJlSA': "\u274C This command can only be used in groups!",
      'GMcjY': function (_0x53561e, _0x4f5f4b, _0x249d6d, _0x1d490f) {
        return _0x53561e(_0x4f5f4b, _0x249d6d, _0x1d490f);
      },
      'lKmBF': function (_0x309f86, _0x29dc32) {
        return _0x309f86 || _0x29dc32;
      },
      'CQRTb': function (_0x14979c, _0x3a1657) {
        return _0x14979c === _0x3a1657;
      },
      'KDfqn': "status",
      'PXvAB': "\u2705 *Active counter is ON*\n\uD83D\uDCCA Counting messages...",
      'AvbVG': "\u23F8\uFE0F *Active counter is OFF*\n\uD83D\uDCA4 Not saving message data",
      'supXe': function (_0x2c27b3, _0x4732f5) {
        return _0x2c27b3 === _0x4732f5;
      },
      'oFJDS': "\u274C Only admins can enable this!",
      'KPHWh': function (_0x26fab2, _0x2166e3, _0x2fb78e) {
        return _0x26fab2(_0x2166e3, _0x2fb78e);
      },
      'lXAMt': function (_0x4fc274, _0x584085) {
        return _0x4fc274(_0x584085);
      },
      'gHmps': "\u274C I need to be an admin to track activity!",
      'kaXHh': function (_0x313214, _0x1bbb3d, _0x2026ac) {
        return _0x313214(_0x1bbb3d, _0x2026ac);
      },
      'mbdYd': "\u2705 *Active counter enabled!*\n\uD83D\uDCCA I will now track message activity in this group.",
      'GJUZG': "off",
      'ISgeN': function (_0x2e900c, _0x32b031) {
        return _0x2e900c && _0x32b031;
      },
      'LQsBb': function (_0x122b84, _0xb603a4) {
        return _0x122b84(_0xb603a4);
      },
      'roAlx': "\u274C Only admins can disable this!",
      'wVCvB': "\u23F8\uFE0F *Active counter disabled!*\n\uD83D\uDDD1\uFE0F All message data has been cleared.",
      'aBnmI': function (_0x593661, _0x365203) {
        return _0x593661(_0x365203);
      },
      'LpcWS': "\u2753 Usage: `.active on` | `.active off` | `.active status`"
    },
    {
      reply: _0x3bcc71,
      sock: _0x23d42b,
      jid: _0x15a94b,
      fromGroup: _0x4c59bb,
      sender: _0x2ad810,
      args: _0x20f11c,
      isSudo: _0x45310a
    } = _0x521586;
  if (!_0x4c59bb) return _0x4d0eb4["QzPzU"](_0x3bcc71, _0x4d0eb4["UJlSA"]);
  const _0x5a7e5f = await _0x4d0eb4["GMcjY"](isSenderAdmin, _0x23d42b, _0x15a94b, _0x2ad810),
    _0x3cad9d = _0x4d0eb4["lKmBF"](_0x45310a, _0x5a7e5f),
    _0x353d15 = (_0x20f11c[0] || '')["toLowerCase"]();
  if (!_0x353d15 || _0x4d0eb4["CQRTb"](_0x353d15, _0x4d0eb4["KDfqn"])) {
    const _0x64ce2c = _0x4d0eb4["QzPzU"](isActive, _0x15a94b),
      _0x1d604b = _0x64ce2c ? _0x4d0eb4["PXvAB"] : _0x4d0eb4["AvbVG"];
    return _0x4d0eb4["QzPzU"](_0x3bcc71, _0x1d604b);
  }
  if (_0x4d0eb4["supXe"](_0x353d15, 'on')) {
    if (!_0x3cad9d) return _0x4d0eb4["QzPzU"](_0x3bcc71, _0x4d0eb4["oFJDS"]);
    const _0x2012f9 = await _0x4d0eb4["KPHWh"](isBotAdmin, _0x23d42b, _0x15a94b);
    if (!_0x2012f9) return _0x4d0eb4["lXAMt"](_0x3bcc71, _0x4d0eb4["gHmps"]);
    return _0x4d0eb4["kaXHh"](setActive, _0x15a94b, !![]), _0x4d0eb4["lXAMt"](_0x3bcc71, _0x4d0eb4["mbdYd"]);
  }
  if (_0x4d0eb4["supXe"](_0x353d15, _0x4d0eb4["GJUZG"])) {
    if (_0x4d0eb4["ISgeN"](!_0x45310a, !_0x5a7e5f)) return _0x4d0eb4["LQsBb"](_0x3bcc71, _0x4d0eb4["roAlx"]);
    return _0x4d0eb4["KPHWh"](setActive, _0x15a94b, ![]), _0x4d0eb4["LQsBb"](_0x3bcc71, _0x4d0eb4["wVCvB"]);
  }
  return _0x4d0eb4["aBnmI"](_0x3bcc71, _0x4d0eb4["LpcWS"]);
};
