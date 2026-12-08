'use strict';

const axios = require("axios"),
  API_URL = "https://api.princetechn.com/api/football/epl/upcoming?apikey=prince",
  TIMEOUT = 15000;
module["exports"] = async _0x534331 => {
  const _0x2631f2 = {
      'dxCQm': "TBA",
      'nAkjq': function (_0x3de808, _0x1776e2) {
        return _0x3de808 === _0x1776e2;
      },
      'PPMko': "none",
      'LEwgV': function (_0x17b96e, _0x142ca2) {
        return _0x17b96e == _0x142ca2;
      },
      'KccWA': function (_0x5f0194, _0x242736) {
        return _0x5f0194(_0x242736);
      },
      'nPgPb': function (_0x277013, _0x363368) {
        return _0x277013 === _0x363368;
      },
      'AbDaU': "No upcoming fixtures found.",
      'yuTCz': function (_0x5a1696, _0x1fa189) {
        return _0x5a1696 >= _0x1fa189;
      },
      'bdImt': "Jan",
      'AnkWJ': "Feb",
      'LNIis': "Mar",
      'RPWBz': "Apr",
      'ViwmP': "May",
      'cdCHe': "Jun",
      'ivKYs': "Jul",
      'OWCZR': "Aug",
      'LfYLh': "Sep",
      'Ebaae': "Oct",
      'SpPsj': "Nov",
      'SXfkX': "Dec",
      'grKtq': function (_0x575dc2, _0x45ec93) {
        return _0x575dc2 - _0x45ec93;
      },
      'GuWbK': ":00 ",
      'wWDGN': function (_0x2e20c0, _0x50a325, _0x5bc151) {
        return _0x2e20c0(_0x50a325, _0x5bc151);
      },
      'qvZET': "[EPL_UPCOMING]",
      'omYdV': function (_0x35b848, _0x36c0c6) {
        return _0x35b848(_0x36c0c6);
      },
      'FORLN': function (_0x12cc40, _0x4888f7) {
        return _0x12cc40(_0x4888f7);
      }
    },
    {
      sock: _0x2392f7,
      msg: _0x29d1e3,
      jid: _0x3771c5,
      reply: _0xf5bc45,
      react: _0x38ca0f,
      prefix: _0x4f978d,
      command: _0x300ebc
    } = _0x534331,
    _0x35dff2 = _0x2631f2["nAkjq"](_0x4f978d, _0x2631f2["PPMko"]) || _0x2631f2["nAkjq"](_0x4f978d, '') || _0x2631f2["LEwgV"](_0x4f978d, null) ? '' : _0x4f978d,
    _0x34ee02 = '' + _0x35dff2 + _0x300ebc;
  await _0x2631f2["KccWA"](_0x38ca0f, '⏳');
  try {
    const {
        data: _0xa6167
      } = await axios["get"](API_URL, {
        'timeout': TIMEOUT
      }),
      _0x12a4ab = _0xa6167?.["result"]?.["upcomingMatches"];
    if (!_0x12a4ab || _0x2631f2["nPgPb"](_0x12a4ab["length"], 0)) throw new Error(_0x2631f2["AbDaU"]);
    const _0x4a6fce = {};
    _0x12a4ab["forEach"](_0x1771d8 => {
      const _0x30c5ff = _0x1771d8["matchday"] || _0x2631f2["dxCQm"];
      if (!_0x4a6fce[_0x30c5ff]) _0x4a6fce[_0x30c5ff] = [];
      _0x4a6fce[_0x30c5ff]["push"](_0x1771d8);
    });
    let _0x4a014b = "\u26BD *PREMIER LEAGUE FIXTURES*\n\n",
      _0x12ecdf = 0;
    const _0x5cec22 = Object["keys"](_0x4a6fce)["sort"]((_0x369870, _0xcb1de4) => _0x369870 - _0xcb1de4);
    for (const _0x582fd5 of _0x5cec22) {
      _0x4a014b += "\uD83D\uDDD3\uFE0F *Matchday " + _0x582fd5 + '*\x0a';
      for (const _0x32d7e9 of _0x4a6fce[_0x582fd5]) {
        if (_0x2631f2["yuTCz"](_0x12ecdf, 10)) break;
        const _0xe076cb = _0x32d7e9["homeTeam"]["replace"](/ FC| AFC| & Hove Albion/g, ''),
          _0x3796bc = _0x32d7e9["awayTeam"]["replace"](/ FC| AFC| & Hove Albion/g, '');
        let _0x3b331b = _0x32d7e9["date"];
        try {
          const [_0x3844f1, _0x4af38b] = _0x32d7e9["date"]["split"](',\x20'),
            [_0x1a395a, _0x5204e2, _0x3c9163] = _0x3844f1["split"]('/'),
            _0x37c5eb = [_0x2631f2["bdImt"], _0x2631f2["AnkWJ"], _0x2631f2["LNIis"], _0x2631f2["RPWBz"], _0x2631f2["ViwmP"], _0x2631f2["cdCHe"], _0x2631f2["ivKYs"], _0x2631f2["OWCZR"], _0x2631f2["LfYLh"], _0x2631f2["Ebaae"], _0x2631f2["SpPsj"], _0x2631f2["SXfkX"]],
            _0x64e96 = _0x37c5eb[_0x2631f2["grKtq"](_0x2631f2["KccWA"](parseInt, _0x1a395a), 1)],
            _0x154ae = _0x4af38b["replace"](_0x2631f2["GuWbK"], '\x20')["replace"](_0x2631f2["GuWbK"], '\x20');
          _0x3b331b = _0x5204e2 + '\x20' + _0x64e96 + ',\x20' + _0x154ae;
        } catch (_0x5992cc) {}
        _0x4a014b += "\u2022 *" + _0xe076cb + "* vs *" + _0x3796bc + '*\x0a', _0x4a014b += "  \u23F0 " + _0x3b331b + '\x0a', _0x12ecdf++;
      }
      if (_0x2631f2["yuTCz"](_0x12ecdf, 10)) {
        _0x4a014b += "\n_...and more on the API_\n";
        break;
      }
      _0x4a014b += '\x0a';
    }
    return _0x4a014b += "_Note: Times are based on provider (UK Time)_", await _0x2631f2["KccWA"](_0x38ca0f, '✅'), _0x2631f2["wWDGN"](setTimeout, () => {
      _0x2392f7["sendMessage"](_0x3771c5, {
        'react': {
          'text': '',
          'key': _0x29d1e3["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x2631f2["wWDGN"](_0xf5bc45, _0x4a014b, {
      'quoted': _0x29d1e3
    });
  } catch (_0xbf22f7) {
    return console["error"](_0x2631f2["qvZET"], _0xbf22f7["message"]), await _0x2631f2["omYdV"](_0x38ca0f, '❌'), _0x2631f2["FORLN"](_0xf5bc45, "\u274C Failed to fetch upcoming fixtures.\n_" + _0xbf22f7["message"] + '_');
  }
};
