const {
  getStandings,
  LEAGUE_CODES
} = require("../lib/football");
module["exports"] = async _0x8966fb => {
  const _0x326553 = {
      'MFkZo': function (_0x399174, _0x2e74c0) {
        return _0x399174 + _0x2e74c0;
      },
      'eYaGL': function (_0x39d3a7, _0x23334d) {
        return _0x39d3a7(_0x23334d);
      },
      'MADZj': "Usage: .standings <league>\nExample: .standings pl  or  .standings laliga",
      'iKSJO': function (_0x384d62, _0x6c3fdb) {
        return _0x384d62(_0x6c3fdb);
      },
      'UnZrP': function (_0x670276, _0x37aa8b) {
        return _0x670276(_0x37aa8b);
      },
      'itYnB': "\u274C Could not fetch standings."
    },
    {
      reply: _0x194443,
      args: _0x3e07f1
    } = _0x8966fb;
  let _0x208207 = _0x3e07f1[0]?.["toLowerCase"]();
  if (!_0x208207 || !LEAGUE_CODES[_0x208207]) return _0x326553["eYaGL"](_0x194443, _0x326553["MADZj"]);
  _0x208207 = LEAGUE_CODES[_0x208207];
  try {
    const _0x4cf56e = await _0x326553["iKSJO"](getStandings, _0x208207),
      _0x43eced = _0x4cf56e["standings"][0]["table"];
    let _0x3013f7 = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    _0x3013f7 += "\u2503 \uD83D\uDCCA *" + _0x4cf56e["competition"]["name"] + " Standings*\n", _0x3013f7 += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n", _0x43eced["slice"](0, 10)["forEach"]((_0x10f025, _0x27d383) => {
      _0x3013f7 += '┃\x20' + _0x326553["MFkZo"](_0x27d383, 1) + '.\x20' + _0x10f025["team"]["name"] + " | " + _0x10f025["points"] + " pts (" + _0x10f025["playedGames"] + " games)\n";
    }), await _0x326553["eYaGL"](_0x194443, _0x3013f7);
  } catch (_0x4d3fe0) {
    await _0x326553["UnZrP"](_0x194443, _0x326553["itYnB"]);
  }
};
