'use strict';

const https = require("https"),
  fetchJson = _0x48eeab => {
    const _0x53ba8f = {
      'lebcg': function (_0x378a26, _0x4a954e) {
        return _0x378a26(_0x4a954e);
      },
      'YMTPR': "data",
      'Ziegp': "end",
      'rOcPY': "Mozilla/5.0",
      'FfaBu': "error"
    };
    return new Promise((_0x326474, _0x52d90d) => {
      const _0x506e7f = {
        'uTcYs': function (_0x81076e, _0x3796f3) {
          return _0x53ba8f["lebcg"](_0x81076e, _0x3796f3);
        },
        'WfHDM': _0x53ba8f["YMTPR"],
        'exeGg': _0x53ba8f["Ziegp"]
      };
      https["get"](_0x48eeab, {
        'headers': {
          'User-Agent': _0x53ba8f["rOcPY"]
        }
      }, _0x5a5362 => {
        let _0x2eaad3 = '';
        _0x5a5362['on'](_0x506e7f["WfHDM"], _0x5152b9 => {
          _0x2eaad3 += _0x5152b9;
        }), _0x5a5362['on'](_0x506e7f["exeGg"], () => {
          try {
            _0x506e7f["uTcYs"](_0x326474, JSON["parse"](_0x2eaad3));
          } catch (_0x29f049) {
            _0x506e7f["uTcYs"](_0x52d90d, _0x29f049);
          }
        });
      })['on'](_0x53ba8f["FfaBu"], _0x52d90d);
    });
  },
  getSectionEmoji = _0x321b83 => {
    const _0x327972 = {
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
    return _0x327972[_0x321b83] || '📌';
  },
  formatQuickSpecs = (_0x5e9caa = []) => {
    if (!Array["isArray"](_0x5e9caa) || !_0x5e9caa["length"]) return '';
    return _0x5e9caa["slice"](0, 5)["map"](_0x294a57 => '•\x20' + _0x294a57)["join"]('\x0a');
  },
  formatSpecs = (_0x5493d1 = []) => {
    const _0x3d8e1f = {
        'yNTDV': function (_0x7f1db, _0x34a987) {
          return _0x7f1db(_0x34a987);
        }
      },
      _0x2a781d = [];
    for (const _0x319507 of _0x5493d1) {
      if (!_0x319507?.["category"] || !Array["isArray"](_0x319507["items"])) continue;
      const _0x554cc6 = _0x3d8e1f["yNTDV"](getSectionEmoji, _0x319507["category"]);
      _0x2a781d["push"](_0x554cc6 + '\x20' + _0x319507["category"]);
      for (const _0x43bded of _0x319507["items"]) {
        if (!_0x43bded?.["label"] || !_0x43bded?.["value"]) continue;
        _0x2a781d["push"]('•\x20' + _0x43bded["label"] + ':\x20' + _0x43bded["value"]);
      }
      _0x2a781d["push"]('');
    }
    return _0x2a781d["join"]('\x0a')["trim"]();
  };
module["exports"] = async _0xa87cf9 => {
  const _0x37a6c5 = {
      'pMbqq': function (_0x589cc7, _0x1faf9b) {
        return _0x589cc7(_0x1faf9b);
      },
      'GjDBh': function (_0x33faad, _0x15fe9d) {
        return _0x33faad + _0x15fe9d;
      },
      'EEANz': function (_0x1add41, _0x5cf843) {
        return _0x1add41 + _0x5cf843;
      },
      'tFBxR': function (_0x5d351f, _0x3a6ef8) {
        return _0x5d351f + _0x3a6ef8;
      },
      'bMBYg': function (_0x33ba19, _0x1890fd) {
        return _0x33ba19 + _0x1890fd;
      },
      'HYapT': "\uD83D\uDCF1 GSMarena Command\n\n",
      'WDIlc': "Usage:\n",
      'OOqij': ".gsmarena <phone name>\n\n",
      'XKfRr': "Example:\n",
      'obeJO': ".gsmarena iPhone 15 Pro Max",
      'RVvDy': "https://eliteprotech-apis.zone.id/gsmarena?q=",
      'XktHH': function (_0x1a2440, _0x5122d4) {
        return _0x1a2440(_0x5122d4);
      },
      'ivZnK': "[GSM] API Error:",
      'DVtax': "\u274C Failed to fetch GSM data",
      'yslzH': function (_0x13db35, _0x3d739e) {
        return _0x13db35(_0x3d739e);
      },
      'aDqES': "\u274C Device not found",
      'KYNHS': function (_0x389c60, _0x573d60) {
        return _0x389c60(_0x573d60);
      },
      'VPLRJ': function (_0x953394, _0x24b542) {
        return _0x953394 || _0x24b542;
      },
      'RxTkM': "\u2022 No quick specs available",
      'KiOVa': "[GSM] Image Send Error:",
      'uAmsA': function (_0x46edd0, _0x116e8a) {
        return _0x46edd0 + _0x116e8a;
      },
      'UbpiH': function (_0x4b12c6, _0x1e3936) {
        return _0x4b12c6 + _0x1e3936;
      },
      'vLRlV': function (_0x1f3003, _0x5f57a7) {
        return _0x1f3003 + _0x5f57a7;
      },
      'DCLDu': "\u2705 Done"
    },
    {
      sock: _0x4f4a9d,
      jid: _0x513f0d,
      msg: _0x19e428,
      args: _0x3566e3,
      reply: _0x44bcf4
    } = _0xa87cf9,
    _0x9d0b5d = _0x3566e3["join"]('\x20')["trim"]();
  if (!_0x9d0b5d) return _0x37a6c5["pMbqq"](_0x44bcf4, _0x37a6c5["GjDBh"](_0x37a6c5["EEANz"](_0x37a6c5["tFBxR"](_0x37a6c5["bMBYg"](_0x37a6c5["HYapT"], _0x37a6c5["WDIlc"]), _0x37a6c5["OOqij"]), _0x37a6c5["XKfRr"]), _0x37a6c5["obeJO"]));
  const _0xb9366c = _0x37a6c5["bMBYg"](_0x37a6c5["RVvDy"], _0x37a6c5["XktHH"](encodeURIComponent, _0x9d0b5d));
  let _0x2dc158;
  try {
    _0x2dc158 = await _0x37a6c5["XktHH"](fetchJson, _0xb9366c);
  } catch (_0xe6086e) {
    return console["error"](_0x37a6c5["ivZnK"], _0xe6086e), _0x37a6c5["XktHH"](_0x44bcf4, _0x37a6c5["DVtax"]);
  }
  if (!_0x2dc158?.["status"] || !_0x2dc158?.["result"]) return _0x37a6c5["yslzH"](_0x44bcf4, _0x37a6c5["aDqES"]);
  const _0x465619 = _0x2dc158["result"],
    _0x4bf4c4 = _0x465619["name"] || _0x9d0b5d,
    _0x4d0123 = _0x465619["image"],
    _0x199a7e = _0x465619["url"] || _0xb9366c,
    _0x29eee3 = _0x37a6c5["KYNHS"](formatQuickSpecs, _0x465619["quickSpecs"]),
    _0xaef1c6 = _0x37a6c5["KYNHS"](formatSpecs, _0x465619["specs"]),
    _0x16be6c = _0x37a6c5["GjDBh"]("\uD83D\uDCF1 " + _0x4bf4c4 + '\x0a\x0a', _0x37a6c5["VPLRJ"](_0x29eee3, _0x37a6c5["RxTkM"]));
  try {
    _0x4d0123 && (await _0x4f4a9d["sendMessage"](_0x513f0d, {
      'image': {
        'url': _0x4d0123
      },
      'caption': _0x16be6c
    }, {
      'quoted': _0x19e428
    }));
  } catch (_0xd53805) {
    console["error"](_0x37a6c5["KiOVa"], _0xd53805);
  }
  const _0x393efb = _0x37a6c5["uAmsA"](_0x37a6c5["UbpiH"](_0x37a6c5["vLRlV"](_0x37a6c5["GjDBh"]("\uD83D\uDCF1 " + _0x4bf4c4 + '\x0a\x0a', "\uD83D\uDD17 Source:\n" + _0x199a7e + '\x0a\x0a'), _0x29eee3 ? "\u26A1 Quick Specs\n" + _0x29eee3 + '\x0a\x0a' : ''), _0xaef1c6 ? "\uD83D\uDCCB Full Specs\n\n" + _0xaef1c6 + '\x0a\x0a' : ''), _0x37a6c5["DCLDu"]);
  return _0x4f4a9d["sendMessage"](_0x513f0d, {
    'text': _0x393efb
  }, {
    'quoted': _0x19e428
  });
};
