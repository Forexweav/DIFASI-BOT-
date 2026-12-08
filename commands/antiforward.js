'use strict';

const {
    isBotAdmin,
    isSenderAdmin,
    saveGroupSettings,
    getGroupSettings,
    addWarn,
    resetWarns,
    jidToNum
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  isForwardedMessage = _0x2d6671 => {
    const _0x4c1ff4 = {
      'eqGAW': function (_0x215067, _0x188e14) {
        return _0x215067 === _0x188e14;
      },
      'jYSUH': "object",
      'hEyHQ': function (_0x30c22e, _0x1e8205) {
        return _0x30c22e > _0x1e8205;
      }
    };
    if (!_0x2d6671?.["message"]) return ![];
    const _0x2ac084 = _0x2d6671["message"];
    for (const _0x1e3f4f of Object["keys"](_0x2ac084)) {
      const _0xc5f171 = _0x2ac084[_0x1e3f4f];
      if (_0xc5f171 && _0x4c1ff4["eqGAW"](typeof _0xc5f171, _0x4c1ff4["jYSUH"])) {
        if (_0xc5f171["contextInfo"]?.["isForwarded"]) return !![];
        if (_0x4c1ff4["hEyHQ"](_0xc5f171["contextInfo"]?.["forwardingScore"], 0)) return !![];
      }
    }
    return ![];
  };
module["exports"] = async _0x61bee2 => {
  const _0x388314 = {
      'wBYss': function (_0xdaa329, _0x171bd3) {
        return _0xdaa329(_0x171bd3);
      },
      'rsbdA': "\u274C This command can only be used in groups!",
      'cpyyt': function (_0x5056bf, _0x307529) {
        return _0x5056bf(_0x307529);
      },
      'xlMRJ': "\u274C Only sudo/owner can use this command!",
      'Efsps': function (_0x5d8c40, _0x3e8fb5, _0x38a08a) {
        return _0x5d8c40(_0x3e8fb5, _0x38a08a);
      },
      'EbmYo': function (_0x3998cf, _0xc3af5) {
        return _0x3998cf(_0xc3af5);
      },
      'zaXTb': function (_0x21cfa5, _0x34508c) {
        return _0x21cfa5 + _0x34508c;
      },
      'gZwpC': function (_0x3e7d9d, _0x295bb7) {
        return _0x3e7d9d + _0x295bb7;
      },
      'rRIIH': "\uD83D\uDD01 *ANTI FORWARD*\n",
      'UrphI': "\u274C *I need to be an admin first!*\n",
      'oYXhk': "_Make me an admin before enabling_\n",
      'hkhlT': function (_0x31f496, _0x5e736b) {
        return _0x31f496(_0x5e736b);
      },
      'EzLpo': function (_0x17e9ef, _0x1be335, _0x1989f8, _0x1841d1) {
        return _0x17e9ef(_0x1be335, _0x1989f8, _0x1841d1);
      },
      'CGQIT': "antiforward",
      'OPhLI': function (_0x210a73, _0x156844) {
        return _0x210a73 + _0x156844;
      },
      'VWUAm': function (_0x34b614, _0x2b4b96) {
        return _0x34b614 + _0x2b4b96;
      },
      'uTlyt': function (_0x1914c8, _0xcde0ef) {
        return _0x1914c8 + _0xcde0ef;
      },
      'zcGrE': function (_0x12bfe6, _0x260577) {
        return _0x12bfe6 + _0x260577;
      },
      'kOBBO': function (_0x4a4ce0, _0x54d75f) {
        return _0x4a4ce0 + _0x54d75f;
      },
      'hkxNM': function (_0x9dee04, _0x4d3769) {
        return _0x9dee04 + _0x4d3769;
      },
      'ArqXb': function (_0x27679f, _0x18c268) {
        return _0x27679f + _0x18c268;
      },
      'UPaSf': function (_0x1facba, _0x21dd50) {
        return _0x1facba + _0x21dd50;
      },
      'ZrSNc': function (_0x3c1388, _0x3b3645) {
        return _0x3c1388 + _0x3b3645;
      },
      'KAQiE': "*Actions:* warn, delete, remove, kick\n",
      'znghk': "\uD83D\uDCCD *Current:* ",
      'ZGkbD': "ON \u2705",
      'OOWys': "OFF \u274C",
      'UtkBa': "\u2699\uFE0F *Action:* ",
      'MjyaF': "warn",
      'TqwxK': "_Example: .antiforward kick | .antiforward off_\n",
      'yUrjj': function (_0x4207f8, _0x513f9c, _0x36427b) {
        return _0x4207f8(_0x513f9c, _0x36427b);
      },
      'KILeB': function (_0x183a2d, _0x2eb57b) {
        return _0x183a2d + _0x2eb57b;
      },
      'xbQyG': function (_0x38c30c, _0x51a5f2) {
        return _0x38c30c + _0x51a5f2;
      },
      'BvnHt': function (_0x454162, _0xc6b6a5) {
        return _0x454162 + _0xc6b6a5;
      },
      'zJwXj': "_Forwarded messages by non-admins will be ",
      'wsqlE': function (_0x740f3e, _0x4e40f3) {
        return _0x740f3e === _0x4e40f3;
      },
      'TwVwV': "warned (3 = kick)",
      'YPGrE': "delete",
      'QTHRN': "silently deleted",
      'fBCdo': "kick",
      'EREou': "silently kicked",
      'KyvLT': "deleted + user kicked",
      'jvRNs': "_Forwarded messages are now allowed_\n"
    },
    {
      reply: _0x5e4fc7,
      jid: _0xd387a1,
      fromGroup: _0x18ef27,
      args: _0x1aafc7,
      isSudo: _0x258a0e,
      sock: _0x521a19
    } = _0x61bee2;
  if (!_0x18ef27) return _0x388314["wBYss"](_0x5e4fc7, _0x388314["rsbdA"]);
  if (!_0x258a0e) return _0x388314["cpyyt"](_0x5e4fc7, _0x388314["xlMRJ"]);
  const _0x1220a5 = await _0x388314["Efsps"](isBotAdmin, _0x521a19, _0xd387a1);
  if (!_0x1220a5) return _0x388314["EbmYo"](_0x5e4fc7, _0x388314["zaXTb"](_0x388314["gZwpC"](_0x388314["rRIIH"], _0x388314["UrphI"]), _0x388314["oYXhk"]));
  const _0x8d7f9c = _0x388314["hkhlT"](getGroupSettings, _0xd387a1),
    _0x1931cc = _0x388314["EzLpo"](parseEnforcerArgs, _0x1aafc7, _0x8d7f9c, _0x388314["CGQIT"]);
  if (_0x1931cc["error"]) return _0x388314["hkhlT"](_0x5e4fc7, _0x388314["OPhLI"](_0x388314["VWUAm"](_0x388314["uTlyt"](_0x388314["zcGrE"](_0x388314["kOBBO"](_0x388314["hkxNM"](_0x388314["ArqXb"](_0x388314["UPaSf"](_0x388314["gZwpC"](_0x388314["ZrSNc"](_0x388314["rRIIH"], _0x1931cc["replyText"]), '\x0a'), _0x388314["KAQiE"]), _0x388314["znghk"]), _0x8d7f9c["antiforward"] ? _0x388314["ZGkbD"] : _0x388314["OOWys"]), '\x0a'), _0x388314["UtkBa"]), _0x8d7f9c["antiforwardAction"] || _0x388314["MjyaF"]), '\x0a'), _0x388314["TqwxK"]));
  _0x388314["yUrjj"](saveGroupSettings, _0xd387a1, {
    'antiforward': _0x1931cc["enabled"],
    'antiforwardAction': _0x1931cc["action"]
  }), await _0x388314["hkhlT"](_0x5e4fc7, _0x388314["KILeB"](_0x388314["VWUAm"](_0x388314["xbQyG"](_0x388314["rRIIH"], _0x1931cc["replyText"]), '\x0a'), _0x1931cc["enabled"] ? _0x388314["gZwpC"](_0x388314["BvnHt"](_0x388314["zJwXj"], _0x388314["wsqlE"](_0x1931cc["action"], _0x388314["MjyaF"]) ? _0x388314["TwVwV"] : _0x388314["wsqlE"](_0x1931cc["action"], _0x388314["YPGrE"]) ? _0x388314["QTHRN"] : _0x388314["wsqlE"](_0x1931cc["action"], _0x388314["fBCdo"]) ? _0x388314["EREou"] : _0x388314["KyvLT"]), '_\x0a') : _0x388314["jvRNs"]));
}, module["exports"]["enforce"] = async (_0xef41d0, _0xdd0db, _0x262127, _0xb79df9) => {
  const _0x373c74 = {
    'bKFiZ': function (_0x4f32b0, _0x2b05dd, _0x3a904e) {
      return _0x4f32b0(_0x2b05dd, _0x3a904e);
    },
    'CftGW': function (_0x29e9c5, _0x348c02) {
      return _0x29e9c5(_0x348c02);
    },
    'QoaMU': function (_0x42c2ac, _0x3c1027, _0x17ee57, _0x11f9ce) {
      return _0x42c2ac(_0x3c1027, _0x17ee57, _0x11f9ce);
    },
    'iWRks': "warn",
    'YzpIM': "delete",
    'JGnWn': "remove",
    'ZrSpl': "kick",
    'dnvMK': function (_0x676a5, _0x51da3d) {
      return _0x676a5(_0x51da3d);
    },
    'elsem': function (_0x479440, _0x5cb9d9) {
      return _0x479440 === _0x5cb9d9;
    },
    'zyexS': function (_0x1d8fa6, _0x7e801e) {
      return _0x1d8fa6 === _0x7e801e;
    },
    'zKvJm': "antiforward",
    'mqpCU': function (_0x22ac8a, _0x2cb2b1) {
      return _0x22ac8a >= _0x2cb2b1;
    },
    'eHsOX': function (_0x107928, _0x2f8502, _0xec2752) {
      return _0x107928(_0x2f8502, _0xec2752);
    },
    'xwaus': function (_0x3a4da5, _0x2ac762) {
      return _0x3a4da5 + _0x2ac762;
    },
    'aODQi': function (_0xea3103, _0x11249e) {
      return _0xea3103 + _0x11249e;
    },
    'bjYFg': "\uD83D\uDEA8 @",
    'ZdEQM': " removed after *3 warnings!*\n",
    'oTSlf': "For sending forwarded messages here",
    'vSZqT': function (_0x4140d1, _0x3b73a7) {
      return _0x4140d1 + _0x3b73a7;
    },
    'bBzcM': function (_0x1d5b27, _0x950681) {
      return _0x1d5b27 + _0x950681;
    },
    'nWpxD': "\u26A0\uFE0F *Warning ",
    'ZVbYY': "/3* \u2014 @",
    'OlWgN': "\uD83D\uDD01 _Forwarded messages are not allowed in this group!_\n",
    'EZTbF': "\uD83D\uDEA8 _One more = removal!_\n",
    'JIGQa': function (_0x2455fb, _0xb753f0) {
      return _0x2455fb + _0xb753f0;
    },
    'DcKxi': "\uD83D\uDEAB @",
    'CcqKp': " removed for sending a forwarded message!"
  };
  try {
    const _0x3f0866 = await _0x373c74["bKFiZ"](isBotAdmin, _0xef41d0, _0x262127);
    if (!_0x3f0866) return;
    const _0x2ab2cf = _0x373c74["CftGW"](getGroupSettings, _0x262127);
    if (!_0x2ab2cf["antiforward"]) return;
    if (!_0x373c74["CftGW"](isForwardedMessage, _0xdd0db)) return;
    const _0x12934c = await _0x373c74["QoaMU"](isSenderAdmin, _0xef41d0, _0x262127, _0xb79df9);
    if (_0x12934c) return;
    const _0x59b9c4 = _0x2ab2cf["antiforwardAction"] || _0x373c74["iWRks"];
    if (![_0x373c74["iWRks"], _0x373c74["YzpIM"], _0x373c74["JGnWn"], _0x373c74["ZrSpl"]]["includes"](_0x59b9c4)) return;
    const _0x26c67f = _0x373c74["dnvMK"](jidToNum, _0xb79df9);
    await new Promise(_0x44de02 => setTimeout(_0x44de02, 1000));
    try {
      await _0xef41d0["sendMessage"](_0x262127, {
        'delete': _0xdd0db["key"]
      });
    } catch (_0x2756aa) {
      return;
    }
    if (_0x373c74["elsem"](_0x59b9c4, _0x373c74["YzpIM"])) return;
    if (_0x373c74["zyexS"](_0x59b9c4, _0x373c74["ZrSpl"])) {
      try {
        await _0xef41d0["groupParticipantsUpdate"](_0x262127, [_0xb79df9], _0x373c74["JGnWn"]);
      } catch (_0x2d8e95) {}
      return;
    }
    if (_0x373c74["zyexS"](_0x59b9c4, _0x373c74["iWRks"])) {
      const _0x397d66 = _0x373c74["QoaMU"](addWarn, _0x262127, _0x26c67f, _0x373c74["zKvJm"]);
      if (_0x373c74["mqpCU"](_0x397d66, 3)) {
        _0x373c74["eHsOX"](resetWarns, _0x262127, _0x26c67f);
        try {
          await _0xef41d0["groupParticipantsUpdate"](_0x262127, [_0xb79df9], _0x373c74["JGnWn"]), await _0xef41d0["sendMessage"](_0x262127, {
            'text': _0x373c74["xwaus"](_0x373c74["xwaus"](_0x373c74["aODQi"](_0x373c74["bjYFg"], _0x26c67f), _0x373c74["ZdEQM"]), _0x373c74["oTSlf"]),
            'mentions': [_0xb79df9]
          });
        } catch (_0x393d08) {}
      } else await _0xef41d0["sendMessage"](_0x262127, {
        'text': _0x373c74["xwaus"](_0x373c74["aODQi"](_0x373c74["xwaus"](_0x373c74["vSZqT"](_0x373c74["aODQi"](_0x373c74["bBzcM"](_0x373c74["nWpxD"], _0x397d66), _0x373c74["ZVbYY"]), _0x26c67f), '\x0a'), _0x373c74["OlWgN"]), _0x373c74["elsem"](_0x397d66, 2) ? _0x373c74["EZTbF"] : ''),
        'mentions': [_0xb79df9]
      });
      return;
    }
    if (_0x373c74["zyexS"](_0x59b9c4, _0x373c74["JGnWn"])) {
      try {
        await _0xef41d0["groupParticipantsUpdate"](_0x262127, [_0xb79df9], _0x373c74["JGnWn"]), await _0xef41d0["sendMessage"](_0x262127, {
          'text': _0x373c74["bBzcM"](_0x373c74["JIGQa"](_0x373c74["DcKxi"], _0x26c67f), _0x373c74["CcqKp"]),
          'mentions': [_0xb79df9]
        });
      } catch (_0x3ab2c2) {}
      return;
    }
  } catch (_0x122293) {}
};
