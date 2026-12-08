'use strict';

const config = require("../config"),
  defaults = require("../defaults"),
  BOT_TZ = config["timezone"] || config["timeZone"] || defaults["timezone"] || defaults["timeZone"] || "Africa/Nairobi",
  RST = "\x1B[0m";
function rgb(_0x46f14d, _0x41d03e, _0x4c64a7, _0x512b03) {
  return "\x1B[38;2;" + _0x46f14d + ';' + _0x41d03e + ';' + _0x4c64a7 + 'm' + _0x512b03 + RST;
}
function lolcat(_0x21178d, _0x295051 = 0.1, _0xded5f = 0) {
  const _0x398757 = {
    'XgMex': function (_0x41d526, _0x10293d) {
      return _0x41d526 < _0x10293d;
    },
    'HMfyS': function (_0x361d5a, _0x4df287) {
      return _0x361d5a + _0x4df287;
    },
    'sDTkq': function (_0x39685b, _0x5c600a) {
      return _0x39685b * _0x5c600a;
    },
    'kMXqm': function (_0x545112, _0x3f9bae) {
      return _0x545112 * _0x3f9bae;
    },
    'voSmt': function (_0x4b5609, _0x273934) {
      return _0x4b5609 + _0x273934;
    },
    'VoNjn': function (_0x496667, _0x513326) {
      return _0x496667 / _0x513326;
    },
    'vJLKw': function (_0x17db7e, _0x428633) {
      return _0x17db7e * _0x428633;
    },
    'feHRo': function (_0x5ce052, _0x215901) {
      return _0x5ce052 * _0x215901;
    },
    'LDLxU': function (_0x5bccf7, _0x1dd0bd) {
      return _0x5bccf7 / _0x1dd0bd;
    },
    'RKJqg': function (_0x308ed5, _0x4c6013) {
      return _0x308ed5 * _0x4c6013;
    }
  };
  let _0x32e87b = '';
  for (let _0x414ae7 = 0; _0x398757["XgMex"](_0x414ae7, _0x21178d["length"]); _0x414ae7++) {
    const _0x595e36 = Math["floor"](_0x398757["HMfyS"](_0x398757["sDTkq"](Math["sin"](_0x398757["HMfyS"](_0x398757["HMfyS"](_0x398757["kMXqm"](_0x295051, _0x414ae7), _0xded5f), 0)), 127), 128)),
      _0x35a829 = Math["floor"](_0x398757["HMfyS"](_0x398757["kMXqm"](Math["sin"](_0x398757["voSmt"](_0x398757["voSmt"](_0x398757["sDTkq"](_0x295051, _0x414ae7), _0xded5f), _0x398757["VoNjn"](_0x398757["vJLKw"](2, Math['PI']), 3))), 127), 128)),
      _0x402534 = Math["floor"](_0x398757["voSmt"](_0x398757["sDTkq"](Math["sin"](_0x398757["HMfyS"](_0x398757["voSmt"](_0x398757["feHRo"](_0x295051, _0x414ae7), _0xded5f), _0x398757["LDLxU"](_0x398757["RKJqg"](4, Math['PI']), 3))), 127), 128));
    _0x32e87b += "\x1B[38;2;" + _0x595e36 + ';' + _0x35a829 + ';' + _0x402534 + 'm' + _0x21178d[_0x414ae7];
  }
  return _0x398757["HMfyS"](_0x32e87b, RST);
}
function dimRainbow(_0x28b3e0) {
  const _0x21d172 = {
    'EDUTL': function (_0x24d852, _0x27036e) {
      return _0x24d852 < _0x27036e;
    },
    'soRJw': function (_0x112d56, _0x5f2d52) {
      return _0x112d56 + _0x5f2d52;
    },
    'uSIFQ': function (_0x1b4eb2, _0x4666d2) {
      return _0x1b4eb2 * _0x4666d2;
    },
    'qvHCf': function (_0x54c7a2, _0x39b809) {
      return _0x54c7a2 * _0x39b809;
    },
    'ODQCt': function (_0x23957a, _0x19e174) {
      return _0x23957a * _0x19e174;
    },
    'yBwQo': function (_0xd4e311, _0x428b4d) {
      return _0xd4e311 + _0x428b4d;
    },
    'ojzlZ': function (_0x381f6b, _0x26bd7c) {
      return _0x381f6b * _0x26bd7c;
    },
    'fBKCt': function (_0x2c97ef, _0x3a9b93) {
      return _0x2c97ef / _0x3a9b93;
    },
    'xRAgz': function (_0x16b1c0, _0x1342c5) {
      return _0x16b1c0 * _0x1342c5;
    },
    'RequP': function (_0x3f4588, _0x58e970) {
      return _0x3f4588 * _0x58e970;
    },
    'PpyTZ': function (_0x4bf021, _0x36d1b7) {
      return _0x4bf021 + _0x36d1b7;
    },
    'Hmwin': function (_0x23b2fc, _0x4b7141) {
      return _0x23b2fc * _0x4b7141;
    },
    'kvtwn': function (_0x292df0, _0x21b6d7) {
      return _0x292df0 + _0x21b6d7;
    }
  };
  let _0x4bac1c = '';
  for (let _0x21ec61 = 0; _0x21d172["EDUTL"](_0x21ec61, _0x28b3e0["length"]); _0x21ec61++) {
    const _0xc2d18d = Math["floor"](_0x21d172["soRJw"](_0x21d172["uSIFQ"](Math["sin"](_0x21d172["qvHCf"](0.1, _0x21ec61)), 60), 60)),
      _0x257f95 = Math["floor"](_0x21d172["soRJw"](_0x21d172["ODQCt"](Math["sin"](_0x21d172["yBwQo"](_0x21d172["ojzlZ"](0.1, _0x21ec61), _0x21d172["fBKCt"](_0x21d172["xRAgz"](2, Math['PI']), 3))), 60), 60)),
      _0x5dde70 = Math["floor"](_0x21d172["soRJw"](_0x21d172["RequP"](Math["sin"](_0x21d172["PpyTZ"](_0x21d172["xRAgz"](0.1, _0x21ec61), _0x21d172["fBKCt"](_0x21d172["Hmwin"](4, Math['PI']), 3))), 60), 60));
    _0x4bac1c += "\x1B[38;2;" + _0xc2d18d + ';' + _0x257f95 + ';' + _0x5dde70 + 'm' + _0x28b3e0[_0x21ec61];
  }
  return _0x21d172["kvtwn"](_0x4bac1c, RST);
}
const timestamp = () => {
    const _0x401372 = {
      'kSnhq': "en-KE",
      'ycAWt': "numeric",
      'VtkBW': "short",
      'SzotJ': "2-digit"
    };
    try {
      return new Date()["toLocaleString"](_0x401372["kSnhq"], {
        'timeZone': BOT_TZ,
        'hour12': !![],
        'year': _0x401372["ycAWt"],
        'month': _0x401372["VtkBW"],
        'day': _0x401372["SzotJ"],
        'hour': _0x401372["SzotJ"],
        'minute': _0x401372["SzotJ"],
        'second': _0x401372["SzotJ"]
      })["replace"](/,/g, '');
    } catch (_0x3070a5) {
      return new Date()["toISOString"]();
    }
  },
  fullMessageTime = () => {
    const _0x223573 = {
      'zoqDs': "en-US",
      'xzhes': "long",
      'dvFEu': "en-KE",
      'svQyF': "2-digit"
    };
    try {
      const _0x530faa = new Date(),
        _0x109ccd = _0x530faa["toLocaleString"](_0x223573["zoqDs"], {
          'weekday': _0x223573["xzhes"],
          'timeZone': BOT_TZ
        }),
        _0x1a7f97 = _0x530faa["toLocaleTimeString"](_0x223573["dvFEu"], {
          'hour': _0x223573["svQyF"],
          'minute': _0x223573["svQyF"],
          'second': _0x223573["svQyF"],
          'hour12': !![],
          'timeZone': BOT_TZ
        });
      return _0x109ccd + ',\x20' + _0x1a7f97;
    } catch (_0x412926) {
      return new Date()["toLocaleString"]();
    }
  },
  typeEmojis = {
    'text': '📝',
    'photo': '📸',
    'video': '🎥',
    'audio': '🎵',
    'sticker': '🎨',
    'document': '📄',
    'contact': '👤',
    'location': '📍',
    'poll': '📊',
    'reaction': '👍',
    'command': '⚡',
    'unknown': '❓'
  },
  printMessageBox = _0x177447 => {
    const _0x4b70cc = {
        'MWhQL': function (_0x5322bb, _0x9e10d5) {
          return _0x5322bb === _0x9e10d5;
        },
        'bwtKc': "command",
        'SsuyA': "unknown",
        'nMvPv': function (_0xab023d, _0x4e12c6) {
          return _0xab023d + _0x4e12c6;
        },
        'upbBR': function (_0x1dfa92, _0xf4a473, _0x1c295, _0x6e122b) {
          return _0x1dfa92(_0xf4a473, _0x1c295, _0x6e122b);
        },
        'PmXRn': function (_0x2b9d84, _0x3d4397, _0x183a02, _0x53e76c, _0x83ce36) {
          return _0x2b9d84(_0x3d4397, _0x183a02, _0x53e76c, _0x83ce36);
        },
        'uJFck': function (_0x5dfdd5, _0x3232e2, _0x1ac0b1, _0x1e18dc) {
          return _0x5dfdd5(_0x3232e2, _0x1ac0b1, _0x1e18dc);
        },
        'UFVir': ">> Type:      ",
        'BwspB': function (_0x2cf617, _0xab0e33, _0x25bf22, _0x36ec04, _0x537794) {
          return _0x2cf617(_0xab0e33, _0x25bf22, _0x36ec04, _0x537794);
        },
        'gjgdf': function (_0x1f800b, _0x46a4e9) {
          return _0x1f800b + _0x46a4e9;
        },
        'OebwX': ">> Time:      ",
        'kSlNH': function (_0x184726, _0x1e2694, _0xc972b6, _0x2d0f01, _0x372279) {
          return _0x184726(_0x1e2694, _0xc972b6, _0x2d0f01, _0x372279);
        },
        'tgecx': function (_0x324eab) {
          return _0x324eab();
        },
        'zrHHW': function (_0x68844f, _0x182c10) {
          return _0x68844f + _0x182c10;
        },
        'QBSZt': ">> Sender:    ",
        'rNHSm': function (_0x4ff7ee, _0x4d1afe, _0x5d5fc6, _0x4aa277) {
          return _0x4ff7ee(_0x4d1afe, _0x5d5fc6, _0x4aa277);
        },
        'XhmWU': ">> Name:      ",
        'ehdCw': "Unknown",
        'FwFcO': function (_0x34ac33, _0x4442a2) {
          return _0x34ac33 + _0x4442a2;
        },
        'xEJXc': function (_0x20c3a9, _0x45c347, _0x3c13e4, _0x4b3ebe) {
          return _0x20c3a9(_0x45c347, _0x3c13e4, _0x4b3ebe);
        },
        'vwBtX': ">> Chat:      ",
        'lJski': "@g.us",
        'NmlzN': "Group",
        'ZrByf': "N/A",
        'cEVkL': function (_0x2e803b, _0x5c134b) {
          return _0x2e803b > _0x5c134b;
        },
        'cexvj': function (_0x1ff531, _0x2f1d10) {
          return _0x1ff531 + _0x2f1d10;
        },
        'VkYHY': "...",
        'TzwZX': function (_0x117737, _0x424a2a) {
          return _0x117737 + _0x424a2a;
        },
        'aTgTg': ">> Preview:   ",
        'gJepT': function (_0x11f295, _0xde3cad, _0x475c70, _0x491295) {
          return _0x11f295(_0xde3cad, _0x475c70, _0x491295);
        },
        'mxUwa': function (_0x9f34b, _0x16c2f6, _0x4d9ad2, _0x2161f8, _0x351fe9) {
          return _0x9f34b(_0x16c2f6, _0x4d9ad2, _0x2161f8, _0x351fe9);
        },
        'jQWrI': "\u300E \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 \u300F"
      },
      _0x3a92d2 = _0x177447["isCommand"] || _0x4b70cc["MWhQL"](_0x177447["type"], _0x4b70cc["bwtKc"]),
      _0x37e454 = _0x3a92d2 ? _0x4b70cc["bwtKc"] : _0x177447["type"] || _0x4b70cc["SsuyA"],
      _0x2d3633 = typeEmojis[_0x37e454] || '💬';
    console["log"](''), console["log"](_0x4b70cc["nMvPv"](_0x4b70cc["nMvPv"](_0x4b70cc["upbBR"](lolcat, '>>'["repeat"](8), 0.15, 0), _0x4b70cc["PmXRn"](rgb, 255, 215, 0, '『\x20' + _0x2d3633 + " \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 \u300F")), _0x4b70cc["uJFck"](lolcat, '<<'["repeat"](8), 0.15, Math['PI']))), console["log"](_0x4b70cc["nMvPv"](_0x4b70cc["nMvPv"](_0x4b70cc["upbBR"](lolcat, _0x4b70cc["UFVir"], 0.1, 0), _0x4b70cc["PmXRn"](rgb, 0, 191, 255, _0x37e454["toUpperCase"]())), _0x3a92d2 ? _0x4b70cc["BwspB"](rgb, 255, 0, 255, '\x20⚡') : '')), console["log"](_0x4b70cc["gjgdf"](_0x4b70cc["uJFck"](lolcat, _0x4b70cc["OebwX"], 0.1, 0), _0x4b70cc["kSlNH"](rgb, 255, 255, 255, _0x4b70cc["tgecx"](fullMessageTime)))), console["log"](_0x4b70cc["zrHHW"](_0x4b70cc["upbBR"](lolcat, _0x4b70cc["QBSZt"], 0.1, 0), _0x4b70cc["uJFck"](lolcat, _0x177447["sender"] || _0x4b70cc["SsuyA"], 0.1, Math['PI']))), console["log"](_0x4b70cc["zrHHW"](_0x4b70cc["rNHSm"](lolcat, _0x4b70cc["XhmWU"], 0.1, 0), _0x4b70cc["kSlNH"](rgb, 255, 255, 0, _0x177447["name"] || _0x4b70cc["ehdCw"]))), console["log"](_0x4b70cc["FwFcO"](_0x4b70cc["xEJXc"](lolcat, _0x4b70cc["vwBtX"], 0.1, 0), _0x4b70cc["BwspB"](rgb, 0, 191, 255, _0x177447["chatId"]?.["includes"](_0x4b70cc["lJski"]) ? _0x4b70cc["NmlzN"] : 'DM')));
    let _0x6b15d4 = _0x177447["message"] || _0x4b70cc["ZrByf"];
    if (_0x4b70cc["cEVkL"](_0x6b15d4["length"], 100)) _0x6b15d4 = _0x4b70cc["cexvj"](_0x6b15d4["substring"](0, 97), _0x4b70cc["VkYHY"]);
    console["log"](_0x4b70cc["TzwZX"](_0x4b70cc["xEJXc"](lolcat, _0x4b70cc["aTgTg"], 0.1, 0), _0x4b70cc["gJepT"](lolcat, _0x6b15d4, 0.1, Math['PI']))), console["log"](_0x4b70cc["cexvj"](_0x4b70cc["cexvj"](_0x4b70cc["upbBR"](lolcat, '<<'["repeat"](8), 0.15, Math['PI']), _0x4b70cc["mxUwa"](rgb, 0, 255, 170, _0x4b70cc["jQWrI"])), _0x4b70cc["rNHSm"](lolcat, '>>'["repeat"](8), 0.15, 0))), console["log"]('');
  },
  hybridLogger = {
    'info': _0x58e4e8 => {
      const _0x15147b = {
        'LAsUo': function (_0x3d10e1, _0x2e9082) {
          return _0x3d10e1 + _0x2e9082;
        },
        'ZxYLd': function (_0x380839, _0x518efc) {
          return _0x380839(_0x518efc);
        },
        'XEbxE': function (_0x5539c2) {
          return _0x5539c2();
        },
        'fJQEE': function (_0x389568, _0x5a8de5, _0x554237, _0x2d2b42) {
          return _0x389568(_0x5a8de5, _0x554237, _0x2d2b42);
        },
        'SdQTj': " \u2139\uFE0F  INFO "
      };
      console["log"](_0x15147b["LAsUo"](_0x15147b["LAsUo"](_0x15147b["ZxYLd"](dimRainbow, '[' + _0x15147b["XEbxE"](timestamp) + ']'), _0x15147b["fJQEE"](lolcat, _0x15147b["SdQTj"], 0.2, 0)), _0x15147b["fJQEE"](lolcat, _0x58e4e8, 0.1, 2)));
    },
    'success': _0x3b5af7 => {
      const _0x17adf4 = {
        'JUkex': function (_0x136987, _0x27ee99) {
          return _0x136987 + _0x27ee99;
        },
        'nOsAt': function (_0x4288ab, _0x3a2e9e) {
          return _0x4288ab(_0x3a2e9e);
        },
        'lsEMp': function (_0x41a1f1) {
          return _0x41a1f1();
        },
        'Sqwts': function (_0x104348, _0x5ee6ac, _0x12d7ae, _0x2913ce) {
          return _0x104348(_0x5ee6ac, _0x12d7ae, _0x2913ce);
        },
        'JgpJF': " \u2705 SUCCESS ",
        'FruHs': function (_0xaf4626, _0x6b331a, _0x458254, _0x3f9893) {
          return _0xaf4626(_0x6b331a, _0x458254, _0x3f9893);
        }
      };
      console["log"](_0x17adf4["JUkex"](_0x17adf4["JUkex"](_0x17adf4["nOsAt"](dimRainbow, '[' + _0x17adf4["lsEMp"](timestamp) + ']'), _0x17adf4["Sqwts"](lolcat, _0x17adf4["JgpJF"], 0.2, 1)), _0x17adf4["FruHs"](lolcat, _0x3b5af7, 0.1, 3)));
    },
    'warn': _0x3cd4d8 => {
      const _0x35f31f = {
        'OTUJr': function (_0x336ab8, _0x5d9fc6) {
          return _0x336ab8 + _0x5d9fc6;
        },
        'dqiIz': function (_0x36643f, _0x2fef9c) {
          return _0x36643f + _0x2fef9c;
        },
        'ygFkQ': function (_0x3837ff, _0x1440bb) {
          return _0x3837ff(_0x1440bb);
        },
        'qiGcP': function (_0x2f2e56) {
          return _0x2f2e56();
        },
        'Tdogk': function (_0x50bfe1, _0x59dbe5, _0x21c4f9, _0x3ddc76) {
          return _0x50bfe1(_0x59dbe5, _0x21c4f9, _0x3ddc76);
        },
        'POeIk': " \u26A0\uFE0F  WARN "
      };
      console["log"](_0x35f31f["OTUJr"](_0x35f31f["dqiIz"](_0x35f31f["ygFkQ"](dimRainbow, '[' + _0x35f31f["qiGcP"](timestamp) + ']'), _0x35f31f["Tdogk"](lolcat, _0x35f31f["POeIk"], 0.2, 2)), _0x35f31f["Tdogk"](lolcat, _0x3cd4d8, 0.1, 4)));
    },
    'error': _0x510d11 => {
      const _0x2bc7fc = {
        'qjtAp': function (_0x4a08af, _0x59f609) {
          return _0x4a08af + _0x59f609;
        },
        'qKMdF': function (_0x19475f, _0x2f351a) {
          return _0x19475f(_0x2f351a);
        },
        'nsgQh': function (_0x56b75e) {
          return _0x56b75e();
        },
        'XNdPW': function (_0x3b5705, _0x1be989, _0x25bc13, _0x2cd195) {
          return _0x3b5705(_0x1be989, _0x25bc13, _0x2cd195);
        },
        'lqJDC': " \u274C ERROR ",
        'sHUIS': function (_0x37a402, _0x25c5c3, _0x6518af, _0x249dcc) {
          return _0x37a402(_0x25c5c3, _0x6518af, _0x249dcc);
        }
      };
      console["log"](_0x2bc7fc["qjtAp"](_0x2bc7fc["qjtAp"](_0x2bc7fc["qKMdF"](dimRainbow, '[' + _0x2bc7fc["nsgQh"](timestamp) + ']'), _0x2bc7fc["XNdPW"](lolcat, _0x2bc7fc["lqJDC"], 0.2, 3)), _0x2bc7fc["sHUIS"](lolcat, _0x510d11, 0.1, 5)));
    },
    'cmd': _0x226435 => {
      const _0x405366 = {
          'HcNkR': function (_0x517f49, _0x294384) {
            return _0x517f49(_0x294384);
          },
          'oDYfh': "command",
          'sKiOE': "User",
          'Fvwfs': function (_0x31373a, _0x5ca0cb) {
            return _0x31373a === _0x5ca0cb;
          },
          'bgNXM': "GROUP",
          'kFFmn': "group@g.us",
          'VUBHp': function (_0x4fc8e2, _0x41001e) {
            return _0x4fc8e2 + _0x41001e;
          },
          'mNgyA': "@s.whatsapp.net",
          'YeZbM': function (_0x321f6d) {
            return _0x321f6d();
          },
          'eHYOn': function (_0x530ac0, _0x4637b3, _0x352576, _0x38c2d2) {
            return _0x530ac0(_0x4637b3, _0x352576, _0x38c2d2);
          },
          'ihkJu': " \uD83D\uDCE8 CMD "
        },
        _0x34a893 = _0x226435["match"](/MSG \[(GROUP|DM)\] (\d+) -> (.+)/);
      if (_0x34a893) {
        const [, _0x25f875, _0x6c386b, _0x55db44] = _0x34a893;
        _0x405366["HcNkR"](printMessageBox, {
          'type': _0x405366["oDYfh"],
          'sender': _0x6c386b,
          'name': _0x405366["sKiOE"],
          'chatId': _0x405366["Fvwfs"](_0x25f875, _0x405366["bgNXM"]) ? _0x405366["kFFmn"] : _0x405366["VUBHp"](_0x6c386b, _0x405366["mNgyA"]),
          'message': _0x55db44,
          'isCommand': !![]
        });
      } else console["log"](_0x405366["VUBHp"](_0x405366["VUBHp"](_0x405366["HcNkR"](dimRainbow, '[' + _0x405366["YeZbM"](timestamp) + ']'), _0x405366["eHYOn"](lolcat, _0x405366["ihkJu"], 0.2, 4)), _0x405366["eHYOn"](lolcat, _0x226435, 0.1, 6)));
    },
    'debug': _0x4c8f43 => {
      const _0x56b7d9 = {
        'yopQE': function (_0x76f072, _0x1a08dd) {
          return _0x76f072 === _0x1a08dd;
        },
        'BclOe': "true",
        'fdaFL': function (_0x1cfe72, _0x291e9c) {
          return _0x1cfe72 + _0x291e9c;
        },
        'JhuiM': function (_0x28b778, _0x585d1d) {
          return _0x28b778 + _0x585d1d;
        },
        'oofRh': function (_0x21c7a8, _0x142e68) {
          return _0x21c7a8(_0x142e68);
        },
        'AUvkk': function (_0x41346f) {
          return _0x41346f();
        },
        'lGcOg': function (_0x10270d, _0x4f08b5) {
          return _0x10270d(_0x4f08b5);
        },
        'VZcBD': " \uD83D\uDC1B DEBUG ",
        'ePBzV': function (_0x6d4046, _0xfe7a45, _0x540bce, _0x30a034, _0xeb136a) {
          return _0x6d4046(_0xfe7a45, _0x540bce, _0x30a034, _0xeb136a);
        }
      };
      _0x56b7d9["yopQE"](process["env"]["DEBUG"], _0x56b7d9["BclOe"]) && console["log"](_0x56b7d9["fdaFL"](_0x56b7d9["JhuiM"](_0x56b7d9["oofRh"](dimRainbow, '[' + _0x56b7d9["AUvkk"](timestamp) + ']'), _0x56b7d9["lGcOg"](dimRainbow, _0x56b7d9["VZcBD"])), _0x56b7d9["ePBzV"](rgb, 150, 150, 150, _0x4c8f43)));
    },
    'group': _0x3852a7 => {
      const _0x2f2da3 = {
        'FgFIy': function (_0x502dc6, _0x42549b) {
          return _0x502dc6 + _0x42549b;
        },
        'QcoeZ': function (_0x169388, _0x577eed) {
          return _0x169388 + _0x577eed;
        },
        'LBqLH': function (_0x2db2a2, _0x214c7f) {
          return _0x2db2a2(_0x214c7f);
        },
        'tQvOK': function (_0x217a3f) {
          return _0x217a3f();
        },
        'DYsvC': function (_0x2d6790, _0x3bfaf9, _0x1f96dc, _0x212d48) {
          return _0x2d6790(_0x3bfaf9, _0x1f96dc, _0x212d48);
        },
        'qNBhP': " \uD83D\uDC65 GROUP ",
        'wNfUE': function (_0xe5aa7b, _0x25856f, _0x274cd4, _0x2ffec3) {
          return _0xe5aa7b(_0x25856f, _0x274cd4, _0x2ffec3);
        }
      };
      console["log"](_0x2f2da3["FgFIy"](_0x2f2da3["QcoeZ"](_0x2f2da3["LBqLH"](dimRainbow, '[' + _0x2f2da3["tQvOK"](timestamp) + ']'), _0x2f2da3["DYsvC"](lolcat, _0x2f2da3["qNBhP"], 0.2, 5)), _0x2f2da3["wNfUE"](lolcat, _0x3852a7, 0.1, 7)));
    },
    'message': _0x18ad8a => {
      const _0x36f650 = {
        'ylHVy': function (_0x4b0e16, _0x3a4bc2) {
          return _0x4b0e16(_0x3a4bc2);
        }
      };
      _0x36f650["ylHVy"](printMessageBox, _0x18ad8a);
    },
    'divider': () => console["log"](lolcat('━'["repeat"](60), 0.05, 0)),
    'banner': () => {
      const _0x354288 = {
          'XGLEe': function (_0x2e3ac0, _0x4bab47, _0x430024, _0x3de4f0) {
            return _0x2e3ac0(_0x4bab47, _0x430024, _0x3de4f0);
          }
        },
        _0x5802e4 = "\n\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n   \u2588\u2588\u2557   \u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2557   \u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2557   \u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \n   \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\n   \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2554\u2588\u2588\u2557 \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2588\u2557\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2551  \u2588\u2588\u2551\n   \u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2551\u255A\u2588\u2588\u2557\u2588\u2588\u2551\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2551  \u2588\u2588\u2551\n    \u255A\u2588\u2588\u2588\u2588\u2554\u255D \u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551 \u255A\u2588\u2588\u2588\u2588\u2551\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\n     \u255A\u2550\u2550\u2550\u255D  \u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u2550\u2550\u255D \u255A\u2550\u2550\u2550\u2550\u2550\u255D  \u255A\u2550\u2550\u2550\u2550\u2550\u255D \u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u2550\u2550\u2550\u2550\u255D \n\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n    ";
      console["log"](_0x354288["XGLEe"](lolcat, _0x5802e4, 0.02, 0));
    }
  };
module["exports"] = hybridLogger;
