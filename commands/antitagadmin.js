'use strict';

const {
    saveGroupSettings,
    getGroupSettings,
    isBotAdmin,
    isSenderAdmin,
    addWarn,
    resetWarns,
    jidToNum
  } = require("../lib/utils"),
  {
    extractMentions: getMentions
  } = require("../lib/antitagHelper"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  normalizeJid = _0x1306f1 => {
    const _0x2a869f = {
      'BtLOb': function (_0x299407, _0x12ccec) {
        return _0x299407 !== _0x12ccec;
      },
      'yFRkw': "string"
    };
    if (!_0x1306f1 || _0x2a869f["BtLOb"](typeof _0x1306f1, _0x2a869f["yFRkw"])) return '';
    return _0x1306f1["replace"](/:[0-9]+@/, '@')["trim"]();
  },
  getParticipants = async (_0xe945c, _0x224132) => {
    try {
      const _0x4e5c76 = await _0xe945c["groupMetadata"](_0x224132);
      return _0x4e5c76?.["participants"] || [];
    } catch (_0x19e2a3) {
      return [];
    }
  },
  getAdminSet = _0x213175 => {
    return new Set((_0x213175 || [])["filter"](_0x1c914c => _0x1c914c?.["admin"])["map"](_0xa6ff7c => normalizeJid(_0xa6ff7c['id'] || _0xa6ff7c["jid"]))["filter"](Boolean));
  },
  warnOrKick = async (_0x112ec6, _0x582422, _0x662d63, _0x384da6, _0x3d33d9) => {
    const _0x40b47e = {
      'FNaXn': function (_0x560a18, _0x4ae5e7) {
        return _0x560a18 === _0x4ae5e7;
      },
      'eAjxI': "delete",
      'FePQo': "kick",
      'GewMf': "remove",
      'eBJsg': function (_0x473090, _0x56e726) {
        return _0x473090 === _0x56e726;
      },
      'ompcn': function (_0x219105, _0xed0e1) {
        return _0x219105 + _0xed0e1;
      },
      'CXwqH': "\uD83D\uDEAB @",
      'FYWtM': " removed for tagging an admin.",
      'wuzgk': function (_0x5c3e4c, _0x586746) {
        return _0x5c3e4c === _0x586746;
      },
      'nbuCI': "warn",
      'rMclg': function (_0x1120a0, _0x5208a1, _0x5db107, _0x477c6a) {
        return _0x1120a0(_0x5208a1, _0x5db107, _0x477c6a);
      },
      'efcNv': "antitagadmin",
      'buUMq': function (_0x1ea8e8, _0x35f0ba) {
        return _0x1ea8e8 >= _0x35f0ba;
      },
      'vRxDY': function (_0xcb8de9, _0xa2b00d, _0x14a09b) {
        return _0xcb8de9(_0xa2b00d, _0x14a09b);
      },
      'cYKwu': function (_0x24b14f, _0x29069d) {
        return _0x24b14f + _0x29069d;
      },
      'iSDiN': function (_0x2fb3f7, _0x88b26e) {
        return _0x2fb3f7 + _0x88b26e;
      },
      'MFplc': "\uD83D\uDEA8 @",
      'HNamW': " removed after *3 warnings!*",
      'PsUcn': function (_0x4e7ce1, _0x2e5c43) {
        return _0x4e7ce1 + _0x2e5c43;
      },
      'fSVLy': function (_0x4c68b0, _0x51cb33) {
        return _0x4c68b0 + _0x51cb33;
      },
      'vjkWP': function (_0x241146, _0x723196) {
        return _0x241146 + _0x723196;
      },
      'HGhkn': "\u26A0\uFE0F *Warning ",
      'SnNnw': "/3* \u2014 @",
      'KLEnY': "Do not tag admins in this group."
    };
    if (_0x40b47e["FNaXn"](_0x3d33d9, _0x40b47e["eAjxI"])) return;
    if (_0x40b47e["FNaXn"](_0x3d33d9, _0x40b47e["FePQo"])) {
      try {
        await _0x112ec6["groupParticipantsUpdate"](_0x582422, [_0x662d63], _0x40b47e["GewMf"]);
      } catch (_0x3bca04) {}
      return;
    }
    if (_0x40b47e["eBJsg"](_0x3d33d9, _0x40b47e["GewMf"])) {
      try {
        await _0x112ec6["groupParticipantsUpdate"](_0x582422, [_0x662d63], _0x40b47e["GewMf"]), await _0x112ec6["sendMessage"](_0x582422, {
          'text': _0x40b47e["ompcn"](_0x40b47e["ompcn"](_0x40b47e["CXwqH"], _0x384da6), _0x40b47e["FYWtM"]),
          'mentions': [_0x662d63]
        });
      } catch (_0x5505ba) {}
      return;
    }
    if (_0x40b47e["wuzgk"](_0x3d33d9, _0x40b47e["nbuCI"])) {
      const _0x246407 = _0x40b47e["rMclg"](addWarn, _0x582422, _0x384da6, _0x40b47e["efcNv"]);
      if (_0x40b47e["buUMq"](_0x246407, 3)) {
        _0x40b47e["vRxDY"](resetWarns, _0x582422, _0x384da6);
        try {
          await _0x112ec6["groupParticipantsUpdate"](_0x582422, [_0x662d63], _0x40b47e["GewMf"]), await _0x112ec6["sendMessage"](_0x582422, {
            'text': _0x40b47e["cYKwu"](_0x40b47e["iSDiN"](_0x40b47e["MFplc"], _0x384da6), _0x40b47e["HNamW"]),
            'mentions': [_0x662d63]
          });
        } catch (_0x30a45b) {}
      } else try {
        await _0x112ec6["sendMessage"](_0x582422, {
          'text': _0x40b47e["PsUcn"](_0x40b47e["fSVLy"](_0x40b47e["PsUcn"](_0x40b47e["vjkWP"](_0x40b47e["vjkWP"](_0x40b47e["HGhkn"], _0x246407), _0x40b47e["SnNnw"]), _0x384da6), '\x0a'), _0x40b47e["KLEnY"]),
          'mentions': [_0x662d63]
        });
      } catch (_0x165b17) {}
    }
  };
module["exports"] = async _0x546ce6 => {
  const _0x397c8e = {
      'Dcstv': function (_0x477089, _0x5abd74) {
        return _0x477089(_0x5abd74);
      },
      'yKySA': "\u274C This command can only be used in groups!",
      'Vjesk': "\u274C Only sudo/owner can use this command!",
      'ceicO': function (_0x334b10, _0x2b60dd, _0x4b03fb) {
        return _0x334b10(_0x2b60dd, _0x4b03fb);
      },
      'FZVaH': function (_0x1e9021, _0x3992f0) {
        return _0x1e9021(_0x3992f0);
      },
      'xVHyf': "\u274C *I need to be an admin first!*",
      'OYmgb': function (_0x4cbc45, _0x5308b3) {
        return _0x4cbc45(_0x5308b3);
      },
      'MdphS': function (_0x2a0330, _0x2c4b18, _0x39748c, _0x5b9f81) {
        return _0x2a0330(_0x2c4b18, _0x39748c, _0x5b9f81);
      },
      'AkCTP': "antitagadmin",
      'haDqY': function (_0x404bea, _0x2bd892) {
        return _0x404bea(_0x2bd892);
      },
      'rRhWe': function (_0x27b0be, _0xcf8ada) {
        return _0x27b0be + _0xcf8ada;
      },
      'fQIAa': function (_0x3ae55f, _0x11d901) {
        return _0x3ae55f + _0x11d901;
      },
      'Tjfiv': function (_0x97188, _0x525b5a) {
        return _0x97188 + _0x525b5a;
      },
      'JWLsP': function (_0x558f99, _0x2f68e3) {
        return _0x558f99 + _0x2f68e3;
      },
      'AnWyC': "\uD83D\uDCE3 *ANTI TAG ADMIN*\n",
      'yePzB': "*Actions:* warn, delete, remove, kick\n",
      'tLPAG': "\uD83D\uDCCD *Current:* ",
      'KYJLF': "ON \u2705",
      'wiNih': "OFF \u274C",
      'TQgZt': "\u2699\uFE0F *Action:* ",
      'Iqphk': "warn",
      'guKzL': "_Example: .antitagadmin kick | .antitagadmin off_",
      'CjCex': function (_0x3cdda0, _0x7451b0, _0xf1945b) {
        return _0x3cdda0(_0x7451b0, _0xf1945b);
      },
      'bFOCe': function (_0x3c0946, _0xdaebe8) {
        return _0x3c0946(_0xdaebe8);
      },
      'oopcw': function (_0x2b9ad2, _0x2f57c8) {
        return _0x2b9ad2 + _0x2f57c8;
      },
      'uKTap': function (_0x177178, _0x31cc8c) {
        return _0x177178 + _0x31cc8c;
      },
      'vEJIJ': "_Tagging admins by non-admins will be ",
      'hlNsP': function (_0x7b92a, _0x1e9316) {
        return _0x7b92a === _0x1e9316;
      },
      'JIehT': "warned (3 = kick)",
      'CNKEE': "delete",
      'GdcZc': "silently deleted",
      'emyQa': "kick",
      'yNDfW': "silently kicked",
      'HugJv': "deleted and user kicked",
      'ZxADG': "_Admins can now be tagged freely_\n"
    },
    {
      reply: _0x597580,
      sock: _0x36c0f3,
      jid: _0x206ae8,
      fromGroup: _0x11eb23,
      args: _0x1a6784,
      isSudo: _0x215203
    } = _0x546ce6;
  if (!_0x11eb23) return _0x397c8e["Dcstv"](_0x597580, _0x397c8e["yKySA"]);
  if (!_0x215203) return _0x397c8e["Dcstv"](_0x597580, _0x397c8e["Vjesk"]);
  const _0x180ac9 = await _0x397c8e["ceicO"](isBotAdmin, _0x36c0f3, _0x206ae8);
  if (!_0x180ac9) return _0x397c8e["FZVaH"](_0x597580, _0x397c8e["xVHyf"]);
  const _0x17d790 = _0x397c8e["OYmgb"](getGroupSettings, _0x206ae8),
    _0x35e643 = _0x397c8e["MdphS"](parseEnforcerArgs, _0x1a6784, _0x17d790, _0x397c8e["AkCTP"]);
  if (_0x35e643["error"]) return _0x397c8e["haDqY"](_0x597580, _0x397c8e["rRhWe"](_0x397c8e["fQIAa"](_0x397c8e["Tjfiv"](_0x397c8e["Tjfiv"](_0x397c8e["Tjfiv"](_0x397c8e["Tjfiv"](_0x397c8e["fQIAa"](_0x397c8e["rRhWe"](_0x397c8e["JWLsP"](_0x397c8e["rRhWe"](_0x397c8e["AnWyC"], _0x35e643["replyText"]), '\x0a'), _0x397c8e["yePzB"]), _0x397c8e["tLPAG"]), _0x17d790["antitagadmin"] ? _0x397c8e["KYJLF"] : _0x397c8e["wiNih"]), '\x0a'), _0x397c8e["TQgZt"]), _0x17d790["antitagadminAction"] || _0x397c8e["Iqphk"]), '\x0a'), _0x397c8e["guKzL"]));
  _0x397c8e["CjCex"](saveGroupSettings, _0x206ae8, {
    'antitagadmin': _0x35e643["enabled"],
    'antitagadminAction': _0x35e643["action"]
  }), await _0x397c8e["bFOCe"](_0x597580, _0x397c8e["Tjfiv"](_0x397c8e["rRhWe"](_0x397c8e["oopcw"](_0x397c8e["AnWyC"], _0x35e643["replyText"]), '\x0a'), _0x35e643["enabled"] ? _0x397c8e["uKTap"](_0x397c8e["fQIAa"](_0x397c8e["vEJIJ"], _0x397c8e["hlNsP"](_0x35e643["action"], _0x397c8e["Iqphk"]) ? _0x397c8e["JIehT"] : _0x397c8e["hlNsP"](_0x35e643["action"], _0x397c8e["CNKEE"]) ? _0x397c8e["GdcZc"] : _0x397c8e["hlNsP"](_0x35e643["action"], _0x397c8e["emyQa"]) ? _0x397c8e["yNDfW"] : _0x397c8e["HugJv"]), '_\x0a') : _0x397c8e["ZxADG"]));
}, module["exports"]["enforce"] = async (_0x3c7219, _0xc10fb0, _0x50579e, _0x58c8cc, _0x5497ad = {}) => {
  const _0x587d5c = {
    'lCVhi': function (_0x2ff7a0, _0x65c5eb, _0x1a0d1c) {
      return _0x2ff7a0(_0x65c5eb, _0x1a0d1c);
    },
    'VvaNC': function (_0x137f1e, _0x4b3b6d) {
      return _0x137f1e(_0x4b3b6d);
    },
    'dzdVH': function (_0x9ee0fa, _0x3a2047, _0x32e6b9) {
      return _0x9ee0fa(_0x3a2047, _0x32e6b9);
    },
    'NTtWI': function (_0x2469fa, _0x125b21, _0x2d72d7, _0x23efda) {
      return _0x2469fa(_0x125b21, _0x2d72d7, _0x23efda);
    },
    'RWvwZ': function (_0x5424ed, _0x5ac5f1, _0x3b87c1, _0x1bb760) {
      return _0x5424ed(_0x5ac5f1, _0x3b87c1, _0x1bb760);
    },
    'XBUie': "warn",
    'syaGk': "delete",
    'AQETy': "remove",
    'MDvfJ': "kick",
    'iiwMe': function (_0x1599c7, _0x59b04f, _0xef080d, _0x398295, _0x2e6a1e, _0x12b031) {
      return _0x1599c7(_0x59b04f, _0xef080d, _0x398295, _0x2e6a1e, _0x12b031);
    }
  };
  try {
    const _0x5e02a5 = await _0x587d5c["lCVhi"](isBotAdmin, _0x3c7219, _0x50579e);
    if (!_0x5e02a5) return;
    const _0x49aa99 = _0x587d5c["VvaNC"](getGroupSettings, _0x50579e);
    if (!_0x49aa99["antitagadmin"]) return;
    const _0x56f8fe = await _0x587d5c["dzdVH"](getParticipants, _0x3c7219, _0x50579e);
    if (!_0x56f8fe["length"]) return;
    const _0x2708e9 = _0x56f8fe["map"](_0x5a665a => normalizeJid(_0x5a665a['id'] || _0x5a665a["jid"]))["filter"](Boolean),
      _0x2a91d8 = _0x587d5c["NTtWI"](getMentions, _0xc10fb0, _0x5497ad["mentions"] || [], _0x2708e9);
    if (!_0x2a91d8["length"]) return;
    const _0x344ebc = _0x587d5c["VvaNC"](getAdminSet, _0x56f8fe),
      _0x503a89 = _0x2a91d8["filter"](_0x3f6171 => _0x344ebc["has"](normalizeJid(_0x3f6171)));
    if (!_0x503a89["length"]) return;
    const _0x2eada3 = await _0x587d5c["RWvwZ"](isSenderAdmin, _0x3c7219, _0x50579e, _0x58c8cc);
    if (_0x2eada3) return;
    try {
      await _0x3c7219["sendMessage"](_0x50579e, {
        'delete': _0xc10fb0["key"]
      });
    } catch (_0x5bca29) {
      return;
    }
    const _0x3593c1 = _0x49aa99["antitagadminAction"] || _0x587d5c["XBUie"];
    if (![_0x587d5c["XBUie"], _0x587d5c["syaGk"], _0x587d5c["AQETy"], _0x587d5c["MDvfJ"]]["includes"](_0x3593c1)) return;
    const _0xc5ffd = _0x587d5c["VvaNC"](jidToNum, _0x58c8cc);
    await _0x587d5c["iiwMe"](warnOrKick, _0x3c7219, _0x50579e, _0x58c8cc, _0xc5ffd, _0x3593c1);
  } catch (_0x2257e8) {}
};
