const {
  getLiveMatches
} = require("../lib/football");
module["exports"] = async _0x1b3e38 => {
  const _0x1579eb = {
      'eexfB': function (_0x4e5a5b) {
        return _0x4e5a5b();
      },
      'IdXRM': function (_0x19d161, _0x14887e) {
        return _0x19d161 === _0x14887e;
      },
      'GZiPz': function (_0x41077d, _0x36e7fb) {
        return _0x41077d(_0x36e7fb);
      },
      'PsObE': "\u2705 No live matches right now.",
      'dyhoZ': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'XaOCo': "\u2503 \u26BD *LIVE MATCHES*\n",
      'WefqG': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n",
      'fFdui': function (_0x3b6ff0, _0x3f532d) {
        return _0x3b6ff0(_0x3f532d);
      },
      'BstbA': "\u274C Could not fetch live scores."
    },
    {
      reply: _0x829a15
    } = _0x1b3e38;
  try {
    const _0x3a70b7 = await _0x1579eb["eexfB"](getLiveMatches);
    if (!_0x3a70b7["matches"] || _0x1579eb["IdXRM"](_0x3a70b7["matches"]["length"], 0)) return _0x1579eb["GZiPz"](_0x829a15, _0x1579eb["PsObE"]);
    let _0x115428 = _0x1579eb["dyhoZ"];
    _0x115428 += _0x1579eb["XaOCo"], _0x115428 += _0x1579eb["WefqG"], _0x3a70b7["matches"]["forEach"](_0x32951d => {
      _0x115428 += '┃\x20' + _0x32951d["homeTeam"]["name"] + '\x20' + (_0x32951d["score"]["fullTime"]["home"] ?? '-') + " - " + (_0x32951d["score"]["fullTime"]["away"] ?? '-') + '\x20' + _0x32951d["awayTeam"]["name"] + '\x0a', _0x115428 += '┃\x20' + _0x32951d["competition"]["name"] + '\x0a\x0a';
    }), await _0x1579eb["GZiPz"](_0x829a15, _0x115428);
  } catch (_0x581eff) {
    await _0x1579eb["fFdui"](_0x829a15, _0x1579eb["BstbA"]);
  }
};
