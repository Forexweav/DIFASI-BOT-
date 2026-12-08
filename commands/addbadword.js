const {
    saveGroupSettings,
    getGroupSettings
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x2d0c92 => {
  const _0x3b87d2 = {
      'HspvT': function (_0x3455e4, _0x4af996) {
        return _0x3455e4(_0x4af996);
      },
      'YTrPW': "\u274C This command can only be used in groups!",
      'OnXia': "\u274C Only sudo/owner can use this command!",
      'edwGi': function (_0x40e35e, _0x1e31a8) {
        return _0x40e35e(_0x1e31a8);
      },
      'MUTRi': "\u274C Provide a word to add!\n_Example: .addbadword badword_",
      'aIvXJ': function (_0x5d4248, _0x218774) {
        return _0x5d4248 < _0x218774;
      },
      'ISwpc': "\u274C Word too short! Minimum 2 characters.",
      'TJKer': function (_0x45d20f, _0xc2927a) {
        return _0x45d20f > _0xc2927a;
      },
      'gbcTG': "\u274C Word too long! Maximum 30 characters.",
      'XJqjz': function (_0x5717bf, _0x1c0825) {
        return _0x5717bf(_0x1c0825);
      },
      'UsrLG': function (_0x59f2f5, _0x4a0d26) {
        return _0x59f2f5 + _0x4a0d26;
      },
      'DlsSX': function (_0x160881, _0x5ae9f1) {
        return _0x160881 + _0x5ae9f1;
      },
      'yIIlQ': function (_0x4315a1, _0x30e022) {
        return _0x4315a1 + _0x30e022;
      },
      'mKeIu': "\uD83E\uDD2C *BAD WORD LIST*\n",
      'LcqZG': "\u26A0\uFE0F *\"",
      'KwrRm': "\"* is already listed!\n",
      'bAKMk': "\uD83D\uDCCB *Total words:* ",
      'XbiIu': "> *_",
      'Koreh': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'kxLHS': function (_0x50779a, _0x2f6716, _0x2dc348) {
        return _0x50779a(_0x2f6716, _0x2dc348);
      },
      'iQYkr': function (_0x1044dd, _0x168e8d) {
        return _0x1044dd + _0x168e8d;
      },
      'pquNW': function (_0xf939cc, _0x399e22) {
        return _0xf939cc + _0x399e22;
      },
      'kzBrQ': function (_0x3dc2e4, _0x521a87) {
        return _0x3dc2e4 + _0x521a87;
      },
      'EubIo': function (_0x1d4062, _0x33d800) {
        return _0x1d4062 + _0x33d800;
      },
      'DXtlc': function (_0x516e90, _0x1344f9) {
        return _0x516e90 + _0x1344f9;
      },
      'BBxex': "\uD83E\uDD2C *BAD WORD ADDED*\n",
      'vaNao': "\u2705 *Added:* \"",
      'ECFbR': "\uD83D\uDCA1 Enable with *.antibadword warn on*\n"
    },
    {
      reply: _0x5b7d13,
      jid: _0x4069d5,
      fromGroup: _0x4503c3,
      args: _0x290294,
      isSudo: _0x4b84d9
    } = _0x2d0c92;
  if (!_0x4503c3) return _0x3b87d2["HspvT"](_0x5b7d13, _0x3b87d2["YTrPW"]);
  if (!_0x4b84d9) return _0x3b87d2["HspvT"](_0x5b7d13, _0x3b87d2["OnXia"]);
  const _0x5d995f = _0x290294[0]?.["toLowerCase"]()["trim"]();
  if (!_0x5d995f) return _0x3b87d2["edwGi"](_0x5b7d13, _0x3b87d2["MUTRi"]);
  if (_0x3b87d2["aIvXJ"](_0x5d995f["length"], 2)) return _0x3b87d2["HspvT"](_0x5b7d13, _0x3b87d2["ISwpc"]);
  if (_0x3b87d2["TJKer"](_0x5d995f["length"], 30)) return _0x3b87d2["HspvT"](_0x5b7d13, _0x3b87d2["gbcTG"]);
  const _0x498fb6 = _0x3b87d2["XJqjz"](getGroupSettings, _0x4069d5),
    _0x536d0c = _0x498fb6["customBadWords"] || [];
  if (_0x536d0c["includes"](_0x5d995f)) return _0x3b87d2["HspvT"](_0x5b7d13, _0x3b87d2["UsrLG"](_0x3b87d2["UsrLG"](_0x3b87d2["UsrLG"](_0x3b87d2["UsrLG"](_0x3b87d2["UsrLG"](_0x3b87d2["DlsSX"](_0x3b87d2["yIIlQ"](_0x3b87d2["DlsSX"](_0x3b87d2["yIIlQ"](_0x3b87d2["mKeIu"], _0x3b87d2["LcqZG"]), _0x5d995f), _0x3b87d2["KwrRm"]), _0x3b87d2["bAKMk"]), _0x536d0c["length"]), '\x0a'), _0x3b87d2["XbiIu"]), config["botName"] || defaults["botName"] || _0x3b87d2["Koreh"]), '_*'));
  _0x536d0c["push"](_0x5d995f), _0x3b87d2["kxLHS"](saveGroupSettings, _0x4069d5, {
    'customBadWords': _0x536d0c
  }), await _0x3b87d2["XJqjz"](_0x5b7d13, _0x3b87d2["UsrLG"](_0x3b87d2["yIIlQ"](_0x3b87d2["iQYkr"](_0x3b87d2["pquNW"](_0x3b87d2["kzBrQ"](_0x3b87d2["iQYkr"](_0x3b87d2["EubIo"](_0x3b87d2["DXtlc"](_0x3b87d2["BBxex"], _0x3b87d2["vaNao"]), _0x5d995f), '\x22\x0a'), _0x3b87d2["bAKMk"]), _0x536d0c["length"]), '\x0a'), _0x3b87d2["ECFbR"]), '\x0a'));
};
