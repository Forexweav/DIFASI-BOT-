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
  normalizeJid = _0x2e1066 => {
    const _0x15c9a0 = {
      'ofFwZ': function (_0x56dcab, _0x5d42c3) {
        return _0x56dcab !== _0x5d42c3;
      },
      'uouUb': "string"
    };
    if (!_0x2e1066 || _0x15c9a0["ofFwZ"](typeof _0x2e1066, _0x15c9a0["uouUb"])) return '';
    return _0x2e1066["replace"](/:[0-9]+@/, '@')["trim"]();
  },
  getParticipants = async (_0x32a216, _0x1ea59e) => {
    try {
      const _0x9fabed = await _0x32a216["groupMetadata"](_0x1ea59e);
      return _0x9fabed?.["participants"] || [];
    } catch (_0x343cfe) {
      return [];
    }
  },
  getMemberSets = _0x539f70 => {
    const _0x36b28f = {
        'jUYqs': function (_0x26fb0e, _0x36ff7c) {
          return _0x26fb0e(_0x36ff7c);
        }
      },
      _0x3c6ad9 = new Set(),
      _0x464149 = new Set();
    for (const _0x1e5961 of _0x539f70 || []) {
      const _0x39fc02 = _0x36b28f["jUYqs"](normalizeJid, _0x1e5961['id'] || _0x1e5961["jid"]);
      if (!_0x39fc02) continue;
      _0x3c6ad9["add"](_0x39fc02);
      if (_0x1e5961["admin"]) _0x464149["add"](_0x39fc02);
    }
    return {
      'memberSet': _0x3c6ad9,
      'adminSet': _0x464149
    };
  },
  punish = async (_0x21f77a, _0x26ed90, _0x2e8217, _0x17d318, _0x43adde) => {
    const _0xb1c9cd = {
      'DGbKK': function (_0x1da9f4, _0x24bce9) {
        return _0x1da9f4 === _0x24bce9;
      },
      'NvQTN': "delete",
      'ZdRqA': "kick",
      'KiOZo': "remove",
      'zGroK': function (_0x320da1, _0x38b775) {
        return _0x320da1 === _0x38b775;
      },
      'GfEoY': function (_0x1b577e, _0x16b810) {
        return _0x1b577e + _0x16b810;
      },
      'aJEox': function (_0x1c0dc1, _0x513fcf) {
        return _0x1c0dc1 + _0x513fcf;
      },
      'kuWLD': "\uD83D\uDEAB @",
      'gKSEv': " removed for tagging a member.",
      'gumGk': "warn",
      'EWnQX': function (_0x454f5e, _0x1d7d00, _0x3506b3, _0x35ea98) {
        return _0x454f5e(_0x1d7d00, _0x3506b3, _0x35ea98);
      },
      'mWyZD': "antitagmem",
      'efwmP': function (_0xfc7d5f, _0x5bb880) {
        return _0xfc7d5f >= _0x5bb880;
      },
      'OFtiq': function (_0x3d16ec, _0x313520, _0x2d39ac) {
        return _0x3d16ec(_0x313520, _0x2d39ac);
      },
      'mUawY': function (_0x16ab4f, _0x5a133e) {
        return _0x16ab4f + _0x5a133e;
      },
      'ZjYXz': "\uD83D\uDEA8 @",
      'rlMDN': " removed after *3 warnings!*",
      'dXsKe': function (_0x4b148b, _0x584d82) {
        return _0x4b148b + _0x584d82;
      },
      'QGWtb': function (_0x3e42da, _0x3e6e1c) {
        return _0x3e42da + _0x3e6e1c;
      },
      'DpVNu': function (_0xe4bfcc, _0x598ec1) {
        return _0xe4bfcc + _0x598ec1;
      },
      'IEkOn': "\u26A0\uFE0F *Warning ",
      'TlAbP': "/3* \u2014 @",
      'ajnfp': "Do not tag members in this group."
    };
    if (_0xb1c9cd["DGbKK"](_0x43adde, _0xb1c9cd["NvQTN"])) return;
    if (_0xb1c9cd["DGbKK"](_0x43adde, _0xb1c9cd["ZdRqA"])) {
      try {
        await _0x21f77a["groupParticipantsUpdate"](_0x26ed90, [_0x2e8217], _0xb1c9cd["KiOZo"]);
      } catch (_0x3fa363) {}
      return;
    }
    if (_0xb1c9cd["zGroK"](_0x43adde, _0xb1c9cd["KiOZo"])) {
      try {
        await _0x21f77a["groupParticipantsUpdate"](_0x26ed90, [_0x2e8217], _0xb1c9cd["KiOZo"]), await _0x21f77a["sendMessage"](_0x26ed90, {
          'text': _0xb1c9cd["GfEoY"](_0xb1c9cd["aJEox"](_0xb1c9cd["kuWLD"], _0x17d318), _0xb1c9cd["gKSEv"]),
          'mentions': [_0x2e8217]
        });
      } catch (_0x35ed7e) {}
      return;
    }
    if (_0xb1c9cd["DGbKK"](_0x43adde, _0xb1c9cd["gumGk"])) {
      const _0x192197 = _0xb1c9cd["EWnQX"](addWarn, _0x26ed90, _0x17d318, _0xb1c9cd["mWyZD"]);
      if (_0xb1c9cd["efwmP"](_0x192197, 3)) {
        _0xb1c9cd["OFtiq"](resetWarns, _0x26ed90, _0x17d318);
        try {
          await _0x21f77a["groupParticipantsUpdate"](_0x26ed90, [_0x2e8217], _0xb1c9cd["KiOZo"]), await _0x21f77a["sendMessage"](_0x26ed90, {
            'text': _0xb1c9cd["mUawY"](_0xb1c9cd["mUawY"](_0xb1c9cd["ZjYXz"], _0x17d318), _0xb1c9cd["rlMDN"]),
            'mentions': [_0x2e8217]
          });
        } catch (_0x22680f) {}
      } else try {
        await _0x21f77a["sendMessage"](_0x26ed90, {
          'text': _0xb1c9cd["dXsKe"](_0xb1c9cd["QGWtb"](_0xb1c9cd["DpVNu"](_0xb1c9cd["mUawY"](_0xb1c9cd["DpVNu"](_0xb1c9cd["IEkOn"], _0x192197), _0xb1c9cd["TlAbP"]), _0x17d318), '\x0a'), _0xb1c9cd["ajnfp"]),
          'mentions': [_0x2e8217]
        });
      } catch (_0x592796) {}
    }
  };
