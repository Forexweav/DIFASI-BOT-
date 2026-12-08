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
function commandExists(_0x26044c) {
  const _0x25285d = {
    'dEMgF': function (_0x56e635, _0x399f29) {
      return _0x56e635 + _0x399f29;
    },
    'Gxqzm': ".js"
  };
  return fs["existsSync"](path["join"](COMMANDS_DIR, _0x25285d["dEMgF"](_0x26044c, _0x25285d["Gxqzm"])));
}
module["exports"] = async _0x346e0f => {
  const _0x31199f = {
      'iWCoM': function (_0x3eb5b3, _0x3ea5d6) {
        return _0x3eb5b3(_0x3ea5d6);
      },
      'uoHJc': "\u274C Only owner/sudo can use this command!",
      'DyoOB': "set",
      'uIQTG': "del",
      'DiKwA': "list",
      'oKDRZ': "clear",
      'Lmweo': function (_0x294182, _0x209041) {
        return _0x294182 + _0x209041;
      },
      'NzHLm': function (_0x10f859, _0x3aa0c8) {
        return _0x10f859 + _0x3aa0c8;
      },
      'NATLP': function (_0x4f81b8, _0x4fab82) {
        return _0x4f81b8 + _0x4fab82;
      },
      'NDAXE': function (_0x2c996e, _0x502f49) {
        return _0x2c996e === _0x502f49;
      },
      'NnJAR': function (_0x32d883) {
        return _0x32d883();
      },
      'NSSzH': "\uD83D\uDCCB No phrase commands registered.",
      'obTeL': function (_0x383c66, _0x498c50) {
        return _0x383c66 === _0x498c50;
      },
      'lvdmt': function (_0x2b57ad) {
        return _0x2b57ad();
      },
      'QfOWV': function (_0x128297, _0x4b6997) {
        return _0x128297(_0x4b6997);
      },
      'ibsMR': "\u2705 All phrase commands cleared.",
      'qpocC': function (_0xc1b522, _0xad3735) {
        return _0xc1b522 || _0xad3735;
      },
      'EJrjw': function (_0x5bfc8b, _0x4fcbe5) {
        return _0x5bfc8b(_0x4fcbe5);
      },
      'NVcfw': "\u274C Phrase must be 1\u201110 letters (A\u2011Z, a\u2011z) only. No numbers, symbols, or fancy fonts.",
      'dQdGC': function (_0x308135, _0x258d82) {
        return _0x308135(_0x258d82);
      },
      'Asles': "\u274C Cannot map to setter commands.",
      'MSIqd': function (_0xbda286, _0x1a6f91, _0x4c7e7e) {
        return _0xbda286(_0x1a6f91, _0x4c7e7e);
      },
      'hLbFM': function (_0x4eb5e2, _0x39cbb1) {
        return _0x4eb5e2(_0x39cbb1);
      },
      'Ttikf': function (_0x3e39ff, _0x2cfafb) {
        return _0x3e39ff(_0x2cfafb);
      },
      'SgoIC': function (_0x240c33, _0x5dd7ed) {
        return _0x240c33(_0x5dd7ed);
      },
      'eLNMg': "\u274C Phrase not found.",
      'OigSV': function (_0x35e130, _0x1e3db1) {
        return _0x35e130(_0x1e3db1);
      },
      'TTKJe': "\u2705 Phrase removed."
    },
    {
      reply: _0x1ece8e,
      isSudo: _0xb65fbb,
      args: _0x8bd46b,
      prefix: _0x4bd4be
    } = _0x346e0f;
  if (!_0xb65fbb) return _0x31199f["iWCoM"](_0x1ece8e, _0x31199f["uoHJc"]);
  const _0x36a3eb = _0x8bd46b[0]?.["toLowerCase"](),
    _0x1e869b = _0x8bd46b[1],
    _0x584c3c = _0x8bd46b[2];
  if (!_0x36a3eb || ![_0x31199f["DyoOB"], _0x31199f["uIQTG"], _0x31199f["DiKwA"], _0x31199f["oKDRZ"]]["includes"](_0x36a3eb)) return _0x31199f["iWCoM"](_0x1ece8e, _0x31199f["Lmweo"](_0x31199f["Lmweo"](_0x31199f["Lmweo"](_0x31199f["NzHLm"](_0x31199f["NATLP"](_0x31199f["NATLP"]("\uD83D\uDD24 *Phrase Commands*\n\n", "Usage: " + _0x4bd4be + "phrasecommand <action>\n\n"), "\u2022 `set <phrase> <command>` \u2014 map a word to a command\n"), "\u2022 `del <phrase>` \u2014 remove mapping\n"), "\u2022 `list` \u2014 show all phrases\n"), "\u2022 `clear` \u2014 wipe all\n\n"), "_Phrases: only A\u2011Z / a\u2011z, 1\u201110 characters. No numbers or symbols._"));
  if (_0x31199f["NDAXE"](_0x36a3eb, _0x31199f["DiKwA"])) {
    const _0x1b8160 = _0x31199f["NnJAR"](listPhrases);
    if (!_0x1b8160["length"]) return _0x31199f["iWCoM"](_0x1ece8e, _0x31199f["NSSzH"]);
    const _0x271b52 = _0x1b8160["map"](_0x40179b => "\u2022 *" + _0x40179b["original"] + "* \u2192 " + _0x40179b["command"])["join"]('\x0a');
    return _0x31199f["iWCoM"](_0x1ece8e, "\uD83D\uDCCB *Registered Phrases:*\n\n" + _0x271b52);
  }
  if (_0x31199f["obTeL"](_0x36a3eb, _0x31199f["oKDRZ"])) return _0x31199f["lvdmt"](clearPhrases), _0x31199f["QfOWV"](_0x1ece8e, _0x31199f["ibsMR"]);
  if (_0x31199f["NDAXE"](_0x36a3eb, _0x31199f["DyoOB"])) {
    const _0x47e867 = _0x1e869b,
      _0x2ae86f = _0x584c3c;
    if (_0x31199f["qpocC"](!_0x47e867, !_0x2ae86f)) return _0x31199f["iWCoM"](_0x1ece8e, "\u274C Usage: " + _0x4bd4be + "phrasecommand set <phrase> <command>");
    if (!_0x31199f["QfOWV"](isValidPhrase, _0x47e867)) return _0x31199f["EJrjw"](_0x1ece8e, _0x31199f["NVcfw"]);
    if (_0x31199f["iWCoM"](commandExists, _0x47e867["toLowerCase"]())) return _0x31199f["QfOWV"](_0x1ece8e, "\u274C Cannot override an existing command `" + _0x47e867 + "`. Choose a different phrase.");
    const _0x4a277b = config["prefix"] || '.';
    if (_0x31199f["NDAXE"](_0x47e867["toLowerCase"](), _0x4a277b["toLowerCase"]())) return _0x31199f["EJrjw"](_0x1ece8e, "\u274C Collision! Phrase matches the current prefix `" + _0x4a277b + '`.');
    const _0x32bdf3 = _0x2ae86f["toLowerCase"]();
    if (!_0x31199f["dQdGC"](commandExists, _0x32bdf3)) return _0x31199f["iWCoM"](_0x1ece8e, "\u274C Command *" + _0x32bdf3 + "* does not exist.");
    if (FORBIDDEN["includes"](_0x32bdf3)) return _0x31199f["EJrjw"](_0x1ece8e, _0x31199f["Asles"]);
    const _0x3a2f77 = _0x31199f["MSIqd"](addPhrase, _0x47e867, _0x32bdf3);
    if (_0x3a2f77["error"]) return _0x31199f["hLbFM"](_0x1ece8e, '❌\x20' + _0x3a2f77["error"]);
    return _0x31199f["QfOWV"](_0x1ece8e, "\u2705 *" + _0x3a2f77["original"] + "* now works as \u2192 *" + _0x3a2f77["command"] + '*');
  }
  if (_0x31199f["obTeL"](_0x36a3eb, _0x31199f["uIQTG"])) {
    const _0x871015 = _0x1e869b;
    if (!_0x871015) return _0x31199f["Ttikf"](_0x1ece8e, "\u274C Usage: " + _0x4bd4be + "phrasecommand del <phrase>");
    const _0x35df94 = _0x31199f["Ttikf"](delPhrase, _0x871015);
    if (!_0x35df94) return _0x31199f["SgoIC"](_0x1ece8e, _0x31199f["eLNMg"]);
    return _0x31199f["OigSV"](_0x1ece8e, _0x31199f["TTKJe"]);
  }
};
