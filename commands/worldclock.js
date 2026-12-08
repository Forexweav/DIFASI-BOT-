'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x34374b) {
  const _0x110dbd = {
    'haJyB': function (_0x4a9417, _0x1db5d8) {
      return _0x4a9417 === _0x1db5d8;
    },
    'cXCIq': "none",
    'DDFkH': function (_0x2f6266, _0x12d01e) {
      return _0x2f6266 == _0x12d01e;
    }
  };
  return _0x110dbd["haJyB"](_0x34374b, _0x110dbd["cXCIq"]) || _0x110dbd["haJyB"](_0x34374b, '') || _0x110dbd["DDFkH"](_0x34374b, null) ? '' : _0x34374b;
}
const PRESET_ZONES = ["Africa/Nairobi", "Africa/Lagos", "Europe/London", "Europe/Paris", "America/New_York", "America/Los_Angeles", "Asia/Dubai", "Asia/Kolkata", "Asia/Singapore", "Asia/Tokyo", "Australia/Sydney"];
function renderRow(_0x213e02) {
  const _0x34fc3a = {
      'xfOKE': function (_0x56588b, _0x47040b) {
        return _0x56588b > _0x47040b;
      },
      'RlWlS': function (_0x2ff743, _0x56fcd3) {
        return _0x2ff743 + _0x56fcd3;
      },
      'RUtqn': "--:--:--",
      'JJQQH': function (_0x29754c, _0xcf5a65) {
        return _0x29754c + _0xcf5a65;
      },
      'JkFyk': function (_0x486888, _0x309862) {
        return _0x486888 + _0x309862;
      },
      'XiCad': function (_0xb23c84, _0x518429) {
        return _0xb23c84 + _0x518429;
      }
    },
    _0x423170 = tzMgr["getEntry"](_0x213e02),
    _0xbe5c5d = _0x423170 && _0x423170["city"] ? _0x423170["city"] : _0x213e02,
    _0x1ac55e = _0x34fc3a["xfOKE"](_0xbe5c5d["length"], 16) ? _0x34fc3a["RlWlS"](_0xbe5c5d["slice"](0, 15), '…') : _0xbe5c5d,
    _0x25eb95 = tzMgr["formatTime"](_0x213e02) || _0x34fc3a["RUtqn"],
    _0x561f7a = tzMgr["currentOffset"](_0x213e02) || '';
  return _0x34fc3a["JJQQH"](_0x34fc3a["JkFyk"](_0x34fc3a["XiCad"](_0x34fc3a["JkFyk"](_0x34fc3a["RlWlS"]('\x20', _0x1ac55e["padEnd"](17, '\x20')), '\x20'), _0x25eb95), '\x20\x20'), _0x561f7a);
}
module["exports"] = async _0x4cba62 => {
  const _0x9842bc = {
      'fjong': function (_0x44e9ea, _0x54cd1f) {
        return _0x44e9ea(_0x54cd1f);
      },
      'rSutM': function (_0x373cd8, _0x56ce78) {
        return _0x373cd8 + _0x56ce78;
      },
      'KRUZN': function (_0x506c7a, _0x5487ff) {
        return _0x506c7a(_0x5487ff);
      },
      'gSYxI': function (_0x4da602, _0x5b2659) {
        return _0x4da602 + _0x5b2659;
      },
      'PBCuX': function (_0x5586aa, _0xe4ff81) {
        return _0x5586aa + _0xe4ff81;
      },
      'ZdsnU': "```",
      'MUEdN': "```\n"
    },
    {
      args: _0x476114,
      senderNum: _0x190a25,
      prefix: _0x28d124,
      command: _0x530217,
      reply: _0x6899c8
    } = _0x4cba62,
    _0x15bd49 = _0x9842bc["fjong"](displayPrefix, _0x28d124),
    _0x42160b = _0x15bd49 + "tzsearch",
    _0x4caf24 = tzMgr["getTzOrDefault"](_0x190a25);
  let _0x574e33 = [];
  if (_0x476114["length"]) for (const _0x5e324a of _0x476114) {
    if (!_0x5e324a) continue;
    const _0x1e3306 = tzMgr["isValidTz"](_0x5e324a) ? _0x5e324a : tzMgr["suggest"](_0x5e324a, 1)[0] || null;
    if (!_0x1e3306) return _0x9842bc["fjong"](_0x6899c8, _0x9842bc["rSutM"](_0x9842bc["rSutM"]("\u274C Zone not found: *" + _0x5e324a + "*\n\n", "\u2022 `" + _0x42160b + '\x20' + _0x5e324a + "` \u2014 search\n"), "\u2022 `" + _0x15bd49 + "timezones` \u2014 full list"));
    _0x574e33["push"](_0x1e3306);
  } else _0x574e33 = PRESET_ZONES["slice"]();
  const _0x343814 = {},
    _0x2a8754 = [],
    _0x13400d = _0x2ac013 => {
      !_0x343814[_0x2ac013] && (_0x343814[_0x2ac013] = !![], _0x2a8754["push"](_0x2ac013));
    };
  _0x9842bc["KRUZN"](_0x13400d, _0x4caf24);
  for (const _0xa18e14 of _0x574e33) _0x9842bc["fjong"](_0x13400d, _0xa18e14);
  const _0x272570 = _0x2a8754["map"](renderRow)["join"]('\x0a');
  return _0x9842bc["KRUZN"](_0x6899c8, _0x9842bc["gSYxI"](_0x9842bc["gSYxI"](_0x9842bc["rSutM"](_0x9842bc["rSutM"](_0x9842bc["PBCuX"]("\uD83C\uDF0D *World Clock*\n\n", _0x9842bc["ZdsnU"]), _0x272570), _0x9842bc["MUEdN"]), "\uD83D\uDCCD _Your zone: `" + _0x4caf24 + "`_\n"), "_Customize: `" + _0x15bd49 + _0x530217 + " Asia/Tokyo Europe/London`_"));
};
