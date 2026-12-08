const config = require("../config"),
  defaults = require("../defaults"),
  tog = _0x58f1d0 => _0x58f1d0 ? "\u2705 ON" : "\u274C OFF",
  scopeDisplay = _0x3cafae => {
    const _0x22768c = {
        'XdKbC': "0|3|1|4|2",
        'CKGjt': function (_0x10b66a, _0x504da6) {
          return _0x10b66a === _0x504da6;
        },
        'lJfOw': "off",
        'OxYeK': "\u274C OFF",
        'qSckX': "groups",
        'axavw': "\uD83D\uDC65 GROUPS",
        'cnpdc': function (_0x5a710f, _0x10ac71) {
          return _0x5a710f(_0x10ac71);
        },
        'AnxpC': function (_0x4fd727, _0x37b4db) {
          return _0x4fd727 === _0x37b4db;
        },
        'OvcRw': function (_0x270d69, _0x30b6b7) {
          return _0x270d69 === _0x30b6b7;
        },
        'LccBp': "all",
        'jIZgA': "\u2705 ALL",
        'ODTgJ': function (_0x3a2de, _0x11f0c5) {
          return _0x3a2de === _0x11f0c5;
        },
        'neOoF': "dms",
        'zbCFO': "\uD83D\uDCAC DMS"
      },
      _0x6c3428 = _0x22768c["XdKbC"]["split"]('|');
    let _0x57286e = 0;
    while (!![]) {
      switch (_0x6c3428[_0x57286e++]) {
        case '0':
          if (!_0x3cafae || _0x22768c["CKGjt"](_0x3cafae, _0x22768c["lJfOw"]) || _0x22768c["CKGjt"](_0x3cafae, ![])) return _0x22768c["OxYeK"];
          continue;
        case '1':
          if (_0x22768c["CKGjt"](_0x3cafae, _0x22768c["qSckX"])) return _0x22768c["axavw"];
          continue;
        case '2':
          return _0x22768c["cnpdc"](String, _0x3cafae)["toUpperCase"]();
        case '3':
          if (_0x22768c["AnxpC"](_0x3cafae, !![]) || _0x22768c["OvcRw"](_0x3cafae, _0x22768c["LccBp"])) return _0x22768c["jIZgA"];
          continue;
        case '4':
          if (_0x22768c["ODTgJ"](_0x3cafae, _0x22768c["neOoF"])) return _0x22768c["zbCFO"];
          continue;
      }
      break;
    }
  },
  presenceMode = () => {
    const _0x5db71a = {
        'Qbubt': "off",
        'CiSlZ': function (_0x1dfce4, _0x440555) {
          return _0x1dfce4 !== _0x440555;
        },
        'Ezwtn': function (_0xd4154d, _0x4572c1) {
          return _0xd4154d + _0x4572c1;
        },
        'mjGKU': "\uD83D\uDD00 RecordType \u2014 ",
        'znNqq': function (_0x8cbb35, _0x1d91dc) {
          return _0x8cbb35(_0x1d91dc);
        },
        'uOqGa': "\uD83C\uDF99\uFE0F Record \u2014 ",
        'IEuHD': function (_0x4621b2, _0x1fca9d) {
          return _0x4621b2(_0x1fca9d);
        },
        'vzuAj': function (_0x404e25, _0x272b02) {
          return _0x404e25 !== _0x272b02;
        },
        'UurVF': function (_0x2415fe, _0x561801) {
          return _0x2415fe !== _0x561801;
        },
        'yTkZh': "\u2328\uFE0F Type \u2014 ",
        'vTbST': function (_0x14c681, _0x14a891) {
          return _0x14c681(_0x14a891);
        },
        'adiHb': "\u274C OFF"
      },
      _0x38671 = config["autoRecordType"] ?? defaults["autoRecordType"] ?? _0x5db71a["Qbubt"],
      _0x2a4fb9 = config["autoRecord"] ?? defaults["autoRecord"] ?? _0x5db71a["Qbubt"],
      _0x131bba = config["autoType"] ?? defaults["autoType"] ?? _0x5db71a["Qbubt"];
    if (_0x38671 && _0x5db71a["CiSlZ"](_0x38671, _0x5db71a["Qbubt"]) && _0x5db71a["CiSlZ"](_0x38671, ![])) return _0x5db71a["Ezwtn"](_0x5db71a["mjGKU"], _0x5db71a["znNqq"](scopeDisplay, _0x38671));
    if (_0x2a4fb9 && _0x5db71a["CiSlZ"](_0x2a4fb9, _0x5db71a["Qbubt"]) && _0x5db71a["CiSlZ"](_0x2a4fb9, ![])) return _0x5db71a["Ezwtn"](_0x5db71a["uOqGa"], _0x5db71a["IEuHD"](scopeDisplay, _0x2a4fb9));
    if (_0x131bba && _0x5db71a["vzuAj"](_0x131bba, _0x5db71a["Qbubt"]) && _0x5db71a["UurVF"](_0x131bba, ![])) return _0x5db71a["Ezwtn"](_0x5db71a["yTkZh"], _0x5db71a["vTbST"](scopeDisplay, _0x131bba));
    return _0x5db71a["adiHb"];
  };
