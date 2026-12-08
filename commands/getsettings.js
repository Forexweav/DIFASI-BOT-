const config = require("../config"),
  defaults = require("../defaults"),
  {
    getGroupSettings,
    isBotAdmin
  } = require("../lib/utils"),
  tog = _0x2ca70d => {
    const _0x30b6c9 = {
      'uLuAF': function (_0x76a94d, _0x1cfcb1) {
        return _0x76a94d === _0x1cfcb1;
      },
      'zzwLE': function (_0x1600fb, _0x4109b3) {
        return _0x1600fb === _0x4109b3;
      },
      'kkaAh': "true",
      'dFAZj': function (_0x1a93a8, _0xf5e387) {
        return _0x1a93a8 === _0xf5e387;
      },
      'MRPcf': "\u2705 ON",
      'bzWOa': function (_0x1ee42b, _0x4e33e3) {
        return _0x1ee42b === _0x4e33e3;
      },
      'oGgbT': "off",
      'AERIO': "false",
      'uwKbI': function (_0xe300eb, _0x205d53) {
        return _0xe300eb == _0x205d53;
      },
      'yxhzL': "\u274C OFF",
      'mvvqL': function (_0x157735, _0x1f7df3) {
        return _0x157735(_0x1f7df3);
      }
    };
    if (_0x30b6c9["uLuAF"](_0x2ca70d, 'on') || _0x30b6c9["zzwLE"](_0x2ca70d, _0x30b6c9["kkaAh"]) || _0x30b6c9["dFAZj"](_0x2ca70d, !![])) return _0x30b6c9["MRPcf"];
    if (_0x30b6c9["bzWOa"](_0x2ca70d, _0x30b6c9["oGgbT"]) || _0x30b6c9["zzwLE"](_0x2ca70d, _0x30b6c9["AERIO"]) || _0x30b6c9["uLuAF"](_0x2ca70d, ![]) || _0x30b6c9["uwKbI"](_0x2ca70d, null)) return _0x30b6c9["yxhzL"];
    return _0x30b6c9["mvvqL"](String, _0x2ca70d)["toUpperCase"]();
  },
  scopeDisplay = _0xb63e94 => {
    const _0x3c46ef = {
        'FyNnT': "5|0|7|2|1|3|8|6|9|4",
        'fApAC': function (_0x5836d8, _0x2eb7b1) {
          return _0x5836d8 === _0x2eb7b1;
        },
        'aTiJe': "all",
        'htRkp': "\u2705 ALL",
        'QOFJa': "contacts",
        'JRszu': "\uD83D\uDCC7 CONTACTS",
        'CbmLK': function (_0x3751c1, _0x1f844b) {
          return _0x3751c1 === _0x1f844b;
        },
        'dXmMo': "dms",
        'fuGoB': "\uD83D\uDCAC DMS",
        'wwGSU': "numbers",
        'BOxHA': "\uD83D\uDD22 NUMBERS",
        'aHoCJ': function (_0xcf6d38, _0x5a860e) {
          return _0xcf6d38(_0x5a860e);
        },
        'kkEdy': "off",
        'GApAn': function (_0x52baf0, _0x1f4ccd) {
          return _0x52baf0 === _0x1f4ccd;
        },
        'PdeIQ': "\u274C OFF",
        'iqqhS': function (_0x7b6066, _0x2dbb55) {
          return _0x7b6066 === _0x2dbb55;
        },
        'NkYPE': "chat",
        'QWYkv': "\uD83D\uDCAC CHAT",
        'xRxZv': "groups",
        'RmSSl': "\uD83D\uDC65 GROUPS",
        'XLUqZ': function (_0x577934, _0x1cfe77) {
          return _0x577934 === _0x1cfe77;
        },
        'FYFAi': "group",
        'KYFec': "\uD83D\uDC65 GROUP",
        'VANal': function (_0x931372, _0x3e9c4c) {
          return _0x931372 === _0x3e9c4c;
        },
        'tIxZV': "private",
        'sSAbl': "\uD83D\uDD12 PRIVATE"
      },
      _0x45680e = _0x3c46ef["FyNnT"]["split"]('|');
    let _0x244401 = 0;
    while (!![]) {
      switch (_0x45680e[_0x244401++]) {
        case '0':
          if (_0x3c46ef["fApAC"](_0xb63e94, !![]) || _0x3c46ef["fApAC"](_0xb63e94, _0x3c46ef["aTiJe"])) return _0x3c46ef["htRkp"];
          continue;
        case '1':
          if (_0x3c46ef["fApAC"](_0xb63e94, _0x3c46ef["QOFJa"])) return _0x3c46ef["JRszu"];
          continue;
        case '2':
          if (_0x3c46ef["CbmLK"](_0xb63e94, _0x3c46ef["dXmMo"])) return _0x3c46ef["fuGoB"];
          continue;
        case '3':
          if (_0x3c46ef["fApAC"](_0xb63e94, _0x3c46ef["wwGSU"])) return _0x3c46ef["BOxHA"];
          continue;
        case '4':
          return _0x3c46ef["aHoCJ"](String, _0xb63e94)["toUpperCase"]();
        case '5':
          if (!_0xb63e94 || _0x3c46ef["fApAC"](_0xb63e94, _0x3c46ef["kkEdy"]) || _0x3c46ef["GApAn"](_0xb63e94, ![])) return _0x3c46ef["PdeIQ"];
          continue;
        case '6':
          if (_0x3c46ef["iqqhS"](_0xb63e94, _0x3c46ef["NkYPE"])) return _0x3c46ef["QWYkv"];
          continue;
        case '7':
          if (_0x3c46ef["GApAn"](_0xb63e94, _0x3c46ef["xRxZv"])) return _0x3c46ef["RmSSl"];
          continue;
        case '8':
          if (_0x3c46ef["XLUqZ"](_0xb63e94, _0x3c46ef["FYFAi"])) return _0x3c46ef["KYFec"];
          continue;
        case '9':
          if (_0x3c46ef["VANal"](_0xb63e94, _0x3c46ef["tIxZV"])) return _0x3c46ef["sSAbl"];
          continue;
      }
      break;
    }
  },
  presenceMode = () => {
    const _0x4c9cdb = {
        'XXuce': "off",
        'FPODc': function (_0x1322f7, _0x229d69) {
          return _0x1322f7 !== _0x229d69;
        },
        'pjyMZ': function (_0x4697cb, _0x59392f) {
          return _0x4697cb !== _0x59392f;
        },
        'KAcXP': function (_0x5d7a00, _0x40fb38) {
          return _0x5d7a00 + _0x40fb38;
        },
        'qRymi': "\uD83D\uDD00 RecordType \u2014 ",
        'pfMiu': function (_0x3cc32d, _0x3603c1) {
          return _0x3cc32d(_0x3603c1);
        },
        'rVvvI': function (_0x5743dd, _0xc02d7c) {
          return _0x5743dd !== _0xc02d7c;
        },
        'gFNZo': function (_0x19dd7a, _0x5c21d2) {
          return _0x19dd7a + _0x5c21d2;
        },
        'Gyzlk': "\uD83C\uDF99\uFE0F Record \u2014 ",
        'tCDjJ': function (_0x1cab0a, _0x357854) {
          return _0x1cab0a !== _0x357854;
        },
        'SapxU': "\u2328\uFE0F Type \u2014 ",
        'UzxWM': "\u274C OFF"
      },
      _0x1b1d0b = config["autoRecordType"] ?? defaults["autoRecordType"] ?? _0x4c9cdb["XXuce"],
      _0x725320 = config["autoRecord"] ?? defaults["autoRecord"] ?? _0x4c9cdb["XXuce"],
      _0x4a3396 = config["autoType"] ?? defaults["autoType"] ?? _0x4c9cdb["XXuce"];
    if (_0x1b1d0b && _0x4c9cdb["FPODc"](_0x1b1d0b, _0x4c9cdb["XXuce"]) && _0x4c9cdb["pjyMZ"](_0x1b1d0b, ![])) return _0x4c9cdb["KAcXP"](_0x4c9cdb["qRymi"], _0x4c9cdb["pfMiu"](scopeDisplay, _0x1b1d0b));
    if (_0x725320 && _0x4c9cdb["pjyMZ"](_0x725320, _0x4c9cdb["XXuce"]) && _0x4c9cdb["rVvvI"](_0x725320, ![])) return _0x4c9cdb["gFNZo"](_0x4c9cdb["Gyzlk"], _0x4c9cdb["pfMiu"](scopeDisplay, _0x725320));
    if (_0x4a3396 && _0x4c9cdb["pjyMZ"](_0x4a3396, _0x4c9cdb["XXuce"]) && _0x4c9cdb["tCDjJ"](_0x4a3396, ![])) return _0x4c9cdb["gFNZo"](_0x4c9cdb["SapxU"], _0x4c9cdb["pfMiu"](scopeDisplay, _0x4a3396));
    return _0x4c9cdb["UzxWM"];
  };
