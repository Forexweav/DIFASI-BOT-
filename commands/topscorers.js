const {
  getTopScorers,
  LEAGUE_CODES
} = require("../lib/football");
module["exports"] = async _0x4014f5 => {
  const _0x10ab16 = {
      'PwXDC': function (_0x26ff1f, _0x250b5d) {
        return _0x26ff1f + _0x250b5d;
      },
      'qzUUC': function (_0x50038a, _0x27a6db) {
        return _0x50038a(_0x27a6db);
      },
      'FHyHY': "Usage: .topscorers <league>\nExample: .topscorers pl",
      'nAZPZ': function (_0x302b71, _0x294320) {
        return _0x302b71(_0x294320);
      },
      'iEJzS': "\u274C Could not fetch top scorers."
    },
    {
      reply: _0x102de5,
      args: _0x41c486
    } = _0x4014f5;
  let _0x5137dc = _0x41c486[0]?.["toLowerCase"]();
  if (!_0x5137dc || !LEAGUE_CODES[_0x5137dc]) return _0x10ab16["qzUUC"](_0x102de5, _0x10ab16["FHyHY"]);
  _0x5137dc = LEAGUE_CODES[_0x5137dc];
  try {
    const _0x5412bb = await _0x10ab16["nAZPZ"](getTopScorers, _0x5137dc);
    let _0x19e892 = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    _0x19e892 += "\u2503 \uD83D\uDD25 *Top Scorers - " + _0x5412bb["competition"]["name"] + '*\x0a', _0x19e892 += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n", _0x5412bb["scorers"]["slice"](0, 10)["forEach"]((_0x284979, _0x4737c2) => {
      _0x19e892 += '┃\x20' + _0x10ab16["PwXDC"](_0x4737c2, 1) + '.\x20' + _0x284979["player"]["name"] + '\x20(' + _0x284979["team"]["shortName"] + ") - " + _0x284979["goals"] + " goals\n";
    }), await _0x10ab16["qzUUC"](_0x102de5, _0x19e892);
  } catch (_0x3373f8) {
    await _0x10ab16["nAZPZ"](_0x102de5, _0x10ab16["iEJzS"]);
  }
};
