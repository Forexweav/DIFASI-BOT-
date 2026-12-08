'use strict';

const {
    getGroupSettings,
    saveGroupSettings,
    addWarn,
    resetWarns,
    jidToNum,
    isBotAdmin,
    isSenderAdmin
  } = require("../lib/utils"),
  {
    generateWAMessageFromContent,
    proto
  } = require("@whiskeysockets/baileys"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  processedMessages = new Set();
module["exports"] = async _0x1d87ef => {
  const _0x16c0c8 = {
      'tBUmJ': function (_0x4b496, _0x17565b) {
        return _0x4b496(_0x17565b);
      },
      'Ajfob': "\u274C This command can only be used in groups!",
      'sCgsc': "\u274C Only sudo/owner can use this command!",
      'mVbST': function (_0x34fa8d, _0x5a9dd2, _0x1a8ec1) {
        return _0x34fa8d(_0x5a9dd2, _0x1a8ec1);
      },
      'KwRhS': function (_0x130012, _0x4b0257) {
        return _0x130012(_0x4b0257);
      },
      'wrems': "\u274C *I need to be an admin first!*",
      'fGyvp': function (_0x417e01, _0x44bcfd, _0x23e291, _0xbbeaf1) {
        return _0x417e01(_0x44bcfd, _0x23e291, _0xbbeaf1);
      },
      'FPWAU': "antigroupstatus",
      'LKWha': function (_0x3c7612, _0x480af1) {
        return _0x3c7612(_0x480af1);
      },
      'TBIPa': function (_0x2eadc3, _0xdb0d16) {
        return _0x2eadc3 + _0xdb0d16;
      },
      'cdZth': function (_0x3f3b01, _0x40187c) {
        return _0x3f3b01 + _0x40187c;
      },
      'lkzNa': function (_0x1e71cb, _0x231a20) {
        return _0x1e71cb + _0x231a20;
      },
      'cNCNm': function (_0x203987, _0x36ec65) {
        return _0x203987 + _0x36ec65;
      },
      'UyDlz': function (_0x265b92, _0x4eaff9) {
        return _0x265b92 + _0x4eaff9;
      },
      'ysXXq': function (_0x3732d4, _0x54decb) {
        return _0x3732d4 + _0x54decb;
      },
      'KXfdV': function (_0x3dd5f5, _0x2d3735) {
        return _0x3dd5f5 + _0x2d3735;
      },
      'bDrzg': function (_0x170c69, _0x42bc8f) {
        return _0x170c69 + _0x42bc8f;
      },
      'DfviH': function (_0x2788b7, _0x344802) {
        return _0x2788b7 + _0x344802;
      },
      'PhhZC': "\uD83D\uDCE2 *ANTI GROUP STATUS*\n\n",
      'PdvQK': "*Actions:*\n",
      'HNkrS': "\u2022 `warn` \u2014 Warn user (3 warnings = kick)\n",
      'RsGIm': "\u2022 `remove` \u2014 Kick + send message\n",
      'XMFlL': "\u2022 `kick` \u2014 Kick silently (no message) \uD83D\uDDFF\n",
      'ejxiH': "\u2022 `delete` \u2014 Just delete message\n\n",
      'XFcKZ': "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n",
      'VTWSD': "\uD83D\uDCCD *Status:* ",
      'Mcoej': "\u2705 ON",
      'rOfKj': "\u274C OFF",
      'dnTRy': "\u2699\uFE0F *Action:* `",
      'EAXhy': "warn",
      'XOrno': "`\n\n",
      'NzPTn': "_Example: .antigroupstatus kick | .antigroupstatus off_",
      'BDftC': function (_0xf7ae81, _0x297b72) {
        return _0xf7ae81(_0x297b72);
      },
      'kkoeq': function (_0x22061f, _0xb2f531) {
        return _0x22061f + _0xb2f531;
      },
      'SVRJZ': "\u2705 *ENABLED*\n\u2699\uFE0F Action: *",
      'AeHLk': "\u274C *DISABLED*"
    },
    {
      reply: _0x5f1a29,
      sock: _0x550ea3,
      jid: _0x2b758f,
      fromGroup: _0x10b4c3,
      args: _0x3ae62c,
      isSudo: _0x19c556
    } = _0x1d87ef;
  if (!_0x10b4c3) return _0x16c0c8["tBUmJ"](_0x5f1a29, _0x16c0c8["Ajfob"]);
  if (!_0x19c556) return _0x16c0c8["tBUmJ"](_0x5f1a29, _0x16c0c8["sCgsc"]);
  const _0x2b5d00 = await _0x16c0c8["mVbST"](isBotAdmin, _0x550ea3, _0x2b758f);
  if (!_0x2b5d00) return _0x16c0c8["KwRhS"](_0x5f1a29, _0x16c0c8["wrems"]);
  const _0x470f7c = _0x16c0c8["KwRhS"](getGroupSettings, _0x2b758f),
    _0x3d01cf = _0x16c0c8["fGyvp"](parseEnforcerArgs, _0x3ae62c, _0x470f7c, _0x16c0c8["FPWAU"]);
  if (_0x3d01cf["error"]) return _0x16c0c8["LKWha"](_0x5f1a29, _0x16c0c8["TBIPa"](_0x16c0c8["cdZth"](_0x16c0c8["lkzNa"](_0x16c0c8["TBIPa"](_0x16c0c8["TBIPa"](_0x16c0c8["cNCNm"](_0x16c0c8["TBIPa"](_0x16c0c8["UyDlz"](_0x16c0c8["ysXXq"](_0x16c0c8["UyDlz"](_0x16c0c8["TBIPa"](_0x16c0c8["KXfdV"](_0x16c0c8["bDrzg"](_0x16c0c8["DfviH"](_0x16c0c8["ysXXq"](_0x16c0c8["PhhZC"], _0x3d01cf["replyText"]), '\x0a\x0a'), _0x16c0c8["PdvQK"]), _0x16c0c8["HNkrS"]), _0x16c0c8["RsGIm"]), _0x16c0c8["XMFlL"]), _0x16c0c8["ejxiH"]), _0x16c0c8["XFcKZ"]), _0x16c0c8["VTWSD"]), _0x470f7c["antigroupstatus"] ? _0x16c0c8["Mcoej"] : _0x16c0c8["rOfKj"]), '\x0a'), _0x16c0c8["dnTRy"]), _0x470f7c["antigroupstatusAction"] || _0x16c0c8["EAXhy"]), _0x16c0c8["XOrno"]), _0x16c0c8["NzPTn"]));
  _0x16c0c8["mVbST"](saveGroupSettings, _0x2b758f, {
    'antigroupstatus': _0x3d01cf["enabled"],
    'antigroupstatusAction': _0x3d01cf["action"]
  }), await _0x16c0c8["BDftC"](_0x5f1a29, _0x16c0c8["kkoeq"](_0x16c0c8["PhhZC"], _0x3d01cf["enabled"] ? _0x16c0c8["UyDlz"](_0x16c0c8["bDrzg"](_0x16c0c8["SVRJZ"], _0x3d01cf["action"]["toUpperCase"]()), '*') : _0x16c0c8["AeHLk"]));
};
async function revokeGroupStatus(_0x25bd68, _0x525e4e, _0x3c0c78) {
  const _0x74e509 = {
      'VCIkJ': function (_0x34027d, _0x442f3b, _0x2daeaf, _0x4a389c) {
        return _0x34027d(_0x442f3b, _0x2daeaf, _0x4a389c);
      },
      'vhyBy': "meta",
      'mEjOj': "true",
      'CtDkm': "group_status"
    },
    _0x47ffd4 = {
      'remoteJid': _0x525e4e,
      'id': _0x3c0c78["key"]['id'],
      'fromMe': ![],
      'participant': _0x3c0c78["key"]["participant"] || _0x3c0c78["key"]["remoteJid"]
    },
    _0x3d5895 = {
      'protocolMessage': {
        'key': _0x47ffd4,
        'type': proto["Message"]["ProtocolMessage"]["Type"]["REVOKE"]
      }
    },
    _0x5280de = _0x74e509["VCIkJ"](generateWAMessageFromContent, _0x525e4e, _0x3d5895, {
      'userJid': _0x25bd68["user"]?.['id']
    });
  await _0x25bd68["relayMessage"](_0x525e4e, _0x5280de["message"], {
    'messageId': _0x5280de["key"]['id'],
    'additionalAttributes': {
      'edit': '8'
    },
    'additionalNodes': [{
      'tag': _0x74e509["vhyBy"],
      'attrs': {
        'is_group_status': _0x74e509["mEjOj"],
        'origin': _0x74e509["CtDkm"]
      }
    }]
  });
}
module["exports"]["enforce"] = async (_0x49938f, _0x14f6a0, _0x527a1c) => {
  const _0x1e5224 = {
    'YPPDA': "@g.us",
    'ivRZS': function (_0x3808b5, _0x2a2a80) {
      return _0x3808b5(_0x2a2a80);
    },
    'pIoUe': function (_0x1ca82c, _0x13357a, _0x458628) {
      return _0x1ca82c(_0x13357a, _0x458628);
    },
    'KYoRH': function (_0x4e2225, _0x405921, _0x30684e, _0xa3ece1) {
      return _0x4e2225(_0x405921, _0x30684e, _0xa3ece1);
    },
    'qFAVK': function (_0x5691df, _0x2f2003, _0x273961, _0x2f822d) {
      return _0x5691df(_0x2f2003, _0x273961, _0x2f822d);
    },
    'fkyjx': "[ANTIGROUPSTATUS REVOKE ERROR]",
    'PmrBK': "warn",
    'HyFWY': function (_0x25cee3, _0xf893c5) {
      return _0x25cee3(_0xf893c5);
    },
    'EEnGh': "@lid",
    'YFSCK': function (_0x4076f4, _0x20533d) {
      return _0x4076f4 + _0x20533d;
    },
    'tzhXm': "@s.whatsapp.net",
    'TeYDz': function (_0x5c6352, _0x7b8388) {
      return _0x5c6352 === _0x7b8388;
    },
    'zZaew': "delete",
    'IdAHq': "kick",
    'JfInz': "remove",
    'FgxYH': function (_0x5da070, _0x1f614d) {
      return _0x5da070 === _0x1f614d;
    },
    'XmdLo': function (_0x53fe83, _0x317185) {
      return _0x53fe83 === _0x317185;
    },
    'VaBsr': "antigroupstatus",
    'OJYNz': function (_0x366727, _0x5aa997) {
      return _0x366727 >= _0x5aa997;
    },
    'JWsjF': function (_0x156807, _0x2adf99) {
      return _0x156807 + _0x2adf99;
    },
    'RTxUf': "\n\n\uD83D\uDEA8 One more = removal!",
    'XDOHt': "[ANTIGROUPSTATUS ERROR]"
  };
  try {
    if (!_0x527a1c?.["endsWith"](_0x1e5224["YPPDA"])) return;
    const _0x1535b7 = _0x1e5224["ivRZS"](getGroupSettings, _0x527a1c);
    if (!_0x1535b7["antigroupstatus"]) return;
    const _0x3d8b6a = _0x14f6a0["key"]?.['id'];
    if (!_0x3d8b6a || processedMessages["has"](_0x3d8b6a)) return;
    processedMessages["add"](_0x3d8b6a), _0x1e5224["pIoUe"](setTimeout, () => {
      processedMessages["delete"](_0x3d8b6a);
    }, 60000);
    if (!_0x14f6a0["message"]?.["groupStatusMessageV2"]?.["message"]) return;
    const _0x649819 = _0x14f6a0["key"]["participant"] || _0x14f6a0["key"]["remoteJid"];
    if (!_0x649819) return;
    const _0x1a8fdb = await _0x1e5224["pIoUe"](isBotAdmin, _0x49938f, _0x527a1c);
    if (!_0x1a8fdb) return;
    const _0x14ad21 = await _0x1e5224["KYoRH"](isSenderAdmin, _0x49938f, _0x527a1c, _0x649819);
    if (_0x14ad21) return;
    try {
      await _0x1e5224["qFAVK"](revokeGroupStatus, _0x49938f, _0x527a1c, _0x14f6a0);
    } catch (_0x19be4a) {
      console["error"](_0x1e5224["fkyjx"], _0x19be4a);
    }
    const _0x418d08 = _0x1535b7["antigroupstatusAction"] || _0x1e5224["PmrBK"],
      _0x557ff3 = _0x1e5224["HyFWY"](jidToNum, _0x649819),
      _0x129345 = _0x649819["endsWith"](_0x1e5224["EEnGh"]) ? _0x649819 : _0x1e5224["YFSCK"](_0x557ff3, _0x1e5224["tzhXm"]);
    if (_0x1e5224["TeYDz"](_0x418d08, _0x1e5224["zZaew"])) return;
    if (_0x1e5224["TeYDz"](_0x418d08, _0x1e5224["IdAHq"])) {
      await _0x49938f["groupParticipantsUpdate"](_0x527a1c, [_0x129345], _0x1e5224["JfInz"]);
      return;
    }
    if (_0x1e5224["FgxYH"](_0x418d08, _0x1e5224["JfInz"])) {
      await _0x49938f["groupParticipantsUpdate"](_0x527a1c, [_0x129345], _0x1e5224["JfInz"]), await _0x49938f["sendMessage"](_0x527a1c, {
        'text': _0x1e5224["YFSCK"]("\uD83D\uDEAB @" + _0x557ff3 + " has been removed!\n", "Reason: Posted a status in this group."),
        'mentions': [_0x129345]
      });
      return;
    }
    if (_0x1e5224["XmdLo"](_0x418d08, _0x1e5224["PmrBK"])) {
      const _0x4a6dbf = _0x1e5224["qFAVK"](addWarn, _0x527a1c, _0x557ff3, _0x1e5224["VaBsr"]);
      _0x1e5224["OJYNz"](_0x4a6dbf, 3) ? (_0x1e5224["pIoUe"](resetWarns, _0x527a1c, _0x557ff3), await _0x49938f["groupParticipantsUpdate"](_0x527a1c, [_0x129345], _0x1e5224["JfInz"]), await _0x49938f["sendMessage"](_0x527a1c, {
        'text': _0x1e5224["JWsjF"]("\uD83D\uDEA8 @" + _0x557ff3 + " removed after 3 warnings!\n", "Do not post statuses in this group."),
        'mentions': [_0x129345]
      })) : await _0x49938f["sendMessage"](_0x527a1c, {
        'text': _0x1e5224["YFSCK"](_0x1e5224["YFSCK"]("\u26A0\uFE0F *Warning " + _0x4a6dbf + "/3* \u2014 @" + _0x557ff3 + '\x0a', "Posting statuses here is not allowed!"), _0x1e5224["XmdLo"](_0x4a6dbf, 2) ? _0x1e5224["RTxUf"] : ''),
        'mentions': [_0x129345]
      });
    }
  } catch (_0x59d90c) {
    console["error"](_0x1e5224["XDOHt"], _0x59d90c);
  }
};
