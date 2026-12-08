const {
  getStandings
} = require("../lib/football");
module["exports"] = async _0x358ce7 => {
  const _0x90a7af = {
      'JmqLs': function (_0x22356e, _0x2c7557) {
        return _0x22356e + _0x2c7557;
      },
      'AlOcr': function (_0x357cd3, _0xf1c56b) {
        return _0x357cd3(_0xf1c56b);
      },
      'CAfEw': "\u26BD *CHAMPIONS LEAGUE TABLE*\n\n",
      'jPRKs': function (_0x44638b, _0x4f2bbe) {
        return _0x44638b(_0x4f2bbe);
      },
      'JQpXQ': "\u274C Could not load CL table."
    },
    {
      reply: _0x41f5fb
    } = _0x358ce7;
  try {
    const _0x5155fc = await _0x90a7af["AlOcr"](getStandings, 'CL');
    let _0x6a8b09 = _0x90a7af["CAfEw"];
    _0x5155fc["standings"][0]["table"]["slice"](0, 8)["forEach"]((_0x3a52f1, _0x27941a) => {
      _0x6a8b09 += _0x90a7af["JmqLs"](_0x27941a, 1) + '.\x20' + _0x3a52f1["team"]["shortName"] + " \u2014 " + _0x3a52f1["points"] + " pts\n";
    }), await _0x90a7af["jPRKs"](_0x41f5fb, _0x6a8b09["trim"]());
  } catch (_0x499ca9) {
    await _0x90a7af["AlOcr"](_0x41f5fb, _0x90a7af["JQpXQ"]);
  }
};
