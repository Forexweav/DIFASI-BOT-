const {
  getStandings
} = require("../lib/football");
module["exports"] = async _0x17151a => {
  const _0x4d3e9b = {
      'CMShJ': function (_0x50267d, _0x49771f) {
        return _0x50267d(_0x49771f);
      },
      'qQOhl': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83C\uDDEE\uD83C\uDDF9 *SERIE A TABLE*\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n",
      'YwfSG': function (_0x3d7742, _0x237ff3) {
        return _0x3d7742(_0x237ff3);
      },
      'rahbr': "\u274C Could not load Serie A table."
    },
    {
      reply: _0x1a710b
    } = _0x17151a;
  try {
    const _0x550a82 = await _0x4d3e9b["CMShJ"](getStandings, 'SA');
    let _0x553e72 = _0x4d3e9b["qQOhl"];
    _0x550a82["standings"][0]["table"]["slice"](0, 10)["forEach"]((_0x325072, _0xff4774) => _0x553e72 += '┃\x20' + (_0xff4774 + 1) + '.\x20' + _0x325072["team"]["shortName"] + " \u2014 " + _0x325072["points"] + " pts\n"), await _0x4d3e9b["YwfSG"](_0x1a710b, _0x553e72);
  } catch (_0x2c1e30) {
    await _0x4d3e9b["YwfSG"](_0x1a710b, _0x4d3e9b["rahbr"]);
  }
};
