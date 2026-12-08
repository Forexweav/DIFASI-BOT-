const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x26bf6f => {
  const _0x12f5d5 = {
      'RzpTT': function (_0x147997, _0x29250e) {
        return _0x147997(_0x29250e);
      },
      'GLcfG': "\u274CThis command is restricted to Owner/sudo only!",
      'bdGnl': "off",
      'fyhRH': function (_0x1cd8fb, _0x3095da) {
        return _0x1cd8fb(_0x3095da);
      },
      'MRNoc': function (_0x34df55, _0x3835f1) {
        return _0x34df55 + _0x3835f1;
      },
      'yPfUl': function (_0x221a76, _0x2a9db0) {
        return _0x221a76 + _0x2a9db0;
      },
      'UXmyp': function (_0xf78089, _0x617655) {
        return _0xf78089 + _0x617655;
      },
      'EmNnA': function (_0x513b11, _0x13c2ed) {
        return _0x513b11 + _0x13c2ed;
      },
      'rzaeq': function (_0x5040dc, _0x4827bb) {
        return _0x5040dc + _0x4827bb;
      },
      'oFUTA': function (_0x220c01, _0xe19de6) {
        return _0x220c01 + _0xe19de6;
      },
      'qIMLR': "\uD83D\uDFE2 *ALWAYS ONLINE*\n",
      'mMLEd': "\uD83D\uDCCD *Current:* ",
      'PtJqh': "ON \u2705",
      'dcJrI': "OFF \u274C",
      'PJVEl': "*Usage:* .alwaysonline on/off\n",
      'KWrWh': "_ON  = always shows online_\n",
      'uVZZW': "_OFF = real last seen restored_\n",
      'aWFZz': function (_0x1593c3, _0x9460f6) {
        return _0x1593c3 === _0x9460f6;
      },
      'PUmZX': function (_0x20255b, _0xc08b7a) {
        return _0x20255b + _0xc08b7a;
      },
      'aIszt': function (_0x246e1c, _0xcded3e) {
        return _0x246e1c + _0xcded3e;
      },
      'tfOST': "\u2705 *ON* \u2014 Always showing online\n",
      'VbreB': "\u274C *OFF* \u2014 Real last seen restored\n",
      'SNvpA': "_Restart to fully apply last seen_\n"
    },
    {
      reply: _0x1d7f99,
      args: _0x543305,
      isSudo: _0x5b1087
    } = _0x26bf6f;
  if (!_0x5b1087) return _0x12f5d5["RzpTT"](_0x1d7f99, _0x12f5d5["GLcfG"]);
  const _0x477175 = _0x543305[0]?.["toLowerCase"]();
  if (!_0x477175 || !['on', _0x12f5d5["bdGnl"]]["includes"](_0x477175)) {
    const _0x51ce4d = config["alwaysOnline"] ?? defaults["alwaysOnline"] ?? ![];
    return _0x12f5d5["fyhRH"](_0x1d7f99, _0x12f5d5["MRNoc"](_0x12f5d5["yPfUl"](_0x12f5d5["MRNoc"](_0x12f5d5["UXmyp"](_0x12f5d5["EmNnA"](_0x12f5d5["rzaeq"](_0x12f5d5["oFUTA"](_0x12f5d5["qIMLR"], _0x12f5d5["mMLEd"]), _0x51ce4d ? _0x12f5d5["PtJqh"] : _0x12f5d5["dcJrI"]), '\x0a'), _0x12f5d5["PJVEl"]), _0x12f5d5["KWrWh"]), _0x12f5d5["uVZZW"]), ''));
  }
  config["alwaysOnline"] = _0x12f5d5["aWFZz"](_0x477175, 'on'), await _0x12f5d5["RzpTT"](_0x1d7f99, _0x12f5d5["PUmZX"](_0x12f5d5["aIszt"](_0x12f5d5["qIMLR"], config["alwaysOnline"] ? _0x12f5d5["tfOST"] : _0x12f5d5["yPfUl"](_0x12f5d5["VbreB"], _0x12f5d5["SNvpA"])), ''));
};
