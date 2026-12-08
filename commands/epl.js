'use strict';

const axios = require("axios"),
  API_URL = "https://api.princetechn.com/api/football/epl/standings?apikey=prince",
  TIMEOUT = 15000;
module["exports"] = async _0xd4bef => {
  const _0x575d0b = {
      'Gvrra': function (_0x43566d, _0x14bee1) {
        return _0x43566d(_0x14bee1);
      },
      'vlOaZ': function (_0x3235fd, _0x4e4e4f) {
        return _0x3235fd + _0x4e4e4f;
      },
      'kGDBT': function (_0x311ab8, _0x6e5b32) {
        return _0x311ab8(_0x6e5b32);
      },
      'kapph': function (_0x38b640, _0x1f451c) {
        return _0x38b640(_0x1f451c);
      },
      'kQMOF': function (_0x5b7339, _0x1d0af3) {
        return _0x5b7339(_0x1d0af3);
      },
      'SQVMG': function (_0x54a728, _0x2db036) {
        return _0x54a728(_0x2db036);
      },
      'mAKmq': function (_0x4ecc36, _0x3b2250) {
        return _0x4ecc36 < _0x3b2250;
      },
      'MoaCf': function (_0x3a9aa2, _0x13cd70) {
        return _0x3a9aa2 === _0x13cd70;
      },
      'IdoWA': function (_0x18b5c5, _0x2b8433) {
        return _0x18b5c5 >= _0x2b8433;
      },
      'WJORq': function (_0xac3fa1, _0x44bfae) {
        return _0xac3fa1 < _0x44bfae;
      },
      'gsGKx': function (_0x5a25d8, _0x5a5059) {
        return _0x5a25d8 >= _0x5a5059;
      },
      'oTkQW': function (_0x451ed0, _0x78b1f6) {
        return _0x451ed0 === _0x78b1f6;
      },
      'hJBrr': "none",
      'FpldK': function (_0x5f53df, _0x4d219f) {
        return _0x5f53df === _0x4d219f;
      },
      'pDhNk': function (_0x1206e6, _0x2dfc7a) {
        return _0x1206e6 == _0x2dfc7a;
      },
      'bIItx': function (_0x2010b5, _0x439671) {
        return _0x2010b5(_0x439671);
      },
      'xTifw': "No standings data found.",
      'Llmyn': "```\n",
      'YKBhI': "#  Team            P  W  D  L  GD  Pts\n",
      'UWAtp': "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n",
      'CwUTX': "\uD83D\uDFE2 UCL  |  \uD83D\uDD35 UEL  |  \uD83D\uDD34 Relegation",
      'csggZ': function (_0x192bbe, _0x29f37d, _0x1f8a00) {
        return _0x192bbe(_0x29f37d, _0x1f8a00);
      },
      'VnQcA': "[EPL_TABLE]",
      'LuFeY': function (_0x40cf42, _0x11742d) {
        return _0x40cf42(_0x11742d);
      }
    },
    {
      sock: _0x438480,
      msg: _0x584d3c,
      jid: _0x347840,
      reply: _0x3476d6,
      react: _0x36cbef,
      prefix: _0x1308cb,
      command: _0xe655ed
    } = _0xd4bef,
    _0x38e5c7 = _0x575d0b["oTkQW"](_0x1308cb, _0x575d0b["hJBrr"]) || _0x575d0b["FpldK"](_0x1308cb, '') || _0x575d0b["pDhNk"](_0x1308cb, null) ? '' : _0x1308cb,
    _0x5a61c9 = '' + _0x38e5c7 + _0xe655ed;
  await _0x575d0b["bIItx"](_0x36cbef, '⏳');
  try {
    const {
        data: _0x25a235
      } = await axios["get"](API_URL, {
        'timeout': TIMEOUT
      }),
      _0x4cc112 = _0x25a235?.["result"]?.["standings"];
    if (!_0x4cc112 || _0x575d0b["oTkQW"](_0x4cc112["length"], 0)) throw new Error(_0x575d0b["xTifw"]);
    let _0x3a408f = _0x575d0b["Llmyn"];
    return _0x3a408f += _0x575d0b["YKBhI"], _0x3a408f += _0x575d0b["UWAtp"], _0x4cc112["forEach"]((_0x34ae38, _0x1df981) => {
      let _0x25fdf5 = _0x34ae38["team"]["replace"](/ FC| AFC| & Hove Albion/g, '')["substring"](0, 15)["padEnd"](15, '\x20');
      const _0x1c603e = _0x575d0b["Gvrra"](String, _0x575d0b["vlOaZ"](_0x1df981, 1))["padStart"](2, '\x20'),
        _0x3ebfe3 = _0x575d0b["kGDBT"](String, _0x34ae38["played"])["padStart"](2, '\x20'),
        _0x3614c1 = _0x575d0b["kapph"](String, _0x34ae38["won"])["padStart"](2, '\x20'),
        _0x557b75 = _0x575d0b["kQMOF"](String, _0x34ae38["draw"])["padStart"](2, '\x20'),
        _0x4fdeda = _0x575d0b["kGDBT"](String, _0x34ae38["lost"])["padStart"](2, '\x20'),
        _0x1ca5e8 = _0x575d0b["kGDBT"](String, _0x34ae38["goalDifference"])["padStart"](3, '\x20'),
        _0x59681a = _0x575d0b["SQVMG"](String, _0x34ae38["points"])["padStart"](2, '\x20');
      let _0x784398 = '\x20\x20';
      if (_0x575d0b["mAKmq"](_0x1df981, 4)) _0x784398 = '🟢';else {
        if (_0x575d0b["MoaCf"](_0x1df981, 4)) _0x784398 = '🔵';else {
          if (_0x575d0b["IdoWA"](_0x1df981, 17)) _0x784398 = '🔴';
        }
      }
      let _0xf9e39 = '\x20\x20';
      if (_0x575d0b["WJORq"](_0x1df981, 4)) _0xf9e39 = '🟢';else {
        if (_0x575d0b["gsGKx"](_0x1df981, 17)) _0xf9e39 = '🔴';
      }
      _0x3a408f += _0x1c603e + '\x20' + _0x25fdf5 + '\x20' + _0x3ebfe3 + '\x20' + _0x3614c1 + '\x20' + _0x557b75 + '\x20' + _0x4fdeda + '\x20' + _0x1ca5e8 + '\x20' + _0x59681a + '\x0a';
    }), _0x3a408f += _0x575d0b["Llmyn"], _0x3a408f += _0x575d0b["CwUTX"], await _0x575d0b["kQMOF"](_0x36cbef, '✅'), _0x575d0b["csggZ"](setTimeout, () => {
      _0x438480["sendMessage"](_0x347840, {
        'react': {
          'text': '',
          'key': _0x584d3c["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x575d0b["csggZ"](_0x3476d6, "\u26BD *PREMIER LEAGUE TABLE*\n\n" + _0x3a408f, {
      'quoted': _0x584d3c
    });
  } catch (_0x3a337b) {
    return console["error"](_0x575d0b["VnQcA"], _0x3a337b["message"]), await _0x575d0b["LuFeY"](_0x36cbef, '❌'), _0x575d0b["LuFeY"](_0x3476d6, "\u274C Failed to fetch EPL standings.\n_" + _0x3a337b["message"] + '_');
  }
};
