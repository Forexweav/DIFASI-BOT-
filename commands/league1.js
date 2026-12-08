const {
  getStandings
} = require("../lib/football");
module["exports"] = async _0x384f3a => {
  const _0xa4a486 = {
      'DagLx': function (_0x6a00f1, _0x13a288) {
        return _0x6a00f1(_0x13a288);
      },
      'jatuU': "FL1",
      'iwmqy': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\u2503 \uD83C\uDDEB\uD83C\uDDF7 *LIGUE 1 TABLE*\n\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n",
      'BAzIJ': function (_0x4451be, _0x59802d) {
        return _0x4451be(_0x59802d);
      },
      'DhVGA': function (_0xcad04f, _0x551a07) {
        return _0xcad04f(_0x551a07);
      },
      'xDiBJ': "\u274C Could not load Ligue 1 table."
    },
    {
      reply: _0x462cf2
    } = _0x384f3a;
  try {
    const _0x226fc1 = await _0xa4a486["DagLx"](getStandings, _0xa4a486["jatuU"]);
    let _0x4bb3b1 = _0xa4a486["iwmqy"];
    _0x226fc1["standings"][0]["table"]["slice"](0, 10)["forEach"]((_0x5d92f3, _0xec8a08) => _0x4bb3b1 += '┃\x20' + (_0xec8a08 + 1) + '.\x20' + _0x5d92f3["team"]["shortName"] + " \u2014 " + _0x5d92f3["points"] + " pts\n"), await _0xa4a486["BAzIJ"](_0x462cf2, _0x4bb3b1);
  } catch (_0x573be8) {
    await _0xa4a486["DhVGA"](_0x462cf2, _0xa4a486["xDiBJ"]);
  }
};
