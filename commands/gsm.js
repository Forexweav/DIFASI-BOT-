'use strict';

const https = require("https"),
  fetchJson = _0x591a1f => {
    const _0x4b8c68 = {
      'sYbYs': "data",
      'BobMR': "end",
      'SBQSn': function (_0x416804, _0x42702d) {
        return _0x416804(_0x42702d);
      },
      'OVYsI': function (_0x28778b, _0xee7f54) {
        return _0x28778b(_0xee7f54);
      },
      'JUXPf': "Mozilla/5.0",
      'oLkcU': "error"
    };
    return new Promise((_0x68cbae, _0x36af75) => {
      const _0x219ac4 = {
        'wjZjD': function (_0x2fd68a, _0x437344) {
          return _0x4b8c68["SBQSn"](_0x2fd68a, _0x437344);
        },
        'ZOrqX': function (_0x343ac1, _0xd4f093) {
          return _0x4b8c68["OVYsI"](_0x343ac1, _0xd4f093);
        }
      };
      https["get"](_0x591a1f, {
        'headers': {
          'User-Agent': _0x4b8c68["JUXPf"]
        }
      }, _0x4a47cc => {
        let _0x2afd65 = '';
        _0x4a47cc['on'](_0x4b8c68["sYbYs"], _0x2cf9f6 => {
          _0x2afd65 += _0x2cf9f6;
        }), _0x4a47cc['on'](_0x4b8c68["BobMR"], () => {
          try {
            _0x219ac4["wjZjD"](_0x68cbae, JSON["parse"](_0x2afd65));
          } catch (_0x5e48ea) {
            _0x219ac4["ZOrqX"](_0x36af75, _0x5e48ea);
          }
        });
      })['on'](_0x4b8c68["oLkcU"], _0x36af75);
    });
  },
  getSectionEmoji = _0x321d15 => {
    const _0x491f73 = {
      'Display': '📱',
      'Platform': '🧠',
      'Memory': '💾',
      'Main\x20Camera': '📷',
      'Battery': '🔋',
      'Sound': '🔊',
      'Comms': '🌐',
      'Features': '✨',
      'Selfie': '🤳',
      'Body': '🪶',
      'Network': '📡'
    };
    return _0x491f73[_0x321d15] || '📌';
  },
  formatQuickSpecs = (_0x3de078 = []) => {
    if (!Array["isArray"](_0x3de078) || !_0x3de078["length"]) return '';
    return _0x3de078["slice"](0, 5)["map"](_0x21b0ab => '•\x20' + _0x21b0ab)["join"]('\x0a');
  },
  formatSpecs = (_0x2f7ef8 = []) => {
    const _0x195811 = {
        'iFGCa': function (_0x226e13, _0x3adb4f) {
          return _0x226e13(_0x3adb4f);
        }
      },
      _0x30cc8f = [];
    for (const _0x5ae02e of _0x2f7ef8) {
      if (!_0x5ae02e?.["category"] || !Array["isArray"](_0x5ae02e["items"])) continue;
      const _0x1ad752 = _0x195811["iFGCa"](getSectionEmoji, _0x5ae02e["category"]);
      _0x30cc8f["push"](_0x1ad752 + '\x20' + _0x5ae02e["category"]);
      for (const _0x32d94c of _0x5ae02e["items"]) {
        if (!_0x32d94c?.["label"] || !_0x32d94c?.["value"]) continue;
        _0x30cc8f["push"]('•\x20' + _0x32d94c["label"] + ':\x20' + _0x32d94c["value"]);
      }
      _0x30cc8f["push"]('');
    }
    return _0x30cc8f["join"]('\x0a')["trim"]();
  };