module["exports"] = async _0x38bb01 => {
  const _0x43f699 = {
      'MQouO': function (_0x375a5e, _0xb47cc7) {
        return _0x375a5e(_0xb47cc7);
      },
      'XxzqF': "\u274C Only sudo/owner can use this command!",
      'hbGVo': "unknown",
      'ysrGY': "off",
      'QJhPU': "Africa/Nairobi",
      'EShMx': function (_0x25f17a, _0x52ebdc) {
        return _0x25f17a === _0x52ebdc;
      },
      'dYhSj': "Not a group",
      'FcjHM': function (_0x167698, _0x994023, _0x39e001) {
        return _0x167698(_0x994023, _0x39e001);
      },
      'ipEMJ': "\u2705 Admin",
      'ceOxd': "\u274C Not Admin",
      'qOamZ': "_Use inside a group to see group settings_",
      'LRnfm': function (_0x128cc2, _0x198dd3) {
        return _0x128cc2(_0x198dd3);
      },
      'jQabB': "Anti Link",
      'hmABI': "antilink",
      'dVHDn': "Anti Spam",
      'zUXaf': "antispam",
      'IzYRS': "Anti Sticker",
      'JFvRU': "antisticker",
      'FzYap': "Anti Photo",
      'NrPbF': "antiphoto",
      'SMhKd': "Anti Video",
      'Nrhmz': "antivideo",
      'RqUQj': "Anti Document",
      'ubqgs': "antidocument",
      'rZoDB': "Anti Location",
      'RiciN': "antilocation",
      'bgizz': "Anti VoiceNote",
      'YIQYI': "antivn",
      'KGJcI': "Anti GIF",
      'iRIBd': "antigif",
      'UwCmQ': "Anti Word",
      'TMmGw': "antiword",
      'NWYQY': "Anti Media",
      'fofKX': "antimedia",
      'PIrgI': "Anti Badword",
      'bzevs': "antibadword",
      'feLJF': "Anti Tag Admin",
      'ayLkz': "antitagadmin",
      'hGOez': "Anti Group Link",
      'partc': "antilinkgc",
      'xwvoe': "Anti Forward",
      'IXfJR': "antiforward",
      'bcMZf': "Anti Contact",
      'tpdtb': "anticontact",
      'NaRSj': "Anti Channel",
      'YIiOu': "antichannel",
      'owHVf': "Anti Tag Member",
      'VDGLj': "antitagmem",
      'LnLUx': "Anti GroupStatus",
      'vnAWS': "antigroupstatus",
      'uGhqY': "Anti GroupMention",
      'ltUan': "antigroupmention",
      'nyesD': "Welcome",
      'pesnY': "welcome",
      'Snfvl': "Goodbye",
      'snPte': "goodbye",
      'muyQn': function (_0x48d62e, _0x386740) {
        return _0x48d62e + _0x386740;
      },
      'AUdxR': "Action",
      'WFPCP': function (_0x28ea7f, _0x75baa) {
        return _0x28ea7f + _0x75baa;
      },
      'IPSlt': "_No enforcers active in this group_",
      'Xtlpn': function (_0x3f4dc2, _0x2e1fc7) {
        return _0x3f4dc2(_0x2e1fc7);
      },
      'iGIAB': function (_0x512e86, _0x39045f) {
        return _0x512e86 + _0x39045f;
      },
      'WDfPR': function (_0x192982, _0x3eaf7a) {
        return _0x192982 + _0x3eaf7a;
      },
      'ZmfZT': function (_0x733503, _0x1bfc71) {
        return _0x733503 + _0x1bfc71;
      },
      'qdIBB': function (_0x4ffd2d, _0x26c81e) {
        return _0x4ffd2d + _0x26c81e;
      },
      'IoTFu': function (_0x47d075, _0x5160c0) {
        return _0x47d075 + _0x5160c0;
      },
      'bedAM': function (_0x3d7d41, _0x3bf1aa) {
        return _0x3d7d41 + _0x3bf1aa;
      },
      'bzSGm': function (_0xd8db81, _0x4ba35d) {
        return _0xd8db81 + _0x4ba35d;
      },
      'XrSeV': function (_0x7c6f79, _0x2d4132) {
        return _0x7c6f79 + _0x2d4132;
      },
      'GtxmQ': function (_0x4435d6, _0x574772) {
        return _0x4435d6 + _0x574772;
      },
      'wOTlI': function (_0x28dca3, _0x5012b7) {
        return _0x28dca3 + _0x5012b7;
      },
      'pCFPZ': function (_0x3f4b25, _0x2157bb) {
        return _0x3f4b25 + _0x2157bb;
      },
      'QPqIg': function (_0x5177d1, _0x35cd2e) {
        return _0x5177d1 + _0x35cd2e;
      },
      'RerGk': function (_0x193e05, _0x4913fc) {
        return _0x193e05 + _0x4913fc;
      },
      'UaUzs': function (_0x4c444f, _0x1c02e8) {
        return _0x4c444f + _0x1c02e8;
      },
      'fSQuA': function (_0x188f7c, _0x1a4582) {
        return _0x188f7c + _0x1a4582;
      },
      'euiUW': function (_0x581022, _0xc38ce3) {
        return _0x581022 + _0xc38ce3;
      },
      'OdqBi': function (_0x3dbf1e, _0x4ff2eb) {
        return _0x3dbf1e + _0x4ff2eb;
      },
      'HeHDS': function (_0x389c01, _0x56a1bd) {
        return _0x389c01 + _0x56a1bd;
      },
      'xncbH': function (_0x21dc93, _0x511285) {
        return _0x21dc93 + _0x511285;
      },
      'uZwma': function (_0x51cdfd, _0x453d29) {
        return _0x51cdfd + _0x453d29;
      },
      'XcrLk': function (_0x5f36a9, _0x3d1580) {
        return _0x5f36a9 + _0x3d1580;
      },
      'Alwjc': function (_0x3e4b73, _0x37db11) {
        return _0x3e4b73 + _0x37db11;
      },
      'jrpro': function (_0x408f49, _0x2bbf80) {
        return _0x408f49 + _0x2bbf80;
      },
      'tztPL': function (_0x58118a, _0x19d2eb) {
        return _0x58118a + _0x19d2eb;
      },
      'WoujE': function (_0x264aa6, _0x500362) {
        return _0x264aa6 + _0x500362;
      },
      'mIJkP': function (_0x3c54a1, _0x107f8a) {
        return _0x3c54a1 + _0x107f8a;
      },
      'MvYJj': function (_0x2a6bfc, _0x3fe689) {
        return _0x2a6bfc + _0x3fe689;
      },
      'EzRCv': function (_0x5a0205, _0x1070d8) {
        return _0x5a0205 + _0x1070d8;
      },
      'oOpTp': function (_0x574713, _0x5ae73a) {
        return _0x574713 + _0x5ae73a;
      },
      'bdoSv': function (_0x59ec38, _0x284dd2) {
        return _0x59ec38 + _0x284dd2;
      },
      'ilVpD': function (_0x5f21a6, _0x201df8) {
        return _0x5f21a6 + _0x201df8;
      },
      'brOpT': function (_0xe702c1, _0x55964f) {
        return _0xe702c1 + _0x55964f;
      },
      'GUtuH': "\u2699\uFE0F *GET SETTINGS*\n\n",
      'CSSgD': "\uD83E\uDD16 *Bot:* ",
      'ZpqTk': "\uD83D\uDD11 *Prefix:* ",
      'FECdM': "\uD83D\uDC51 *Owner:* +",
      'AFdrH': "\uD83D\uDCE1 *Mode:* ",
      'gNHPH': "\uD83C\uDF10 *Online:* ",
      'tKEBY': "\u2705 Always Online",
      'nEzFH': "\u23F1\uFE0F Real Last Seen",
      'ApfXB': "\uD83D\uDD50 *Timezone:* ",
      'qpKMa': "\uD83D\uDCD6 *Auto Read:*       ",
      'iUPvT': "\u2764\uFE0F *Auto React:*      ",
      'PLjDr': function (_0x10109f, _0x170426) {
        return _0x10109f(_0x170426);
      },
      'WvXhj': function (_0x2ddcd5, _0x3ff18a) {
        return _0x2ddcd5 + _0x3ff18a;
      },
      'wWPXo': "\uD83C\uDFA8 *React Custom:*    ",
      'YrEdu': "\uD83C\uDFAD *Presence Flex:*   ",
      'dcdOn': function (_0x2b70ac) {
        return _0x2b70ac();
      },
      'cjKjn': "\uD83D\uDC41\uFE0F *View Status:*     ",
      'UEnrk': "\u2764\uFE0F *React Status:*    ",
      'Opguo': "\uD83D\uDCBE *Save Status:*     ",
      'PUCgg': function (_0x26c9f4, _0x3a4bfd) {
        return _0x26c9f4(_0x3a4bfd);
      },
      'kXltQ': "\uD83E\uDD16 *Chatbot:*         ",
      'SLDar': function (_0x300910, _0x4d4dfb) {
        return _0x300910(_0x4d4dfb);
      },
      'EOTOl': "\uD83D\uDCF5 *Anti Call:*       ",
      'vbLgn': "\uD83D\uDEE1\uFE0F *Privacy*\n",
      'MgTHe': "\u2022 Anti Delete:        ",
      'BZDmg': "\u2022 Anti Delete Status: ",
      'BRFXu': "\u2022 Anti Edit:          ",
      'OdOtw': "\u2022 Anti ViewOnce:      ",
      'QzvCQ': "\u2699\uFE0F *Group Events:*    ",
      'YvRem': function (_0x3ae1f5, _0x3d797e) {
        return _0x3ae1f5(_0x3d797e);
      },
      'vMPnC': "\uD83D\uDEE1\uFE0F *Bot Admin (here):* ",
      'VZDrK': "\uD83C\uDFD8\uFE0F *Active Group Enforcers:*\n",
      'SCQBi': "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_"
    },
    {
      reply: _0x3d85ed,
      sock: _0x18e042,
      jid: _0x311c18,
      fromGroup: _0x3b9dc4,
      isSudo: _0x45d56a
    } = _0x38bb01;
  if (!_0x45d56a) return _0x43f699["MQouO"](_0x3d85ed, _0x43f699["XxzqF"]);
  const _0x56058a = config["prefix"] || defaults["prefix"],
    _0x3d58d6 = config["botName"] || defaults["botName"],
    _0x26614c = config["ownerNumber"] || defaults["ownerNumber"] || _0x43f699["hbGVo"],
    _0x5e34a4 = config["autoReactCustom"] ?? defaults["autoReactCustom"] ?? [],
    _0x1bb5fc = config["autoSaveStatus"] ?? defaults["autoSaveStatus"] ?? _0x43f699["ysrGY"],
    _0x32b9dd = config["defaultTimezone"] ?? defaults["defaultTimezone"] ?? _0x43f699["QJhPU"],
    _0x253042 = config["antiViewOnce"] ?? defaults["antiViewOnce"] ?? _0x43f699["ysrGY"],
    _0x4a4f97 = config["groupevents"] ?? defaults["groupevents"] ?? 'on',
    _0x91974a = config["anticall"] ?? defaults["anticall"] ?? {},
    _0x5f2449 = _0x43f699["EShMx"](_0x91974a["enabled"], !![]);
  let _0x212117 = _0x43f699["dYhSj"];
  if (_0x3b9dc4) try {
    _0x212117 = (await _0x43f699["FcjHM"](isBotAdmin, _0x18e042, _0x311c18)) ? _0x43f699["ipEMJ"] : _0x43f699["ceOxd"];
  } catch (_0x1f8e8d) {
    _0x212117 = _0x43f699["ceOxd"];
  }
  let _0x255a66 = _0x43f699["qOamZ"];
  if (_0x3b9dc4) {
    const _0x39de57 = _0x43f699["LRnfm"](getGroupSettings, _0x311c18) || {},
      _0x4433db = [{
        'name': _0x43f699["jQabB"],
        'key': _0x43f699["hmABI"]
      }, {
        'name': _0x43f699["dVHDn"],
        'key': _0x43f699["zUXaf"]
      }, {
        'name': _0x43f699["IzYRS"],
        'key': _0x43f699["JFvRU"]
      }, {
        'name': _0x43f699["FzYap"],
        'key': _0x43f699["NrPbF"]
      }, {
        'name': _0x43f699["SMhKd"],
        'key': _0x43f699["Nrhmz"]
      }, {
        'name': _0x43f699["RqUQj"],
        'key': _0x43f699["ubqgs"]
      }, {
        'name': _0x43f699["rZoDB"],
        'key': _0x43f699["RiciN"]
      }, {
        'name': _0x43f699["bgizz"],
        'key': _0x43f699["YIQYI"]
      }, {
        'name': _0x43f699["KGJcI"],
        'key': _0x43f699["iRIBd"]
      }, {
        'name': _0x43f699["UwCmQ"],
        'key': _0x43f699["TMmGw"]
      }, {
        'name': _0x43f699["NWYQY"],
        'key': _0x43f699["fofKX"]
      }, {
        'name': _0x43f699["PIrgI"],
        'key': _0x43f699["bzevs"]
      }, {
        'name': _0x43f699["feLJF"],
        'key': _0x43f699["ayLkz"]
      }, {
        'name': _0x43f699["hGOez"],
        'key': _0x43f699["partc"]
      }, {
        'name': _0x43f699["xwvoe"],
        'key': _0x43f699["IXfJR"]
      }, {
        'name': _0x43f699["bcMZf"],
        'key': _0x43f699["tpdtb"]
      }, {
        'name': _0x43f699["NaRSj"],
        'key': _0x43f699["YIiOu"]
      }, {
        'name': _0x43f699["owHVf"],
        'key': _0x43f699["VDGLj"]
      }, {
        'name': _0x43f699["LnLUx"],
        'key': _0x43f699["vnAWS"]
      }, {
        'name': _0x43f699["uGhqY"],
        'key': _0x43f699["ltUan"]
      }, {
        'name': _0x43f699["nyesD"],
        'key': _0x43f699["pesnY"]
      }, {
        'name': _0x43f699["Snfvl"],
        'key': _0x43f699["snPte"]
      }],
      _0x49ba99 = [];
    for (const _0x32f54f of _0x4433db) {
      const _0x2ab91f = _0x39de57[_0x32f54f["key"]];
      if (_0x2ab91f) {
        const _0x5f5d40 = _0x39de57[_0x43f699["muyQn"](_0x32f54f["key"], _0x43f699["AUdxR"])],
          _0x51f062 = _0x5f5d40 ? " \u2014 " + _0x5f5d40["toUpperCase"]() : '';
        _0x49ba99["push"](_0x43f699["WFPCP"](('•\x20' + _0x32f54f["name"] + ':')["padEnd"](22), "\u2705 ON" + _0x51f062));
      }
    }
    _0x255a66 = _0x49ba99["length"] ? _0x49ba99["join"]('\x0a') : _0x43f699["IPSlt"];
  }
  await _0x43f699["Xtlpn"](_0x3d85ed, _0x43f699["WFPCP"](_0x43f699["WFPCP"](_0x43f699["iGIAB"](_0x43f699["WFPCP"](_0x43f699["WFPCP"](_0x43f699["muyQn"](_0x43f699["WDfPR"](_0x43f699["WDfPR"](_0x43f699["ZmfZT"](_0x43f699["qdIBB"](_0x43f699["IoTFu"](_0x43f699["bedAM"](_0x43f699["bzSGm"](_0x43f699["XrSeV"](_0x43f699["IoTFu"](_0x43f699["ZmfZT"](_0x43f699["iGIAB"](_0x43f699["GtxmQ"](_0x43f699["wOTlI"](_0x43f699["pCFPZ"](_0x43f699["GtxmQ"](_0x43f699["qdIBB"](_0x43f699["QPqIg"](_0x43f699["RerGk"](_0x43f699["UaUzs"](_0x43f699["QPqIg"](_0x43f699["WDfPR"](_0x43f699["fSQuA"](_0x43f699["euiUW"](_0x43f699["fSQuA"](_0x43f699["OdqBi"](_0x43f699["IoTFu"](_0x43f699["fSQuA"](_0x43f699["WFPCP"](_0x43f699["bzSGm"](_0x43f699["HeHDS"](_0x43f699["OdqBi"](_0x43f699["xncbH"](_0x43f699["xncbH"](_0x43f699["uZwma"](_0x43f699["GtxmQ"](_0x43f699["XcrLk"](_0x43f699["Alwjc"](_0x43f699["wOTlI"](_0x43f699["ZmfZT"](_0x43f699["GtxmQ"](_0x43f699["RerGk"](_0x43f699["fSQuA"](_0x43f699["jrpro"](_0x43f699["ZmfZT"](_0x43f699["tztPL"](_0x43f699["WoujE"](_0x43f699["mIJkP"](_0x43f699["euiUW"](_0x43f699["WFPCP"](_0x43f699["qdIBB"](_0x43f699["euiUW"](_0x43f699["MvYJj"](_0x43f699["EzRCv"](_0x43f699["fSQuA"](_0x43f699["WoujE"](_0x43f699["oOpTp"](_0x43f699["bdoSv"](_0x43f699["ilVpD"](_0x43f699["brOpT"](_0x43f699["ilVpD"](_0x43f699["iGIAB"](_0x43f699["MvYJj"](_0x43f699["GUtuH"], _0x43f699["CSSgD"]), _0x3d58d6), '\x0a'), _0x43f699["ZpqTk"]), _0x56058a), '\x0a'), _0x43f699["FECdM"]), _0x26614c), '\x0a'), _0x43f699["AFdrH"]), (config["mode"] || defaults["mode"])["toUpperCase"]()), '\x0a'), _0x43f699["gNHPH"]), config["alwaysOnline"] ?? defaults["alwaysOnline"] ? _0x43f699["tKEBY"] : _0x43f699["nEzFH"]), '\x0a'), _0x43f699["ApfXB"]), _0x32b9dd), '\x0a\x0a'), _0x43f699["qpKMa"]), _0x43f699["LRnfm"](scopeDisplay, config["autoRead"] ?? defaults["autoRead"])), '\x0a'), _0x43f699["iUPvT"]), _0x43f699["PLjDr"](scopeDisplay, config["autoReact"] ?? defaults["autoReact"])), '\x0a'), _0x5e34a4["length"] ? _0x43f699["ilVpD"](_0x43f699["WvXhj"](_0x43f699["wWPXo"], _0x5e34a4["join"]('\x20')), '\x0a') : ''), _0x43f699["YrEdu"]), _0x43f699["dcdOn"](presenceMode)), '\x0a'), _0x43f699["cjKjn"]), _0x43f699["MQouO"](tog, config["autoViewStatus"] ?? defaults["autoViewStatus"])), '\x0a'), _0x43f699["UEnrk"]), _0x43f699["PLjDr"](tog, config["autoReactStatus"] ?? defaults["autoReactStatus"])), '\x0a'), _0x43f699["Opguo"]), _0x43f699["PUCgg"](scopeDisplay, _0x1bb5fc)), '\x0a'), _0x43f699["kXltQ"]), _0x43f699["SLDar"](tog, config["chatbot"] ?? defaults["chatbot"])), '\x20('), (config["chatbotMode"] || defaults["chatbotMode"] || _0x43f699["ysrGY"])["toUpperCase"]()), ')\x0a'), _0x43f699["EOTOl"]), _0x43f699["PLjDr"](tog, _0x5f2449)), '\x0a\x0a'), _0x43f699["vbLgn"]), _0x43f699["MgTHe"]), _0x43f699["SLDar"](scopeDisplay, config["antidelete"] ?? defaults["antidelete"])), '\x0a'), _0x43f699["BZDmg"]), _0x43f699["PLjDr"](tog, config["antideleteStatus"] ?? defaults["antideleteStatus"])), '\x0a'), _0x43f699["BRFXu"]), _0x43f699["MQouO"](tog, config["antiedit"] ?? defaults["antiedit"])), '\x0a'), _0x43f699["OdOtw"]), _0x43f699["PLjDr"](scopeDisplay, _0x253042)), '\x0a\x0a'), _0x43f699["QzvCQ"]), _0x43f699["YvRem"](tog, _0x4a4f97)), '\x0a'), _0x43f699["vMPnC"]), _0x212117), '\x0a\x0a'), _0x43f699["VZDrK"]), _0x255a66), '\x0a\x0a'), _0x43f699["SCQBi"]));
};
