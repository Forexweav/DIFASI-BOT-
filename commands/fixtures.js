const {
  getFixtures,
  LEAGUE_CODES
} = require("../lib/football");
module["exports"] = async _0x5e597d => {
  const _0xd3f1e8 = {
      'YnCqc': function (_0x501591, _0x59d917) {
        return _0x501591(_0x59d917);
      },
      'oDzdO': "Usage: .fixtures <league>\nExample: .fixtures pl",
      'qzgZv': function (_0x350c57, _0x379ffa, _0x60234a) {
        return _0x350c57(_0x379ffa, _0x60234a);
      },
      'BVwyt': function (_0x4196df, _0x31d36e) {
        return _0x4196df(_0x31d36e);
      },
      'URmQt': function (_0x555b37, _0x4a76f4) {
        return _0x555b37(_0x4a76f4);
      },
      'vxeDD': "\u274C Could not fetch fixtures."
    },
    {
      reply: _0x1f0a65,
      args: _0x9a54aa
    } = _0x5e597d;
  let _0x516079 = _0x9a54aa[0]?.["toLowerCase"]();
  if (!_0x516079 || !LEAGUE_CODES[_0x516079]) return _0xd3f1e8["YnCqc"](_0x1f0a65, _0xd3f1e8["oDzdO"]);
  _0x516079 = LEAGUE_CODES[_0x516079];
  try {
    const _0x2aa215 = await _0xd3f1e8["qzgZv"](getFixtures, _0x516079, 10);
    let _0x53e0bf = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    _0x53e0bf += "\u2503 \uD83D\uDCC5 *" + _0x2aa215["competition"]["name"] + " Fixtures*\n", _0x53e0bf += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n", _0x2aa215["matches"]["slice"](0, 12)["forEach"](_0x4f846f => {
      _0x53e0bf += '┃\x20' + _0x4f846f["homeTeam"]["name"] + " vs " + _0x4f846f["awayTeam"]["name"] + '\x0a', _0x53e0bf += '┃\x20' + _0x4f846f["utcDate"]["slice"](0, 16)["replace"]('T', '\x20') + '\x0a\x0a';
    }), await _0xd3f1e8["BVwyt"](_0x1f0a65, _0x53e0bf);
  } catch (_0x444e9c) {
    await _0xd3f1e8["URmQt"](_0x1f0a65, _0xd3f1e8["vxeDD"]);
  }
};
