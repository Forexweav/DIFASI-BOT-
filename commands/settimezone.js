'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x398f3e) {
  const _0x161574 = {
    'EEXum': function (_0x21a2d9, _0x38db51) {
      return _0x21a2d9 === _0x38db51;
    },
    'sWXLE': "none",
    'Wpfgv': function (_0x322c8d, _0x45036b) {
      return _0x322c8d === _0x45036b;
    },
    'HltVn': function (_0xd1bb62, _0x1f0e1a) {
      return _0xd1bb62 == _0x1f0e1a;
    }
  };
  return _0x161574["EEXum"](_0x398f3e, _0x161574["sWXLE"]) || _0x161574["Wpfgv"](_0x398f3e, '') || _0x161574["HltVn"](_0x398f3e, null) ? '' : _0x398f3e;
}
module["exports"] = async _0x24a524 => {
  const _0x9f33e9 = {
      'ceiPE': function (_0x1f09ca, _0x4d1821) {
        return _0x1f09ca(_0x4d1821);
      },
      'xKfbr': function (_0x17f09d, _0x13716c) {
        return _0x17f09d(_0x13716c);
      },
      'NirQr': function (_0x5cb9ac, _0x3ca404) {
        return _0x5cb9ac + _0x3ca404;
      },
      'dpIOo': "\u274C *Access Denied*\n",
      'OWBzc': "Only the *owner* or *sudo* users can change timezone settings.",
      'EXMDy': function (_0x98ceb7, _0x59be9b) {
        return _0x98ceb7 + _0x59be9b;
      },
      'gMRtl': function (_0x4a8c8c, _0x4a9584) {
        return _0x4a8c8c + _0x4a9584;
      },
      'EOrpc': function (_0x44dbfb, _0x5ad735) {
        return _0x44dbfb + _0x5ad735;
      },
      'fZdWP': function (_0x38bad0, _0x10e088) {
        return _0x38bad0 + _0x10e088;
      },
      'uEYUm': function (_0x4a639b, _0x2d6878) {
        return _0x4a639b + _0x2d6878;
      },
      'hHnPq': function (_0x3670b9, _0x2d62de) {
        return _0x3670b9 + _0x2d62de;
      },
      'FodAz': function (_0x481481, _0x1bf1ad) {
        return _0x481481 + _0x1bf1ad;
      },
      'pQFel': function (_0x3af3d1, _0x1cd2fc) {
        return _0x3af3d1 + _0x1cd2fc;
      },
      'CEtOI': "clear",
      'LYwPr': "off",
      'efrZb': "remove",
      'aVsol': "reset",
      'kZsJa': function (_0x112327, _0x48952a) {
        return _0x112327(_0x48952a);
      },
      'ojXUN': function (_0xc194e6, _0x2416c2) {
        return _0xc194e6 === _0x2416c2;
      },
      'czMGX': "default",
      'eEXus': function (_0x24e9c7, _0x329b0b) {
        return _0x24e9c7 + _0x329b0b;
      },
      'JJnjX': function (_0x43ed26, _0x1d5936) {
        return _0x43ed26 + _0x1d5936;
      },
      'RuJDc': function (_0xfc671e, _0x1444e6) {
        return _0xfc671e === _0x1444e6;
      },
      'lnhGo': function (_0x1a0d4e, _0x37225d) {
        return _0x1a0d4e(_0x37225d);
      },
      'TQbKM': function (_0x45bca8, _0x49d3b7) {
        return _0x45bca8 > _0x49d3b7;
      },
      'zXDQg': function (_0x259d3f, _0x3b9f29) {
        return _0x259d3f + _0x3b9f29;
      },
      'DpTUp': function (_0xd430c9, _0x549246) {
        return _0xd430c9 + _0x549246;
      },
      'AAvJi': function (_0x2bfc65, _0x4bd152) {
        return _0x2bfc65 + _0x4bd152;
      },
      'SADsr': function (_0x3cd96d, _0x5f1c4b) {
        return _0x3cd96d + _0x5f1c4b;
      },
      'jVXcf': function (_0x27ab81, _0x22bb2f) {
        return _0x27ab81 + _0x22bb2f;
      }
    },
    {
      args: _0x30bd1f,
      senderNum: _0x5d9054,
      prefix: _0x56942a,
      command: _0x444ff8,
      reply: _0x1b87ea,
      isSudo: _0x47b284
    } = _0x24a524,
    _0xe7f952 = _0x9f33e9["ceiPE"](displayPrefix, _0x56942a),
    _0x5f52af = '' + _0xe7f952 + _0x444ff8,
    _0xadb3bc = _0xe7f952 + "timezones",
    _0x55d18b = _0xe7f952 + "tzsearch";
  if (!_0x47b284) return _0x9f33e9["xKfbr"](_0x1b87ea, _0x9f33e9["NirQr"](_0x9f33e9["dpIOo"], _0x9f33e9["OWBzc"]));
  const _0x23ca34 = (_0x30bd1f[0] || '')["toLowerCase"]();
  if (!_0x30bd1f["length"]) {
    const _0x52506a = tzMgr["getTz"](_0x5d9054),
      _0x715708 = tzMgr["defaultTz"]();
    if (!_0x52506a) return _0x9f33e9["xKfbr"](_0x1b87ea, _0x9f33e9["EXMDy"](_0x9f33e9["gMRtl"](_0x9f33e9["gMRtl"](_0x9f33e9["EXMDy"](_0x9f33e9["EOrpc"](_0x9f33e9["fZdWP"]("\uD83C\uDF0D *Timezone not set*\n\n", "You're currently on the bot default: `" + _0x715708 + "`\n\n"), "Set your own:\n"), "\u2022 `" + _0x5f52af + " Africa/Nairobi` \u2014 IANA name\n"), "\u2022 `" + _0x5f52af + " nairobi` \u2014 search by city\n"), "\u2022 `" + _0xadb3bc + "` \u2014 download full list\n"), "\u2022 `" + _0x55d18b + " lagos` \u2014 fuzzy search"));
    const _0x3aaaa3 = tzMgr["currentOffset"](_0x52506a),
      _0x2e2986 = tzMgr["formatTime"](_0x52506a),
      _0x5bd415 = tzMgr["formatDate"](_0x52506a);
    return _0x9f33e9["ceiPE"](_0x1b87ea, _0x9f33e9["uEYUm"](_0x9f33e9["gMRtl"](_0x9f33e9["hHnPq"](_0x9f33e9["FodAz"](_0x9f33e9["pQFel"]("\uD83C\uDF0D *Your timezone*\n\n", "\uD83D\uDCCD Zone: `" + _0x52506a + '`\x0a'), "\uD83D\uDD50 Time: *" + _0x2e2986 + "*  _(" + _0x3aaaa3 + ")_\n"), "\uD83D\uDCC5 Date: " + _0x5bd415 + '\x0a\x0a'), "\u2022 Change: `" + _0x5f52af + " <zone>`\n"), "\u2022 Clear:  `" + _0x5f52af + " clear`"));
  }
  if ([_0x9f33e9["CEtOI"], _0x9f33e9["LYwPr"], _0x9f33e9["efrZb"], _0x9f33e9["aVsol"]]["includes"](_0x23ca34)) {
    const _0x2a5c12 = tzMgr["clearTz"](_0x5d9054);
    if (!_0x2a5c12['ok']) return _0x9f33e9["kZsJa"](_0x1b87ea, "\u26A0\uFE0F Nothing to clear \u2014 you're already on default `" + tzMgr["defaultTz"]() + '`');
    return _0x9f33e9["ceiPE"](_0x1b87ea, "\u2705 Timezone cleared.\n\nUsing default: `" + tzMgr["defaultTz"]() + '`');
  }
  if (_0x9f33e9["ojXUN"](_0x23ca34, _0x9f33e9["czMGX"])) {
    const _0x37184f = tzMgr["defaultTz"]();
    return tzMgr["setTz"](_0x5d9054, _0x37184f), _0x9f33e9["xKfbr"](_0x1b87ea, _0x9f33e9["pQFel"]("\u2705 Timezone set to default: `" + _0x37184f + '`\x0a', "\uD83D\uDD50 Time: *" + tzMgr["formatTime"](_0x37184f) + "*  _(" + tzMgr["currentOffset"](_0x37184f) + ')_'));
  }
  const _0x1b986a = _0x30bd1f["join"]('\x20')["trim"]();
  if (tzMgr["isValidTz"](_0x1b986a)) return tzMgr["setTz"](_0x5d9054, _0x1b986a), _0x9f33e9["xKfbr"](_0x1b87ea, _0x9f33e9["eEXus"](_0x9f33e9["JJnjX"]("\u2705 *Timezone set*\n\n", "\uD83D\uDCCD Zone: `" + _0x1b986a + '`\x0a'), "\uD83D\uDD50 Your time: *" + tzMgr["formatTime"](_0x1b986a) + "*  _(" + tzMgr["currentOffset"](_0x1b986a) + ')_'));
  const _0x5d59e4 = tzMgr["suggest"](_0x1b986a, 5);
  if (_0x9f33e9["RuJDc"](_0x5d59e4["length"], 1)) return tzMgr["setTz"](_0x5d9054, _0x5d59e4[0]), _0x9f33e9["lnhGo"](_0x1b87ea, _0x9f33e9["uEYUm"](_0x9f33e9["gMRtl"]("\u2705 *Timezone set* _(auto-corrected)_\n\n", "\uD83D\uDCCD Zone: `" + _0x5d59e4[0] + '`\x0a'), "\uD83D\uDD50 Your time: *" + tzMgr["formatTime"](_0x5d59e4[0]) + "*  _(" + tzMgr["currentOffset"](_0x5d59e4[0]) + ')_'));
  if (_0x9f33e9["TQbKM"](_0x5d59e4["length"], 1)) return _0x9f33e9["kZsJa"](_0x1b87ea, _0x9f33e9["zXDQg"](_0x9f33e9["FodAz"]("\uD83E\uDD14 *Multiple matches for* `" + _0x1b986a + "`\n\n", _0x5d59e4["map"](_0x30be33 => "\u2022 `" + _0x30be33 + '`')["join"]('\x0a')), "\n\nSet with: `" + _0x5f52af + '\x20' + _0x5d59e4[0] + '`'));
  return _0x9f33e9["lnhGo"](_0x1b87ea, _0x9f33e9["DpTUp"](_0x9f33e9["AAvJi"](_0x9f33e9["SADsr"](_0x9f33e9["FodAz"](_0x9f33e9["jVXcf"]("\u274C *\"" + _0x1b986a + "\"* is not a known timezone.\n\n", "Try:\n"), "\u2022 `" + _0x55d18b + '\x20' + _0x1b986a + "` \u2014 search by city\n"), "\u2022 `" + _0xadb3bc + "` \u2014 download full list\n"), "\u2022 `" + _0x5f52af + " Africa/Nairobi` \u2014 exact IANA name\n\n"), "_Find your zone: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones_"));
};
