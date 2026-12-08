'use strict';

const {
    saveGroupSettings,
    getGroupSettings,
    isBotAdmin,
    isSenderAdmin,
    getWarnCount,
    setWarnCount,
    jidToNum,
    readData
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce");
module["exports"] = async _0x4f9176 => {
  const _0x2d0b76 = {
      'Ypgsf': function (_0x3f7ac5, _0x514e7d) {
        return _0x3f7ac5(_0x514e7d);
      },
      'kQKQp': "\u274C This command can only be used in groups!",
      'VsrNr': function (_0x22f4be, _0x539dd7) {
        return _0x22f4be(_0x539dd7);
      },
      'eJyZm': "\u274C Only sudo/owner can use this command!",
      'eDxnZ': function (_0x3af042, _0x37edc1, _0x38b922) {
        return _0x3af042(_0x37edc1, _0x38b922);
      },
      'zWlqw': function (_0x3fa7cc, _0x56734b) {
        return _0x3fa7cc(_0x56734b);
      },
      'DuqgI': function (_0x1e74ca, _0x328af7) {
        return _0x1e74ca + _0x328af7;
      },
      'eOwkB': "\uD83E\uDD2C *ANTI BAD WORD*\n",
      'SddXF': "\u274C *I need to be an admin first!*\n",
      'XbFqZ': "_Make me an admin before enabling_\n",
      'MiYMQ': function (_0x2a98e7, _0x3c42ee) {
        return _0x2a98e7(_0x3c42ee);
      },
      'AhVkj': function (_0x161d96, _0x1d2eb8, _0x3056e0, _0x543023) {
        return _0x161d96(_0x1d2eb8, _0x3056e0, _0x543023);
      },
      'GtdfM': "antibadword",
      'sPmfh': function (_0x50a633, _0x411a34) {
        return _0x50a633 + _0x411a34;
      },
      'JrMUZ': function (_0x2af707, _0x3d5b96) {
        return _0x2af707 + _0x3d5b96;
      },
      'nVZhc': function (_0x55b703, _0x238562) {
        return _0x55b703 + _0x238562;
      },
      'xqhpd': function (_0x3ac3cc, _0x1d7dbb) {
        return _0x3ac3cc + _0x1d7dbb;
      },
      'VRLwm': function (_0x52bd25, _0xe2e537) {
        return _0x52bd25 + _0xe2e537;
      },
      'WwbjD': "*Actions:* warn, delete, remove, kick\n",
      'JZmnu': "\uD83D\uDCCD *Current:* ",
      'Gcctd': "ON \u2705",
      'vVmHG': "OFF \u274C",
      'FmOAU': "\u2699\uFE0F *Action:* ",
      'KtmFC': "warn",
      'FQqcK': "\uD83D\uDCA1 Add words with *.addbadword <word>*\n",
      'AzrBd': "_Example: .antibadword kick | .antibadword off_\n",
      'nXSCD': function (_0x76d708, _0x227869, _0x4453b2) {
        return _0x76d708(_0x227869, _0x4453b2);
      },
      'WhcTz': function (_0x5ead12, _0x1d760e) {
        return _0x5ead12(_0x1d760e);
      },
      'IGrGc': function (_0x10288b, _0x5e445e) {
        return _0x10288b + _0x5e445e;
      },
      'ZJEwV': function (_0x599111, _0x426322) {
        return _0x599111 + _0x426322;
      },
      'mrPYY': "_Bad words from non-admins will be ",
      'QbNyF': function (_0x252df6, _0x57af10) {
        return _0x252df6 === _0x57af10;
      },
      'ycjgB': "deleted and warned",
      'fZtlC': function (_0x21f4b7, _0x3f96b6) {
        return _0x21f4b7 === _0x3f96b6;
      },
      'uGhwO': "delete",
      'TLXER': "deleted silently",
      'wmSsL': function (_0x5d251f, _0x41f875) {
        return _0x5d251f === _0x41f875;
      },
      'dDyfO': "kick",
      'wOmGY': "silently kicked",
      'gaTjy': "deleted and user removed",
      'XDRSc': "_Bad word filter disabled_\n"
    },
    {
      reply: _0xe55241,
      jid: _0x399f10,
      fromGroup: _0x58505f,
      args: _0x1a1b79,
      isSudo: _0x2ff4e8,
      sock: _0x49b65a
    } = _0x4f9176;
  if (!_0x58505f) return _0x2d0b76["Ypgsf"](_0xe55241, _0x2d0b76["kQKQp"]);
  if (!_0x2ff4e8) return _0x2d0b76["VsrNr"](_0xe55241, _0x2d0b76["eJyZm"]);
  const _0x1c7b67 = await _0x2d0b76["eDxnZ"](isBotAdmin, _0x49b65a, _0x399f10);
  if (!_0x1c7b67) return _0x2d0b76["zWlqw"](_0xe55241, _0x2d0b76["DuqgI"](_0x2d0b76["DuqgI"](_0x2d0b76["eOwkB"], _0x2d0b76["SddXF"]), _0x2d0b76["XbFqZ"]));
  const _0x51e50f = _0x2d0b76["MiYMQ"](getGroupSettings, _0x399f10),
    _0x28cf8a = _0x2d0b76["AhVkj"](parseEnforcerArgs, _0x1a1b79, _0x51e50f, _0x2d0b76["GtdfM"]);
  if (_0x28cf8a["error"]) return _0x2d0b76["zWlqw"](_0xe55241, _0x2d0b76["DuqgI"](_0x2d0b76["sPmfh"](_0x2d0b76["sPmfh"](_0x2d0b76["JrMUZ"](_0x2d0b76["nVZhc"](_0x2d0b76["xqhpd"](_0x2d0b76["nVZhc"](_0x2d0b76["nVZhc"](_0x2d0b76["VRLwm"](_0x2d0b76["DuqgI"](_0x2d0b76["VRLwm"](_0x2d0b76["eOwkB"], _0x28cf8a["replyText"]), '\x0a'), _0x2d0b76["WwbjD"]), _0x2d0b76["JZmnu"]), _0x51e50f["antibadword"] ? _0x2d0b76["Gcctd"] : _0x2d0b76["vVmHG"]), '\x0a'), _0x2d0b76["FmOAU"]), _0x51e50f["antibadwordAction"] || _0x2d0b76["KtmFC"]), '\x0a'), _0x2d0b76["FQqcK"]), _0x2d0b76["AzrBd"]));
  _0x2d0b76["nXSCD"](saveGroupSettings, _0x399f10, {
    'antibadword': _0x28cf8a["enabled"],
    'antibadwordAction': _0x28cf8a["action"]
  }), await _0x2d0b76["WhcTz"](_0xe55241, _0x2d0b76["VRLwm"](_0x2d0b76["JrMUZ"](_0x2d0b76["IGrGc"](_0x2d0b76["eOwkB"], _0x28cf8a["replyText"]), '\x0a'), _0x28cf8a["enabled"] ? _0x2d0b76["ZJEwV"](_0x2d0b76["JrMUZ"](_0x2d0b76["mrPYY"], _0x2d0b76["QbNyF"](_0x28cf8a["action"], _0x2d0b76["KtmFC"]) ? _0x2d0b76["ycjgB"] : _0x2d0b76["fZtlC"](_0x28cf8a["action"], _0x2d0b76["uGhwO"]) ? _0x2d0b76["TLXER"] : _0x2d0b76["wmSsL"](_0x28cf8a["action"], _0x2d0b76["dDyfO"]) ? _0x2d0b76["wOmGY"] : _0x2d0b76["gaTjy"]), '_\x0a') : _0x2d0b76["XDRSc"]));
}, module["exports"]["enforce"] = async (_0x734a45, _0x9329ec, _0x42917b, _0x3124a3) => {
  const _0x155581 = {
    'LOxwE': function (_0x57cad2, _0x431e0a, _0xb79a0e) {
      return _0x57cad2(_0x431e0a, _0xb79a0e);
    },
    'rZEUd': function (_0x1fe902, _0x21017e) {
      return _0x1fe902(_0x21017e);
    },
    'jTBsa': function (_0x813d5, _0x16b256) {
      return _0x813d5(_0x16b256);
    },
    'pKuNr': "badwords.json",
    'vqhNz': function (_0x2a1648, _0xa1a56d) {
      return _0x2a1648(_0xa1a56d);
    },
    'wMOrc': function (_0x3eebc6, _0x244e55, _0x4cedc5, _0xeda18) {
      return _0x3eebc6(_0x244e55, _0x4cedc5, _0xeda18);
    },
    'RyZzn': "warn",
    'ZGcKl': "delete",
    'JNWun': "remove",
    'rLttM': "kick",
    'oTIST': function (_0x51606d, _0x482742) {
      return _0x51606d === _0x482742;
    },
    'LKBTU': function (_0x2c4ebf, _0x932f8e) {
      return _0x2c4ebf + _0x932f8e;
    },
    'HXefr': function (_0x3d02dd, _0x21fbbf, _0x103c8c, _0x172edf) {
      return _0x3d02dd(_0x21fbbf, _0x103c8c, _0x172edf);
    },
    'ooHKd': function (_0x316479, _0x3a08c5) {
      return _0x316479 >= _0x3a08c5;
    },
    'cFbaE': function (_0x7dacb6, _0x189802) {
      return _0x7dacb6 + _0x189802;
    },
    'GuUHK': "\uD83D\uDEA8 @",
    'gsSgy': " removed after *3 warnings!*\n",
    'bKgUy': "For using bad language",
    'vXiiC': function (_0x5f5728, _0x5a2d17) {
      return _0x5f5728 + _0x5a2d17;
    },
    'UQiAG': "\u26A0\uFE0F @",
    'IzkjV': " watch your language!\n",
    'QUHNT': "\uD83D\uDD22 *Warning ",
    'FPTOc': "/3*",
    'BbCHh': function (_0x256a56, _0x348bf7) {
      return _0x256a56 === _0x348bf7;
    },
    'SKUxO': function (_0x473745, _0x4fb4a3) {
      return _0x473745 + _0x4fb4a3;
    },
    'TNojg': "\uD83D\uDEAB @",
    'BTKou': " was removed for using bad language."
  };
  try {
    const _0x5a6def = await _0x155581["LOxwE"](isBotAdmin, _0x734a45, _0x42917b);
    if (!_0x5a6def) return;
    const _0x33e583 = _0x155581["rZEUd"](getGroupSettings, _0x42917b);
    if (!_0x33e583["antibadword"]) return;
    const _0x345b24 = (_0x9329ec["message"]?.["conversation"] || _0x9329ec["message"]?.["extendedTextMessage"]?.["text"] || _0x9329ec["message"]?.["imageMessage"]?.["caption"] || _0x9329ec["message"]?.["videoMessage"]?.["caption"] || '')["toLowerCase"]();
    if (!_0x345b24) return;
    const _0x6d9f5c = _0x155581["jTBsa"](readData, _0x155581["pKuNr"]) || [],
      _0x289279 = _0x155581["vqhNz"](getGroupSettings, _0x42917b),
      _0x314ba7 = _0x289279["customBadWords"] || [],
      _0x325e76 = [...new Set([..._0x6d9f5c, ..._0x314ba7])],
      _0x20e725 = _0x325e76["find"](_0x2895b2 => typeof _0x2895b2 === "string" && _0x2895b2["trim"]() && _0x345b24["includes"](_0x2895b2["toLowerCase"]()));
    if (!_0x20e725) return;
    const _0x41ba0e = await _0x155581["wMOrc"](isSenderAdmin, _0x734a45, _0x42917b, _0x3124a3);
    if (_0x41ba0e) return;
    const _0x1b4d65 = _0x33e583["antibadwordAction"] || _0x155581["RyZzn"];
    if (![_0x155581["RyZzn"], _0x155581["ZGcKl"], _0x155581["JNWun"], _0x155581["rLttM"]]["includes"](_0x1b4d65)) return;
    const _0x540395 = _0x155581["rZEUd"](jidToNum, _0x3124a3);
    try {
      await _0x734a45["sendMessage"](_0x42917b, {
        'delete': _0x9329ec["key"]
      });
    } catch (_0x444545) {}
    if (_0x155581["oTIST"](_0x1b4d65, _0x155581["ZGcKl"])) return;
    if (_0x155581["oTIST"](_0x1b4d65, _0x155581["rLttM"])) {
      try {
        await _0x734a45["groupParticipantsUpdate"](_0x42917b, [_0x3124a3], _0x155581["JNWun"]);
      } catch (_0x3ccb01) {}
      return;
    }
    if (_0x155581["oTIST"](_0x1b4d65, _0x155581["RyZzn"])) {
      const _0x171e0f = _0x155581["LOxwE"](getWarnCount, _0x42917b, _0x540395),
        _0xfa6abe = _0x155581["LKBTU"](_0x171e0f, 1);
      _0x155581["HXefr"](setWarnCount, _0x42917b, _0x540395, _0xfa6abe);
      if (_0x155581["ooHKd"](_0xfa6abe, 3)) try {
        await _0x734a45["groupParticipantsUpdate"](_0x42917b, [_0x3124a3], _0x155581["JNWun"]), await _0x734a45["sendMessage"](_0x42917b, {
          'text': _0x155581["LKBTU"](_0x155581["LKBTU"](_0x155581["cFbaE"](_0x155581["GuUHK"], _0x540395), _0x155581["gsSgy"]), _0x155581["bKgUy"]),
          'mentions': [_0x3124a3]
        });
      } catch (_0x34cbef) {} else await _0x734a45["sendMessage"](_0x42917b, {
        'text': _0x155581["LKBTU"](_0x155581["cFbaE"](_0x155581["LKBTU"](_0x155581["LKBTU"](_0x155581["vXiiC"](_0x155581["UQiAG"], _0x540395), _0x155581["IzkjV"]), _0x155581["QUHNT"]), _0xfa6abe), _0x155581["FPTOc"]),
        'mentions': [_0x3124a3]
      });
      return;
    }
    if (_0x155581["BbCHh"](_0x1b4d65, _0x155581["JNWun"])) {
      try {
        await _0x734a45["groupParticipantsUpdate"](_0x42917b, [_0x3124a3], _0x155581["JNWun"]), await _0x734a45["sendMessage"](_0x42917b, {
          'text': _0x155581["SKUxO"](_0x155581["vXiiC"](_0x155581["TNojg"], _0x540395), _0x155581["BTKou"]),
          'mentions': [_0x3124a3]
        });
      } catch (_0xef7028) {}
      return;
    }
  } catch (_0x4d49c9) {}
};