module["exports"] = async _0x534120 => {
  const _0x102b30 = {
      'styor': function (_0x3f8a68, _0x42f4aa) {
        return _0x3f8a68(_0x42f4aa);
      },
      'MHutl': function (_0x26ed8f, _0x16dd86) {
        return _0x26ed8f + _0x16dd86;
      },
      'sRsPk': "\uD83D\uDCF1 GSM Command\n\n",
      'jfmqN': "Usage:\n",
      'SLVob': ".gsm <phone name>\n\n",
      'ziYWT': "Example:\n",
      'szEYB': ".gsm iPhone 15 Pro Max",
      'FKURk': function (_0x473dce, _0x2a6402) {
        return _0x473dce + _0x2a6402;
      },
      'SLaPW': "https://eliteprotech-apis.zone.id/gsmarena?q=",
      'GACix': function (_0x30e64f, _0x44456a) {
        return _0x30e64f(_0x44456a);
      },
      'eiULc': function (_0x443383, _0x5e77a9) {
        return _0x443383(_0x5e77a9);
      },
      'xhoDc': "[GSM] API Error:",
      'FDOgU': function (_0x2e1b3b, _0x30749b) {
        return _0x2e1b3b(_0x30749b);
      },
      'AZcey': "\u274C Failed to fetch GSM data",
      'GlIaA': function (_0x3c3cb6, _0x4ac0f7) {
        return _0x3c3cb6(_0x4ac0f7);
      },
      'QMcuG': "\u274C Device not found",
      'WEjqb': function (_0x2ac4d1, _0x5d7c99) {
        return _0x2ac4d1 || _0x5d7c99;
      },
      'KwTnE': "\u2022 No quick specs available",
      'RSLRZ': "[GSM] Image Send Error:",
      'sYClC': function (_0x24b9e7, _0x2a7e8c) {
        return _0x24b9e7 + _0x2a7e8c;
      },
      'IsejV': function (_0x533f0e, _0x4b4fa9) {
        return _0x533f0e + _0x4b4fa9;
      },
      'FGPro': "\u2705 Done"
    },
    {
      sock: _0x2b8fec,
      jid: _0x28db52,
      msg: _0x3874a9,
      args: _0x369729,
      reply: _0x77f576
    } = _0x534120,
    _0x38e7e2 = _0x369729["join"]('\x20')["trim"]();
  if (!_0x38e7e2) return _0x102b30["styor"](_0x77f576, _0x102b30["MHutl"](_0x102b30["MHutl"](_0x102b30["MHutl"](_0x102b30["MHutl"](_0x102b30["sRsPk"], _0x102b30["jfmqN"]), _0x102b30["SLVob"]), _0x102b30["ziYWT"]), _0x102b30["szEYB"]));
  const _0x145460 = _0x102b30["FKURk"](_0x102b30["SLaPW"], _0x102b30["GACix"](encodeURIComponent, _0x38e7e2));
  let _0x1023cc;
  try {
    _0x1023cc = await _0x102b30["eiULc"](fetchJson, _0x145460);
  } catch (_0x23b65b) {
    return console["error"](_0x102b30["xhoDc"], _0x23b65b), _0x102b30["FDOgU"](_0x77f576, _0x102b30["AZcey"]);
  }
  if (!_0x1023cc?.["status"] || !_0x1023cc?.["result"]) return _0x102b30["GlIaA"](_0x77f576, _0x102b30["QMcuG"]);
  const _0x54b951 = _0x1023cc["result"],
    _0x3157e0 = _0x54b951["name"] || _0x38e7e2,
    _0x44c468 = _0x54b951["image"],
    _0x2fb49e = _0x54b951["url"] || _0x145460,
    _0x1c26e3 = _0x102b30["styor"](formatQuickSpecs, _0x54b951["quickSpecs"]),
    _0x140692 = _0x102b30["FDOgU"](formatSpecs, _0x54b951["specs"]),
    _0x5e6d23 = _0x102b30["MHutl"]("\uD83D\uDCF1 " + _0x3157e0 + '\x0a\x0a', _0x102b30["WEjqb"](_0x1c26e3, _0x102b30["KwTnE"]));
  try {
    _0x44c468 && (await _0x2b8fec["sendMessage"](_0x28db52, {
      'image': {
        'url': _0x44c468
      },
      'caption': _0x5e6d23
    }, {
      'quoted': _0x3874a9
    }));
  } catch (_0x15220d) {
    console["error"](_0x102b30["RSLRZ"], _0x15220d);
  }
  const _0x4436df = _0x102b30["sYClC"](_0x102b30["MHutl"](_0x102b30["sYClC"](_0x102b30["IsejV"]("\uD83D\uDCF1 " + _0x3157e0 + '\x0a\x0a', "\uD83D\uDD17 Source:\n" + _0x2fb49e + '\x0a\x0a'), _0x1c26e3 ? "\u26A1 Quick Specs\n" + _0x1c26e3 + '\x0a\x0a' : ''), _0x140692 ? "\uD83D\uDCCB Full Specs\n\n" + _0x140692 + '\x0a\x0a' : ''), _0x102b30["FGPro"]);
  return _0x2b8fec["sendMessage"](_0x28db52, {
    'text': _0x4436df
  }, {
    'quoted': _0x3874a9
  });
};