module["exports"] = async _0x488d89 => {
  const _0x35c2f9 = {
      'vNHJJ': "off",
      'akdvt': function (_0x401604, _0x6d8d47) {
        return _0x401604(_0x6d8d47);
      },
      'xgSaV': function (_0x4739fc, _0x123277) {
        return _0x4739fc + _0x123277;
      },
      'Osujn': function (_0x281932, _0x2b702e) {
        return _0x281932 + _0x2b702e;
      },
      'WLLhN': function (_0x43bbc3, _0x29ca5e) {
        return _0x43bbc3 + _0x29ca5e;
      },
      'kEVwB': function (_0x4e1ef0, _0x854bb8) {
        return _0x4e1ef0 + _0x854bb8;
      },
      'xNkRs': function (_0x98ce17, _0x279c96) {
        return _0x98ce17 + _0x279c96;
      },
      'MYNVY': function (_0x3e3f95, _0x1eb78e) {
        return _0x3e3f95 + _0x1eb78e;
      },
      'mMeeM': function (_0xe6cfe7, _0x174ecf) {
        return _0xe6cfe7 + _0x174ecf;
      },
      'fEzle': function (_0x3db0bd, _0x5ec741) {
        return _0x3db0bd + _0x5ec741;
      },
      'yoOVe': function (_0x197353, _0x297951) {
        return _0x197353 + _0x297951;
      },
      'StBXe': function (_0x536a82, _0xff436) {
        return _0x536a82 + _0xff436;
      },
      'gCkpr': function (_0x58c643, _0x137596) {
        return _0x58c643 + _0x137596;
      },
      'ekDIj': function (_0x4e6cc7, _0x4c6e5b) {
        return _0x4e6cc7 + _0x4c6e5b;
      },
      'LpOlP': function (_0x59e333, _0x47a6e9) {
        return _0x59e333 + _0x47a6e9;
      },
      'ygKyM': function (_0x5ec0e7, _0x291f46) {
        return _0x5ec0e7 + _0x291f46;
      },
      'fAVhl': function (_0x13b28f, _0x4ec14d) {
        return _0x13b28f + _0x4ec14d;
      },
      'bOcRH': function (_0x35d60e, _0x4c1db6) {
        return _0x35d60e + _0x4c1db6;
      },
      'rooxH': function (_0x3fdf6a, _0x1eaaf8) {
        return _0x3fdf6a + _0x1eaaf8;
      },
      'JgxGL': function (_0x372819, _0x245280) {
        return _0x372819 + _0x245280;
      },
      'dopfX': function (_0x5010a6, _0x52d9f5) {
        return _0x5010a6 + _0x52d9f5;
      },
      'FHCtw': function (_0x11d849, _0x485612) {
        return _0x11d849 + _0x485612;
      },
      'neoqS': function (_0x26c2bd, _0x4c75d3) {
        return _0x26c2bd + _0x4c75d3;
      },
      'CvgJi': function (_0xe18645, _0x544a94) {
        return _0xe18645 + _0x544a94;
      },
      'zyIhL': function (_0x29dfb9, _0x4bbef0) {
        return _0x29dfb9 + _0x4bbef0;
      },
      'dRRun': function (_0x63a3cd, _0x373e9b) {
        return _0x63a3cd + _0x373e9b;
      },
      'hSaKx': function (_0x3fec19, _0x335ac3) {
        return _0x3fec19 + _0x335ac3;
      },
      'pbAUE': function (_0x320a5e, _0x4498c6) {
        return _0x320a5e + _0x4498c6;
      },
      'XLWxp': function (_0x4e4024, _0x56fc84) {
        return _0x4e4024 + _0x56fc84;
      },
      'uFAGR': "\u2699\uFE0F *BOT STATUS*\n",
      'gzWNh': "\uD83E\uDD16 *Name:* ",
      'ffDpT': "\uD83D\uDCE1 *Mode:* ",
      'gBwrS': "\uD83D\uDD11 *Prefix:* ",
      'rCnas': "\uD83C\uDF10 *Online:* ",
      'zFexn': "\u2705 Always Online",
      'dCfun': "\u23F1\uFE0F Real Last Seen",
      'DqYSx': "\uD83D\uDCD6 *Auto Read:*        ",
      'VxUNs': "\u2764\uFE0F *Auto React:*       ",
      'lOfPj': "\uD83C\uDFA8 *React Custom:*     ",
      'zJbIG': "\uD83C\uDFAD *Presence Flex:*    ",
      'QsRNe': function (_0xa936dc) {
        return _0xa936dc();
      },
      'OktCg': "\uD83D\uDC41\uFE0F *View Status:*      ",
      'gjdSp': function (_0x351f70, _0x31daec) {
        return _0x351f70(_0x31daec);
      },
      'ECYme': "\u2764\uFE0F *React Status:*     ",
      'gESxk': function (_0x4d4c7f, _0x2adf82) {
        return _0x4d4c7f(_0x2adf82);
      },
      'QxwvZ': "\uD83D\uDCBE *Save Status:*      ",
      'PPxjO': function (_0x513e32, _0x34b6bb) {
        return _0x513e32 === _0x34b6bb;
      },
      'evmZH': "\u274C OFF",
      'ITvZE': function (_0x4e1456, _0xcbc8d0) {
        return _0x4e1456 + _0xcbc8d0;
      },
      'CGDjH': "\uD83E\uDD16 *Chatbot:*          ",
      'BLtLg': function (_0xf7bfda, _0x41cebb) {
        return _0xf7bfda(_0x41cebb);
      },
      'MMbie': "\uD83D\uDCF5 *Anti Call:*        ",
      'DjWHV': "\uD83D\uDEE1\uFE0F *Privacy*\n",
      'zzcCR': "\u2022 Anti Delete:         ",
      'xbfpR': function (_0x3f970a, _0x7e64f1) {
        return _0x3f970a(_0x7e64f1);
      },
      'fXhtK': "\u2022 Anti Delete Status:  ",
      'EpLDm': "\u2022 Anti Edit:           ",
      'anZSz': "\uD83D\uDE00 *Status Emojis:* "
    },
    {
      reply: _0x113823
    } = _0x488d89,
    _0x46ba77 = config["prefix"] || defaults["prefix"],
    _0x1fcc71 = config["botName"] || defaults["botName"],
    _0x1b4dbc = config["autoReactCustom"] ?? defaults["autoReactCustom"] ?? [],
    _0x1aa991 = config["autoSaveStatus"] ?? defaults["autoSaveStatus"] ?? _0x35c2f9["vNHJJ"];
  await _0x35c2f9["akdvt"](_0x113823, _0x35c2f9["xgSaV"](_0x35c2f9["Osujn"](_0x35c2f9["xgSaV"](_0x35c2f9["WLLhN"](_0x35c2f9["kEVwB"](_0x35c2f9["xNkRs"](_0x35c2f9["WLLhN"](_0x35c2f9["kEVwB"](_0x35c2f9["Osujn"](_0x35c2f9["MYNVY"](_0x35c2f9["MYNVY"](_0x35c2f9["MYNVY"](_0x35c2f9["mMeeM"](_0x35c2f9["Osujn"](_0x35c2f9["fEzle"](_0x35c2f9["mMeeM"](_0x35c2f9["fEzle"](_0x35c2f9["yoOVe"](_0x35c2f9["WLLhN"](_0x35c2f9["yoOVe"](_0x35c2f9["mMeeM"](_0x35c2f9["StBXe"](_0x35c2f9["gCkpr"](_0x35c2f9["Osujn"](_0x35c2f9["gCkpr"](_0x35c2f9["Osujn"](_0x35c2f9["xNkRs"](_0x35c2f9["ekDIj"](_0x35c2f9["fEzle"](_0x35c2f9["LpOlP"](_0x35c2f9["ygKyM"](_0x35c2f9["fAVhl"](_0x35c2f9["fEzle"](_0x35c2f9["LpOlP"](_0x35c2f9["kEVwB"](_0x35c2f9["kEVwB"](_0x35c2f9["gCkpr"](_0x35c2f9["bOcRH"](_0x35c2f9["rooxH"](_0x35c2f9["JgxGL"](_0x35c2f9["dopfX"](_0x35c2f9["FHCtw"](_0x35c2f9["gCkpr"](_0x35c2f9["neoqS"](_0x35c2f9["CvgJi"](_0x35c2f9["zyIhL"](_0x35c2f9["dRRun"](_0x35c2f9["hSaKx"](_0x35c2f9["pbAUE"](_0x35c2f9["fEzle"](_0x35c2f9["XLWxp"](_0x35c2f9["uFAGR"], _0x35c2f9["gzWNh"]), _0x1fcc71), '\x0a'), _0x35c2f9["ffDpT"]), (config["mode"] || defaults["mode"])["toUpperCase"]()), '\x0a'), _0x35c2f9["gBwrS"]), _0x46ba77), '\x0a'), _0x35c2f9["rCnas"]), config["alwaysOnline"] ?? defaults["alwaysOnline"] ? _0x35c2f9["zFexn"] : _0x35c2f9["dCfun"]), '\x0a'), _0x35c2f9["DqYSx"]), _0x35c2f9["akdvt"](scopeDisplay, config["autoRead"] ?? defaults["autoRead"])), '\x0a'), _0x35c2f9["VxUNs"]), _0x35c2f9["akdvt"](scopeDisplay, config["autoReact"] ?? defaults["autoReact"])), '\x0a'), _0x1b4dbc["length"] ? _0x35c2f9["gCkpr"](_0x35c2f9["gCkpr"](_0x35c2f9["lOfPj"], _0x1b4dbc["join"]('\x20')), '\x0a') : ''), _0x35c2f9["zJbIG"]), _0x35c2f9["QsRNe"](presenceMode)), '\x0a'), _0x35c2f9["OktCg"]), _0x35c2f9["gjdSp"](tog, config["autoViewStatus"] ?? defaults["autoViewStatus"])), '\x0a'), _0x35c2f9["ECYme"]), _0x35c2f9["gESxk"](tog, config["autoReactStatus"] ?? defaults["autoReactStatus"])), '\x0a'), _0x35c2f9["QxwvZ"]), _0x35c2f9["PPxjO"](_0x1aa991, _0x35c2f9["vNHJJ"]) ? _0x35c2f9["evmZH"] : _0x35c2f9["ITvZE"]('✅\x20', _0x1aa991["toUpperCase"]())), '\x0a'), _0x35c2f9["CGDjH"]), _0x35c2f9["BLtLg"](tog, config["chatbot"] ?? defaults["chatbot"])), '\x0a'), _0x35c2f9["MMbie"]), _0x35c2f9["gESxk"](tog, config["anticall"] ?? defaults["anticall"])), '\x0a'), _0x35c2f9["DjWHV"]), _0x35c2f9["zzcCR"]), _0x35c2f9["xbfpR"](tog, config["antidelete"] ?? defaults["antidelete"])), '\x0a'), _0x35c2f9["fXhtK"]), _0x35c2f9["akdvt"](tog, config["antideleteStatus"] ?? defaults["antideleteStatus"])), '\x0a'), _0x35c2f9["EpLDm"]), _0x35c2f9["xbfpR"](tog, config["antiedit"] ?? defaults["antiedit"])), '\x0a'), _0x35c2f9["anZSz"]), (config["statusEmojis"] || defaults["statusEmojis"])["join"]('\x20')), '\x0a'), ''));
};
