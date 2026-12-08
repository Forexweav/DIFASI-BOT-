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
    parseEnforcerArgs
  } = require("../functions/enforce"),
  processedMessages = new Set();
module["exports"] = async _0x177718 => {
  const _0xd965f1 = {
      'CeYCG': function (_0x3a76aa, _0x5e35c3) {
        return _0x3a76aa(_0x5e35c3);
      },
      'YOpjY': "\u274C This command can only be used in groups!",
      'CMLOP': function (_0x17281c, _0x4f3af9) {
        return _0x17281c(_0x4f3af9);
      },
      'KdVrI': "\u274C Only sudo/owner can use this command!",
      'eOWAP': function (_0x22960e, _0x25fbc6, _0xe5fc85) {
        return _0x22960e(_0x25fbc6, _0xe5fc85);
      },
      'Urekl': function (_0x5690eb, _0x165393) {
        return _0x5690eb(_0x165393);
      },
      'cALTU': "\u274C *I need to be an admin first!*",
      'whWyH': function (_0x42b1e3, _0x16eda0) {
        return _0x42b1e3(_0x16eda0);
      },
      'yRljF': function (_0xb939da, _0x4cf0b2, _0x4302b8, _0x5e58de) {
        return _0xb939da(_0x4cf0b2, _0x4302b8, _0x5e58de);
      },
      'AFFOW': "antigroupmention",
      'NnGtw': function (_0x5d23c4, _0x5010f1) {
        return _0x5d23c4(_0x5010f1);
      },
      'HrivG': function (_0x3c3307, _0x4e8bb6) {
        return _0x3c3307 + _0x4e8bb6;
      },
      'jtloI': function (_0x4d7bec, _0x4ceff8) {
        return _0x4d7bec + _0x4ceff8;
      },
      'wJebK': function (_0x2458ff, _0x4689f5) {
        return _0x2458ff + _0x4689f5;
      },
      'XhcKx': function (_0x811f4c, _0x3bd663) {
        return _0x811f4c + _0x3bd663;
      },
      'HLUfn': function (_0x4d71aa, _0x3cd282) {
        return _0x4d71aa + _0x3cd282;
      },
      'MTPGS': function (_0x36fac0, _0x31cdfd) {
        return _0x36fac0 + _0x31cdfd;
      },
      'KVgyo': function (_0xb29579, _0x7c4872) {
        return _0xb29579 + _0x7c4872;
      },
      'WrGtm': function (_0x38932a, _0x4ce5bd) {
        return _0x38932a + _0x4ce5bd;
      },
      'kTBdb': function (_0x38466a, _0x52982f) {
        return _0x38466a + _0x52982f;
      },
      'klyBn': function (_0x214a44, _0x996bbb) {
        return _0x214a44 + _0x996bbb;
      },
      'DlozD': function (_0x2e88fc, _0xb0943) {
        return _0x2e88fc + _0xb0943;
      },
      'kSWdL': "\uD83D\uDCE2 *ANTI GROUP MENTION*\n\n",
      'ZmZNt': "*Actions:*\n",
      'AvQQx': "\u2022 `warn`   \u2014 Warn user (3 warnings = kick)\n",
      'GoZxx': "\u2022 `remove` \u2014 Kick + send message\n",
      'zVugd': "\u2022 `kick`   \u2014 Kick silently (no message) \uD83D\uDDFF\n",
      'ilIgG': "\u2022 `delete` \u2014 Just delete message\n\n",
      'VbGCP': "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n",
      'ijWBZ': "\uD83D\uDCCD *Status:* ",
      'rymJP': "\u2705 ON",
      'xxOOy': "\u274C OFF",
      'jHowg': "\u2699\uFE0F *Action:* `",
      'zrMih': "warn",
      'ISiUz': "`\n\n",
      'XrPoX': "_Example: .antigroupmention kick | .antigroupmention off_",
      'wWZCO': function (_0x5e61cb, _0x5903af, _0x1cc533) {
        return _0x5e61cb(_0x5903af, _0x1cc533);
      },
      'qYhPS': function (_0x3d3bac, _0x17a199) {
        return _0x3d3bac + _0x17a199;
      },
      'UpYoB': "\u2705 *ENABLED*\n\u2699\uFE0F Action: *",
      'XkXMf': "\u274C *DISABLED*"
    },
    {
      reply: _0x4be231,
      sock: _0x2d3e4e,
      jid: _0x515276,
      fromGroup: _0x14a7d4,
      args: _0x46bc48,
      isSudo: _0x2062d7
    } = _0x177718;
  if (!_0x14a7d4) return _0xd965f1["CeYCG"](_0x4be231, _0xd965f1["YOpjY"]);
  if (!_0x2062d7) return _0xd965f1["CMLOP"](_0x4be231, _0xd965f1["KdVrI"]);
  const _0x4a24b4 = await _0xd965f1["eOWAP"](isBotAdmin, _0x2d3e4e, _0x515276);
  if (!_0x4a24b4) return _0xd965f1["Urekl"](_0x4be231, _0xd965f1["cALTU"]);
  const _0x3e6a7f = _0xd965f1["whWyH"](getGroupSettings, _0x515276),
    _0x39fd5e = _0xd965f1["yRljF"](parseEnforcerArgs, _0x46bc48, _0x3e6a7f, _0xd965f1["AFFOW"]);
  if (_0x39fd5e["error"]) return _0xd965f1["NnGtw"](_0x4be231, _0xd965f1["HrivG"](_0xd965f1["HrivG"](_0xd965f1["HrivG"](_0xd965f1["HrivG"](_0xd965f1["jtloI"](_0xd965f1["wJebK"](_0xd965f1["XhcKx"](_0xd965f1["HLUfn"](_0xd965f1["MTPGS"](_0xd965f1["KVgyo"](_0xd965f1["WrGtm"](_0xd965f1["jtloI"](_0xd965f1["kTBdb"](_0xd965f1["klyBn"](_0xd965f1["DlozD"](_0xd965f1["kSWdL"], _0x39fd5e["replyText"]), '\x0a\x0a'), _0xd965f1["ZmZNt"]), _0xd965f1["AvQQx"]), _0xd965f1["GoZxx"]), _0xd965f1["zVugd"]), _0xd965f1["ilIgG"]), _0xd965f1["VbGCP"]), _0xd965f1["ijWBZ"]), _0x3e6a7f["antigroupmention"] ? _0xd965f1["rymJP"] : _0xd965f1["xxOOy"]), '\x0a'), _0xd965f1["jHowg"]), _0x3e6a7f["antigroupmentionAction"] || _0xd965f1["zrMih"]), _0xd965f1["ISiUz"]), _0xd965f1["XrPoX"]));
  _0xd965f1["wWZCO"](saveGroupSettings, _0x515276, {
    'antigroupmention': _0x39fd5e["enabled"],
    'antigroupmentionAction': _0x39fd5e["action"]
  }), await _0xd965f1["CeYCG"](_0x4be231, _0xd965f1["XhcKx"](_0xd965f1["kSWdL"], _0x39fd5e["enabled"] ? _0xd965f1["qYhPS"](_0xd965f1["HrivG"](_0xd965f1["UpYoB"], _0x39fd5e["action"]["toUpperCase"]()), '*') : _0xd965f1["XkXMf"]));
};
const resolveSender = async (_0x3ca453, _0x1cb2e5, _0x59e260) => {
    const _0x1ddd87 = {
      'YgJYH': "@lid"
    };
    if (!_0x1cb2e5?.["endsWith"](_0x1ddd87["YgJYH"])) return _0x1cb2e5;
    try {
      const _0x5e90d7 = await _0x3ca453["groupMetadata"](_0x59e260),
        _0x476f33 = _0x5e90d7["participants"]["find"](_0x5da442 => _0x5da442["lid"] === _0x1cb2e5 || _0x5da442['id'] === _0x1cb2e5);
      return _0x476f33?.['id'] || _0x1cb2e5;
    } catch (_0x1a94ad) {
      return _0x1cb2e5;
    }
  },
  detectGroupMention = _0x444b3f => {
    const _0x277838 = {
      'OBmov': function (_0x4fe8a8, _0x253c2a) {
        return _0x4fe8a8 > _0x253c2a;
      },
      'ZpNFC': function (_0x33c189, _0x2c48b8) {
        return _0x33c189 === _0x2c48b8;
      },
      'obmxY': "status@broadcast",
      'VnupL': "statusjidlist",
      'UqVbY': "statusmentionmessage"
    };
    try {
      const _0x3ed58c = _0x444b3f?.["message"];
      if (!_0x3ed58c) return ![];
      if (_0x3ed58c["statusMentionMessage"]) return !![];
      const _0x3cf27b = _0x3ed58c["extendedTextMessage"]?.["contextInfo"] || _0x3ed58c["imageMessage"]?.["contextInfo"] || _0x3ed58c["videoMessage"]?.["contextInfo"] || _0x3ed58c["documentMessage"]?.["contextInfo"] || _0x3ed58c["audioMessage"]?.["contextInfo"] || _0x3ed58c["stickerMessage"]?.["contextInfo"] || _0x3ed58c["reactionMessage"]?.["contextInfo"] || _0x3ed58c["buttonsMessage"]?.["contextInfo"] || _0x3ed58c["listMessage"]?.["contextInfo"];
      if (_0x277838["OBmov"](_0x3cf27b?.["statusJidList"]?.["length"], 0)) return !![];
      const _0x496c32 = _0x3ed58c["viewOnceMessage"]?.["message"] || _0x3ed58c["viewOnceMessageV2"]?.["message"] || _0x3ed58c["viewOnceMessageV2Extension"]?.["message"];
      if (_0x496c32) {
        const _0x7276aa = _0x496c32["imageMessage"]?.["contextInfo"] || _0x496c32["videoMessage"]?.["contextInfo"] || _0x496c32["extendedTextMessage"]?.["contextInfo"];
        if (_0x277838["OBmov"](_0x7276aa?.["statusJidList"]?.["length"], 0)) return !![];
        if (_0x7276aa?.["statusMentionMessage"]) return !![];
        if (_0x496c32["statusMentionMessage"]) return !![];
      }
      const _0x60b844 = _0x3ed58c["extendedTextMessage"]?.["contextInfo"];
      if (_0x277838["ZpNFC"](_0x60b844?.["remoteJid"], _0x277838["obmxY"])) return !![];
      if (_0x3cf27b?.["forwardedNewsletterMessageInfo"]?.["newsletterJid"] || _0x60b844?.["forwardedNewsletterMessageInfo"]?.["newsletterJid"]) return !![];
      const _0x216961 = JSON["stringify"](_0x3ed58c)["toLowerCase"]();
      if (_0x216961["includes"](_0x277838["VnupL"]) || _0x216961["includes"](_0x277838["UqVbY"]) || _0x216961["includes"](_0x277838["obmxY"])) return !![];
      return ![];
    } catch (_0x336ba8) {
      return ![];
    }
  },
  isForwardedOrReplied = _0x34b213 => {
    const _0x34d880 = {
      'HbkOc': function (_0x33880b, _0x3e8e5d) {
        return _0x33880b > _0x3e8e5d;
      }
    };
    try {
      const _0x3532eb = _0x34b213?.["message"];
      if (!_0x3532eb) return ![];
      const _0x1e42ef = _0x3532eb["extendedTextMessage"]?.["contextInfo"] || _0x3532eb["imageMessage"]?.["contextInfo"] || _0x3532eb["videoMessage"]?.["contextInfo"] || _0x3532eb["documentMessage"]?.["contextInfo"] || _0x3532eb["audioMessage"]?.["contextInfo"];
      if (_0x1e42ef?.["stanzaId"] && _0x1e42ef?.["participant"]) return !![];
      if (_0x1e42ef?.["isForwarded"] && _0x34d880["HbkOc"](_0x1e42ef?.["forwardingScore"], 0)) return !![];
      return ![];
    } catch (_0x134dc4) {
      return ![];
    }
  },
  deleteMessage = async (_0x34d229, _0x470102, _0x3241ee, _0x432aab) => {
    try {
      if (!_0x3241ee?.["key"]?.['id'] || !_0x470102) return ![];
      return await _0x34d229["sendMessage"](_0x470102, {
        'delete': {
          'remoteJid': _0x470102,
          'fromMe': ![],
          'id': _0x3241ee["key"]['id'],
          'participant': _0x432aab
        }
      }), !![];
    } catch (_0x1d0ced) {
      return ![];
    }
  },
  kickUser = async (_0x3498b9, _0x3af4c9, _0x3a3306) => {
    const _0x18dfec = {
      'MDhOy': function (_0x64ba8d, _0x293339) {
        return _0x64ba8d || _0x293339;
      },
      'ivWJt': "remove"
    };
    try {
      if (_0x18dfec["MDhOy"](!_0x3a3306, !_0x3af4c9)) return ![];
      return await _0x3498b9["groupParticipantsUpdate"](_0x3af4c9, [_0x3a3306], _0x18dfec["ivWJt"]), !![];
    } catch (_0x2c6a56) {
      return ![];
    }
  },
  sendPunishmentMessage = async (_0x1b9c20, _0x449fc9, _0x1ba674, _0x518eb6) => {
    const _0x3299bd = {
      'tkkkm': function (_0x13bb50, _0x23866a) {
        return _0x13bb50 !== _0x23866a;
      },
      'nFIFH': "string",
      'ClAtC': function (_0x18ce90, _0x3f58d9) {
        return _0x18ce90 === _0x3f58d9;
      },
      'Arikk': function (_0x5eee2d, _0x4bf215) {
        return _0x5eee2d || _0x4bf215;
      }
    };
    try {
      if (!_0x1ba674 || _0x3299bd["tkkkm"](typeof _0x1ba674, _0x3299bd["nFIFH"]) || _0x3299bd["ClAtC"](_0x1ba674["trim"](), '')) return ![];
      if (_0x3299bd["Arikk"](!_0x449fc9, !_0x518eb6)) return ![];
      return await _0x1b9c20["sendMessage"](_0x449fc9, {
        'text': _0x1ba674,
        'mentions': [_0x518eb6]
      }), !![];
    } catch (_0x98b4d) {
      return ![];
    }
  };
