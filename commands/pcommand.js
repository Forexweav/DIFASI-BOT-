const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  {
    isValidPhrase,
    addPhrase,
    delPhrase,
    listPhrases,
    clearPhrases,
    FORBIDDEN
  } = require("../lib/phraseCmd"),
  COMMANDS_DIR = path["join"](__dirname, '..', "commands");
function commandExists(_0x39158d) {
  const _0x15b129 = {
    'wjEUn': function (_0x4d636f, _0x3c8d32) {
      return _0x4d636f + _0x3c8d32;
    },
    'RXgod': ".js"
  };
  return fs["existsSync"](path["join"](COMMANDS_DIR, _0x15b129["wjEUn"](_0x39158d, _0x15b129["RXgod"])));
}
module["exports"] = async _0x4ef25d => {
  const _0x51670b = {
      'FosqH': function (_0x5ce8bf, _0x533284) {
        return _0x5ce8bf(_0x533284);
      },
      'Xanpr': "\u274C Only owner/sudo can use this command!",
      'NTlHN': "set",
      'mukCx': "del",
      'CLjUs': "list",
      'YkjFY': "clear",
      'iazhU': function (_0x38d74b, _0x2ec10e) {
        return _0x38d74b(_0x2ec10e);
      },
      'nMQQf': function (_0x1bbb53, _0x58a5d4) {
        return _0x1bbb53 + _0x58a5d4;
      },
      'OusEh': function (_0xe0daaa, _0x2cf7fe) {
        return _0xe0daaa + _0x2cf7fe;
      },
      'lUosx': function (_0x523577, _0x4c5f5a) {
        return _0x523577 + _0x4c5f5a;
      },
      'nsyRx': function (_0x4c91b2, _0x372d40) {
        return _0x4c91b2 + _0x372d40;
      },
      'pIqdg': function (_0x20c2c5, _0x5893f4) {
        return _0x20c2c5 === _0x5893f4;
      },
      'ReTbR': function (_0x758c45) {
        return _0x758c45();
      },
      'bszCf': "\uD83D\uDCCB No phrase commands registered.",
      'rpqff': function (_0x59a5c2, _0xd0691b) {
        return _0x59a5c2 === _0xd0691b;
      },
      'tFurL': function (_0x563e07) {
        return _0x563e07();
      },
      'hYEIB': function (_0x45ba24, _0x80f6a6) {
        return _0x45ba24(_0x80f6a6);
      },
      'ODMwU': "\u2705 All phrase commands cleared.",
      'tvRlY': function (_0x4ee50d, _0x36bba3) {
        return _0x4ee50d === _0x36bba3;
      },
      'jaAoR': function (_0x16f9bb, _0x3cc49c) {
        return _0x16f9bb || _0x3cc49c;
      },
      'cqdnD': function (_0xc07230, _0x3c1130) {
        return _0xc07230(_0x3c1130);
      },
      'KAMIU': function (_0x1c9d63, _0x4a5817) {
        return _0x1c9d63(_0x4a5817);
      },
      'gmKfg': "\u274C Phrase must be 1\u201110 letters (A\u2011Z, a\u2011z) only. No numbers, symbols, or fancy fonts.",
      'dacEo': function (_0x3264d1, _0x50605a) {
        return _0x3264d1(_0x50605a);
      },
      'wJarZ': function (_0x19c67e, _0xa955dd) {
        return _0x19c67e(_0xa955dd);
      },
      'tGyXB': function (_0x323c92, _0x18c2bb) {
        return _0x323c92(_0x18c2bb);
      },
      'cOFRd': function (_0x39e68f, _0x57f70a) {
        return _0x39e68f(_0x57f70a);
      },
      'GQiud': function (_0x24fa07, _0x4aeabc) {
        return _0x24fa07(_0x4aeabc);
      },
      'IZadD': "\u274C mapping to that command is fobbiden .",
      'FOEne': function (_0x18db88, _0x3bb7b9, _0x38d9f4) {
        return _0x18db88(_0x3bb7b9, _0x38d9f4);
      },
      'ljrpY': function (_0xc7bed7, _0x4ab04c) {
        return _0xc7bed7 === _0x4ab04c;
      },
      'IgKRA': function (_0x1abb5c, _0x1394be) {
        return _0x1abb5c(_0x1394be);
      },
      'ObDRy': function (_0x18d5db, _0x154039) {
        return _0x18d5db(_0x154039);
      },
      'Hkrwo': "\u274C Phrase not found.",
      'ZmUHJ': function (_0x1fb1ac, _0x2ed55f) {
        return _0x1fb1ac(_0x2ed55f);
      },
      'urctE': "\u2705 Phrase removed."
    },
    {
      reply: _0x54005e,
      isSudo: _0x4a38ae,
      args: _0x5c4ec7,
      prefix: _0x540702
    } = _0x4ef25d;
  if (!_0x4a38ae) return _0x51670b["FosqH"](_0x54005e, _0x51670b["Xanpr"]);
  const _0x25e07d = _0x5c4ec7[0]?.["toLowerCase"](),
    _0x1701f7 = _0x5c4ec7[1],
    _0x4337d8 = _0x5c4ec7[2];
  if (!_0x25e07d || ![_0x51670b["NTlHN"], _0x51670b["mukCx"], _0x51670b["CLjUs"], _0x51670b["YkjFY"]]["includes"](_0x25e07d)) return _0x51670b["iazhU"](_0x54005e, _0x51670b["nMQQf"](_0x51670b["nMQQf"](_0x51670b["OusEh"](_0x51670b["nMQQf"](_0x51670b["lUosx"](_0x51670b["nsyRx"]("\uD83D\uDD24 *Phrase Commands*\n\n", "Usage: " + _0x540702 + "pcommand <action>\n\n"), "\u2022 `set <phrase> <command>` \u2014 map a word to a command\n"), "\u2022 `del <phrase>` \u2014 remove mapping\n"), "\u2022 `list` \u2014 show all phrases\n"), "\u2022 `clear` \u2014 wipe all\n\n"), "_Phrases: only A\u2011Z / a\u2011z, 1\u201110 characters. No numbers or symbols._"));
  if (_0x51670b["pIqdg"](_0x25e07d, _0x51670b["CLjUs"])) {
    const _0x3a7f00 = _0x51670b["ReTbR"](listPhrases);
    if (!_0x3a7f00["length"]) return _0x51670b["iazhU"](_0x54005e, _0x51670b["bszCf"]);
    const _0x3b77bc = _0x3a7f00["map"](_0x5cab80 => "\u2022 *" + _0x5cab80["original"] + "* \u2192 " + _0x5cab80["command"])["join"]('\x0a');
    return _0x51670b["iazhU"](_0x54005e, "\uD83D\uDCCB *Registered Phrases:*\n\n" + _0x3b77bc);
  }
  if (_0x51670b["rpqff"](_0x25e07d, _0x51670b["YkjFY"])) return _0x51670b["tFurL"](clearPhrases), _0x51670b["hYEIB"](_0x54005e, _0x51670b["ODMwU"]);
  if (_0x51670b["tvRlY"](_0x25e07d, _0x51670b["NTlHN"])) {
    const _0x2011ce = _0x1701f7,
      _0x2cf230 = _0x4337d8;
    if (_0x51670b["jaAoR"](!_0x2011ce, !_0x2cf230)) return _0x51670b["cqdnD"](_0x54005e, "\u274C Usage: " + _0x540702 + "pcommand set <phrase> <command>");
    if (!_0x51670b["KAMIU"](isValidPhrase, _0x2011ce)) return _0x51670b["FosqH"](_0x54005e, _0x51670b["gmKfg"]);
    if (_0x51670b["dacEo"](commandExists, _0x2011ce["toLowerCase"]())) return _0x51670b["wJarZ"](_0x54005e, "\u274C Cannot override an existing command `" + _0x2011ce + "`. Choose a different phrase.");
    const _0x22c11f = config["prefix"] || '.';
    if (_0x51670b["tvRlY"](_0x2011ce["toLowerCase"](), _0x22c11f["toLowerCase"]())) return _0x51670b["tGyXB"](_0x54005e, "\u274C Collision! Phrase matches the current prefix `" + _0x22c11f + '`.');
    const _0x1d163b = _0x2cf230["toLowerCase"]();
    if (!_0x51670b["cOFRd"](commandExists, _0x1d163b)) return _0x51670b["iazhU"](_0x54005e, "\u274C Command *" + _0x1d163b + "* does not exist.");
    if (FORBIDDEN["includes"](_0x1d163b)) return _0x51670b["GQiud"](_0x54005e, _0x51670b["IZadD"]);
    const _0x175126 = _0x51670b["FOEne"](addPhrase, _0x2011ce, _0x1d163b);
    if (_0x175126["error"]) return _0x51670b["KAMIU"](_0x54005e, '❌\x20' + _0x175126["error"]);
    return _0x51670b["GQiud"](_0x54005e, "\u2705 *" + _0x175126["original"] + "* now works as \u2192 *" + _0x175126["command"] + '*');
  }
  if (_0x51670b["ljrpY"](_0x25e07d, _0x51670b["mukCx"])) {
    const _0x53db2c = _0x1701f7;
    if (!_0x53db2c) return _0x51670b["IgKRA"](_0x54005e, "\u274C Usage: " + _0x540702 + "phrasecommand del <phrase>");
    const _0x40e554 = _0x51670b["ObDRy"](delPhrase, _0x53db2c);
    if (!_0x40e554) return _0x51670b["FosqH"](_0x54005e, _0x51670b["Hkrwo"]);
    return _0x51670b["ZmUHJ"](_0x54005e, _0x51670b["urctE"]);
  }
};
