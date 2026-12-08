const {
  getResults,
  LEAGUE_CODES
} = require("../lib/football");
module["exports"] = async _0x40649d => {
  const _0xd1e8db = {
      'ndJcZ': function (_0x43166f, _0x52ed3d) {
        return _0x43166f(_0x52ed3d);
      },
      'KhIGs': "Usage: .results <league>\nExample: .results pl",
      'AJQbG': function (_0x1a126d, _0x2255e0) {
        return _0x1a126d(_0x2255e0);
      },
      'BNLen': function (_0x436f9c, _0x5cc8f0) {
        return _0x436f9c(_0x5cc8f0);
      },
      'PDqBW': function (_0x344f27, _0x362448) {
        return _0x344f27(_0x362448);
      },
      'cYAMH': "\u274C Could not fetch results."
    },
    {
      reply: _0x44d533,
      args: _0xfccf01
    } = _0x40649d;
  let _0x351511 = _0xfccf01[0]?.["toLowerCase"]();
  if (!_0x351511 || !LEAGUE_CODES[_0x351511]) return _0xd1e8db["ndJcZ"](_0x44d533, _0xd1e8db["KhIGs"]);
  _0x351511 = LEAGUE_CODES[_0x351511];
  try {
    const _0x125871 = await _0xd1e8db["AJQbG"](getResults, _0x351511);
    let _0x19af6e = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    _0x19af6e += "\u2503 \uD83D\uDCDC *Recent Results - " + _0x125871["competition"]["name"] + '*\x0a', _0x19af6e += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n", _0x125871["matches"]["slice"](0, 10)["forEach"](_0xb87a12 => {
      _0x19af6e += '┃\x20' + _0xb87a12["homeTeam"]["name"] + '\x20' + _0xb87a12["score"]["fullTime"]["home"] + " - " + _0xb87a12["score"]["fullTime"]["away"] + '\x20' + _0xb87a12["awayTeam"]["name"] + '\x0a';
    }), await _0xd1e8db["BNLen"](_0x44d533, _0x19af6e);
  } catch (_0x1b934c) {
    await _0xd1e8db["PDqBW"](_0x44d533, _0xd1e8db["cYAMH"]);
  }
};
