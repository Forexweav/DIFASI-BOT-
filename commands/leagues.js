const {
  getLeagueList
} = require("../lib/football");
module["exports"] = async _0x3a7b05 => {
  const _0x2dc8ff = {
      'AgPwm': function (_0x16d2b1) {
        return _0x16d2b1();
      },
      'QSCdw': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'CCKsr': "\u2503 \uD83C\uDF0D *AVAILABLE LEAGUES*\n",
      'HfPAM': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n\n",
      'GKInc': function (_0x14fb56, _0x280900) {
        return _0x14fb56(_0x280900);
      },
      'DLbIq': function (_0x220f92, _0x55e48b) {
        return _0x220f92(_0x55e48b);
      },
      'NhLyd': "\u274C Failed to fetch leagues."
    },
    {
      reply: _0x4e4384
    } = _0x3a7b05;
  try {
    const _0x5b1ab9 = await _0x2dc8ff["AgPwm"](getLeagueList);
    let _0x11aed8 = _0x2dc8ff["QSCdw"];
    _0x11aed8 += _0x2dc8ff["CCKsr"], _0x11aed8 += _0x2dc8ff["HfPAM"], _0x5b1ab9["competitions"]["forEach"](_0x24befe => {
      _0x11aed8 += '┃\x20' + _0x24befe["area"]["name"] + " | *" + _0x24befe["name"] + "* (" + _0x24befe["code"] + ')\x0a';
    }), await _0x2dc8ff["GKInc"](_0x4e4384, _0x11aed8);
  } catch (_0x130271) {
    await _0x2dc8ff["DLbIq"](_0x4e4384, _0x2dc8ff["NhLyd"]);
  }
};
