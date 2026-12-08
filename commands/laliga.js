'use strict';

const axios = require("axios"),
  API_URL = "https://api.princetechn.com/api/football/laliga/standings?apikey=prince",
  TIMEOUT = 15000;
function formatTeamName(_0x5416b5) {
  const _0x15117f = {
      'dTikE': "Barcelona",
      'NiCoQ': "Atl\xE9tico Madrid",
      'KnsuD': "Real Madrid",
      'zDBHR': "Real Betis",
      'jmXmP': "Real Sociedad",
      'DIfYO': "Sevilla",
      'cMuoR': "Alav\xE9s",
      'qRIIK': "Celta Vigo",
      'UCmMQ': "Deportivo",
      'frstk': "Osasuna",
      'vJYPl': "Racing",
      'nnXqu': "Levante",
      'uyLkF': "Elche",
      'hCjkn': "Villarreal",
      'qDdix': "Athletic Club",
      'OzoXJ': "Getafe",
      'XWfOC': "Rayo Vallecano",
      'BPWum': "Espanyol",
      'SmSkR': "Valencia",
      'rPSdk': "M\xE1laga"
    },
    _0x4962bb = {
      'FC\x20Barcelona': _0x15117f["dTikE"],
      'Club\x20Atlético\x20de\x20Madrid': _0x15117f["NiCoQ"],
      'Real\x20Madrid\x20CF': _0x15117f["KnsuD"],
      'Real\x20Betis\x20Balompié': _0x15117f["zDBHR"],
      'Real\x20Sociedad\x20de\x20Fútbol': _0x15117f["jmXmP"],
      'Sevilla\x20FC': _0x15117f["DIfYO"],
      'Deportivo\x20Alavés': _0x15117f["cMuoR"],
      'RC\x20Celta\x20de\x20Vigo': _0x15117f["qRIIK"],
      'RC\x20Deportivo\x20La\x20Coruña': _0x15117f["UCmMQ"],
      'CA\x20Osasuna': _0x15117f["frstk"],
      'Real\x20Racing\x20Club\x20de\x20Santander': _0x15117f["vJYPl"],
      'Levante\x20UD': _0x15117f["nnXqu"],
      'Elche\x20CF': _0x15117f["uyLkF"],
      'Villarreal\x20CF': _0x15117f["hCjkn"],
      'Athletic\x20Club': _0x15117f["qDdix"],
      'Getafe\x20CF': _0x15117f["OzoXJ"],
      'Rayo\x20Vallecano\x20de\x20Madrid': _0x15117f["XWfOC"],
      'RCD\x20Espanyol\x20de\x20Barcelona': _0x15117f["BPWum"],
      'Valencia\x20CF': _0x15117f["SmSkR"],
      'Málaga\x20CF': _0x15117f["rPSdk"]
    };
  let _0x5d805b = _0x4962bb[_0x5416b5] || _0x5416b5["replace"](/ FC| CF| UD| CA| RC| RCD/g, '')["trim"]();
  return _0x5d805b["substring"](0, 16)["padEnd"](16, '\x20');
}
module["exports"] = async _0x2714e8 => {
  const _0x1d7bc4 = {
      'sgYqH': function (_0x37ab77, _0x58e275) {
        return _0x37ab77(_0x58e275);
      },
      'nCljW': function (_0x1deca6, _0x51f294) {
        return _0x1deca6 + _0x51f294;
      },
      'qeDgh': function (_0x491577, _0x21683c) {
        return _0x491577(_0x21683c);
      },
      'bEKwC': function (_0x407e10, _0x2ba2bf) {
        return _0x407e10(_0x2ba2bf);
      },
      'wihet': function (_0x13c2e4, _0x3a07f7) {
        return _0x13c2e4(_0x3a07f7);
      },
      'KNGUk': function (_0xcd4157, _0x521c05) {
        return _0xcd4157 === _0x521c05;
      },
      'tnxhD': "none",
      'VjMWU': function (_0x1edba3, _0xa5f858) {
        return _0x1edba3 == _0xa5f858;
      },
      'zOWSJ': function (_0x55d1fe, _0x26843f) {
        return _0x55d1fe(_0x26843f);
      },
      'RfMoT': function (_0x48fca8, _0x4a5b58) {
        return _0x48fca8 === _0x4a5b58;
      },
      'QpEho': "No standings data found.",
      'ozDqt': "```\n",
      'wiyBT': "#  Team             P  W  D  L  GD  Pts\n",
      'dskXi': "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n",
      'PPbjt': "\uD83D\uDFE2 UCL  |  \uD83D\uDD35 UEL  |  \uD83D\uDFE0 UECL  |  \uD83D\uDD34 Relegation",
      'PpCDA': function (_0x3e3da1, _0xe07527) {
        return _0x3e3da1(_0xe07527);
      },
      'yFaFc': function (_0x349af7, _0x142808, _0x3deb7f) {
        return _0x349af7(_0x142808, _0x3deb7f);
      },
      'JQvCr': "[LALIGA_TABLE]",
      'wNCJO': function (_0xbb531b, _0x13cdd2) {
        return _0xbb531b(_0x13cdd2);
      }
    },
    {
      sock: _0x409383,
      msg: _0x455f32,
      jid: _0x4c83d7,
      reply: _0x36b180,
      react: _0x569759,
      prefix: _0x5415e6,
      command: _0xdf922f
    } = _0x2714e8,
    _0x3614 = _0x1d7bc4["KNGUk"](_0x5415e6, _0x1d7bc4["tnxhD"]) || _0x1d7bc4["KNGUk"](_0x5415e6, '') || _0x1d7bc4["VjMWU"](_0x5415e6, null) ? '' : _0x5415e6,
    _0x3ffe37 = '' + _0x3614 + _0xdf922f;
  await _0x1d7bc4["zOWSJ"](_0x569759, '⏳');
  try {
    const {
        data: _0x2a0055
      } = await axios["get"](API_URL, {
        'timeout': TIMEOUT
      }),
      _0x33a077 = _0x2a0055?.["result"]?.["standings"];
    if (!_0x33a077 || _0x1d7bc4["RfMoT"](_0x33a077["length"], 0)) throw new Error(_0x1d7bc4["QpEho"]);
    let _0x292b79 = _0x1d7bc4["ozDqt"];
    return _0x292b79 += _0x1d7bc4["wiyBT"], _0x292b79 += _0x1d7bc4["dskXi"], _0x33a077["forEach"]((_0x3f7dfe, _0x23c000) => {
      const _0x9016b = _0x1d7bc4["sgYqH"](formatTeamName, _0x3f7dfe["team"]),
        _0x304ea7 = _0x1d7bc4["sgYqH"](String, _0x1d7bc4["nCljW"](_0x23c000, 1))["padStart"](2, '\x20'),
        _0x255b52 = _0x1d7bc4["sgYqH"](String, _0x3f7dfe["played"])["padStart"](2, '\x20'),
        _0x1382a4 = _0x1d7bc4["qeDgh"](String, _0x3f7dfe["won"])["padStart"](2, '\x20'),
        _0x4dbf1e = _0x1d7bc4["bEKwC"](String, _0x3f7dfe["draw"])["padStart"](2, '\x20'),
        _0x26a44e = _0x1d7bc4["qeDgh"](String, _0x3f7dfe["lost"])["padStart"](2, '\x20'),
        _0x2ac38f = _0x1d7bc4["bEKwC"](String, _0x3f7dfe["goalDifference"])["padStart"](3, '\x20'),
        _0x5b7dcc = _0x1d7bc4["wihet"](String, _0x3f7dfe["points"])["padStart"](2, '\x20');
      _0x292b79 += _0x304ea7 + '\x20' + _0x9016b + '\x20' + _0x255b52 + '\x20' + _0x1382a4 + '\x20' + _0x4dbf1e + '\x20' + _0x26a44e + '\x20' + _0x2ac38f + '\x20' + _0x5b7dcc + '\x0a';
    }), _0x292b79 += _0x1d7bc4["ozDqt"], _0x292b79 += _0x1d7bc4["PPbjt"], await _0x1d7bc4["PpCDA"](_0x569759, '✅'), _0x1d7bc4["yFaFc"](setTimeout, () => {
      _0x409383["sendMessage"](_0x4c83d7, {
        'react': {
          'text': '',
          'key': _0x455f32["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x1d7bc4["yFaFc"](_0x36b180, "\uD83C\uDDEA\uD83C\uDDF8 *LA LIGA TABLE*\n\n" + _0x292b79, {
      'quoted': _0x455f32
    });
  } catch (_0x2cf24e) {
    return console["error"](_0x1d7bc4["JQvCr"], _0x2cf24e["message"]), await _0x1d7bc4["bEKwC"](_0x569759, '❌'), _0x1d7bc4["wNCJO"](_0x36b180, "\u274C Failed to fetch La Liga standings.\n_" + _0x2cf24e["message"] + '_');
  }
};
