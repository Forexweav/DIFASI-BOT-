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
  WA_GROUP_LINK_REGEX = /chat\.whatsapp\.com\/[A-Za-z0-9]+/i,
  WA_ME_GROUP_REGEX = /wa\.me\/[A-Za-z0-9]+/i,
  containsGroupLink = _0x432310 => {
    const _0x5e5690 = {
      'FwpQV': function (_0x6aee39, _0x1e7a4d) {
        return _0x6aee39 !== _0x1e7a4d;
      },
      'epErx': "string"
    };
    if (!_0x432310 || _0x5e5690["FwpQV"](typeof _0x432310, _0x5e5690["epErx"])) return ![];
    return WA_GROUP_LINK_REGEX["test"](_0x432310) || WA_ME_GROUP_REGEX["test"](_0x432310);
  };
module["exports"] = async _0x407f3c => {
  const _0x6fab9 = {
      'jWVsN': function (_0x20e0ef, _0x40c1ab) {
        return _0x20e0ef(_0x40c1ab);
      },
      'ejGhe': "\u274C This command can only be used in groups!",
      'fOKhJ': function (_0x17e9a3, _0x263fba) {
        return _0x17e9a3(_0x263fba);
      },
      'wSHLO': "\u274C Only sudo/owner can use this command!",
      'CfHsW': function (_0x1c7fdc, _0x10871a, _0x3bb468) {
        return _0x1c7fdc(_0x10871a, _0x3bb468);
      },
      'lEJFU': function (_0x223250, _0x4043f9) {
        return _0x223250 + _0x4043f9;
      },
      'cBILl': function (_0x470059, _0x4ce1ce) {
        return _0x470059 + _0x4ce1ce;
      },
      'BQVtT': "\uD83D\uDEAB *ANTI GROUP LINK*\n",
      'XuSHg': "\u274C *I need to be an admin first!*\n",
      'bKDAx': "_Make me an admin before enabling_\n",
      'mlUrM': function (_0x72e14e, _0x2de820) {
        return _0x72e14e(_0x2de820);
      },
      'xUvdg': function (_0x25670e, _0x346169, _0x50eccd, _0x26a2ac) {
        return _0x25670e(_0x346169, _0x50eccd, _0x26a2ac);
      },
      'zwonL': "antilinkgc",
      'sNwsr': function (_0x180e95, _0x548c13) {
        return _0x180e95 + _0x548c13;
      },
      'aLIMM': function (_0x1565d0, _0x5ceab8) {
        return _0x1565d0 + _0x5ceab8;
      },
      'XomSW': function (_0x293b0b, _0x5820bc) {
        return _0x293b0b + _0x5820bc;
      },
      'riYFl': function (_0x239b34, _0x229887) {
        return _0x239b34 + _0x229887;
      },
      'qAYSr': "*Actions:* warn, delete, remove, kick\n",
      'CuLKb': "\uD83D\uDCCD *Current:* ",
      'ANpiW': "ON \u2705",
      'GIrlq': "OFF \u274C",
      'ijVCA': "\u2699\uFE0F *Action:* ",
      'GTQin': "warn",
      'HeBsj': "_Example: .antilinkgc kick | .antilinkgc off_\n",
      'pDKsK': function (_0x485546, _0x2cc69c) {
        return _0x485546(_0x2cc69c);
      },
      'pnAng': "_WhatsApp group links sent by non-admins will be ",
      'mTpwp': function (_0x2f47cc, _0x2510bb) {
        return _0x2f47cc === _0x2510bb;
      },
      'VjvLL': "warned (3 = kick)",
      'oxYBk': "delete",
      'XKbnI': "silently deleted",
      'fyWkY': "kick",
      'CnQzX': "silently kicked",
      'xJIGk': "deleted + user kicked",
      'MtSRS': "_WhatsApp group links are now allowed_\n"
    },
    {
      reply: _0xdafe51,
      jid: _0x3e3f5f,
      fromGroup: _0x4b82fa,
      args: _0x4f3a5a,
      isSudo: _0x2ecf72,
      sock: _0x58cf99
    } = _0x407f3c;
  if (!_0x4b82fa) return _0x6fab9["jWVsN"](_0xdafe51, _0x6fab9["ejGhe"]);
  if (!_0x2ecf72) return _0x6fab9["fOKhJ"](_0xdafe51, _0x6fab9["wSHLO"]);
  const _0x1b1d02 = await _0x6fab9["CfHsW"](isBotAdmin, _0x58cf99, _0x3e3f5f);
  if (!_0x1b1d02) return _0x6fab9["fOKhJ"](_0xdafe51, _0x6fab9["lEJFU"](_0x6fab9["cBILl"](_0x6fab9["BQVtT"], _0x6fab9["XuSHg"]), _0x6fab9["bKDAx"]));
  const _0x83528f = _0x6fab9["mlUrM"](getGroupSettings, _0x3e3f5f),
    _0x559fcc = _0x6fab9["xUvdg"](parseEnforcerArgs, _0x4f3a5a, _0x83528f, _0x6fab9["zwonL"]);
  if (_0x559fcc["error"]) return _0x6fab9["mlUrM"](_0xdafe51, _0x6fab9["cBILl"](_0x6fab9["lEJFU"](_0x6fab9["sNwsr"](_0x6fab9["aLIMM"](_0x6fab9["XomSW"](_0x6fab9["cBILl"](_0x6fab9["XomSW"](_0x6fab9["sNwsr"](_0x6fab9["cBILl"](_0x6fab9["riYFl"](_0x6fab9["BQVtT"], _0x559fcc["replyText"]), '\x0a'), _0x6fab9["qAYSr"]), _0x6fab9["CuLKb"]), _0x83528f["antilinkgc"] ? _0x6fab9["ANpiW"] : _0x6fab9["GIrlq"]), '\x0a'), _0x6fab9["ijVCA"]), _0x83528f["antilinkgcAction"] || _0x6fab9["GTQin"]), '\x0a'), _0x6fab9["HeBsj"]));
  _0x6fab9["CfHsW"](saveGroupSettings, _0x3e3f5f, {
    'antilinkgc': _0x559fcc["enabled"],
    'antilinkgcAction': _0x559fcc["action"]
  }), await _0x6fab9["pDKsK"](_0xdafe51, _0x6fab9["lEJFU"](_0x6fab9["lEJFU"](_0x6fab9["XomSW"](_0x6fab9["BQVtT"], _0x559fcc["replyText"]), '\x0a'), _0x559fcc["enabled"] ? _0x6fab9["riYFl"](_0x6fab9["XomSW"](_0x6fab9["pnAng"], _0x6fab9["mTpwp"](_0x559fcc["action"], _0x6fab9["GTQin"]) ? _0x6fab9["VjvLL"] : _0x6fab9["mTpwp"](_0x559fcc["action"], _0x6fab9["oxYBk"]) ? _0x6fab9["XKbnI"] : _0x6fab9["mTpwp"](_0x559fcc["action"], _0x6fab9["fyWkY"]) ? _0x6fab9["CnQzX"] : _0x6fab9["xJIGk"]), '_\x0a') : _0x6fab9["MtSRS"]));
}, module["exports"]["enforce"] = async (_0x282de8, _0x9385e4, _0x4fcb33, _0x1142ba) => {
  const _0x7698ca = {
    'jLKUA': function (_0x4b28d0, _0x319ae7, _0x765329) {
      return _0x4b28d0(_0x319ae7, _0x765329);
    },
    'hFLIl': function (_0x29a844, _0x1446d5) {
      return _0x29a844(_0x1446d5);
    },
    'rIiCt': function (_0x386491, _0xd3367, _0x5059cd, _0x10f7da) {
      return _0x386491(_0xd3367, _0x5059cd, _0x10f7da);
    },
    'nBbTE': "warn",
    'hOuGO': "delete",
    'JVcls': "remove",
    'vtULZ': "kick",
    'XFJKI': function (_0xa8b74e, _0xf70a36) {
      return _0xa8b74e(_0xf70a36);
    },
    'FoEbJ': function (_0x41f217, _0x11cf5a) {
      return _0x41f217 === _0x11cf5a;
    },
    'EpSgC': function (_0x32d0bd, _0x2cad63) {
      return _0x32d0bd === _0x2cad63;
    },
    'aPVad': function (_0x4428e5, _0x49a0c4) {
      return _0x4428e5 === _0x49a0c4;
    },
    'vGfir': "antilinkgc",
    'YUnND': function (_0x3a17b4, _0x36d44f) {
      return _0x3a17b4 >= _0x36d44f;
    },
    'PsOQG': function (_0xe8996f, _0x579f59, _0x3dac0e) {
      return _0xe8996f(_0x579f59, _0x3dac0e);
    },
    'lWNAX': function (_0x39ba9e, _0x2e0a4a) {
      return _0x39ba9e + _0x2e0a4a;
    },
    'lTmOr': function (_0x5b180e, _0x44d760) {
      return _0x5b180e + _0x44d760;
    },
    'DOVSN': "\uD83D\uDEA8 @",
    'gbuEI': " removed after *3 warnings!*\n",
    'vBHBU': "For sending WhatsApp group links here",
    'tcVlF': function (_0x783496, _0x345b68) {
      return _0x783496 + _0x345b68;
    },
    'nzGgn': function (_0x20362e, _0x50dcfc) {
      return _0x20362e + _0x50dcfc;
    },
    'GlCUr': function (_0x571a84, _0x2b122a) {
      return _0x571a84 + _0x2b122a;
    },
    'CJwPa': "\u26A0\uFE0F *Warning ",
    'Hhmxk': "/3* \u2014 @",
    'QIvEf': "\uD83D\uDEAB _WhatsApp group links are not allowed in this group!_\n",
    'QMBWc': "\uD83D\uDEA8 _One more = removal!_\n",
    'GiHPq': function (_0xdb000f, _0x327b67) {
      return _0xdb000f + _0x327b67;
    },
    'FcMlh': function (_0x31ac8d, _0x27ac54) {
      return _0x31ac8d + _0x27ac54;
    },
    'uxxbc': "\uD83D\uDEAB @",
    'aYnLB': " removed for sending a WhatsApp group link!"
  };
  try {
    const _0x22ecf4 = await _0x7698ca["jLKUA"](isBotAdmin, _0x282de8, _0x4fcb33);
    if (!_0x22ecf4) return;
    const _0x8f5d67 = _0x7698ca["hFLIl"](getGroupSettings, _0x4fcb33);
    if (!_0x8f5d67["antilinkgc"]) return;
    const _0x470a3a = _0x9385e4["message"]?.["conversation"] || _0x9385e4["message"]?.["extendedTextMessage"]?.["text"] || _0x9385e4["message"]?.["imageMessage"]?.["caption"] || _0x9385e4["message"]?.["videoMessage"]?.["caption"] || _0x9385e4["message"]?.["documentMessage"]?.["caption"] || _0x9385e4["message"]?.["buttonsResponseMessage"]?.["selectedButtonId"] || '';
    if (!_0x7698ca["hFLIl"](containsGroupLink, _0x470a3a)) return;
    const _0x52b18e = await _0x7698ca["rIiCt"](isSenderAdmin, _0x282de8, _0x4fcb33, _0x1142ba);
    if (_0x52b18e) return;
    const _0x9e4f3f = _0x8f5d67["antilinkgcAction"] || _0x7698ca["nBbTE"];
    if (![_0x7698ca["nBbTE"], _0x7698ca["hOuGO"], _0x7698ca["JVcls"], _0x7698ca["vtULZ"]]["includes"](_0x9e4f3f)) return;
    const _0x2318aa = _0x7698ca["XFJKI"](jidToNum, _0x1142ba);
    await new Promise(_0x262be4 => setTimeout(_0x262be4, 1000));
    try {
      await _0x282de8["sendMessage"](_0x4fcb33, {
        'delete': _0x9385e4["key"]
      });
    } catch (_0x385400) {
      return;
    }
    if (_0x7698ca["FoEbJ"](_0x9e4f3f, _0x7698ca["hOuGO"])) return;
    if (_0x7698ca["EpSgC"](_0x9e4f3f, _0x7698ca["vtULZ"])) {
      try {
        await _0x282de8["groupParticipantsUpdate"](_0x4fcb33, [_0x1142ba], _0x7698ca["JVcls"]);
      } catch (_0x461b9e) {}
      return;
    }
    if (_0x7698ca["aPVad"](_0x9e4f3f, _0x7698ca["nBbTE"])) {
      const _0x387c65 = _0x7698ca["rIiCt"](addWarn, _0x4fcb33, _0x2318aa, _0x7698ca["vGfir"]);
      if (_0x7698ca["YUnND"](_0x387c65, 3)) {
        _0x7698ca["PsOQG"](resetWarns, _0x4fcb33, _0x2318aa);
        try {
          await _0x282de8["groupParticipantsUpdate"](_0x4fcb33, [_0x1142ba], _0x7698ca["JVcls"]), await _0x282de8["sendMessage"](_0x4fcb33, {
            'text': _0x7698ca["lWNAX"](_0x7698ca["lWNAX"](_0x7698ca["lTmOr"](_0x7698ca["DOVSN"], _0x2318aa), _0x7698ca["gbuEI"]), _0x7698ca["vBHBU"]),
            'mentions': [_0x1142ba]
          });
        } catch (_0x27dab8) {}
      } else await _0x282de8["sendMessage"](_0x4fcb33, {
        'text': _0x7698ca["tcVlF"](_0x7698ca["nzGgn"](_0x7698ca["nzGgn"](_0x7698ca["nzGgn"](_0x7698ca["GlCUr"](_0x7698ca["lWNAX"](_0x7698ca["CJwPa"], _0x387c65), _0x7698ca["Hhmxk"]), _0x2318aa), '\x0a'), _0x7698ca["QIvEf"]), _0x7698ca["aPVad"](_0x387c65, 2) ? _0x7698ca["QMBWc"] : ''),
        'mentions': [_0x1142ba]
      });
      return;
    }
    if (_0x7698ca["EpSgC"](_0x9e4f3f, _0x7698ca["JVcls"])) {
      try {
        await _0x282de8["groupParticipantsUpdate"](_0x4fcb33, [_0x1142ba], _0x7698ca["JVcls"]), await _0x282de8["sendMessage"](_0x4fcb33, {
          'text': _0x7698ca["GiHPq"](_0x7698ca["FcMlh"](_0x7698ca["uxxbc"], _0x2318aa), _0x7698ca["aYnLB"]),
          'mentions': [_0x1142ba]
        });
      } catch (_0x500221) {}
      return;
    }
  } catch (_0x18219e) {}
};