module["exports"]["enforceCard"] = async (_0x25ee99, _0x456631, _0x55d1de) => {
  const _0x3e2eaa = {
    'lFBjO': function (_0x5e3d05, _0x2bfbae) {
      return _0x5e3d05(_0x2bfbae);
    },
    'IcIgC': function (_0x598c40, _0x187643, _0x122a8f) {
      return _0x598c40(_0x187643, _0x122a8f);
    },
    'LYedx': function (_0x46ed8e, _0x1ace79, _0x24cd72, _0x21164e) {
      return _0x46ed8e(_0x1ace79, _0x24cd72, _0x21164e);
    },
    'AQQNL': function (_0xa61c2f, _0x2e30d1, _0x41018c) {
      return _0xa61c2f(_0x2e30d1, _0x41018c);
    },
    'DdnsA': function (_0xb18eb5, _0x54dfe5, _0x7cb021, _0x5d2594) {
      return _0xb18eb5(_0x54dfe5, _0x7cb021, _0x5d2594);
    },
    'cfKeG': function (_0x54ce40, _0x43108f, _0x226bdc, _0x3ea566, _0x47e726) {
      return _0x54ce40(_0x43108f, _0x226bdc, _0x3ea566, _0x47e726);
    },
    'fVvHr': "warn",
    'uzstE': function (_0x1b26cd, _0x143a78) {
      return _0x1b26cd(_0x143a78);
    },
    'LpWyC': "@lid",
    'fhYnW': function (_0x12c18b, _0x39afd3) {
      return _0x12c18b + _0x39afd3;
    },
    'CHezi': "@s.whatsapp.net",
    'zdPGj': function (_0xbdf82d, _0x2d9cc3) {
      return _0xbdf82d === _0x2d9cc3;
    },
    'caRKe': "delete",
    'MHBbq': "kick",
    'YsAmC': function (_0x43fff5, _0x4a622e) {
      return _0x43fff5 === _0x4a622e;
    },
    'ddSDD': "remove",
    'Hynbg': function (_0x29d341, _0x4774af, _0x14a9cd, _0xd1e063, _0x126516) {
      return _0x29d341(_0x4774af, _0x14a9cd, _0xd1e063, _0x126516);
    },
    'fdgvz': function (_0x3839d2, _0x53e3c8, _0x15dae8, _0x422983) {
      return _0x3839d2(_0x53e3c8, _0x15dae8, _0x422983);
    },
    'bWEZO': "antigroupmention",
    'aiQdO': function (_0x30eb5d, _0x2798eb) {
      return _0x30eb5d >= _0x2798eb;
    },
    'YROvB': function (_0x33f95c, _0x2d535f, _0x5862c1, _0x315750) {
      return _0x33f95c(_0x2d535f, _0x5862c1, _0x315750);
    },
    'hehEC': function (_0x5cdd9a, _0x499f75) {
      return _0x5cdd9a + _0x499f75;
    },
    'gLGgZ': "\n\n\uD83D\uDEA8 One more = removal!"
  };
  try {
    const _0x3717e4 = _0x3e2eaa["lFBjO"](getGroupSettings, _0x55d1de);
    if (!_0x3717e4["antigroupmention"]) return;
    if (!_0x3e2eaa["lFBjO"](detectGroupMention, _0x456631)) return;
    if (_0x3e2eaa["lFBjO"](isForwardedOrReplied, _0x456631)) return;
    const _0xea093 = _0x456631["key"]?.['id'];
    if (!_0xea093 || processedMessages["has"](_0xea093)) return;
    processedMessages["add"](_0xea093), _0x3e2eaa["IcIgC"](setTimeout, () => processedMessages["delete"](_0xea093), 60000);
    const _0xf72630 = _0x456631["key"]["participant"] || _0x456631["key"]["remoteJid"];
    if (!_0xf72630) return;
    const _0x50c175 = await _0x3e2eaa["LYedx"](resolveSender, _0x25ee99, _0xf72630, _0x55d1de),
      _0x54f375 = await _0x3e2eaa["AQQNL"](isBotAdmin, _0x25ee99, _0x55d1de);
    if (!_0x54f375) return;
    const _0x667d7a = await _0x3e2eaa["DdnsA"](isSenderAdmin, _0x25ee99, _0x55d1de, _0x50c175);
    if (_0x667d7a) return;
    const _0xf53fe7 = await _0x3e2eaa["cfKeG"](deleteMessage, _0x25ee99, _0x55d1de, _0x456631, _0xf72630);
    if (!_0xf53fe7) return;
    await new Promise(_0x16424f => setTimeout(_0x16424f, 600));
    const _0x218853 = _0x3717e4["antigroupmentionAction"] || _0x3e2eaa["fVvHr"],
      _0x3eff4b = _0x3e2eaa["uzstE"](jidToNum, _0x50c175),
      _0x3574e3 = _0x50c175["endsWith"](_0x3e2eaa["LpWyC"]) ? _0x50c175 : _0x3e2eaa["fhYnW"](_0x3eff4b, _0x3e2eaa["CHezi"]);
    if (_0x3e2eaa["zdPGj"](_0x218853, _0x3e2eaa["caRKe"])) return;
    if (_0x3e2eaa["zdPGj"](_0x218853, _0x3e2eaa["MHBbq"])) {
      await _0x3e2eaa["DdnsA"](kickUser, _0x25ee99, _0x55d1de, _0x3574e3);
      return;
    }
    if (_0x3e2eaa["YsAmC"](_0x218853, _0x3e2eaa["ddSDD"])) {
      const _0x3fadcc = await _0x3e2eaa["LYedx"](kickUser, _0x25ee99, _0x55d1de, _0x3574e3);
      if (_0x3fadcc) {
        const _0x45c8b5 = _0x3e2eaa["fhYnW"]("\uD83D\uDEAB @" + _0x3eff4b + " has been removed!\n", "Reason: Mentioned this group in status.");
        await _0x3e2eaa["Hynbg"](sendPunishmentMessage, _0x25ee99, _0x55d1de, _0x45c8b5, _0x3574e3);
      }
      return;
    }
    if (_0x3e2eaa["zdPGj"](_0x218853, _0x3e2eaa["fVvHr"])) {
      const _0x574a03 = _0x3e2eaa["fdgvz"](addWarn, _0x55d1de, _0x3eff4b, _0x3e2eaa["bWEZO"]);
      if (_0x3e2eaa["aiQdO"](_0x574a03, 3)) {
        _0x3e2eaa["AQQNL"](resetWarns, _0x55d1de, _0x3eff4b);
        const _0x5520f0 = await _0x3e2eaa["YROvB"](kickUser, _0x25ee99, _0x55d1de, _0x3574e3);
        if (_0x5520f0) {
          const _0x5bd70b = _0x3e2eaa["fhYnW"]("\uD83D\uDEA8 @" + _0x3eff4b + " removed after 3 warnings!\n", "Group status mentions are not allowed.");
          await _0x3e2eaa["cfKeG"](sendPunishmentMessage, _0x25ee99, _0x55d1de, _0x5bd70b, _0x3574e3);
        }
      } else {
        const _0x33b401 = _0x3e2eaa["fhYnW"](_0x3e2eaa["hehEC"]("\u26A0\uFE0F *Warning " + _0x574a03 + "/3* \u2014 @" + _0x3eff4b + '\x0a', "Do not mention this group in your status!"), _0x3e2eaa["YsAmC"](_0x574a03, 2) ? _0x3e2eaa["gLGgZ"] : '');
        await _0x3e2eaa["Hynbg"](sendPunishmentMessage, _0x25ee99, _0x55d1de, _0x33b401, _0x3574e3);
      }
    }
  } catch (_0x5f3d83) {}
};
