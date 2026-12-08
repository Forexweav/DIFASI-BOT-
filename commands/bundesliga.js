const {
  getStandings
} = require("../lib/football");
module["exports"] = async _0xae9160 => {
  const _0x362ea4 = {
      'gSKwV': function (_0x55ed2d, _0x5bd09d) {
        return _0x55ed2d + _0x5bd09d;
      },
      'VziqY': function (_0x4f5cc0, _0x1cac00) {
        return _0x4f5cc0(_0x1cac00);
      },
      'uQCCl': "BL1",
      'wCWom': "\uD83C\uDDE9\uD83C\uDDEA *BUNDESLIGA TABLE*\n\n",
      'VxYBZ': function (_0x1e75f0, _0x5b24f8) {
        return _0x1e75f0(_0x5b24f8);
      },
      'MMKIJ': "\u274C Could not load Bundesliga table."
    },
    {
      reply: _0x1fd690
    } = _0xae9160;
  try {
    const _0x1e9fee = await _0x362ea4["VziqY"](getStandings, _0x362ea4["uQCCl"]);
    let _0x251257 = _0x362ea4["wCWom"];
    _0x1e9fee["standings"][0]["table"]["slice"](0, 10)["forEach"]((_0x3651a4, _0x5e6446) => {
      _0x251257 += _0x362ea4["gSKwV"](_0x5e6446, 1) + '.\x20' + _0x3651a4["team"]["shortName"] + " \u2014 " + _0x3651a4["points"] + " pts\n";
    }), await _0x362ea4["VziqY"](_0x1fd690, _0x251257["trim"]());
  } catch (_0x4e1d15) {
    await _0x362ea4["VxYBZ"](_0x1fd690, _0x362ea4["MMKIJ"]);
  }
};
