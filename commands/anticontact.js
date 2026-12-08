'use strict';

const {
    isBotAdmin,
    isSenderAdmin,
    saveGroupSettings,
    getGroupSettings,
    addWarn,
    resetWarns,
    jidToNum
  } = require("../lib/utils"),
  {
    parseEnforcerArgs
  } = require("../functions/enforce"),
  isContactMessage = _0x1c2e70 => {
    const _0x166be9 = {
      'udznz': function (_0x4b1261, _0x7d6be5) {
        return _0x4b1261(_0x7d6be5);
      }
    };
    if (!_0x1c2e70?.["message"]) return ![];
    const _0x5b179f = _0x1c2e70["message"];
    return _0x166be9["udznz"](Boolean, _0x5b179f["contactMessage"] || _0x5b179f["contactsArrayMessage"]);
  };
module["exports"] = async _0x4c4051 => {
  const _0x17ec80 = {
      'RjoMX': function (_0x4afd76, _0x12661c) {
        return _0x4afd76(_0x12661c);
      },
      'TSsvC': "\u274C This command can only be used in groups!",
      'VGsAb': function (_0x5daa85, _0x589522) {
        return _0x5daa85(_0x589522);
      },
      'WUBAz': "\u274C Only sudo/owner can use this command!",
      'PRQNc': function (_0x5e24d1, _0x3f2968, _0xdbfef2) {
        return _0x5e24d1(_0x3f2968, _0xdbfef2);
      },
      'UCrzk': function (_0x579c7a, _0x450034) {
        return _0x579c7a + _0x450034;
      },
      'RwQsE': function (_0x1ac0d3, _0x8d02b2) {
        return _0x1ac0d3 + _0x8d02b2;
      },
      'ekjRA': "\uD83D\uDC64 *ANTI CONTACT*\n",
      'Fmmij': "\u274C *I need to be an admin first!*\n",
      'YdquK': "_Make me an admin before enabling_\n",
      'OWqmO': function (_0xf0d3b2, _0x44e62d) {
        return _0xf0d3b2(_0x44e62d);
      },
      'qbwTc': function (_0x1a656e, _0x13d708, _0x390f4e, _0xaebcc3) {
        return _0x1a656e(_0x13d708, _0x390f4e, _0xaebcc3);
      },
      'IaYpA': "anticontact",
      'pprhX': function (_0x142cfd, _0x3be5d1) {
        return _0x142cfd + _0x3be5d1;
      },
      'vEddJ': function (_0x451215, _0x577416) {
        return _0x451215 + _0x577416;
      },
      'KZxtD': function (_0x5a3efe, _0x1915cd) {
        return _0x5a3efe + _0x1915cd;
      },
      'wCoXf': function (_0x113f77, _0x6e9a95) {
        return _0x113f77 + _0x6e9a95;
      },
      'LiOVS': function (_0x12aad7, _0x370e93) {
        return _0x12aad7 + _0x370e93;
      },
      'jwAuu': function (_0x2c27ed, _0x1942fe) {
        return _0x2c27ed + _0x1942fe;
      },
      'PRwBm': "*Actions:* warn, delete, remove, kick\n",
      'SPqiy': "\uD83D\uDCCD *Current:* ",
      'vtUmh': "ON \u2705",
      'Yackm': "OFF \u274C",
      'uslAp': "\u2699\uFE0F *Action:* ",
      'jzwjX': "warn",
      'DYKcw': "_Example: .anticontact kick | .anticontact off_\n",
      'TGQNW': function (_0x946919, _0x2d869d, _0x3b4883) {
        return _0x946919(_0x2d869d, _0x3b4883);
      },
      'rLpUv': function (_0x494b47, _0x1e0d5f) {
        return _0x494b47 + _0x1e0d5f;
      },
      'SiuRi': function (_0x2747fa, _0x58fe69) {
        return _0x2747fa + _0x58fe69;
      },
      'jSPue': "_Contact cards sent by non-admins will be ",
      'JoayC': function (_0x70785a, _0x35ac7c) {
        return _0x70785a === _0x35ac7c;
      },
      'Agwqy': "warned (3 = kick)",
      'tPKPX': function (_0x507304, _0xb852a3) {
        return _0x507304 === _0xb852a3;
      },
      'MdqCe': "delete",
      'EmsOa': "silently deleted",
      'ZpgPB': function (_0x4667ed, _0x260982) {
        return _0x4667ed === _0x260982;
      },
      'MsOGL': "kick",
      'EoQyk': "silently kicked",
      'UJSCk': "deleted + user kicked",
      'NVGdr': "_Contacts are now allowed_\n"
    },
    {
      reply: _0x56c919,
      jid: _0xa5f9b1,
      fromGroup: _0x3575fc,
      args: _0x36cd72,
      isSudo: _0x36b505,
      sock: _0x3ba9d6
    } = _0x4c4051;
  if (!_0x3575fc) return _0x17ec80["RjoMX"](_0x56c919, _0x17ec80["TSsvC"]);
  if (!_0x36b505) return _0x17ec80["VGsAb"](_0x56c919, _0x17ec80["WUBAz"]);
  const _0x4998c5 = await _0x17ec80["PRQNc"](isBotAdmin, _0x3ba9d6, _0xa5f9b1);
  if (!_0x4998c5) return _0x17ec80["RjoMX"](_0x56c919, _0x17ec80["UCrzk"](_0x17ec80["RwQsE"](_0x17ec80["ekjRA"], _0x17ec80["Fmmij"]), _0x17ec80["YdquK"]));
  const _0x195fd4 = _0x17ec80["OWqmO"](getGroupSettings, _0xa5f9b1),
    _0x4341df = _0x17ec80["qbwTc"](parseEnforcerArgs, _0x36cd72, _0x195fd4, _0x17ec80["IaYpA"]);
  if (_0x4341df["error"]) return _0x17ec80["VGsAb"](_0x56c919, _0x17ec80["RwQsE"](_0x17ec80["RwQsE"](_0x17ec80["pprhX"](_0x17ec80["vEddJ"](_0x17ec80["RwQsE"](_0x17ec80["KZxtD"](_0x17ec80["wCoXf"](_0x17ec80["LiOVS"](_0x17ec80["RwQsE"](_0x17ec80["jwAuu"](_0x17ec80["ekjRA"], _0x4341df["replyText"]), '\x0a'), _0x17ec80["PRwBm"]), _0x17ec80["SPqiy"]), _0x195fd4["anticontact"] ? _0x17ec80["vtUmh"] : _0x17ec80["Yackm"]), '\x0a'), _0x17ec80["uslAp"]), _0x195fd4["anticontactAction"] || _0x17ec80["jzwjX"]), '\x0a'), _0x17ec80["DYKcw"]));
  _0x17ec80["TGQNW"](saveGroupSettings, _0xa5f9b1, {
    'anticontact': _0x4341df["enabled"],
    'anticontactAction': _0x4341df["action"]
  }), await _0x17ec80["RjoMX"](_0x56c919, _0x17ec80["wCoXf"](_0x17ec80["rLpUv"](_0x17ec80["RwQsE"](_0x17ec80["ekjRA"], _0x4341df["replyText"]), '\x0a'), _0x4341df["enabled"] ? _0x17ec80["SiuRi"](_0x17ec80["pprhX"](_0x17ec80["jSPue"], _0x17ec80["JoayC"](_0x4341df["action"], _0x17ec80["jzwjX"]) ? _0x17ec80["Agwqy"] : _0x17ec80["tPKPX"](_0x4341df["action"], _0x17ec80["MdqCe"]) ? _0x17ec80["EmsOa"] : _0x17ec80["ZpgPB"](_0x4341df["action"], _0x17ec80["MsOGL"]) ? _0x17ec80["EoQyk"] : _0x17ec80["UJSCk"]), '_\x0a') : _0x17ec80["NVGdr"]));
}, module["exports"]["enforce"] = async (_0x97d8d2, _0x5011ad, _0xeaf4c, _0x1117c9) => {
  const _0x17e199 = {
    'edqNS': function (_0x53b756, _0x3d20fb, _0xe2b0f3) {
      return _0x53b756(_0x3d20fb, _0xe2b0f3);
    },
    'ZZHpR': function (_0x555cc1, _0x334dab) {
      return _0x555cc1(_0x334dab);
    },
    'zgNWd': function (_0x2d9eb7, _0x40d1fa) {
      return _0x2d9eb7(_0x40d1fa);
    },
    'EdIrw': function (_0x58bed7, _0x16a871, _0x296270, _0x788bbb) {
      return _0x58bed7(_0x16a871, _0x296270, _0x788bbb);
    },
    'yLJtK': "warn",
    'Cytki': "delete",
    'fEuMc': "remove",
    'aiDeq': "kick",
    'nZWfM': function (_0x131e0b, _0x58c6bc) {
      return _0x131e0b === _0x58c6bc;
    },
    'noWRs': function (_0x475ab2, _0x2c5bad) {
      return _0x475ab2 === _0x2c5bad;
    },
    'Aryyx': function (_0x570c07, _0x3690f0, _0x797558, _0x46a905) {
      return _0x570c07(_0x3690f0, _0x797558, _0x46a905);
    },
    'OSoCF': "anticontact",
    'dozht': function (_0x5c9219, _0x1a953f) {
      return _0x5c9219 >= _0x1a953f;
    },
    'HWBPh': function (_0x5d905f, _0x1011db, _0xa92f8b) {
      return _0x5d905f(_0x1011db, _0xa92f8b);
    },
    'Qiqcl': function (_0x7c3fa5, _0x1e35dc) {
      return _0x7c3fa5 + _0x1e35dc;
    },
    'SPTFJ': function (_0x257aa6, _0x3fd948) {
      return _0x257aa6 + _0x3fd948;
    },
    'ldbOZ': function (_0xd7cccf, _0x51b1ea) {
      return _0xd7cccf + _0x51b1ea;
    },
    'xNpfn': "\uD83D\uDEA8 @",
    'OXKzm': " removed after *3 warnings!*\n",
    'wPyBk': "For sending contact cards here",
    'fuFJk': function (_0x57f10e, _0x2dba2e) {
      return _0x57f10e + _0x2dba2e;
    },
    'ipeMm': function (_0x197bcd, _0x3f1a20) {
      return _0x197bcd + _0x3f1a20;
    },
    'WLKcH': function (_0x1e7a05, _0x54d3c7) {
      return _0x1e7a05 + _0x54d3c7;
    },
    'IleeY': "\u26A0\uFE0F *Warning ",
    'dphcq': "/3* \u2014 @",
    'OHUmS': "\uD83D\uDC64 _Contact cards are not allowed in this group!_\n",
    'ZIIkw': "\uD83D\uDEA8 _One more = removal!_\n",
    'RtKnz': function (_0x2e8732, _0x5efb74) {
      return _0x2e8732 + _0x5efb74;
    },
    'LvfIZ': function (_0x385036, _0x137ee0) {
      return _0x385036 + _0x137ee0;
    },
    'hiRSB': "\uD83D\uDEAB @",
    'lgGju': " removed for sending a contact card!"
  };
  try {
    const _0x371d98 = await _0x17e199["edqNS"](isBotAdmin, _0x97d8d2, _0xeaf4c);
    if (!_0x371d98) return;
    const _0x277ee1 = _0x17e199["ZZHpR"](getGroupSettings, _0xeaf4c);
    if (!_0x277ee1["anticontact"]) return;
    if (!_0x17e199["zgNWd"](isContactMessage, _0x5011ad)) return;
    const _0x6cd8eb = await _0x17e199["EdIrw"](isSenderAdmin, _0x97d8d2, _0xeaf4c, _0x1117c9);
    if (_0x6cd8eb) return;
    const _0x5053de = _0x277ee1["anticontactAction"] || _0x17e199["yLJtK"];
    if (![_0x17e199["yLJtK"], _0x17e199["Cytki"], _0x17e199["fEuMc"], _0x17e199["aiDeq"]]["includes"](_0x5053de)) return;
    const _0x2b95bd = _0x17e199["ZZHpR"](jidToNum, _0x1117c9);
    await new Promise(_0x2c0fc8 => setTimeout(_0x2c0fc8, 1000));
    try {
      await _0x97d8d2["sendMessage"](_0xeaf4c, {
        'delete': _0x5011ad["key"]
      });
    } catch (_0x52e6d6) {
      return;
    }
    if (_0x17e199["nZWfM"](_0x5053de, _0x17e199["Cytki"])) return;
    if (_0x17e199["noWRs"](_0x5053de, _0x17e199["aiDeq"])) {
      try {
        await _0x97d8d2["groupParticipantsUpdate"](_0xeaf4c, [_0x1117c9], _0x17e199["fEuMc"]);
      } catch (_0x356956) {}
      return;
    }
    if (_0x17e199["noWRs"](_0x5053de, _0x17e199["yLJtK"])) {
      const _0x2cd84c = _0x17e199["Aryyx"](addWarn, _0xeaf4c, _0x2b95bd, _0x17e199["OSoCF"]);
      if (_0x17e199["dozht"](_0x2cd84c, 3)) {
        _0x17e199["HWBPh"](resetWarns, _0xeaf4c, _0x2b95bd);
        try {
          await _0x97d8d2["groupParticipantsUpdate"](_0xeaf4c, [_0x1117c9], _0x17e199["fEuMc"]), await _0x97d8d2["sendMessage"](_0xeaf4c, {
            'text': _0x17e199["Qiqcl"](_0x17e199["SPTFJ"](_0x17e199["ldbOZ"](_0x17e199["xNpfn"], _0x2b95bd), _0x17e199["OXKzm"]), _0x17e199["wPyBk"]),
            'mentions': [_0x1117c9]
          });
        } catch (_0x2050cd) {}
      } else await _0x97d8d2["sendMessage"](_0xeaf4c, {
        'text': _0x17e199["ldbOZ"](_0x17e199["fuFJk"](_0x17e199["ldbOZ"](_0x17e199["ipeMm"](_0x17e199["ipeMm"](_0x17e199["WLKcH"](_0x17e199["IleeY"], _0x2cd84c), _0x17e199["dphcq"]), _0x2b95bd), '\x0a'), _0x17e199["OHUmS"]), _0x17e199["noWRs"](_0x2cd84c, 2) ? _0x17e199["ZIIkw"] : ''),
        'mentions': [_0x1117c9]
      });
      return;
    }
    if (_0x17e199["noWRs"](_0x5053de, _0x17e199["fEuMc"])) {
      try {
        await _0x97d8d2["groupParticipantsUpdate"](_0xeaf4c, [_0x1117c9], _0x17e199["fEuMc"]), await _0x97d8d2["sendMessage"](_0xeaf4c, {
          'text': _0x17e199["RtKnz"](_0x17e199["LvfIZ"](_0x17e199["hiRSB"], _0x2b95bd), _0x17e199["lgGju"]),
          'mentions': [_0x1117c9]
        });
      } catch (_0x58a575) {}
      return;
    }
  } catch (_0x2c4229) {}
};
