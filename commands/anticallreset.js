const {
  resetMessage,
  setMode,
  DEFAULT_CONFIG
} = require("../lib/anticallhelper");
module["exports"] = async _0x2c30c2 => {
  const _0x3dadcc = {
      'CQqkM': function (_0x5d086d, _0x5187a4) {
        return _0x5d086d(_0x5187a4);
      },
      'CaZiw': function (_0x3b35db, _0x2fe092) {
        return _0x3b35db + _0x2fe092;
      },
      'gBbnN': "\u274C *ACCESS DENIED*\n",
      'nSvLa': "\uD83D\uDD12 Owner/Sudo only command.\n",
      'IxxsX': function (_0x2df0ea) {
        return _0x2df0ea();
      },
      'jjFxC': "msg",
      'SbmyQ': function (_0x35b653, _0x16c2dd) {
        return _0x35b653 && _0x16c2dd;
      },
      'eOyxQ': function (_0x2b6c34, _0x1385bb) {
        return _0x2b6c34(_0x1385bb);
      },
      'rnFve': function (_0x2de4eb, _0x42f552) {
        return _0x2de4eb + _0x42f552;
      },
      'ONrLM': "\uD83D\uDD04 *FULL RESET*\n",
      'UbDPL': "\u2705 Mode: MSG\n",
      'jdUvr': "\u2705 Message: Default\n",
      'ZShzL': "\u2705 Custom: Disabled\n",
      'HxhTA': function (_0x1a546e, _0x338b52) {
        return _0x1a546e(_0x338b52);
      },
      'tGNVl': function (_0x4048f0, _0x1558ee) {
        return _0x4048f0 + _0x1558ee;
      },
      'giaAu': "\u274C *RESET FAILED*\n",
      'abzop': "Some settings could not be reset.\n",
      'mUlJO': function (_0x103774, _0x28b01e) {
        return _0x103774 === _0x28b01e;
      },
      'pAbHb': function (_0x41ad22, _0x2db82e) {
        return _0x41ad22 === _0x2db82e;
      },
      'lafGr': "message",
      'Bshxz': "\n\u2705 *MESSAGE RESET*\n\nRestored to default.\n",
      'RcsNz': "\n\u274C *FAILED*\n\nCould not reset.\n",
      'PJRsO': "mode",
      'LBXfi': function (_0x3dac2e, _0x34f728) {
        return _0x3dac2e(_0x34f728);
      },
      'LaSMc': "\n\u2705 *MODE RESET*\n\nMode set to MSG.\n",
      'QJAeu': "\n\u274C *FAILED*\n\nCould not reset mode.\n",
      'GAhxo': function (_0x3f8c53, _0x17442b) {
        return _0x3f8c53(_0x17442b);
      },
      'LKzcd': function (_0x5721bc, _0x3f3353) {
        return _0x5721bc + _0x3f3353;
      },
      'fcnmp': function (_0x3eea6e, _0x1df51e) {
        return _0x3eea6e + _0x1df51e;
      },
      'wKwCX': function (_0x55b1ce, _0x313172) {
        return _0x55b1ce + _0x313172;
      },
      'BPIiB': "\u274C *UNKNOWN OPTION*\n",
      'LXnnO': "Usage: .anticallreset [msg|mode]\n",
      'JCesa': "(no args = reset everything)\n"
    },
    {
      reply: _0x513388,
      args: _0x2043c0,
      isSudo: _0x9b687c
    } = _0x2c30c2;
  if (!_0x9b687c) return _0x3dadcc["CQqkM"](_0x513388, _0x3dadcc["CaZiw"](_0x3dadcc["CaZiw"](_0x3dadcc["gBbnN"], _0x3dadcc["nSvLa"]), ''));
  const _0xb5f310 = _0x2043c0[0]?.["toLowerCase"]();
  if (!_0xb5f310) {
    const _0x5a4aaf = _0x3dadcc["IxxsX"](resetMessage),
      _0x11f070 = _0x3dadcc["CQqkM"](setMode, _0x3dadcc["jjFxC"]);
    return _0x3dadcc["SbmyQ"](_0x5a4aaf, _0x11f070) ? _0x3dadcc["eOyxQ"](_0x513388, _0x3dadcc["CaZiw"](_0x3dadcc["rnFve"](_0x3dadcc["rnFve"](_0x3dadcc["CaZiw"](_0x3dadcc["ONrLM"], _0x3dadcc["UbDPL"]), _0x3dadcc["jdUvr"]), _0x3dadcc["ZShzL"]), '')) : _0x3dadcc["HxhTA"](_0x513388, _0x3dadcc["tGNVl"](_0x3dadcc["rnFve"](_0x3dadcc["giaAu"], _0x3dadcc["abzop"]), ''));
  }
  if (_0x3dadcc["mUlJO"](_0xb5f310, _0x3dadcc["jjFxC"]) || _0x3dadcc["pAbHb"](_0xb5f310, _0x3dadcc["lafGr"])) {
    const _0x3b43f1 = _0x3dadcc["IxxsX"](resetMessage);
    return _0x3dadcc["HxhTA"](_0x513388, _0x3b43f1 ? _0x3dadcc["Bshxz"] : _0x3dadcc["RcsNz"]);
  }
  if (_0x3dadcc["mUlJO"](_0xb5f310, _0x3dadcc["PJRsO"])) {
    const _0x50f3c4 = _0x3dadcc["LBXfi"](setMode, _0x3dadcc["jjFxC"]);
    return _0x3dadcc["HxhTA"](_0x513388, _0x50f3c4 ? _0x3dadcc["LaSMc"] : _0x3dadcc["QJAeu"]);
  }
  return _0x3dadcc["GAhxo"](_0x513388, _0x3dadcc["LKzcd"](_0x3dadcc["fcnmp"](_0x3dadcc["wKwCX"](_0x3dadcc["BPIiB"], _0x3dadcc["LXnnO"]), _0x3dadcc["JCesa"]), ''));
};
