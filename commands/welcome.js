const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module["exports"] = async _0x2f0a42 => {
  const _0x1e0703 = {
      'ZunNj': function (_0x4ca510, _0x53d0fa) {
        return _0x4ca510(_0x53d0fa);
      },
      'zibAC': "\u274C Groups only!",
      'lYCEX': "\u274C Owner/sudo only!",
      'dOuSS': function (_0x3753ff, _0x3c7fc1) {
        return _0x3753ff(_0x3c7fc1);
      },
      'DPWeW': function (_0xbc20af, _0x35d01c) {
        return _0xbc20af + _0x35d01c;
      },
      'PtLKM': function (_0x2a4ff9, _0x10045d) {
        return _0x2a4ff9 + _0x10045d;
      },
      'wjewZ': function (_0x4844ad, _0x14b774) {
        return _0x4844ad + _0x14b774;
      },
      'tcJyW': function (_0x4646b7, _0x1e9f24) {
        return _0x4646b7 + _0x1e9f24;
      },
      'YKexv': function (_0x275f46, _0x2ab159) {
        return _0x275f46 + _0x2ab159;
      },
      'HoEDJ': function (_0x166de2, _0x40d5a8) {
        return _0x166de2 + _0x40d5a8;
      },
      'ANibZ': function (_0x367c9b, _0x381de3) {
        return _0x367c9b + _0x381de3;
      },
      'dsbSn': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'JRxnC': "\u2503 \uD83D\uDC4B *WELCOME*\n",
      'OyPkP': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'lWkQr': "\u2503 \uD83D\uDCCD *Status:* ",
      'nCGCf': "ON \u2705",
      'feNvW': "OFF \u274C",
      'GgnVy': "\u2503 *Usage:*\n",
      'qgpuE': "\u2503 .welcome on\n",
      'HSbyK': "\u2503 .welcome off\n",
      'AYRKe': "\u2503 .welcome set Your message\n",
      'nvPqq': "\u2503 .welcome reset\n",
      'RQRYp': "\u2503 *Variables:*\n",
      'xHlOt': "\u2503 {user} \u2014 mention member\n",
      'xkufR': "\u2503 {group} \u2014 group name\n",
      'ecGzl': "\u2503 {desc} \u2014 group description\n",
      'tdgZv': "\u2503 {count} \u2014 member count\n",
      'PyjjE': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'ZgqMx': function (_0x15c663, _0x3fbb21) {
        return _0x15c663 === _0x3fbb21;
      },
      'vyHIF': function (_0x44758f, _0x379630, _0x38f06d) {
        return _0x44758f(_0x379630, _0x38f06d);
      },
      'mrtaS': function (_0x12ff26, _0x446368) {
        return _0x12ff26(_0x446368);
      },
      'rvdMP': "\u2705 _Welcome messages enabled!_",
      'HddHG': "off",
      'UmRUh': function (_0x13ec23, _0x39b177, _0x4c07fb) {
        return _0x13ec23(_0x39b177, _0x4c07fb);
      },
      'Jpfwl': function (_0x5e41bc, _0x48f0d0) {
        return _0x5e41bc(_0x48f0d0);
      },
      'qgjCc': "\u274C _Welcome messages disabled!_",
      'SDkKq': "reset",
      'zOzyA': function (_0x214655, _0x5cd2d7, _0x53448f) {
        return _0x214655(_0x5cd2d7, _0x53448f);
      },
      'RqxFJ': "\u2705 _Welcome message reset to default!_",
      'fMgfv': "set",
      'ueHLF': function (_0x1a7171, _0x3260f2) {
        return _0x1a7171(_0x3260f2);
      },
      'tCQpm': "\u274C _Provide a message! Example: .welcome set Welcome {user}!_",
      'MdlUs': function (_0x578909, _0x308969, _0x10c032) {
        return _0x578909(_0x308969, _0x10c032);
      },
      'yFuaW': function (_0x2690e6, _0x598f48) {
        return _0x2690e6(_0x598f48);
      },
      'Najfj': "\u2705 _Welcome message set!_\n_",
      'nxqQp': "\u274C _Usage: .welcome on/off/set/reset_"
    },
    {
      reply: _0x2de14e,
      jid: _0x331fba,
      fromGroup: _0x3173c3,
      args: _0x3cbbbc,
      isSudo: _0xffd602
    } = _0x2f0a42;
  if (!_0x3173c3) return _0x1e0703["ZunNj"](_0x2de14e, _0x1e0703["zibAC"]);
  if (!_0xffd602) return _0x1e0703["ZunNj"](_0x2de14e, _0x1e0703["lYCEX"]);
  const _0x199da6 = _0x3cbbbc[0]?.["toLowerCase"]();
  if (!_0x199da6) {
    const _0x279651 = _0x1e0703["ZunNj"](getGroupSettings, _0x331fba);
    return _0x1e0703["dOuSS"](_0x2de14e, _0x1e0703["DPWeW"](_0x1e0703["PtLKM"](_0x1e0703["PtLKM"](_0x1e0703["wjewZ"](_0x1e0703["wjewZ"](_0x1e0703["DPWeW"](_0x1e0703["wjewZ"](_0x1e0703["wjewZ"](_0x1e0703["tcJyW"](_0x1e0703["wjewZ"](_0x1e0703["YKexv"](_0x1e0703["DPWeW"](_0x1e0703["PtLKM"](_0x1e0703["wjewZ"](_0x1e0703["tcJyW"](_0x1e0703["DPWeW"](_0x1e0703["PtLKM"](_0x1e0703["HoEDJ"](_0x1e0703["ANibZ"](_0x1e0703["dsbSn"], _0x1e0703["JRxnC"]), _0x1e0703["OyPkP"]), _0x1e0703["dsbSn"]), _0x1e0703["lWkQr"]), _0x279651["welcome"] ? _0x1e0703["nCGCf"] : _0x1e0703["feNvW"]), '\x0a'), '┃\x0a'), _0x1e0703["GgnVy"]), _0x1e0703["qgpuE"]), _0x1e0703["HSbyK"]), _0x1e0703["AYRKe"]), _0x1e0703["nvPqq"]), '┃\x0a'), _0x1e0703["RQRYp"]), _0x1e0703["xHlOt"]), _0x1e0703["xkufR"]), _0x1e0703["ecGzl"]), _0x1e0703["tdgZv"]), _0x1e0703["PyjjE"]));
  }
  if (_0x1e0703["ZgqMx"](_0x199da6, 'on')) return _0x1e0703["vyHIF"](saveGroupSettings, _0x331fba, {
    'welcome': !![]
  }), _0x1e0703["mrtaS"](_0x2de14e, _0x1e0703["rvdMP"]);
  if (_0x1e0703["ZgqMx"](_0x199da6, _0x1e0703["HddHG"])) return _0x1e0703["UmRUh"](saveGroupSettings, _0x331fba, {
    'welcome': ![]
  }), _0x1e0703["Jpfwl"](_0x2de14e, _0x1e0703["qgjCc"]);
  if (_0x1e0703["ZgqMx"](_0x199da6, _0x1e0703["SDkKq"])) return _0x1e0703["zOzyA"](saveGroupSettings, _0x331fba, {
    'welcomeMsg': null
  }), _0x1e0703["mrtaS"](_0x2de14e, _0x1e0703["RqxFJ"]);
  if (_0x1e0703["ZgqMx"](_0x199da6, _0x1e0703["fMgfv"])) {
    const _0x4c4494 = _0x3cbbbc["slice"](1)["join"]('\x20')["trim"]();
    if (!_0x4c4494) return _0x1e0703["ueHLF"](_0x2de14e, _0x1e0703["tCQpm"]);
    return _0x1e0703["MdlUs"](saveGroupSettings, _0x331fba, {
      'welcome': !![],
      'welcomeMsg': _0x4c4494
    }), _0x1e0703["yFuaW"](_0x2de14e, _0x1e0703["tcJyW"](_0x1e0703["DPWeW"](_0x1e0703["Najfj"], _0x4c4494), '_'));
  }
  return _0x1e0703["ZunNj"](_0x2de14e, _0x1e0703["nxqQp"]);
};
