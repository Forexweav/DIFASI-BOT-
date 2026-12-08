const axios = require("axios"),
  TOKENS = ["8ed6a61e7dd94c2d95f6d5b4e0a98a1e", "d5fc19bc777e4900934c84778d211e19"];
let tokenIndex = 0;
const getToken = () => {
    const _0x2c1b5d = {
        'LfDee': function (_0x34b4ea, _0xd74a24) {
          return _0x34b4ea % _0xd74a24;
        },
        'XHGxJ': function (_0x12ea31, _0x1ed442) {
          return _0x12ea31 + _0x1ed442;
        }
      },
      _0x558bf0 = TOKENS[tokenIndex];
    return tokenIndex = _0x2c1b5d["LfDee"](_0x2c1b5d["XHGxJ"](tokenIndex, 1), TOKENS["length"]), _0x558bf0;
  },
  api = axios["create"]({
    'baseURL': "https://api.football-data.org/v4",
    'timeout': 0x2ee0
  }),
  request = async _0x11a6fc => {
    const _0x1dcccd = {
        'qeIJM': function (_0x4e859f) {
          return _0x4e859f();
        },
        'idYjF': "x-ratelimit-remaining",
        'mJUZE': function (_0x32971f, _0x195d84) {
          return _0x32971f === _0x195d84;
        },
        'zUQwq': function (_0x56d676, _0x285528) {
          return _0x56d676(_0x285528);
        }
      },
      _0x147a66 = _0x1dcccd["qeIJM"](getToken);
    try {
      const {
        data: _0x58a1a8,
        headers: _0x45504e
      } = await api["get"](_0x11a6fc, {
        'headers': {
          'X-Auth-Token': _0x147a66
        }
      });
      return _0x45504e[_0x1dcccd["idYjF"]] && console["log"]("[Football API] Remaining: " + _0x45504e[_0x1dcccd["idYjF"]] + " | Token: " + _0x147a66["slice"](0, 8) + "..."), _0x58a1a8;
    } catch (_0x196175) {
      if (_0x1dcccd["mJUZE"](_0x196175["response"]?.["status"], 429)) return console["log"]("[Football API] Rate limit hit \u2192 switching token"), _0x1dcccd["zUQwq"](request, _0x11a6fc);
      throw _0x196175;
    }
  },
  LEAGUE_CODES = {
    'pl': 'PL',
    'epl': 'PL',
    'premier': 'PL',
    'cl': 'CL',
    'champions': 'CL',
    'laliga': 'PD',
    'pd': 'PD',
    'bundesliga': "BL1",
    'bl1': "BL1",
    'seriea': 'SA',
    'sa': 'SA',
    'ligue1': "FL1",
    'fl1': "FL1",
    'eredivisie': "DED",
    'ded': "DED",
    'primeiraliga': "PPL",
    'ppl': "PPL",
    'championship': "ELC",
    'elc': "ELC",
    'brasileirao': "BSA",
    'bsa': "BSA",
    'worldcup': 'WC',
    'wc': 'WC',
    'euro': 'EC',
    'ec': 'EC'
  };
module["exports"] = {
  'request': request,
  'LEAGUE_CODES': LEAGUE_CODES,
  'getStandings': _0xa8fc42 => request("/competitions/" + _0xa8fc42 + "/standings"),
  'getFixtures': (_0x2829b1, _0x3bde92 = 10) => request("/competitions/" + _0x2829b1 + "/matches?dateFrom=" + new Date()["toISOString"]()["split"]('T')[0] + "&dateTo=" + new Date(Date["now"]() + _0x3bde92 * 86400000)["toISOString"]()["split"]('T')[0]),
  'getResults': _0x530c77 => request("/competitions/" + _0x530c77 + "/matches?status=FINISHED&limit=20"),
  'getLiveMatches': () => request("/matches?status=LIVE,IN_PLAY"),
  'getTopScorers': _0x358a22 => request("/competitions/" + _0x358a22 + "/scorers?limit=10"),
  'getLeagueList': () => request("/competitions")
};
