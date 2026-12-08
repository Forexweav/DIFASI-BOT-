'use strict';

const {
    isBotAdmin,
    isSenderAdmin,
    getGroupSettings,
    addWarn,
    resetWarns,
    jidToNum
  } = require("./utils"),
  {
    get
  } = require("./configContext"),
  BOT_WORDS = /\b(sudo|pong|ms\b|uptime|mode|alive|status|menu|owner|version|creator|developer|ping|tag|tagall)\b/i,
  BOT_COMMANDS = new Set(["ping", "menu", "uptime", "status", "mode", "alive", "owner", "version", "about", "help", "commands", "dev", "creator", "tag", "tagall"]);
function hasRepeatedChar(_0x422eaf) {
  return /(.)\1{6,}/["test"](_0x422eaf);
}
function hasSuspiciousLines(_0x31f651) {
  const _0x4e56e8 = {
      'fdBVo': function (_0x8e8600, _0x5b46ff) {
        return _0x8e8600 <= _0x5b46ff;
      },
      'oIxZf': function (_0x4f69a3, _0x3d7151) {
        return _0x4f69a3 === _0x3d7151;
      },
      'zkgxO': function (_0x267208, _0x4aa862) {
        return _0x267208 >= _0x4aa862;
      },
      'eyISK': function (_0x1950da, _0x400580) {
        return _0x1950da >= _0x400580;
      },
      'qpImt': function (_0x266d31, _0x306b76) {
        return _0x266d31 >= _0x306b76;
      },
      'vlVDE': function (_0x4cb5d0, _0x3abf40) {
        return _0x4cb5d0 >= _0x3abf40;
      }
    },
    _0x793227 = _0x31f651["split"]('\x0a');
  if (_0x4e56e8["fdBVo"](_0x793227["length"], 3)) return ![];
  let _0x146275 = 0,
    _0x1ac555 = 0,
    _0x29e4d2 = 0,
    _0x11a3f6 = 0;
  for (const _0x9069f9 of _0x793227) {
    const _0x458918 = _0x9069f9["trim"]();
    if (!_0x458918) continue;
    if (_0x4e56e8["fdBVo"](_0x458918["length"], 10) && _0x4e56e8["oIxZf"](/\s/["test"](_0x458918), ![])) _0x146275++;
    if (/^@\d+$/["test"](_0x458918)) _0x1ac555++;
    if (/^\.{3,}$/["test"](_0x458918["replace"](/\s/g, ''))) _0x29e4d2++;
    if (/^@\d*$/["test"](_0x458918)) _0x11a3f6++;
  }
  return _0x4e56e8["zkgxO"](_0x146275, 5) || _0x4e56e8["eyISK"](_0x1ac555, 3) || _0x4e56e8["qpImt"](_0x29e4d2, 3) || _0x4e56e8["vlVDE"](_0x11a3f6, 4);
}
function isForwardedOrNewsletter(_0x3722d9) {
  const _0x1ce451 = _0x3722d9["message"]?.["extendedTextMessage"]?.["contextInfo"] || _0x3722d9["message"]?.["imageMessage"]?.["contextInfo"] || _0x3722d9["message"]?.["videoMessage"]?.["contextInfo"] || _0x3722d9["message"]?.["documentMessage"]?.["contextInfo"] || _0x3722d9["message"]?.["audioMessage"]?.["contextInfo"] || _0x3722d9["message"]?.["stickerMessage"]?.["contextInfo"];
  if (!_0x1ce451) return ![];
  return _0x1ce451["isForwarded"] || !!_0x1ce451["forwardedNewsletterMessageInfo"];
}
function isNonLetterPrefix(_0x2b9465) {
  return /^[.,?!;:'"#@$%^&*()\-_=+[\]{}|\\<>~`]\w+/["test"](_0x2b9465);
}
function getQuotedInfo(_0x5f33db) {
  const _0x3a0d46 = _0x5f33db["message"]?.["extendedTextMessage"]?.["contextInfo"] || _0x5f33db["message"]?.["imageMessage"]?.["contextInfo"] || _0x5f33db["message"]?.["videoMessage"]?.["contextInfo"] || _0x5f33db["message"]?.["documentMessage"]?.["contextInfo"] || _0x5f33db["message"]?.["audioMessage"]?.["contextInfo"] || _0x5f33db["message"]?.["stickerMessage"]?.["contextInfo"];
  if (!_0x3a0d46 || !_0x3a0d46["quotedMessage"]) return null;
  return {
    'stanzaId': _0x3a0d46["stanzaId"],
    'sender': _0x3a0d46["participant"] || _0x3a0d46["remoteJid"]
  };
}
const instances = new Map();
function getBaseDir() {
  const _0x3440e3 = {
      'iUlAG': function (_0x59fdea) {
        return _0x59fdea();
      },
      'PApXl': "default"
    },
    _0x3da151 = _0x3440e3["iUlAG"](get);
  return _0x3da151["baseDir"] || _0x3440e3["PApXl"];
}
function getInstance() {
  const _0x30e6cd = {
      'HByau': function (_0x5f0b4d) {
        return _0x5f0b4d();
      }
    },
    _0x268491 = _0x30e6cd["HByau"](getBaseDir);
  return !instances["has"](_0x268491) && instances["set"](_0x268491, new AntiBot()), instances["get"](_0x268491);
}
class AntiBot {
  constructor() {
    const _0x2bd153 = {
        'lhaRd': "1|2|5|4|0|3"
      },
      _0x3251c2 = _0x2bd153["lhaRd"]["split"]('|');
    let _0x2bdd4a = 0;
    while (!![]) {
      switch (_0x3251c2[_0x2bdd4a++]) {
        case '0':
          this["recentlyNuked"] = new Set();
          continue;
        case '1':
          this["userLastMsgTime"] = new Map();
          continue;
        case '2':
          this["botWordTimer"] = new Map();
          continue;
        case '3':
          this["_startIntervals"]();
          continue;
        case '4':
          this["userHistory"] = new Map();
          continue;
        case '5':
          this["msgTimestamps"] = new Map();
          continue;
      }
      break;
    }
  }
  ["_startIntervals"]() {
    const _0xbee5c9 = {
      'mfohY': function (_0x56b07e, _0x1aadf8) {
        return _0x56b07e - _0x1aadf8;
      },
      'hyOre': function (_0x2f2510, _0x512ab3) {
        return _0x2f2510 < _0x512ab3;
      },
      'qGSxm': function (_0x4b6cfd, _0x2c282b) {
        return _0x4b6cfd === _0x2c282b;
      },
      'tFArC': function (_0x4beadc, _0x5b316d, _0xe193e) {
        return _0x4beadc(_0x5b316d, _0xe193e);
      },
      'GPRjh': function (_0x4cef81, _0x2b0ecb) {
        return _0x4cef81 * _0x2b0ecb;
      },
      'iLDpd': function (_0x4b0ff6, _0x401fdc, _0x40be7e) {
        return _0x4b0ff6(_0x401fdc, _0x40be7e);
      },
      'cWaSn': function (_0x265165, _0x4da9a6) {
        return _0x265165 * _0x4da9a6;
      },
      'aIAYF': function (_0x574b52, _0xab2207, _0x270c41) {
        return _0x574b52(_0xab2207, _0x270c41);
      }
    };
    _0xbee5c9["tFArC"](setInterval, () => {
      const _0x4c231d = _0xbee5c9["mfohY"](Date["now"](), 10000);
      for (const [_0x3b7020, _0xc71e83] of this["msgTimestamps"]) {
        if (_0xbee5c9["hyOre"](_0xc71e83, _0x4c231d)) this["msgTimestamps"]["delete"](_0x3b7020);
      }
    }, _0xbee5c9["GPRjh"](_0xbee5c9["GPRjh"](5, 60), 1000)), _0xbee5c9["iLDpd"](setInterval, () => {
      const _0x27f1af = _0xbee5c9["mfohY"](Date["now"](), 15000);
      for (const [_0xa139de, _0x5995e9] of this["userHistory"]["entries"]()) {
        const _0x3f8299 = _0x5995e9["filter"](_0x9cae8 => _0x9cae8["time"] > _0x27f1af);
        if (_0xbee5c9["qGSxm"](_0x3f8299["length"], 0)) this["userHistory"]["delete"](_0xa139de);else this["userHistory"]["set"](_0xa139de, _0x3f8299);
      }
    }, _0xbee5c9["cWaSn"](60, 1000)), _0xbee5c9["aIAYF"](setInterval, () => this["recentlyNuked"]["clear"](), _0xbee5c9["cWaSn"](_0xbee5c9["GPRjh"](5, 60), 1000));
  }
  async ["enforce"](_0x5b877d, _0x410377, _0x5c3df3, _0x4753c4, _0x5cc686) {
    const _0x151c0a = {
      'wtpMi': function (_0x14d336, _0x23a398, _0x15310d) {
        return _0x14d336(_0x23a398, _0x15310d);
      },
      'xfqqp': function (_0x2a5340, _0x5979cd) {
        return _0x2a5340(_0x5979cd);
      },
      'uDAMZ': function (_0x2b2a17, _0x230219, _0x398ea9, _0x294cf5) {
        return _0x2b2a17(_0x230219, _0x398ea9, _0x294cf5);
      },
      'SnWch': "warn",
      'ZzUHR': "delete",
      'qjMYR': "kick",
      'eyLuG': "remove",
      'jqaXU': function (_0xb632e7, _0x24aaac) {
        return _0xb632e7(_0x24aaac);
      },
      'hEYqq': function (_0x2ccd73, _0xd0fe96) {
        return _0x2ccd73 === _0xd0fe96;
      },
      'cNVkf': function (_0x30b1d6, _0x28a49e) {
        return _0x30b1d6 < _0x28a49e;
      },
      'OTzwG': function (_0x2cca6d, _0x456bf1) {
        return _0x2cca6d - _0x456bf1;
      },
      'TFAAX': function (_0x339523, _0x168cec) {
        return _0x339523 - _0x168cec;
      },
      'myJyH': function (_0x199f19, _0x836f13) {
        return _0x199f19 > _0x836f13;
      },
      'fCYNF': function (_0x3d0668, _0x365a7a) {
        return _0x3d0668 && _0x365a7a;
      },
      'CAeYz': function (_0xe48972, _0x5c60a3) {
        return _0xe48972 < _0x5c60a3;
      },
      'cFQHx': function (_0x4113e5, _0x24b1b0) {
        return _0x4113e5 <= _0x24b1b0;
      },
      'JYxBd': function (_0x5d81e2, _0x5e2c0a) {
        return _0x5d81e2(_0x5e2c0a);
      },
      'VhtXb': function (_0x48afdd, _0xf02a9a) {
        return _0x48afdd >= _0xf02a9a;
      },
      'zcrgX': function (_0xb91512, _0xde3757) {
        return _0xb91512(_0xde3757);
      },
      'HRGVQ': function (_0x3072a8, _0x5d7869) {
        return _0x3072a8(_0x5d7869);
      },
      'HBrnY': function (_0x562ced, _0x5634eb) {
        return _0x562ced(_0x5634eb);
      },
      'aeNTA': function (_0x2c4b5a, _0x46715e) {
        return _0x2c4b5a && _0x46715e;
      },
      'gVmLK': "imageMessage",
      'tfWeh': "videoMessage",
      'uCJCf': "documentMessage",
      'LltSY': "audioMessage",
      'mzujT': "stickerMessage",
      'VxpNc': function (_0x26ac92, _0x4fb110) {
        return _0x26ac92 < _0x4fb110;
      },
      'ueacJ': function (_0xbaa735, _0x43e4d0) {
        return _0xbaa735 < _0x43e4d0;
      },
      'qnFYN': function (_0x20b145, _0x568340) {
        return _0x20b145 / _0x568340;
      },
      'qiUSi': function (_0x66c14e, _0x59203d) {
        return _0x66c14e - _0x59203d;
      },
      'ScBrT': function (_0xa22878, _0x23f27e) {
        return _0xa22878 < _0x23f27e;
      },
      'xfIjm': function (_0x571e93, _0x38dfea) {
        return _0x571e93 === _0x38dfea;
      },
      'qFkly': function (_0x183806, _0x233eba) {
        return _0x183806 === _0x233eba;
      },
      'UFiAo': function (_0x1c0500, _0x3d9359) {
        return _0x1c0500 === _0x3d9359;
      },
      'JQpFS': function (_0x2bc30c, _0x1a6c22) {
        return _0x2bc30c === _0x1a6c22;
      },
      'HFvQO': function (_0x330657, _0x118128, _0x43787e, _0x26b7fb) {
        return _0x330657(_0x118128, _0x43787e, _0x26b7fb);
      },
      'cJxYa': "antibot"
    };
    try {
      if (!(await _0x151c0a["wtpMi"](isBotAdmin, _0x5b877d, _0x5c3df3))) return;
      const _0x415607 = _0x151c0a["xfqqp"](getGroupSettings, _0x5c3df3);
      if (!_0x415607["antibot"]) return;
      if (_0x410377["key"]["fromMe"]) return;
      if (await _0x151c0a["uDAMZ"](isSenderAdmin, _0x5b877d, _0x5c3df3, _0x4753c4)) return;
      const _0x4ad39c = _0x415607["antibotAction"] || _0x151c0a["SnWch"];
      if (![_0x151c0a["SnWch"], _0x151c0a["ZzUHR"], _0x151c0a["qjMYR"], _0x151c0a["eyLuG"]]["includes"](_0x4ad39c)) return;
      const _0x12d30e = _0x151c0a["jqaXU"](jidToNum, _0x4753c4);
      if (this["recentlyNuked"]["has"](_0x4753c4)) return;
      const _0x42d1d6 = Date["now"](),
        _0x359802 = (_0x410377["message"]?.["conversation"] || _0x410377["message"]?.["extendedTextMessage"]?.["text"] || _0x410377["message"]?.["imageMessage"]?.["caption"] || _0x410377["message"]?.["videoMessage"]?.["caption"] || _0x410377["message"]?.["documentMessage"]?.["caption"] || _0x410377["message"]?.["audioMessage"]?.["caption"] || '')["trim"](),
        _0x44bb0b = _0x5cc686["getStatus"](_0x4753c4),
        _0x5d5ef0 = this["userLastMsgTime"]["get"](_0x4753c4) || 0;
      this["userLastMsgTime"]["set"](_0x4753c4, _0x42d1d6);
      const _0x41f1f8 = _0x151c0a["xfqqp"](getQuotedInfo, _0x410377),
        _0x469dfc = _0x5b877d["user"]?.['id']?.["replace"](/:[0-9]+@/, '@') || _0x5b877d["user"]?.['id'] || '',
        _0x581d02 = _0x41f1f8?.["sender"] ? _0x151c0a["hEYqq"]((_0x41f1f8["sender"] || '')["replace"](/:[0-9]+@/, '@'), _0x469dfc) : ![];
      let _0x535809 = ![];
      if (_0x41f1f8?.["stanzaId"]) {
        const _0x2cb8a5 = this["msgTimestamps"]["get"](_0x41f1f8["stanzaId"]);
        if (_0x2cb8a5 && _0x151c0a["cNVkf"](_0x151c0a["OTzwG"](_0x42d1d6, _0x2cb8a5), 1000)) _0x535809 = !![];
      }
      this["msgTimestamps"]["set"](_0x410377["key"]['id'], _0x42d1d6);
      if (!_0x535809) {
        if (_0x151c0a["cNVkf"](_0x151c0a["TFAAX"](_0x42d1d6, _0x5d5ef0), 1000)) _0x535809 = !![];
        if (!_0x535809 && _0x151c0a["myJyH"](_0x359802["length"], 50) && !_0x44bb0b["typing"] && !_0x44bb0b["recording"]) _0x535809 = !![];
        if (_0x151c0a["fCYNF"](!_0x535809, _0x581d02) && _0x151c0a["CAeYz"](_0x359802["length"], 200) && BOT_WORDS["test"](_0x359802)) _0x535809 = !![];
        if (_0x151c0a["fCYNF"](!_0x535809, _0x581d02) && _0x151c0a["cFQHx"](_0x359802["length"], 20) && BOT_COMMANDS["has"](_0x359802["toLowerCase"]())) _0x535809 = !![];
        if (!_0x535809 && _0x151c0a["xfqqp"](hasRepeatedChar, _0x359802)) _0x535809 = !![];
        if (!_0x535809 && _0x151c0a["JYxBd"](hasSuspiciousLines, _0x359802)) _0x535809 = !![];
        if (!_0x535809 && _0x151c0a["jqaXU"](isNonLetterPrefix, _0x359802) && !_0x44bb0b["typing"]) _0x535809 = !![];
        if (!_0x535809 && !_0x44bb0b["typing"] && !_0x44bb0b["recording"] && _0x151c0a["myJyH"](_0x359802["length"], 10)) {
          const _0x41feb4 = _0x5cc686["addGhostStrike"](_0x4753c4);
          if (_0x151c0a["VhtXb"](_0x41feb4, 3)) _0x535809 = !![];
        }
        if (!_0x535809 && _0x151c0a["zcrgX"](isForwardedOrNewsletter, _0x410377)) {
          if (_0x151c0a["myJyH"](_0x359802["length"], 50) || _0x151c0a["HRGVQ"](hasRepeatedChar, _0x359802) || _0x151c0a["HBrnY"](hasSuspiciousLines, _0x359802) || BOT_WORDS["test"](_0x359802) || _0x151c0a["xfqqp"](isNonLetterPrefix, _0x359802)) _0x535809 = !![];
        }
        if (_0x151c0a["aeNTA"](!_0x535809, _0x359802) && _0x151c0a["myJyH"](_0x359802["length"], 50) && !_0x44bb0b["typing"] && !_0x44bb0b["recording"]) {
          const _0x2d230b = Object["keys"](_0x410377["message"] || {})[0],
            _0x3f902b = [_0x151c0a["gVmLK"], _0x151c0a["tfWeh"], _0x151c0a["uCJCf"], _0x151c0a["LltSY"], _0x151c0a["mzujT"]];
          if (_0x3f902b["includes"](_0x2d230b)) _0x535809 = !![];
        }
        if (!_0x535809) {
          const _0x35ffa6 = _0x41f1f8?.["sender"] || null,
            _0x3e310b = this["botWordTimer"]["get"](_0x4753c4),
            _0x2e7967 = _0x35ffa6 ? this["botWordTimer"]["get"](_0x35ffa6) : null;
          if (_0x3e310b && _0x151c0a["CAeYz"](_0x151c0a["TFAAX"](_0x42d1d6, _0x3e310b), 1000) || _0x2e7967 && _0x151c0a["VxpNc"](_0x151c0a["OTzwG"](_0x42d1d6, _0x2e7967), 1000)) _0x535809 = !![];
          if (BOT_WORDS["test"](_0x359802)) {
            this["botWordTimer"]["set"](_0x4753c4, _0x42d1d6);
            if (_0x35ffa6) this["botWordTimer"]["set"](_0x35ffa6, _0x42d1d6);
          }
        }
      }
      if (!_0x535809) {
        let _0x13e336 = this["userHistory"]["get"](_0x4753c4) || [];
        _0x13e336["push"]({
          'time': _0x42d1d6,
          'text': _0x359802
        }), _0x13e336 = _0x13e336["filter"](_0x3dd4be => _0x42d1d6 - _0x3dd4be["time"] < 15000), this["userHistory"]["set"](_0x4753c4, _0x13e336);
        if (_0x151c0a["VhtXb"](_0x13e336["length"], 3)) {
          let _0x1a2dd6 = 0;
          for (let _0x21688a = 1; _0x151c0a["ueacJ"](_0x21688a, _0x13e336["length"]); _0x21688a++) _0x1a2dd6 += _0x151c0a["TFAAX"](_0x13e336[_0x21688a]["time"], _0x13e336[_0x151c0a["TFAAX"](_0x21688a, 1)]["time"]);
          const _0x285377 = _0x151c0a["qnFYN"](_0x1a2dd6, _0x151c0a["qiUSi"](_0x13e336["length"], 1));
          if (_0x151c0a["ScBrT"](_0x285377, 2000)) _0x535809 = !![];
        }
      }
      if (!_0x535809) return;
      this["recentlyNuked"]["add"](_0x4753c4), this["userHistory"]["delete"](_0x4753c4);
      try {
        await _0x5b877d["sendMessage"](_0x5c3df3, {
          'delete': _0x410377["key"]
        });
      } catch (_0x5da1b4) {}
      if (_0x151c0a["xfIjm"](_0x4ad39c, _0x151c0a["ZzUHR"])) return;
      if (_0x151c0a["qFkly"](_0x4ad39c, _0x151c0a["qjMYR"])) {
        try {
          await _0x5b877d["groupParticipantsUpdate"](_0x5c3df3, [_0x4753c4], _0x151c0a["eyLuG"]);
        } catch (_0x1682b1) {}
        return;
      }
      if (_0x151c0a["UFiAo"](_0x4ad39c, _0x151c0a["eyLuG"])) {
        try {
          await _0x5b877d["groupParticipantsUpdate"](_0x5c3df3, [_0x4753c4], _0x151c0a["eyLuG"]), await _0x5b877d["sendMessage"](_0x5c3df3, {
            'text': "\uD83E\uDD16 @" + _0x12d30e + " removed \u2014 suspected bot",
            'mentions': [_0x4753c4]
          });
        } catch (_0x36c98a) {}
        return;
      }
      if (_0x151c0a["JQpFS"](_0x4ad39c, _0x151c0a["SnWch"])) {
        const _0x170cfa = _0x151c0a["HFvQO"](addWarn, _0x5c3df3, _0x12d30e, _0x151c0a["cJxYa"]);
        if (_0x151c0a["VhtXb"](_0x170cfa, 3)) {
          _0x151c0a["wtpMi"](resetWarns, _0x5c3df3, _0x12d30e);
          try {
            await _0x5b877d["groupParticipantsUpdate"](_0x5c3df3, [_0x4753c4], _0x151c0a["eyLuG"]), await _0x5b877d["sendMessage"](_0x5c3df3, {
              'text': "\uD83D\uDEA8 @" + _0x12d30e + " removed after *3 warnings!* (bot detection)",
              'mentions': [_0x4753c4]
            });
          } catch (_0x34febc) {}
        } else await _0x5b877d["sendMessage"](_0x5c3df3, {
          'text': "\u26A0\uFE0F *Warning " + _0x170cfa + "/3* \u2014 @" + _0x12d30e + "\nBot detected",
          'mentions': [_0x4753c4]
        });
      }
    } catch (_0x5f20bd) {}
  }
}
module["exports"] = {
  'enforce': (_0x5e061e, _0xc4acd, _0x7bb555, _0x39fe28, _0x1b1ced) => getInstance()["enforce"](_0x5e061e, _0xc4acd, _0x7bb555, _0x39fe28, _0x1b1ced)
};
