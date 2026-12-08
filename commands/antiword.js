'use strict';

const {
    saveGroupSettings,
    getGroupSettings,
    isBotAdmin,
    isSenderAdmin
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  {
    runEnforcement
  } = require("../lib/enforceRunner"),
  KEY = "antiword",
  TITLE = "\uD83D\uDEAB ANTI WORD",
  REASON = "Word filtered by group rules",
  SUBCOMMANDS = new Set(["add", "remove", 'rm', "list", "clear"]);
module["exports"] = async _0x2b9c96 => {
  const _0x1063e5 = {
      'hgita': function (_0x5db9be, _0x2c950) {
        return _0x5db9be(_0x2c950);
      },
      'EkPXP': "\u274C This command can only be used in groups!",
      'zXLRy': "\u274C Only sudo/owner can use this command!",
      'FktlH': function (_0x399336, _0x5b68b3, _0x22a8f3) {
        return _0x399336(_0x5b68b3, _0x22a8f3);
      },
      'enprL': function (_0x263890, _0x5255a2) {
        return _0x263890(_0x5255a2);
      },
      'HiJnC': function (_0xb81a54, _0x4f3898) {
        return _0xb81a54 + _0x4f3898;
      },
      'uTAaz': function (_0x514ea5, _0x28052c) {
        return _0x514ea5 + _0x28052c;
      },
      'pYgxL': "\uD83D\uDEAB *ANTI WORD*\n",
      'AVzHA': "\u274C *I need to be an admin first!*\n",
      'PBQIZ': "_Make me an admin before enabling_\n",
      'Sfjlc': function (_0x364601, _0x269977) {
        return _0x364601 === _0x269977;
      },
      'NdZcb': "add",
      'pFVHp': function (_0x1ee0dd, _0x426636) {
        return _0x1ee0dd(_0x426636);
      },
      'sbyDO': "\u274C Usage: `.antiword add <word>`",
      'loZwP': function (_0xc36843, _0x5ae25b) {
        return _0xc36843 - _0x5ae25b;
      },
      'ubBgd': "remove",
      'TJwpx': function (_0x3a92bc, _0x1b23c9) {
        return _0x3a92bc === _0x1b23c9;
      },
      'frsVe': "\u274C Usage: `.antiword remove <word>`",
      'IRZuw': function (_0x115ac5, _0x50d509) {
        return _0x115ac5 - _0x50d509;
      },
      'ZecWN': function (_0x249c4c, _0x36e8e5) {
        return _0x249c4c === _0x36e8e5;
      },
      'fMIqI': "list",
      'lLaIP': "\uD83D\uDCED No custom words set. Use `.antiword add <word>`",
      'qGgyE': function (_0x37abf2, _0x237080) {
        return _0x37abf2(_0x237080);
      },
      'wAnsN': function (_0x5c95ab, _0x2b903c) {
        return _0x5c95ab === _0x2b903c;
      },
      'HxrHu': "clear",
      'sHhBN': "\u2705 Cleared all anti words.",
      'XBTtX': function (_0x10f9a4, _0x49e1bd, _0x26f746, _0x50bf4a) {
        return _0x10f9a4(_0x49e1bd, _0x26f746, _0x50bf4a);
      },
      'AgUHC': function (_0x19d3f4, _0x206f1d) {
        return _0x19d3f4(_0x206f1d);
      },
      'RPRwC': function (_0x18c539, _0x2bbaf6) {
        return _0x18c539 + _0x2bbaf6;
      },
      'pxrer': function (_0x27f872, _0x312a76) {
        return _0x27f872 + _0x312a76;
      },
      'qrwFC': function (_0x35af9c, _0x2ae9cf) {
        return _0x35af9c + _0x2ae9cf;
      },
      'okLxZ': function (_0x585e40, _0x421759) {
        return _0x585e40 + _0x421759;
      },
      'KQPpB': function (_0x32d618, _0x46ae9d) {
        return _0x32d618 + _0x46ae9d;
      },
      'msHjA': function (_0x5b1884, _0x1ee3a4) {
        return _0x5b1884 + _0x1ee3a4;
      },
      'umEiO': function (_0x5f9eb2, _0x3af771) {
        return _0x5f9eb2 + _0x3af771;
      },
      'AcCtU': function (_0x382a65, _0x135418) {
        return _0x382a65 + _0x135418;
      },
      'nOeyh': function (_0x1c1adc, _0x1bc750) {
        return _0x1c1adc + _0x1bc750;
      },
      'kMOMj': "*Actions:* warn, delete, remove, kick\n",
      'GJykH': "\uD83D\uDCCD *Current:* ",
      'JnoWe': "ON \u2705",
      'WOmRy': "OFF \u274C",
      'ZXwcs': "\u2699\uFE0F *Action:* ",
      'dOiKu': function (_0x4153eb, _0x2968e) {
        return _0x4153eb + _0x2968e;
      },
      'vACpP': "Action",
      'ROsvv': "warn",
      'GBWdy': "\uD83D\uDCDD *Words:* ",
      'bfaov': "\uD83D\uDCA1 Use `.antiword add/remove/list/clear`\n",
      'hiIlK': "_Example: .antiword kick | .antiword off_",
      'VSNtA': function (_0x38be95, _0x5c341c) {
        return _0x38be95(_0x5c341c);
      },
      'mAgfx': function (_0x1215fc, _0x1e5485) {
        return _0x1215fc + _0x1e5485;
      },
      'SzCVM': function (_0x520647, _0x40de86) {
        return _0x520647 + _0x40de86;
      },
      'xTCRL': function (_0xfc790a, _0x785db) {
        return _0xfc790a + _0x785db;
      },
      'qTznF': "_Custom words will be filtered (",
      'FxjAg': ")_\n",
      'hshbY': "_Anti-word disabled_\n"
    },
    {
      reply: _0x3881a4,
      jid: _0x295296,
      fromGroup: _0x5178d0,
      args: _0x3b5581,
      isSudo: _0x247595,
      sock: _0x444f67
    } = _0x2b9c96;
  if (!_0x5178d0) return _0x1063e5["hgita"](_0x3881a4, _0x1063e5["EkPXP"]);
  if (!_0x247595) return _0x1063e5["hgita"](_0x3881a4, _0x1063e5["zXLRy"]);
  const _0x44a991 = await _0x1063e5["FktlH"](isBotAdmin, _0x444f67, _0x295296);
  if (!_0x44a991) return _0x1063e5["enprL"](_0x3881a4, _0x1063e5["HiJnC"](_0x1063e5["uTAaz"](_0x1063e5["pYgxL"], _0x1063e5["AVzHA"]), _0x1063e5["PBQIZ"]));
  const _0x5b9814 = _0x1063e5["enprL"](getGroupSettings, _0x295296),
    _0x3fa437 = Array["isArray"](_0x5b9814["antiWords"]) ? _0x5b9814["antiWords"] : [],
    _0x408f34 = (_0x3b5581[0] || '')["toLowerCase"]();
  if (_0x1063e5["Sfjlc"](_0x408f34, _0x1063e5["NdZcb"])) {
    const _0x36fc49 = _0x3b5581["slice"](1)["map"](_0x5da435 => String(_0x5da435)["trim"]()["toLowerCase"]())["filter"](Boolean);
    if (!_0x36fc49["length"]) return _0x1063e5["pFVHp"](_0x3881a4, _0x1063e5["sbyDO"]);
    const _0x1f3c46 = [...new Set([..._0x3fa437, ..._0x36fc49])];
    return _0x1063e5["FktlH"](saveGroupSettings, _0x295296, {
      'antiWords': _0x1f3c46
    }), _0x1063e5["hgita"](_0x3881a4, "\u2705 Added *" + _0x1063e5["loZwP"](_0x1f3c46["length"], _0x3fa437["length"]) + "* word(s).\n\uD83D\uDCDD Total: *" + _0x1f3c46["length"] + '*');
  }
  if (_0x1063e5["Sfjlc"](_0x408f34, _0x1063e5["ubBgd"]) || _0x1063e5["TJwpx"](_0x408f34, 'rm')) {
    const _0xc419f = _0x3b5581["slice"](1)["map"](_0x8f9816 => String(_0x8f9816)["trim"]()["toLowerCase"]())["filter"](Boolean);
    if (!_0xc419f["length"]) return _0x1063e5["pFVHp"](_0x3881a4, _0x1063e5["frsVe"]);
    const _0x3a1857 = _0x3fa437["filter"](_0x587d96 => !_0xc419f["includes"](_0x587d96["toLowerCase"]())),
      _0x33e24e = _0x1063e5["IRZuw"](_0x3fa437["length"], _0x3a1857["length"]);
    return _0x1063e5["FktlH"](saveGroupSettings, _0x295296, {
      'antiWords': _0x3a1857
    }), _0x1063e5["pFVHp"](_0x3881a4, "\u2705 Removed *" + _0x33e24e + "* word(s).\n\uD83D\uDCDD Total: *" + _0x3a1857["length"] + '*');
  }
  if (_0x1063e5["ZecWN"](_0x408f34, _0x1063e5["fMIqI"])) {
    if (!_0x3fa437["length"]) return _0x1063e5["pFVHp"](_0x3881a4, _0x1063e5["lLaIP"]);
    return _0x1063e5["qGgyE"](_0x3881a4, _0x1063e5["HiJnC"]("\uD83D\uDCDD *Anti Word List* (" + _0x3fa437["length"] + ")\n\n", _0x3fa437["map"]((_0x366454, _0x27aa0c) => _0x27aa0c + 1 + '.\x20' + _0x366454)["join"]('\x0a')));
  }
  if (_0x1063e5["wAnsN"](_0x408f34, _0x1063e5["HxrHu"])) return _0x1063e5["FktlH"](saveGroupSettings, _0x295296, {
    'antiWords': []
  }), _0x1063e5["enprL"](_0x3881a4, _0x1063e5["sHhBN"]);
  const _0x3e5848 = _0x1063e5["XBTtX"](parseEnforcerArgs, _0x3b5581, _0x5b9814, KEY);
  if (_0x3e5848["error"]) return _0x1063e5["AgUHC"](_0x3881a4, _0x1063e5["RPRwC"](_0x1063e5["pxrer"](_0x1063e5["qrwFC"](_0x1063e5["uTAaz"](_0x1063e5["okLxZ"](_0x1063e5["KQPpB"](_0x1063e5["okLxZ"](_0x1063e5["uTAaz"](_0x1063e5["qrwFC"](_0x1063e5["msHjA"](_0x1063e5["uTAaz"](_0x1063e5["umEiO"](_0x1063e5["AcCtU"](_0x1063e5["nOeyh"](_0x1063e5["pYgxL"], _0x3e5848["replyText"]), '\x0a'), _0x1063e5["kMOMj"]), _0x1063e5["GJykH"]), _0x5b9814[KEY] ? _0x1063e5["JnoWe"] : _0x1063e5["WOmRy"]), '\x0a'), _0x1063e5["ZXwcs"]), _0x5b9814[_0x1063e5["dOiKu"](KEY, _0x1063e5["vACpP"])] || _0x1063e5["ROsvv"]), '\x0a'), _0x1063e5["GBWdy"]), _0x3fa437["length"]), '\x0a'), _0x1063e5["bfaov"]), _0x1063e5["hiIlK"]));
  _0x1063e5["FktlH"](saveGroupSettings, _0x295296, {
    [KEY]: _0x3e5848["enabled"],
    [_0x1063e5["KQPpB"](KEY, _0x1063e5["vACpP"])]: _0x3e5848["action"]
  }), await _0x1063e5["VSNtA"](_0x3881a4, _0x1063e5["mAgfx"](_0x1063e5["SzCVM"](_0x1063e5["KQPpB"](_0x1063e5["xTCRL"](_0x1063e5["xTCRL"](_0x1063e5["pYgxL"], _0x3e5848["replyText"]), '\x0a'), _0x3e5848["enabled"] ? _0x1063e5["RPRwC"](_0x1063e5["AcCtU"](_0x1063e5["qTznF"], _0x3e5848["action"]), _0x1063e5["FxjAg"]) : _0x1063e5["hshbY"]), _0x1063e5["GBWdy"]), _0x3fa437["length"]));
}, module["exports"]["enforce"] = async (_0x514186, _0x3003a4, _0x1f4efe, _0x252a68) => {
  const _0x14e278 = {
    'YnzhU': function (_0x3f853c, _0x3019f6, _0x4c6ea9) {
      return _0x3f853c(_0x3019f6, _0x4c6ea9);
    },
    'mZKAs': function (_0x26b8be, _0x4bf344) {
      return _0x26b8be(_0x4bf344);
    },
    'luTbW': function (_0x17222a, _0x3720dd) {
      return _0x17222a(_0x3720dd);
    },
    'aLVEh': function (_0x3c29a5, _0x451529, _0x482b9a, _0xb30e01) {
      return _0x3c29a5(_0x451529, _0x482b9a, _0xb30e01);
    },
    'aQzko': function (_0x8aff12, _0x442886) {
      return _0x8aff12 + _0x442886;
    },
    'rxjXn': "Action",
    'jgEcM': "warn",
    'lJbWM': function (_0x44576e, _0x1513af, _0x504ff1, _0x1138ba, _0x2891f2, _0x232110, _0x25eb93, _0xb4c41f) {
      return _0x44576e(_0x1513af, _0x504ff1, _0x1138ba, _0x2891f2, _0x232110, _0x25eb93, _0xb4c41f);
    }
  };
  try {
    if (!(await _0x14e278["YnzhU"](isBotAdmin, _0x514186, _0x1f4efe))) return;
    const _0x3be5b2 = _0x14e278["mZKAs"](getGroupSettings, _0x1f4efe);
    if (!_0x3be5b2[KEY]) return;
    const _0x1594a8 = Array["isArray"](_0x3be5b2["antiWords"]) ? _0x3be5b2["antiWords"] : [];
    if (!_0x1594a8["length"]) return;
    const _0x393be6 = _0x3003a4["message"];
    if (!_0x393be6) return;
    const _0x5cea77 = _0x393be6["conversation"] || _0x393be6["extendedTextMessage"] && _0x393be6["extendedTextMessage"]["text"] || _0x393be6["imageMessage"] && _0x393be6["imageMessage"]["caption"] || _0x393be6["videoMessage"] && _0x393be6["videoMessage"]["caption"] || _0x393be6["documentMessage"] && _0x393be6["documentMessage"]["caption"] || '';
    if (!_0x5cea77) return;
    const _0x1fe4fc = _0x14e278["luTbW"](buildRegex, _0x1594a8);
    if (!_0x1fe4fc) return;
    if (!_0x1fe4fc["test"](_0x5cea77)) return;
    if (await _0x14e278["aLVEh"](isSenderAdmin, _0x514186, _0x1f4efe, _0x252a68)) return;
    const _0x438f91 = _0x3be5b2[_0x14e278["aQzko"](KEY, _0x14e278["rxjXn"])] || _0x14e278["jgEcM"];
    await _0x14e278["lJbWM"](runEnforcement, _0x514186, _0x3003a4, _0x1f4efe, _0x252a68, _0x438f91, TITLE, REASON);
  } catch (_0x9ba3d2) {}
};
function escapeRegex(_0x2db4a0) {
  const _0x4fa6be = {
    'mZLvB': function (_0x39ca1a, _0x270571) {
      return _0x39ca1a(_0x270571);
    },
    'zSqxt': "\\$&"
  };
  return _0x4fa6be["mZLvB"](String, _0x2db4a0)["replace"](/[.*+?^${}()|[\]\\]/g, _0x4fa6be["zSqxt"]);
}
function buildRegex(_0x4c5565) {
  const _0x240084 = {
      'ukmjf': function (_0x46bbde, _0x430cc8) {
        return _0x46bbde + _0x430cc8;
      },
      'HyPHN': "\\b(",
      'BDSXj': ")\\b"
    },
    _0x3a2ac2 = _0x4c5565["map"](_0x3b17bd => String(_0x3b17bd)["trim"]())["filter"](_0x4d9f5c => _0x4d9f5c["length"] > 0)["map"](escapeRegex);
  if (!_0x3a2ac2["length"]) return null;
  return new RegExp(_0x240084["ukmjf"](_0x240084["ukmjf"](_0x240084["HyPHN"], _0x3a2ac2["join"]('|')), _0x240084["BDSXj"]), 'i');
}
