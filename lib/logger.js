'use strict';

const config = require("../config"),
  defaults = require("../defaults"),
  BOT_TZ = config["timezone"] || config["timeZone"] || defaults["timezone"] || defaults["timeZone"] || "Africa/Nairobi",
  BOT_NAME = (config["botName"] || defaults["botName"] || "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16")["toUpperCase"](),
  RST = "\x1B[0m",
  flat = {
    'red': _0x75dc9 => "\x1B[31m" + _0x75dc9 + RST,
    'green': _0x238884 => "\x1B[32m" + _0x238884 + RST,
    'yellow': _0x2258f1 => "\x1B[33m" + _0x2258f1 + RST,
    'blue': _0x52f3d0 => "\x1B[34m" + _0x52f3d0 + RST,
    'magenta': _0x25756b => "\x1B[35m" + _0x25756b + RST,
    'cyan': _0xe051c4 => "\x1B[36m" + _0xe051c4 + RST,
    'white': _0x256cb2 => "\x1B[37m" + _0x256cb2 + RST,
    'gray': _0xac844e => "\x1B[90m" + _0xac844e + RST,
    'bold': _0x30f1d9 => "\x1B[1m" + _0x30f1d9 + RST
  };
function rgb(_0x10775b, _0x35910d, _0x5ef909, _0x479857) {
  return "\x1B[38;2;" + _0x10775b + ';' + _0x35910d + ';' + _0x5ef909 + 'm' + _0x479857 + RST;
}
function boldBorder(_0x499995, _0x53348f = 0) {
  const _0x43dd93 = {
    'ECpqs': "\x1B[1m",
    'MipYN': function (_0x3dc3ba, _0x73fd70) {
      return _0x3dc3ba < _0x73fd70;
    },
    'sNZcM': function (_0x3744d5, _0x49135b) {
      return _0x3744d5 + _0x49135b;
    },
    'CBMQg': function (_0x7aa52a, _0x52f846) {
      return _0x7aa52a * _0x52f846;
    },
    'jdWKn': function (_0x3825ec, _0x536b80) {
      return _0x3825ec + _0x536b80;
    },
    'FcWVO': function (_0x108c3d, _0x134522) {
      return _0x108c3d + _0x134522;
    },
    'ebJjH': function (_0x34d493, _0x422b50) {
      return _0x34d493 * _0x422b50;
    },
    'oIGXm': function (_0xf32f9e, _0x854950) {
      return _0xf32f9e + _0x854950;
    },
    'eKTlv': function (_0x553da7, _0x490ebe) {
      return _0x553da7 + _0x490ebe;
    },
    'MOpiP': function (_0x5e8a6e, _0x50aee8) {
      return _0x5e8a6e * _0x50aee8;
    },
    'jVAnQ': function (_0x6053b2, _0x3c42d2) {
      return _0x6053b2 / _0x3c42d2;
    },
    'Zwawx': function (_0x49d954, _0x2d6ea7) {
      return _0x49d954 * _0x2d6ea7;
    },
    'ZuliX': function (_0x82949e, _0x5ce482) {
      return _0x82949e + _0x5ce482;
    },
    'VQwiL': function (_0x479435, _0xb071e3) {
      return _0x479435 * _0xb071e3;
    }
  };
  let _0x5656ba = _0x43dd93["ECpqs"];
  for (let _0x1c2884 = 0; _0x43dd93["MipYN"](_0x1c2884, _0x499995["length"]); _0x1c2884++) {
    const _0x23a7ee = Math["floor"](_0x43dd93["sNZcM"](_0x43dd93["CBMQg"](Math["sin"](_0x43dd93["jdWKn"](_0x43dd93["FcWVO"](_0x43dd93["CBMQg"](0.08, _0x1c2884), _0x53348f), 0)), 127), 128)),
      _0x493ef1 = Math["floor"](_0x43dd93["FcWVO"](_0x43dd93["ebJjH"](Math["sin"](_0x43dd93["oIGXm"](_0x43dd93["eKTlv"](_0x43dd93["MOpiP"](0.08, _0x1c2884), _0x53348f), _0x43dd93["jVAnQ"](_0x43dd93["Zwawx"](2, Math['PI']), 3))), 127), 128)),
      _0x3813b9 = Math["floor"](_0x43dd93["ZuliX"](_0x43dd93["VQwiL"](Math["sin"](_0x43dd93["jdWKn"](_0x43dd93["jdWKn"](_0x43dd93["VQwiL"](0.08, _0x1c2884), _0x53348f), _0x43dd93["jVAnQ"](_0x43dd93["MOpiP"](4, Math['PI']), 3))), 127), 128));
    _0x5656ba += "\x1B[38;2;" + _0x23a7ee + ';' + _0x493ef1 + ';' + _0x3813b9 + 'm' + _0x499995[_0x1c2884];
  }
  return _0x43dd93["eKTlv"](_0x5656ba, RST);
}
const timestamp = () => {
    const _0x17c02e = {
      'XPylE': "en-KE",
      'Kcdks': "numeric",
      'RwjMQ': "short",
      'eXbDw': "2-digit"
    };
    try {
      return new Date()["toLocaleString"](_0x17c02e["XPylE"], {
        'timeZone': BOT_TZ,
        'hour12': !![],
        'year': _0x17c02e["Kcdks"],
        'month': _0x17c02e["RwjMQ"],
        'day': _0x17c02e["eXbDw"],
        'hour': _0x17c02e["eXbDw"],
        'minute': _0x17c02e["eXbDw"],
        'second': _0x17c02e["eXbDw"]
      })["replace"](/,/g, '');
    } catch (_0x536159) {
      return new Date()["toISOString"]();
    }
  },
  fullMessageTime = () => {
    const _0x481145 = {
      'xxHZW': "en-US",
      'OGcJy': "long",
      'wOGbL': "en-KE",
      'xrDiz': "2-digit"
    };
    try {
      const _0x50fc1b = new Date(),
        _0x564f03 = _0x50fc1b["toLocaleString"](_0x481145["xxHZW"], {
          'weekday': _0x481145["OGcJy"],
          'timeZone': BOT_TZ
        }),
        _0x56257f = _0x50fc1b["toLocaleTimeString"](_0x481145["wOGbL"], {
          'hour': _0x481145["xrDiz"],
          'minute': _0x481145["xrDiz"],
          'second': _0x481145["xrDiz"],
          'hour12': !![],
          'timeZone': BOT_TZ
        });
      return _0x564f03 + ',\x20' + _0x56257f;
    } catch (_0x3ca7e1) {
      return new Date()["toLocaleString"]();
    }
  },
  printMessageBox = _0x8df7ef => {
    const _0x8b0688 = {
        'AlVmO': function (_0x12cfb5, _0x27f0cd) {
          return _0x12cfb5(_0x27f0cd);
        },
        'OfeAd': function (_0x15795c, _0x1a0d5b) {
          return _0x15795c - _0x1a0d5b;
        },
        'toUyG': function (_0x3231c2, _0x386eed) {
          return _0x3231c2 > _0x386eed;
        },
        'AARLw': function (_0x1573e9, _0x245197) {
          return _0x1573e9 + _0x245197;
        },
        'LBlwN': function (_0x38d30c, _0x3844e9) {
          return _0x38d30c - _0x3844e9;
        },
        'aVRGS': "...",
        'JzTmu': function (_0x4d30e0, _0x5f5900, _0x3aedce, _0x184fad, _0x116441) {
          return _0x4d30e0(_0x5f5900, _0x3aedce, _0x184fad, _0x116441);
        },
        'QhvhT': function (_0x185afa, _0x24447e) {
          return _0x185afa === _0x24447e;
        },
        'cXmHs': "command",
        'UARcp': "unknown",
        'bPdxs': function (_0x274688, _0x4138e4) {
          return _0x274688 - _0x4138e4;
        },
        'hscxO': function (_0xe9e335, _0x24e287) {
          return _0xe9e335 / _0x24e287;
        },
        'PyLAC': function (_0x2dc412, _0x5d49af) {
          return _0x2dc412 - _0x5d49af;
        },
        'rIEzZ': function (_0xfe4538, _0x467bb8) {
          return _0xfe4538 - _0x467bb8;
        },
        'HdFLw': function (_0x36340d, _0x1fe6f2, _0x33a2c2) {
          return _0x36340d(_0x1fe6f2, _0x33a2c2);
        },
        'jfWPt': function (_0x1d6f74, _0x2054da) {
          return _0x1d6f74 + _0x2054da;
        },
        'QAyNQ': function (_0x5f4392, _0x150269) {
          return _0x5f4392 + _0x150269;
        },
        'waRMO': function (_0x4e6c70, _0xd6ae18) {
          return _0x4e6c70 + _0xd6ae18;
        },
        'OWiTc': function (_0x2c9cfa, _0x330e77) {
          return _0x2c9cfa + _0x330e77;
        },
        'rLubu': function (_0x42c8fc, _0x17d7df, _0xf0c771, _0x42747d) {
          return _0x42c8fc(_0x17d7df, _0xf0c771, _0x42747d);
        },
        'ZFBsT': "Type:",
        'YAHIo': function (_0x234477, _0x45a404) {
          return _0x234477 + _0x45a404;
        },
        'Jlovb': function (_0x3a9ab8, _0x3d8904, _0x109065, _0x11608f) {
          return _0x3a9ab8(_0x3d8904, _0x109065, _0x11608f);
        },
        'jqqlG': "Time:",
        'NaMbR': function (_0x31848a) {
          return _0x31848a();
        },
        'WVHPW': function (_0x4dac5b, _0x5cb323, _0x4cde5a, _0xb0e800) {
          return _0x4dac5b(_0x5cb323, _0x4cde5a, _0xb0e800);
        },
        'oNpKL': "Sender:",
        'cJhty': function (_0x2e2ca2, _0x59e478, _0x1baa51, _0x375208) {
          return _0x2e2ca2(_0x59e478, _0x1baa51, _0x375208);
        },
        'crmUz': "Name:",
        'ZGdPv': "Unknown",
        'djaIz': function (_0x1bc3ee, _0x1d1793, _0x353253, _0x5b123c) {
          return _0x1bc3ee(_0x1d1793, _0x353253, _0x5b123c);
        },
        'DquJP': "Chat:",
        'ruCnT': "@g.us",
        'jwpwI': "Group",
        'iRYZv': function (_0x5bdce7, _0x200ce2, _0x2297b8, _0x174b87) {
          return _0x5bdce7(_0x200ce2, _0x2297b8, _0x174b87);
        },
        'JUaYz': "Preview:",
        'hapBt': "N/A"
      },
      _0x4101d9 = _0x8df7ef["isCommand"] || _0x8b0688["QhvhT"](_0x8df7ef["type"], _0x8b0688["cXmHs"]),
      _0x248809 = _0x4101d9 ? _0x8b0688["cXmHs"] : _0x8df7ef["type"] || _0x8b0688["UARcp"],
      _0x587cb9 = 52,
      _0x5640ef = _0x8b0688["bPdxs"](_0x587cb9, 2),
      _0x3815da = '\x20' + BOT_NAME + '\x20',
      _0xa3f001 = Math["max"](0, Math["floor"](_0x8b0688["hscxO"](_0x8b0688["PyLAC"](_0x5640ef, _0x3815da["length"]), 2))),
      _0x1f1826 = Math["max"](0, _0x8b0688["OfeAd"](_0x8b0688["rIEzZ"](_0x5640ef, _0x3815da["length"]), _0xa3f001)),
      _0x34cb01 = _0x8b0688["HdFLw"](boldBorder, _0x8b0688["AARLw"](_0x8b0688["jfWPt"](_0x8b0688["jfWPt"](_0x8b0688["QAyNQ"]('┏', '━'["repeat"](_0xa3f001)), _0x3815da), '━'["repeat"](_0x1f1826)), '┓'), 0),
      _0x2621b0 = _0x8b0688["HdFLw"](boldBorder, _0x8b0688["waRMO"](_0x8b0688["OWiTc"]('┗', '━'["repeat"](_0x5640ef)), '┛'), Math['PI']),
      _0x5de0aa = (_0x5528f5, _0x5276fe, _0x1d1305) => {
        const _0x547b79 = _0x5528f5["padEnd"](9) + '\x20';
        let _0x26ecdd = _0x8b0688["AlVmO"](String, _0x5276fe)["replace"](/\n/g, '\x20');
        const _0x5d7214 = _0x8b0688["OfeAd"](_0x8b0688["OfeAd"](_0x5640ef, _0x547b79["length"]), 2);
        if (_0x8b0688["toUyG"](_0x26ecdd["length"], _0x5d7214)) _0x26ecdd = _0x8b0688["AARLw"](_0x26ecdd["substring"](0, _0x8b0688["LBlwN"](_0x5d7214, 3)), _0x8b0688["aVRGS"]);
        return _0x8b0688["AARLw"](_0x8b0688["AARLw"]('\x20', _0x8b0688["JzTmu"](rgb, 0, 191, 255, _0x547b79)), _0x8b0688["AlVmO"](_0x1d1305, _0x26ecdd));
      };
    console["log"](''), console["log"](_0x34cb01), console["log"](_0x8b0688["rLubu"](_0x5de0aa, _0x8b0688["ZFBsT"], _0x8b0688["YAHIo"](_0x248809["toUpperCase"](), _0x4101d9 ? '\x20⚡' : ''), _0x45b24d => rgb(0, 255, 170, _0x45b24d))), console["log"](_0x8b0688["Jlovb"](_0x5de0aa, _0x8b0688["jqqlG"], _0x8b0688["NaMbR"](fullMessageTime), _0x5ac33a => rgb(255, 255, 255, _0x5ac33a))), console["log"](_0x8b0688["WVHPW"](_0x5de0aa, _0x8b0688["oNpKL"], _0x8df7ef["sender"] || _0x8b0688["UARcp"], _0x180b71 => rgb(255, 255, 255, _0x180b71))), console["log"](_0x8b0688["cJhty"](_0x5de0aa, _0x8b0688["crmUz"], _0x8df7ef["name"] || _0x8b0688["ZGdPv"], _0x3fc186 => rgb(255, 255, 0, _0x3fc186))), console["log"](_0x8b0688["djaIz"](_0x5de0aa, _0x8b0688["DquJP"], _0x8df7ef["chatId"]?.["includes"](_0x8b0688["ruCnT"]) ? _0x8b0688["jwpwI"] : 'DM', _0x261090 => rgb(0, 191, 255, _0x261090))), console["log"](_0x8b0688["iRYZv"](_0x5de0aa, _0x8b0688["JUaYz"], _0x8df7ef["message"] || _0x8b0688["hapBt"], _0x35ccf0 => rgb(200, 200, 200, _0x35ccf0))), console["log"](_0x2621b0), console["log"]('');
  },
  hybridLogger = {
    'info': _0x1bae37 => {
      const _0x271f0e = {
        'XtYdO': function (_0x12949f, _0x40b8ed) {
          return _0x12949f + _0x40b8ed;
        },
        'wdADd': function (_0x41c7cc, _0x5d6aca) {
          return _0x41c7cc + _0x5d6aca;
        },
        'clFvw': function (_0x136af8) {
          return _0x136af8();
        },
        'LGRMK': " \u2139\uFE0F  INFO "
      };
      console["log"](_0x271f0e["XtYdO"](_0x271f0e["wdADd"](flat["cyan"]('[' + _0x271f0e["clFvw"](timestamp) + ']'), flat["blue"](_0x271f0e["LGRMK"])), flat["white"](_0x1bae37)));
    },
    'success': _0x2d80d1 => {
      const _0x562293 = {
        'kefLc': function (_0x54f66f, _0x18e24c) {
          return _0x54f66f + _0x18e24c;
        },
        'bKNmF': function (_0x59129b, _0x52b853) {
          return _0x59129b + _0x52b853;
        },
        'WnWME': function (_0xe601e4) {
          return _0xe601e4();
        },
        'Ytqrw': " \u2705 SUCCESS "
      };
      console["log"](_0x562293["kefLc"](_0x562293["bKNmF"](flat["cyan"]('[' + _0x562293["WnWME"](timestamp) + ']'), flat["green"](_0x562293["Ytqrw"])), flat["green"](_0x2d80d1)));
    },
    'warn': _0x4f1025 => {
      const _0xcf2fff = {
        'MwRcL': function (_0xbdb5e0, _0x3dd620) {
          return _0xbdb5e0 + _0x3dd620;
        },
        'shRpr': function (_0x3d678e, _0x42e4d3) {
          return _0x3d678e + _0x42e4d3;
        },
        'Gicuj': function (_0x475ed5) {
          return _0x475ed5();
        },
        'ZcBbU': " \u26A0\uFE0F  WARN "
      };
      console["log"](_0xcf2fff["MwRcL"](_0xcf2fff["shRpr"](flat["cyan"]('[' + _0xcf2fff["Gicuj"](timestamp) + ']'), flat["yellow"](_0xcf2fff["ZcBbU"])), flat["yellow"](_0x4f1025)));
    },
    'error': _0xffbb26 => {
      const _0x1a5c60 = {
        'hFRFI': function (_0x30a208, _0x1c4fea) {
          return _0x30a208 + _0x1c4fea;
        },
        'SldDG': function (_0x1df8c6) {
          return _0x1df8c6();
        },
        'hscOq': " \u274C ERROR "
      };
      console["log"](_0x1a5c60["hFRFI"](_0x1a5c60["hFRFI"](flat["cyan"]('[' + _0x1a5c60["SldDG"](timestamp) + ']'), flat["bold"](flat["red"](_0x1a5c60["hscOq"]))), flat["red"](_0xffbb26)));
    },
    'debug': _0x5f1a68 => {
      const _0x12e6d2 = {
        'dbFmW': function (_0x2bfc5b, _0x2731f2) {
          return _0x2bfc5b === _0x2731f2;
        },
        'aEENE': "true",
        'omblo': function (_0x4ee73a, _0xa58090) {
          return _0x4ee73a + _0xa58090;
        },
        'dDNAX': function (_0x4bfb17) {
          return _0x4bfb17();
        },
        'KibOZ': " \uD83D\uDC1B DEBUG "
      };
      _0x12e6d2["dbFmW"](process["env"]["DEBUG"], _0x12e6d2["aEENE"]) && console["log"](_0x12e6d2["omblo"](_0x12e6d2["omblo"](flat["cyan"]('[' + _0x12e6d2["dDNAX"](timestamp) + ']'), flat["gray"](_0x12e6d2["KibOZ"])), flat["gray"](_0x5f1a68)));
    },
    'group': _0x47e4a5 => {
      const _0x2b89e4 = {
        'YkqVm': function (_0x3bc0e9, _0x1437e8) {
          return _0x3bc0e9 + _0x1437e8;
        },
        'rfgSY': function (_0x115b30, _0xaa98ce) {
          return _0x115b30 + _0xaa98ce;
        },
        'KZUbE': function (_0xe349d5) {
          return _0xe349d5();
        },
        'qXtdj': " \uD83D\uDC65 GROUP "
      };
      console["log"](_0x2b89e4["YkqVm"](_0x2b89e4["rfgSY"](flat["cyan"]('[' + _0x2b89e4["KZUbE"](timestamp) + ']'), flat["blue"](_0x2b89e4["qXtdj"])), flat["white"](_0x47e4a5)));
    },
    'divider': () => console["log"](flat["gray"]('━'["repeat"](60))),
    'message': _0xd17252 => {
      const _0x23180b = {
        'KIwli': function (_0x52e36e, _0x463b9b) {
          return _0x52e36e(_0x463b9b);
        }
      };
      _0x23180b["KIwli"](printMessageBox, _0xd17252);
    },
    'cmd': _0x572149 => {
      const _0x4a4d83 = {
          'KLlSS': function (_0x352502, _0xd980aa) {
            return _0x352502(_0xd980aa);
          },
          'hXigH': "command",
          'pSJlC': "User",
          'Wzzir': function (_0x5e322a, _0x545f76) {
            return _0x5e322a === _0x545f76;
          },
          'AIiIm': "GROUP",
          'EmSuv': "group@g.us",
          'DtWhk': function (_0x4d8836, _0x1bccf6) {
            return _0x4d8836 + _0x1bccf6;
          },
          'URvxp': "@s.whatsapp.net",
          'jIukj': function (_0x1e4dba, _0x15c42f) {
            return _0x1e4dba + _0x15c42f;
          },
          'uWGdk': function (_0x4ef37c) {
            return _0x4ef37c();
          },
          'uHPnX': " \uD83D\uDCE8 CMD "
        },
        _0x16a93b = _0x572149["match"](/MSG \[(GROUP|DM)\] (\d+) -> (.+)/);
      if (_0x16a93b) {
        const [, _0x3a5658, _0x533843, _0x424ac1] = _0x16a93b;
        _0x4a4d83["KLlSS"](printMessageBox, {
          'type': _0x4a4d83["hXigH"],
          'sender': _0x533843,
          'name': _0x4a4d83["pSJlC"],
          'chatId': _0x4a4d83["Wzzir"](_0x3a5658, _0x4a4d83["AIiIm"]) ? _0x4a4d83["EmSuv"] : _0x4a4d83["DtWhk"](_0x533843, _0x4a4d83["URvxp"]),
          'message': _0x424ac1,
          'isCommand': !![]
        });
      } else console["log"](_0x4a4d83["jIukj"](_0x4a4d83["jIukj"](flat["cyan"]('[' + _0x4a4d83["uWGdk"](timestamp) + ']'), flat["magenta"](_0x4a4d83["uHPnX"])), flat["white"](_0x572149)));
    },
    'banner': () => {
      const _0x279be7 = {
          'kIodQ': function (_0x32a9fe, _0x1e977c) {
            return _0x32a9fe < _0x1e977c;
          },
          'NZJmB': function (_0x21c8f8, _0x3bb6a3) {
            return _0x21c8f8 + _0x3bb6a3;
          },
          'PuhVu': function (_0x3c683d, _0x4ac97a) {
            return _0x3c683d * _0x4ac97a;
          },
          'wDYrx': function (_0x208b8d, _0x228b25) {
            return _0x208b8d * _0x228b25;
          },
          'aRlbl': function (_0x17f0b6, _0x4759ce) {
            return _0x17f0b6 + _0x4759ce;
          },
          'pmVye': function (_0x480ceb, _0x2c5304) {
            return _0x480ceb * _0x2c5304;
          },
          'KBeoP': function (_0xaba18c, _0x58c2a9) {
            return _0xaba18c + _0x58c2a9;
          },
          'DXsMj': function (_0x1625d7, _0x2ce1b9) {
            return _0x1625d7 / _0x2ce1b9;
          },
          'lxgUO': function (_0x15b5d6, _0x2b6223) {
            return _0x15b5d6 * _0x2b6223;
          },
          'RUdGH': function (_0xe094da, _0xad47eb) {
            return _0xe094da + _0xad47eb;
          },
          'nXkYs': function (_0xd8792, _0x1823f5) {
            return _0xd8792 + _0x1823f5;
          },
          'mZrui': function (_0xaa2dcd, _0x53a2ea) {
            return _0xaa2dcd * _0x53a2ea;
          },
          'DoLnN': function (_0x42da06, _0x868657) {
            return _0x42da06 / _0x868657;
          },
          'OBzaa': function (_0x9353cd, _0x5e4e12) {
            return _0x9353cd + _0x5e4e12;
          }
        },
        _0x18c8ca = "\n\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n   \u2588\u2588\u2557   \u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2557   \u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2557   \u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \n   \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\n   \u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2554\u2588\u2588\u2557 \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2588\u2557\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2551  \u2588\u2588\u2551\n   \u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2551\u255A\u2588\u2588\u2557\u2588\u2588\u2551\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2551   \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2551  \u2588\u2588\u2551\n    \u255A\u2588\u2588\u2588\u2588\u2554\u255D \u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551 \u255A\u2588\u2588\u2588\u2588\u2551\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u255A\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\n     \u255A\u2550\u2550\u2550\u255D  \u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u2550\u2550\u255D \u255A\u2550\u2550\u2550\u2550\u2550\u255D  \u255A\u2550\u2550\u2550\u2550\u2550\u255D \u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u2550\u2550\u2550\u2550\u255D \n\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n    ";
      let _0x25b0ba = '';
      for (let _0x31dd8f = 0; _0x279be7["kIodQ"](_0x31dd8f, _0x18c8ca["length"]); _0x31dd8f++) {
        const _0xc68c3e = Math["floor"](_0x279be7["NZJmB"](_0x279be7["PuhVu"](Math["sin"](_0x279be7["wDYrx"](0.02, _0x31dd8f)), 127), 128)),
          _0x2462ce = Math["floor"](_0x279be7["aRlbl"](_0x279be7["pmVye"](Math["sin"](_0x279be7["KBeoP"](_0x279be7["pmVye"](0.02, _0x31dd8f), _0x279be7["DXsMj"](_0x279be7["lxgUO"](2, Math['PI']), 3))), 127), 128)),
          _0x59b602 = Math["floor"](_0x279be7["RUdGH"](_0x279be7["lxgUO"](Math["sin"](_0x279be7["nXkYs"](_0x279be7["mZrui"](0.02, _0x31dd8f), _0x279be7["DoLnN"](_0x279be7["pmVye"](4, Math['PI']), 3))), 127), 128));
        _0x25b0ba += "\x1B[38;2;" + _0xc68c3e + ';' + _0x2462ce + ';' + _0x59b602 + 'm' + _0x18c8ca[_0x31dd8f];
      }
      console["log"](_0x279be7["OBzaa"](_0x25b0ba, RST));
    }
  };
module["exports"] = hybridLogger;