module["exports"] = async _0x5c0ffc => {
  const _0x3b8533 = {
      'LiWLW': function (_0x5c3b00, _0x1c2170) {
        return _0x5c3b00(_0x1c2170);
      },
      'mgBSB': "\u274C This command can only be used in groups!",
      'oxLEm': function (_0x26607f, _0x8feeea) {
        return _0x26607f(_0x8feeea);
      },
      'dvLLg': "\u274C Only sudo/owner can use this command!",
      'qQUse': function (_0x54bea2, _0x1849d4, _0x5f25a9) {
        return _0x54bea2(_0x1849d4, _0x5f25a9);
      },
      'JCvLu': "\u274C *I need to be an admin first!*",
      'bYryU': function (_0x474337, _0x2b8915, _0xa9ad24, _0x5aeb8a) {
        return _0x474337(_0x2b8915, _0xa9ad24, _0x5aeb8a);
      },
      'yoEDv': "antitagmem",
      'ewDyS': function (_0x5cb289, _0x35cd50) {
        return _0x5cb289 + _0x35cd50;
      },
      'JICer': function (_0xdaaa42, _0x2a2beb) {
        return _0xdaaa42 + _0x2a2beb;
      },
      'vfBUc': function (_0x3262e3, _0x3ef956) {
        return _0x3262e3 + _0x3ef956;
      },
      'jPENa': function (_0x5dbff0, _0x2bf21e) {
        return _0x5dbff0 + _0x2bf21e;
      },
      'IFokq': function (_0x33c058, _0x14e3ad) {
        return _0x33c058 + _0x14e3ad;
      },
      'qZwvf': function (_0x23cf5c, _0x366dda) {
        return _0x23cf5c + _0x366dda;
      },
      'bxOeJ': "\uD83D\uDCE3 *ANTI TAG MEMBER*\n",
      'btAVA': "*Actions:* warn, delete, remove, kick\n",
      'StXFL': "\uD83D\uDCCD *Current:* ",
      'cALks': "ON \u2705",
      'ZwYqJ': "OFF \u274C",
      'JiKRt': "\u2699\uFE0F *Action:* ",
      'lgbYS': "warn",
      'cUgCQ': "_Example: .antitagmem kick | .antitagmem off_",
      'GQOwe': function (_0x412ace, _0x77685f, _0x4fe498) {
        return _0x412ace(_0x77685f, _0x4fe498);
      },
      'ZOeBZ': function (_0x572f12, _0x543c67) {
        return _0x572f12(_0x543c67);
      },
      'QYrsO': function (_0x172c36, _0x3a2161) {
        return _0x172c36 + _0x3a2161;
      },
      'wnqEB': function (_0x3b6b8c, _0x4c0fb1) {
        return _0x3b6b8c + _0x4c0fb1;
      },
      'RacbW': function (_0x471075, _0xcd30f) {
        return _0x471075 + _0xcd30f;
      },
      'hZfXp': function (_0x541e77, _0x5d68b2) {
        return _0x541e77 + _0x5d68b2;
      },
      'OQiLe': "_Tagging members by non-admins will be ",
      'duDfu': function (_0x12c053, _0x30e4aa) {
        return _0x12c053 === _0x30e4aa;
      },
      'qrWOn': "warned (3 = kick)",
      'BttFO': "delete",
      'VQmGb': "silently deleted",
      'DIgJQ': "kick",
      'lJvsf': "silently kicked",
      'MloEv': "deleted and user kicked",
      'StEaZ': "_Members are now free to be tagged_\n"
    },
    {
      reply: _0x3a81d7,
      sock: _0x4fd7db,
      jid: _0x246fdc,
      fromGroup: _0x26fb32,
      args: _0x3ccfaa,
      isSudo: _0x451c8a
    } = _0x5c0ffc;
  if (!_0x26fb32) return _0x3b8533["LiWLW"](_0x3a81d7, _0x3b8533["mgBSB"]);
  if (!_0x451c8a) return _0x3b8533["oxLEm"](_0x3a81d7, _0x3b8533["dvLLg"]);
  const _0x3271e7 = await _0x3b8533["qQUse"](isBotAdmin, _0x4fd7db, _0x246fdc);
  if (!_0x3271e7) return _0x3b8533["oxLEm"](_0x3a81d7, _0x3b8533["JCvLu"]);
  const _0xc7a1f0 = _0x3b8533["LiWLW"](getGroupSettings, _0x246fdc),
    _0x3016c5 = _0x3b8533["bYryU"](parseEnforcerArgs, _0x3ccfaa, _0xc7a1f0, _0x3b8533["yoEDv"]);
  if (_0x3016c5["error"]) return _0x3b8533["oxLEm"](_0x3a81d7, _0x3b8533["ewDyS"](_0x3b8533["ewDyS"](_0x3b8533["JICer"](_0x3b8533["JICer"](_0x3b8533["JICer"](_0x3b8533["vfBUc"](_0x3b8533["ewDyS"](_0x3b8533["jPENa"](_0x3b8533["IFokq"](_0x3b8533["qZwvf"](_0x3b8533["bxOeJ"], _0x3016c5["replyText"]), '\x0a'), _0x3b8533["btAVA"]), _0x3b8533["StXFL"]), _0xc7a1f0["antitagmem"] ? _0x3b8533["cALks"] : _0x3b8533["ZwYqJ"]), '\x0a'), _0x3b8533["JiKRt"]), _0xc7a1f0["antitagmemAction"] || _0x3b8533["lgbYS"]), '\x0a'), _0x3b8533["cUgCQ"]));
  _0x3b8533["GQOwe"](saveGroupSettings, _0x246fdc, {
    'antitagmem': _0x3016c5["enabled"],
    'antitagmemAction': _0x3016c5["action"]
  }), await _0x3b8533["ZOeBZ"](_0x3a81d7, _0x3b8533["QYrsO"](_0x3b8533["wnqEB"](_0x3b8533["RacbW"](_0x3b8533["bxOeJ"], _0x3016c5["replyText"]), '\x0a'), _0x3016c5["enabled"] ? _0x3b8533["hZfXp"](_0x3b8533["wnqEB"](_0x3b8533["OQiLe"], _0x3b8533["duDfu"](_0x3016c5["action"], _0x3b8533["lgbYS"]) ? _0x3b8533["qrWOn"] : _0x3b8533["duDfu"](_0x3016c5["action"], _0x3b8533["BttFO"]) ? _0x3b8533["VQmGb"] : _0x3b8533["duDfu"](_0x3016c5["action"], _0x3b8533["DIgJQ"]) ? _0x3b8533["lJvsf"] : _0x3b8533["MloEv"]), '_\x0a') : _0x3b8533["StEaZ"]));
}, module["exports"]["enforce"] = async (_0x143f78, _0x34a538, _0x190928, _0x231d54, _0x5e4a67 = {}) => {
  const _0x2a8e41 = {
    'TLXHu': function (_0x2ae926, _0x1411ac) {
      return _0x2ae926(_0x1411ac);
    },
    'fOWyq': function (_0x1f3505, _0x5c9830, _0x3f7f9b) {
      return _0x1f3505(_0x5c9830, _0x3f7f9b);
    },
    'gQWpU': function (_0x5d521e, _0x5229f1, _0x495755) {
      return _0x5d521e(_0x5229f1, _0x495755);
    },
    'AEpSz': function (_0x3971d5, _0x8905eb, _0x547696, _0xad7ddd) {
      return _0x3971d5(_0x8905eb, _0x547696, _0xad7ddd);
    },
    'OAHSh': function (_0x4fb162, _0x2b2e9d, _0x181253, _0x52b93b) {
      return _0x4fb162(_0x2b2e9d, _0x181253, _0x52b93b);
    },
    'kPKat': "warn",
    'Wzhoc': "delete",
    'sDJuV': "remove",
    'PXaLa': "kick",
    'Rcpbp': function (_0xaca38b, _0x38baa7) {
      return _0xaca38b(_0x38baa7);
    },
    'WpAdu': function (_0x550fe6, _0x3e959c, _0x1adfd5, _0x2da69e, _0x53d77f, _0x273bb1) {
      return _0x550fe6(_0x3e959c, _0x1adfd5, _0x2da69e, _0x53d77f, _0x273bb1);
    }
  };
  try {
    const _0x417329 = await _0x2a8e41["fOWyq"](isBotAdmin, _0x143f78, _0x190928);
    if (!_0x417329) return;
    const _0x552d6d = _0x2a8e41["TLXHu"](getGroupSettings, _0x190928);
    if (!_0x552d6d["antitagmem"]) return;
    const _0x392d43 = await _0x2a8e41["gQWpU"](getParticipants, _0x143f78, _0x190928);
    if (!_0x392d43["length"]) return;
    const _0x5cec89 = _0x392d43["map"](_0x2997a2 => normalizeJid(_0x2997a2['id'] || _0x2997a2["jid"]))["filter"](Boolean),
      _0x4a7918 = _0x2a8e41["AEpSz"](getMentions, _0x34a538, _0x5e4a67["mentions"] || [], _0x5cec89);
    if (!_0x4a7918["length"]) return;
    const {
        memberSet: _0x3b6ec9,
        adminSet: _0x539ca7
      } = _0x2a8e41["TLXHu"](getMemberSets, _0x392d43),
      _0x821ab5 = _0x4a7918["filter"](_0x5a00cc => {
        const _0x1fa736 = _0x2a8e41["TLXHu"](normalizeJid, _0x5a00cc);
        return _0x3b6ec9["has"](_0x1fa736) && !_0x539ca7["has"](_0x1fa736);
      });
    if (!_0x821ab5["length"]) return;
    const _0x2983c7 = await _0x2a8e41["OAHSh"](isSenderAdmin, _0x143f78, _0x190928, _0x231d54);
    if (_0x2983c7) return;
    try {
      await _0x143f78["sendMessage"](_0x190928, {
        'delete': _0x34a538["key"]
      });
    } catch (_0x690d34) {
      return;
    }
    const _0x48924f = _0x552d6d["antitagmemAction"] || _0x2a8e41["kPKat"];
    if (![_0x2a8e41["kPKat"], _0x2a8e41["Wzhoc"], _0x2a8e41["sDJuV"], _0x2a8e41["PXaLa"]]["includes"](_0x48924f)) return;
    const _0x3e33a6 = _0x2a8e41["Rcpbp"](jidToNum, _0x231d54);
    await _0x2a8e41["WpAdu"](punish, _0x143f78, _0x190928, _0x231d54, _0x3e33a6, _0x48924f);
  } catch (_0x2d4d5e) {}
};
