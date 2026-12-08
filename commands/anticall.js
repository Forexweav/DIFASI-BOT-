const {
    getStatus,
    VALID_MODES
  } = require("../lib/anticallhelper"),
  modeCommand = require("./anticallmode"),
  msgCommand = require("./anticallmsg"),
  resetCommand = require("./anticallreset"),
  statusCommand = require("./anticallstatus"),
  testCommand = require("./anticalltest"),
  whitelistCommand = require("./anticallwhitelist"),
  blacklistCommand = require("./anticallblacklist"),
  blacklistModeCommand = require("./anticallblacklistmode"),
  blacklistMsgCommand = require("./anticallblacklistmsg");
module["exports"] = async _0x59df1a => {
  const _0x29f361 = {
      'ghjiY': function (_0x53d414, _0x5efe69) {
        return _0x53d414(_0x5efe69);
      },
      'hoIiq': "\u274C *ACCESS DENIED*\n\uD83D\uDD12 Only *owner* or *sudo* users can configure anti-call settings.",
      'LBOWK': function (_0x435b0b, _0x2a363c) {
        return _0x435b0b === _0x2a363c;
      },
      'RBHmf': "none",
      'JWIZo': function (_0x2a6326) {
        return _0x2a6326();
      },
      'PZbak': function (_0x4e1c2f, _0x25942f) {
        return _0x4e1c2f(_0x25942f);
      },
      'zJwOk': function (_0x164cbe, _0x22227a) {
        return _0x164cbe + _0x22227a;
      },
      'iAZPr': function (_0x9aa647, _0x5634e8) {
        return _0x9aa647 + _0x5634e8;
      },
      'FSKhw': function (_0x4f4cdf, _0x239b0b) {
        return _0x4f4cdf + _0x239b0b;
      },
      'SZKGa': function (_0x12d2f5, _0x49b51d) {
        return _0x12d2f5 + _0x49b51d;
      },
      'ayLTu': function (_0x11f3e8, _0x475648) {
        return _0x11f3e8 + _0x475648;
      },
      'rVzxS': function (_0xd5c175, _0xa16685) {
        return _0xd5c175 + _0xa16685;
      },
      'cljsi': function (_0x552caa, _0x1219d2) {
        return _0x552caa + _0x1219d2;
      },
      'GLsTu': function (_0x3eefd5, _0x2780c6) {
        return _0x3eefd5 + _0x2780c6;
      },
      'euHLZ': function (_0x50c01a, _0x1448ad) {
        return _0x50c01a + _0x1448ad;
      },
      'OVupO': function (_0x38e6f5, _0x32eb1d) {
        return _0x38e6f5 + _0x32eb1d;
      },
      'ojQWG': function (_0xc3041a, _0x59fff5) {
        return _0xc3041a + _0x59fff5;
      },
      'lqKHQ': function (_0x4d2fa9, _0xdfb083) {
        return _0x4d2fa9 + _0xdfb083;
      },
      'chqdc': function (_0x406fe0, _0x338fcb) {
        return _0x406fe0 + _0x338fcb;
      },
      'OOdlo': function (_0x58a595, _0x3bfe5a) {
        return _0x58a595 + _0x3bfe5a;
      },
      'dormg': function (_0x3ef203, _0x1f9a4d) {
        return _0x3ef203 + _0x1f9a4d;
      },
      'gqqOQ': function (_0x3d94ab, _0x1a2bea) {
        return _0x3d94ab + _0x1a2bea;
      },
      'ESMEN': function (_0x4f3bff, _0x3f2df8) {
        return _0x4f3bff + _0x3f2df8;
      },
      'BXJzv': function (_0x5b5102, _0x4c84ef) {
        return _0x5b5102 + _0x4c84ef;
      },
      'bJvtj': function (_0x22063e, _0x43b082) {
        return _0x22063e + _0x43b082;
      },
      'QsXLA': "\uD83D\uDCF5 *ANTI-CALL SYSTEM*\n",
      'SAlql': "\u2705 ON",
      'EqoNK': "\u274C OFF",
      'NJmQd': "*TOGGLE:*\n",
      'jeqDK': "*FILTER:*\n",
      'IWEfR': "*ACTION (non-blacklist):*\n",
      'Nzjvk': "*BLACKLIST ACTION / MSG:*\n",
      'BzjoQ': "*LISTS:*\n",
      'pLjjR': "*OTHER:*\n",
      'vRTYX': "whitelist",
      'djgob': "blacklist",
      'ZmbHJ': function (_0x49d449, _0x2dab27) {
        return _0x49d449(_0x2dab27);
      },
      'UBhZa': function (_0x43f779, _0x289896) {
        return _0x43f779(_0x289896);
      },
      'KIGKd': function (_0x83baa3, _0x1316c5) {
        return _0x83baa3 === _0x1316c5;
      },
      'Agjyb': "blacklistmode",
      'EWVig': "blmode",
      'Kjsgn': function (_0x6a9026, _0x2cc4b4) {
        return _0x6a9026 === _0x2cc4b4;
      },
      'aAyFE': "blacklistmsg",
      'NUdoA': function (_0x4270a9, _0x6fe797) {
        return _0x4270a9 === _0x6fe797;
      },
      'bYWcb': "blmsg",
      'tBVGh': function (_0x51ac84, _0x198718) {
        return _0x51ac84(_0x198718);
      },
      'fasXr': "msgset",
      'WiIgT': "setmsg",
      'eudIk': function (_0x18116d, _0x16c148) {
        return _0x18116d === _0x16c148;
      },
      'pabdJ': "msg",
      'UCPdI': function (_0x56bf6f, _0x2b0ca3) {
        return _0x56bf6f(_0x2b0ca3);
      },
      'GigXr': function (_0x133bbc, _0x24a4cc) {
        return _0x133bbc === _0x24a4cc;
      },
      'cxeCa': "reset",
      'wMYtJ': "msgreset",
      'WtEza': function (_0x45fb30, _0x3fc2b9) {
        return _0x45fb30 === _0x3fc2b9;
      },
      'kfXuE': "status",
      'DinCS': "test"
    },
    {
      reply: _0x4f5c2d,
      args: _0x37b653,
      isSudo: _0x310aff,
      prefix: _0x26676d,
      command: _0x5fe3e0
    } = _0x59df1a;
  if (!_0x310aff) return _0x29f361["ghjiY"](_0x4f5c2d, _0x29f361["hoIiq"]);
  const _0x5bd7de = _0x29f361["LBOWK"](_0x26676d, _0x29f361["RBHmf"]) || _0x29f361["LBOWK"](_0x26676d, '') ? '' : _0x26676d,
    _0x4de310 = '' + _0x5bd7de + _0x5fe3e0,
    _0x5ceab5 = (_0x37b653[0] || '')["toLowerCase"](),
    _0x11f820 = _0x37b653["slice"](1);
  if (!_0x5ceab5) {
    const _0x3f275e = _0x29f361["JWIZo"](getStatus);
    return _0x29f361["PZbak"](_0x4f5c2d, _0x29f361["zJwOk"](_0x29f361["iAZPr"](_0x29f361["zJwOk"](_0x29f361["zJwOk"](_0x29f361["FSKhw"](_0x29f361["SZKGa"](_0x29f361["ayLTu"](_0x29f361["rVzxS"](_0x29f361["cljsi"](_0x29f361["iAZPr"](_0x29f361["SZKGa"](_0x29f361["iAZPr"](_0x29f361["GLsTu"](_0x29f361["euHLZ"](_0x29f361["OVupO"](_0x29f361["rVzxS"](_0x29f361["ojQWG"](_0x29f361["lqKHQ"](_0x29f361["chqdc"](_0x29f361["OOdlo"](_0x29f361["dormg"](_0x29f361["iAZPr"](_0x29f361["gqqOQ"](_0x29f361["ESMEN"](_0x29f361["BXJzv"](_0x29f361["bJvtj"](_0x29f361["QsXLA"], "\uD83D\uDCCD *Mode:* " + _0x3f275e["mode"]["toUpperCase"]() + '\x0a'), "\uD83D\uDD14 *Status:* " + (_0x3f275e["enabled"] ? _0x29f361["SAlql"] : _0x29f361["EqoNK"]) + '\x0a'), "\u2699\uFE0F *Action:* " + _0x3f275e["action"] + "  |  *Blacklist:* " + _0x3f275e["blacklistAction"] + '\x0a'), "\u26AA *Whitelist:* " + _0x3f275e["whitelistCount"] + "   \u26AB *Blacklist:* " + _0x3f275e["blacklistCount"] + '\x0a\x0a'), _0x29f361["NJmQd"]), '*' + _0x4de310 + " on* / *" + _0x4de310 + " off*\n\n"), _0x29f361["jeqDK"]), '*' + _0x4de310 + " all* \u2014 reject every caller\n"), '*' + _0x4de310 + " whitelist* \u2014 only whitelisted can call\n"), '*' + _0x4de310 + " blacklist* \u2014 only blacklisted rejected\n\n"), _0x29f361["IWEfR"]), '*' + _0x4de310 + " msg* \u2014 reject + message\n"), '*' + _0x4de310 + " decline* \u2014 silent reject\n"), '*' + _0x4de310 + " block* \u2014 reject + block\n\n"), _0x29f361["Nzjvk"]), '*' + _0x4de310 + " blacklistmode msg|decline|block*\n"), '*' + _0x4de310 + " blacklistmsg <text>*\n\n"), _0x29f361["BzjoQ"]), '*' + _0x4de310 + " whitelist add 256...*\n"), '*' + _0x4de310 + " whitelist remove 256...*\n"), '*' + _0x4de310 + " whitelist list* / *clear*\n"), "*(same for blacklist)*\n\n"), _0x29f361["pLjjR"]), '*' + _0x5bd7de + "anticallmsg <text>* \u2014 custom message\n"), '*' + _0x5bd7de + "anticallreset* \u2014 reset messages\n"), '*' + _0x5bd7de + "anticallstatus* / *" + _0x5bd7de + "anticalltest*"));
  }
  if (_0x29f361["LBOWK"](_0x5ceab5, _0x29f361["vRTYX"]) || _0x29f361["LBOWK"](_0x5ceab5, _0x29f361["djgob"])) {
    if (_0x29f361["LBOWK"](_0x11f820["length"], 0)) return _0x59df1a["args"] = [_0x5ceab5], _0x29f361["ZmbHJ"](modeCommand, _0x59df1a);
    return _0x59df1a["args"] = _0x11f820, _0x29f361["LBOWK"](_0x5ceab5, _0x29f361["vRTYX"]) ? _0x29f361["UBhZa"](whitelistCommand, _0x59df1a) : _0x29f361["ZmbHJ"](blacklistCommand, _0x59df1a);
  }
  if (_0x29f361["KIGKd"](_0x5ceab5, _0x29f361["Agjyb"]) || _0x29f361["LBOWK"](_0x5ceab5, _0x29f361["EWVig"])) return _0x59df1a["args"] = _0x11f820, _0x29f361["PZbak"](blacklistModeCommand, _0x59df1a);
  if (_0x29f361["Kjsgn"](_0x5ceab5, _0x29f361["aAyFE"]) || _0x29f361["NUdoA"](_0x5ceab5, _0x29f361["bYWcb"])) return _0x59df1a["args"] = _0x11f820, _0x29f361["ghjiY"](blacklistMsgCommand, _0x59df1a);
  if (VALID_MODES["includes"](_0x5ceab5)) return _0x59df1a["args"] = [_0x5ceab5], _0x29f361["tBVGh"](modeCommand, _0x59df1a);
  if (_0x29f361["LBOWK"](_0x5ceab5, _0x29f361["fasXr"]) || _0x29f361["KIGKd"](_0x5ceab5, _0x29f361["WiIgT"]) || _0x29f361["eudIk"](_0x5ceab5, _0x29f361["pabdJ"])) return _0x59df1a["args"] = _0x11f820, _0x29f361["UCPdI"](msgCommand, _0x59df1a);
  if (_0x29f361["GigXr"](_0x5ceab5, _0x29f361["cxeCa"]) || _0x29f361["GigXr"](_0x5ceab5, _0x29f361["wMYtJ"])) return _0x59df1a["args"] = _0x11f820, _0x29f361["UCPdI"](resetCommand, _0x59df1a);
  if (_0x29f361["WtEza"](_0x5ceab5, _0x29f361["kfXuE"])) return _0x29f361["PZbak"](statusCommand, _0x59df1a);
  if (_0x29f361["LBOWK"](_0x5ceab5, _0x29f361["DinCS"])) return _0x59df1a["args"] = _0x11f820, _0x29f361["UBhZa"](testCommand, _0x59df1a);
  return _0x29f361["UCPdI"](_0x4f5c2d, "\u274C *UNKNOWN COMMAND*\nUse *" + _0x4de310 + "* for help.");
};
