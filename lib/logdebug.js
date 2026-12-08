'use strict';

const fs = require('fs'),
  path = require("path"),
  util = require("util"),
  {
    get
  } = require("./configContext");
function getBaseDir() {
  const _0x211d45 = {
      'jQZle': function (_0x53f352) {
        return _0x53f352();
      }
    },
    _0x12b8e9 = _0x211d45["jQZle"](get);
  return _0x12b8e9["baseDir"] || path["join"](__dirname, '..');
}
function getLogDir() {
  const _0x13e0f9 = {
    'ImRyf': function (_0x3e6145) {
      return _0x3e6145();
    },
    'GGXMG': "logs"
  };
  return path["join"](_0x13e0f9["ImRyf"](getBaseDir), _0x13e0f9["GGXMG"]);
}
function getLogFile() {
  const _0x211127 = {
    'uMKwF': function (_0x43d2bc) {
      return _0x43d2bc();
    },
    'BGjIn': "message-debug.log"
  };
  return path["join"](_0x211127["uMKwF"](getLogDir), _0x211127["BGjIn"]);
}
const colors = {
    'reset': "\x1B[0m",
    'bright': "\x1B[1m",
    'dim': "\x1B[2m",
    'red': "\x1B[31m",
    'green': "\x1B[32m",
    'yellow': "\x1B[33m",
    'blue': "\x1B[34m",
    'magenta': "\x1B[35m",
    'cyan': "\x1B[36m",
    'white': "\x1B[37m"
  },
  timestamp = () => {
    const _0xd78946 = new Date();
    return _0xd78946["toISOString"]()["replace"]('T', '\x20')["slice"](0, -5);
  },
  deepInspect = (_0x3f330b, _0x3085fa = 10) => {
    return util["inspect"](_0x3f330b, {
      'showHidden': ![],
      'depth': _0x3085fa,
      'colors': ![],
      'maxArrayLength': 0x32,
      'breakLength': 0x50,
      'compact': ![]
    });
  },
  getMessageTypes = _0x77351f => {
    const _0x3fe374 = {
      'pfGUR': "Message",
      'kJQQw': "viewOnce",
      'FiZlr': "ephemeral",
      'wqOZg': function (_0x408602, _0x442221) {
        return _0x408602 === _0x442221;
      },
      'TfODC': "object",
      'lDhCi': function (_0x197f7e, _0x1da434) {
        return _0x197f7e !== _0x1da434;
      },
      'dVcgv': function (_0x21f82b, _0x5d1d32, _0x2c6c8f) {
        return _0x21f82b(_0x5d1d32, _0x2c6c8f);
      },
      'nkidi': function (_0x1502eb, _0x381de4) {
        return _0x1502eb !== _0x381de4;
      },
      'JIXQW': function (_0x23c33e, _0x5ba1db) {
        return _0x23c33e(_0x5ba1db);
      }
    };
    if (!_0x77351f) return [];
    const _0x452b97 = [],
      _0x3be722 = (_0x3340da, _0x4f240e = '') => {
        if (!_0x3340da || _0x3fe374["nkidi"](typeof _0x3340da, _0x3fe374["TfODC"])) return;
        Object["keys"](_0x3340da)["forEach"](_0x13aac9 => {
          const _0x3162e6 = _0x4f240e ? _0x4f240e + '.' + _0x13aac9 : _0x13aac9;
          (_0x13aac9["endsWith"](_0x3fe374["pfGUR"]) || _0x13aac9["includes"](_0x3fe374["kJQQw"]) || _0x13aac9["includes"](_0x3fe374["FiZlr"])) && _0x452b97["push"](_0x3162e6), _0x3fe374["wqOZg"](typeof _0x3340da[_0x13aac9], _0x3fe374["TfODC"]) && _0x3fe374["lDhCi"](_0x3340da[_0x13aac9], null) && !Array["isArray"](_0x3340da[_0x13aac9]) && _0x3fe374["dVcgv"](_0x3be722, _0x3340da[_0x13aac9], _0x3162e6);
        });
      };
    return _0x3fe374["JIXQW"](_0x3be722, _0x77351f), _0x452b97;
  },
  checkViewOnceIndicators = _0xad74a5 => {
    const _0x4d21df = {
        'uAAEl': "viewOnce",
        'RJBtL': "ViewOnce",
        'fVinX': "YES",
        'loXtp': function (_0x512740, _0x3c09c6) {
          return _0x512740 === _0x3c09c6;
        },
        'ddXHf': function (_0x693f02, _0x250358) {
          return _0x693f02 === _0x250358;
        },
        'RpmLr': "boolean",
        'BViYd': "ephemeral",
        'DCjHi': "Ephemeral",
        'PqXLg': function (_0x2bddcf, _0x398001) {
          return _0x2bddcf === _0x398001;
        },
        'YrGqQ': "object",
        'PHBpk': function (_0x1ca6b7, _0x2de76f) {
          return _0x1ca6b7 !== _0x2de76f;
        },
        'RoSiL': function (_0x238f28, _0x16ac2b, _0xd878ec) {
          return _0x238f28(_0x16ac2b, _0xd878ec);
        },
        'YHKMZ': function (_0x344e06, _0x15aed5) {
          return _0x344e06(_0x15aed5);
        }
      },
      _0xeff080 = {
        'wrappers': [],
        'flags': [],
        'properties': []
      },
      _0x140bca = (_0x341ad0, _0x48471f = "message") => {
        const _0x3a3852 = {
          'RLqbm': _0x4d21df["uAAEl"],
          'hAUNV': _0x4d21df["RJBtL"],
          'uozWx': _0x4d21df["fVinX"],
          'Ukxgj': function (_0x39f6e8, _0x54c0c8) {
            return _0x4d21df["loXtp"](_0x39f6e8, _0x54c0c8);
          },
          'OvMVp': function (_0x40357d, _0x249490) {
            return _0x4d21df["ddXHf"](_0x40357d, _0x249490);
          },
          'vtzpA': _0x4d21df["RpmLr"],
          'VkeHU': _0x4d21df["BViYd"],
          'VjjEW': _0x4d21df["DCjHi"],
          'TeWaY': function (_0x8f51dc, _0x3db71c) {
            return _0x4d21df["PqXLg"](_0x8f51dc, _0x3db71c);
          },
          'vWNoJ': _0x4d21df["YrGqQ"],
          'NqnDg': function (_0x4accb1, _0x4d82e9) {
            return _0x4d21df["PHBpk"](_0x4accb1, _0x4d82e9);
          },
          'FIiuZ': function (_0x12ce64, _0x4ee5db, _0x59cbb5) {
            return _0x4d21df["RoSiL"](_0x12ce64, _0x4ee5db, _0x59cbb5);
          }
        };
        if (!_0x341ad0 || _0x4d21df["PHBpk"](typeof _0x341ad0, _0x4d21df["YrGqQ"])) return;
        Object["keys"](_0x341ad0)["forEach"](_0x2cb9b8 => {
          const _0x443834 = _0x48471f + '.' + _0x2cb9b8,
            _0x44886a = _0x341ad0[_0x2cb9b8];
          (_0x2cb9b8["includes"](_0x3a3852["RLqbm"]) || _0x2cb9b8["includes"](_0x3a3852["hAUNV"])) && _0xeff080["wrappers"]["push"]({
            'path': _0x443834,
            'key': _0x2cb9b8,
            'type': typeof _0x44886a,
            'hasMessage': _0x44886a && _0x44886a["message"] ? _0x3a3852["uozWx"] : 'NO'
          }), _0x3a3852["Ukxgj"](_0x2cb9b8, _0x3a3852["RLqbm"]) && _0x3a3852["OvMVp"](typeof _0x44886a, _0x3a3852["vtzpA"]) && _0xeff080["flags"]["push"]({
            'path': _0x443834,
            'value': _0x44886a
          }), (_0x2cb9b8["includes"](_0x3a3852["VkeHU"]) || _0x2cb9b8["includes"](_0x3a3852["VjjEW"])) && _0xeff080["properties"]["push"]({
            'path': _0x443834,
            'key': _0x2cb9b8
          }), _0x3a3852["TeWaY"](typeof _0x44886a, _0x3a3852["vWNoJ"]) && _0x3a3852["NqnDg"](_0x44886a, null) && !Array["isArray"](_0x44886a) && _0x3a3852["FIiuZ"](_0x140bca, _0x44886a, _0x443834);
        });
      };
    return _0x4d21df["YHKMZ"](_0x140bca, _0xad74a5), _0xeff080;
  },
  logMessage = (_0x3e95ae, _0x44d9af = "MESSAGE") => {
    const _0x765bf0 = {
        'zkXMp': "array",
        'aLrNC': function (_0x1f5142) {
          return _0x1f5142();
        },
        'IsTTM': "N/A",
        'IkvAh': function (_0x2fccd7, _0x4b3335) {
          return _0x2fccd7(_0x4b3335);
        },
        'JJmLC': function (_0x117bed, _0x9ebce2) {
          return _0x117bed > _0x9ebce2;
        },
        'ViNvg': function (_0x2f8a82, _0x403c5e, _0x186d3d) {
          return _0x2f8a82(_0x403c5e, _0x186d3d);
        },
        'Xlnpk': function (_0x165dfd) {
          return _0x165dfd();
        },
        'tYnrA': function (_0x4d5b4b) {
          return _0x4d5b4b();
        },
        'eFRIy': "utf8"
      },
      _0x2a743 = _0x765bf0["aLrNC"](timestamp),
      _0xb8ceb = '═'["repeat"](80),
      _0x3f4ba4 = '─'["repeat"](80);
    let _0x5d4921 = '\x0a' + _0xb8ceb + '\x0a';
    _0x5d4921 += colors["cyan"] + '[' + _0x2a743 + ']\x20' + _0x44d9af + colors["reset"] + '\x0a', _0x5d4921 += _0xb8ceb + '\x0a\x0a', _0x5d4921 += colors["yellow"] + "KEY METADATA:" + colors["reset"] + '\x0a', _0x5d4921 += "  Remote JID: " + (_0x3e95ae?.["key"]?.["remoteJid"] || _0x765bf0["IsTTM"]) + '\x0a', _0x5d4921 += "  From Me: " + (_0x3e95ae?.["key"]?.["fromMe"] || ![]) + '\x0a', _0x5d4921 += "  Participant: " + (_0x3e95ae?.["key"]?.["participant"] || _0x765bf0["IsTTM"]) + '\x0a', _0x5d4921 += "  Message ID: " + (_0x3e95ae?.["key"]?.['id'] || _0x765bf0["IsTTM"]) + '\x0a', _0x5d4921 += "  Timestamp: " + (_0x3e95ae?.["messageTimestamp"] || _0x765bf0["IsTTM"]) + '\x0a\x0a';
    const _0x42479e = _0x765bf0["IkvAh"](getMessageTypes, _0x3e95ae?.["message"]);
    _0x5d4921 += colors["yellow"] + "MESSAGE TYPES DETECTED (" + _0x42479e["length"] + '):' + colors["reset"] + '\x0a';
    _0x765bf0["JJmLC"](_0x42479e["length"], 0) ? _0x42479e["forEach"](_0x4997fa => {
      _0x5d4921 += '\x20\x20' + colors["green"] + '✓' + colors["reset"] + '\x20' + _0x4997fa + '\x0a';
    }) : _0x5d4921 += '\x20\x20' + colors["dim"] + "(none detected)" + colors["reset"] + '\x0a';
    _0x5d4921 += '\x0a';
    const _0x4b35a0 = _0x765bf0["IkvAh"](checkViewOnceIndicators, _0x3e95ae?.["message"]);
    _0x5d4921 += colors["yellow"] + "VIEW-ONCE INDICATORS:" + colors["reset"] + '\x0a';
    _0x765bf0["JJmLC"](_0x4b35a0["wrappers"]["length"], 0) ? (_0x5d4921 += colors["magenta"] + "  Wrappers Found (" + _0x4b35a0["wrappers"]["length"] + '):' + colors["reset"] + '\x0a', _0x4b35a0["wrappers"]["forEach"](_0x57903d => {
      _0x5d4921 += "    \u2022 " + _0x57903d["path"] + '\x0a', _0x5d4921 += "      Type: " + _0x57903d["type"] + ", Has .message: " + _0x57903d["hasMessage"] + '\x0a';
    })) : _0x5d4921 += '\x20\x20' + colors["dim"] + "No wrapper keys found" + colors["reset"] + '\x0a';
    _0x765bf0["JJmLC"](_0x4b35a0["flags"]["length"], 0) ? (_0x5d4921 += colors["magenta"] + "  ViewOnce Flags (" + _0x4b35a0["flags"]["length"] + '):' + colors["reset"] + '\x0a', _0x4b35a0["flags"]["forEach"](_0x579185 => {
      _0x5d4921 += "    \u2022 " + _0x579185["path"] + " = " + _0x579185["value"] + '\x0a';
    })) : _0x5d4921 += '\x20\x20' + colors["dim"] + "No viewOnce boolean flags found" + colors["reset"] + '\x0a';
    _0x765bf0["JJmLC"](_0x4b35a0["properties"]["length"], 0) && (_0x5d4921 += colors["magenta"] + "  Ephemeral Properties (" + _0x4b35a0["properties"]["length"] + '):' + colors["reset"] + '\x0a', _0x4b35a0["properties"]["forEach"](_0x12a453 => {
      _0x5d4921 += "    \u2022 " + _0x12a453["path"] + '\x0a';
    }));
    _0x5d4921 += '\x0a', _0x5d4921 += colors["yellow"] + "TOP-LEVEL MESSAGE KEYS:" + colors["reset"] + '\x0a';
    _0x3e95ae?.["message"] ? Object["keys"](_0x3e95ae["message"])["forEach"](_0x36b842 => {
      const _0x35e3a0 = _0x3e95ae["message"][_0x36b842];
      _0x5d4921 += "  \u2022 " + _0x36b842 + '\x20(' + (Array["isArray"](_0x35e3a0) ? _0x765bf0["zkXMp"] : typeof _0x35e3a0) + ')\x0a';
    }) : _0x5d4921 += '\x20\x20' + colors["dim"] + "(no message object)" + colors["reset"] + '\x0a';
    _0x5d4921 += '\x0a', _0x5d4921 += colors["yellow"] + "FULL MESSAGE STRUCTURE:" + colors["reset"] + '\x0a', _0x5d4921 += _0x3f4ba4 + '\x0a', _0x5d4921 += _0x765bf0["ViNvg"](deepInspect, _0x3e95ae, 15), _0x5d4921 += '\x0a' + _0x3f4ba4 + '\x0a', _0x5d4921 += _0xb8ceb + '\x0a\x0a', console["log"](_0x5d4921);
    const _0x47f8bd = _0x5d4921["replace"](/\x1b\[\d+m/g, ''),
      _0x428872 = _0x765bf0["Xlnpk"](getLogDir);
    if (!fs["existsSync"](_0x428872)) fs["mkdirSync"](_0x428872, {
      'recursive': !![]
    });
    return fs["appendFileSync"](_0x765bf0["tYnrA"](getLogFile), _0x47f8bd, _0x765bf0["eFRIy"]), _0x5d4921;
  },
  logQuick = (_0x14d3b1, _0x493c4c = "MSG") => {
    const _0x440f91 = {
        'QNihW': function (_0x3eb243, _0x2034e0) {
          return _0x3eb243(_0x2034e0);
        },
        'jvCjZ': function (_0x1759d2, _0x241f14) {
          return _0x1759d2 > _0x241f14;
        },
        'WVEpo': function (_0x27ceb3, _0x203351) {
          return _0x27ceb3 + _0x203351;
        },
        'EUdNx': function (_0x19731a) {
          return _0x19731a();
        },
        'CtMeL': "N/A",
        'MdfFu': "none"
      },
      _0x5b8305 = _0x440f91["QNihW"](getMessageTypes, _0x14d3b1?.["message"]),
      _0x3db148 = _0x440f91["QNihW"](checkViewOnceIndicators, _0x14d3b1?.["message"]),
      _0x26fbf6 = _0x440f91["jvCjZ"](_0x3db148["wrappers"]["length"], 0) || _0x440f91["jvCjZ"](_0x3db148["flags"]["length"], 0),
      _0x2e3bc1 = _0x26fbf6 ? colors["red"] + "[VIEW-ONCE]" + colors["reset"] : '';
    console["log"](_0x440f91["WVEpo"](_0x440f91["WVEpo"](colors["cyan"] + '[' + _0x440f91["EUdNx"](timestamp) + ']' + colors["reset"] + '\x20' + _0x493c4c + '\x20' + _0x2e3bc1, " JID: " + (_0x14d3b1?.["key"]?.["remoteJid"] || _0x440f91["CtMeL"])), " Types: " + (_0x5b8305["join"](',\x20') || _0x440f91["MdfFu"])));
  },
  clearLog = () => {
    const _0x6df71d = {
        'JJzOh': function (_0x21de37) {
          return _0x21de37();
        }
      },
      _0x31803d = _0x6df71d["JJzOh"](getLogFile);
    if (!fs["existsSync"](_0x31803d)) return ![];
    return fs["unlinkSync"](_0x31803d), console["log"](colors["green"] + '✓' + colors["reset"] + " Debug log cleared: " + _0x31803d), !![];
  };
module["exports"] = {
  'logMessage': logMessage,
  'logQuick': logQuick,
  'clearLog': clearLog,
  'LOG_FILE': getLogFile()
};
