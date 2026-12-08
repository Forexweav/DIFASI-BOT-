'use strict';

const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext"),
  emojiBlob = require("../lib/emojiBlob.json"),
  VALID_EMOJIS = new Set(emojiBlob);
function getBaseDir() {
  const _0x1ddb84 = {
      'ouuSh': function (_0x2d4930) {
        return _0x2d4930();
      }
    },
    _0x5e7f05 = _0x1ddb84["ouuSh"](get);
  return _0x5e7f05["baseDir"] || path["join"](__dirname, '..');
}
function getFilePath() {
  const _0x43b2f1 = {
    'uXibr': function (_0x4fea97) {
      return _0x4fea97();
    },
    'hXbhH': "data",
    'pewTb': "autoreact.json"
  };
  return path["join"](_0x43b2f1["uXibr"](getBaseDir), _0x43b2f1["hXbhH"], _0x43b2f1["pewTb"]);
}
function defaultState() {
  const _0x54dadd = {
    'emrgx': "off"
  };
  return {
    'mode': _0x54dadd["emrgx"],
    'customChats': [],
    'globalEmojis': [],
    'chatEmojis': {}
  };
}
function loadState() {
  const _0x594d81 = {
    'loqwQ': function (_0x192ccb) {
      return _0x192ccb();
    },
    'fqrZP': "utf8",
    'BkyjE': function (_0x4d57da, _0x23bf18) {
      return _0x4d57da === _0x23bf18;
    },
    'DHdEz': "object"
  };
  try {
    const _0x2afb62 = _0x594d81["loqwQ"](getFilePath);
    if (!fs["existsSync"](_0x2afb62)) return _0x594d81["loqwQ"](defaultState);
    const _0x55f67f = JSON["parse"](fs["readFileSync"](_0x2afb62, _0x594d81["fqrZP"]));
    return {
      ..._0x594d81["loqwQ"](defaultState),
      ..._0x55f67f,
      'customChats': Array["isArray"](_0x55f67f["customChats"]) ? _0x55f67f["customChats"] : [],
      'globalEmojis': Array["isArray"](_0x55f67f["globalEmojis"]) ? _0x55f67f["globalEmojis"] : [],
      'chatEmojis': _0x55f67f["chatEmojis"] && _0x594d81["BkyjE"](typeof _0x55f67f["chatEmojis"], _0x594d81["DHdEz"]) ? _0x55f67f["chatEmojis"] : {}
    };
  } catch (_0x52e921) {
    return _0x594d81["loqwQ"](defaultState);
  }
}
function saveState(_0x25f153) {
  const _0x50a618 = {
    'cUZfU': function (_0x122177) {
      return _0x122177();
    }
  };
  try {
    const _0x4d31e2 = _0x50a618["cUZfU"](getFilePath);
    return fs["mkdirSync"](path["dirname"](_0x4d31e2), {
      'recursive': !![]
    }), fs["writeFileSync"](_0x4d31e2, JSON["stringify"](_0x25f153, null, 2)), !![];
  } catch (_0x41c649) {
    return ![];
  }
}
function validateEmojis(_0x1b8aa6) {
  const _0x16726c = [],
    _0x6cc049 = [];
  for (const _0x274fbd of _0x1b8aa6) {
    if (VALID_EMOJIS["has"](_0x274fbd)) _0x16726c["push"](_0x274fbd);else _0x6cc049["push"](_0x274fbd);
  }
  return {
    'valid': _0x16726c,
    'invalid': _0x6cc049
  };
}
function extractEmojis(_0x567379) {
  const _0x26b658 = {
    'uHeBV': function (_0x32409e, _0x442dba) {
      return _0x32409e !== _0x442dba;
    },
    'Lklyf': "string",
    'FmREY': "grapheme"
  };
  if (!_0x567379 || _0x26b658["uHeBV"](typeof _0x567379, _0x26b658["Lklyf"])) return [];
  const _0x46b912 = [];
  try {
    const _0x20d683 = new Intl["Segmenter"](undefined, {
      'granularity': _0x26b658["FmREY"]
    });
    for (const _0x2a86ed of _0x20d683["segment"](_0x567379["trim"]())) {
      const _0x328aff = _0x2a86ed["segment"];
      (/\p{Emoji_Presentation}/u["test"](_0x328aff) || /\p{Extended_Pictographic}/u["test"](_0x328aff)) && _0x46b912["push"](_0x328aff);
    }
  } catch (_0x1a6d08) {
    _0x46b912["push"](..._0x567379["trim"]()["split"](/\s+/)["filter"](_0x26cb66 => /\p{Extended_Pictographic}/u["test"](_0x26cb66)));
  }
  return [...new Set(_0x46b912)];
}
module["exports"] = {
  'getState': loadState,
  'saveState': saveState,
  'setMode'(_0x5ddb8e) {
    const _0x271e1f = {
        'MTOVg': function (_0x3ff6bb) {
          return _0x3ff6bb();
        },
        'BCdaW': function (_0x5c210a, _0x4427a1) {
          return _0x5c210a(_0x4427a1);
        }
      },
      _0x3bf157 = _0x271e1f["MTOVg"](loadState);
    _0x3bf157["mode"] = _0x5ddb8e, _0x271e1f["BCdaW"](saveState, _0x3bf157);
  },
  'addCustomChat'(_0x549575) {
    const _0x538ef2 = {
        'tpNwg': function (_0x5b3ade) {
          return _0x5b3ade();
        },
        'lGzol': function (_0x1ec51c, _0x16fba1) {
          return _0x1ec51c(_0x16fba1);
        }
      },
      _0x371679 = _0x538ef2["tpNwg"](loadState);
    if (!_0x371679["customChats"]["includes"](_0x549575)) return _0x371679["customChats"]["push"](_0x549575), _0x538ef2["lGzol"](saveState, _0x371679), !![];
    return ![];
  },
  'removeCustomChat'(_0x42765a) {
    const _0x476c41 = {
        'svYsW': function (_0x545951) {
          return _0x545951();
        },
        'xwIyD': function (_0x5d486f, _0x422d81) {
          return _0x5d486f !== _0x422d81;
        },
        'rjBYy': function (_0x295c96, _0x25fe83) {
          return _0x295c96(_0x25fe83);
        }
      },
      _0xd9edf4 = _0x476c41["svYsW"](loadState),
      _0x182078 = _0xd9edf4["customChats"]["indexOf"](_0x42765a);
    if (_0x476c41["xwIyD"](_0x182078, -1)) return _0xd9edf4["customChats"]["splice"](_0x182078, 1), delete _0xd9edf4["chatEmojis"][_0x42765a], _0x476c41["rjBYy"](saveState, _0xd9edf4), !![];
    return ![];
  },
  'listCustomChats'() {
    const _0x10d90a = {
      'bINKc': function (_0x54aebd) {
        return _0x54aebd();
      }
    };
    return _0x10d90a["bINKc"](loadState)["customChats"];
  },
  'clearCustomChats'() {
    const _0x5d5db9 = {
        'BonRE': function (_0x4f8e59) {
          return _0x4f8e59();
        },
        'EcIgO': function (_0x4c37cd, _0x3ccdbf) {
          return _0x4c37cd(_0x3ccdbf);
        }
      },
      _0x246352 = _0x5d5db9["BonRE"](loadState);
    _0x246352["customChats"] = [], _0x246352["chatEmojis"] = {}, _0x5d5db9["EcIgO"](saveState, _0x246352);
  },
  'setGlobalEmojis'(_0x93803d) {
    const _0x3d84ac = {
        'jkSZz': function (_0xa06bf0) {
          return _0xa06bf0();
        },
        'xXheM': function (_0x4ef08a, _0x3e2d0e) {
          return _0x4ef08a(_0x3e2d0e);
        }
      },
      _0x3aa694 = _0x3d84ac["jkSZz"](loadState);
    _0x3aa694["globalEmojis"] = _0x93803d, _0x3d84ac["xXheM"](saveState, _0x3aa694);
  },
  'setChatEmojis'(_0x14db8e, _0x4f9e8d) {
    const _0x198401 = {
        'ypUci': function (_0x21becf) {
          return _0x21becf();
        },
        'EUDeT': function (_0x2ac0cc, _0x547c1b) {
          return _0x2ac0cc(_0x547c1b);
        }
      },
      _0x15b2af = _0x198401["ypUci"](loadState);
    if (!_0x15b2af["customChats"]["includes"](_0x14db8e)) return ![];
    return _0x15b2af["chatEmojis"][_0x14db8e] = _0x4f9e8d, _0x198401["EUDeT"](saveState, _0x15b2af), !![];
  },
  'resetChatEmojis'() {
    const _0x5b5b31 = {
        'Fkauj': function (_0x393341) {
          return _0x393341();
        },
        'QncyH': function (_0x1144b9, _0x1f26e2) {
          return _0x1144b9(_0x1f26e2);
        }
      },
      _0x530277 = _0x5b5b31["Fkauj"](loadState);
    _0x530277["chatEmojis"] = {}, _0x5b5b31["QncyH"](saveState, _0x530277);
  },
  'validateEmojis': validateEmojis,
  'extractEmojis': extractEmojis,
  'shouldReact'(_0x34f24f, _0x404a80) {
    const _0x2061ac = {
        'lwQIj': function (_0x1c0d60) {
          return _0x1c0d60();
        },
        'zUykt': function (_0xd5344, _0x532533) {
          return _0xd5344 === _0x532533;
        },
        'ODuan': "off",
        'MEPHd': function (_0x1d927b, _0x693a7f) {
          return _0x1d927b === _0x693a7f;
        },
        'hvCAG': "groups",
        'dByoV': function (_0x3d5745, _0x270197) {
          return _0x3d5745 === _0x270197;
        },
        'KiOli': "dms",
        'WuvEK': "all"
      },
      _0x141d62 = _0x2061ac["lwQIj"](loadState);
    if (_0x141d62["customChats"]["includes"](_0x34f24f)) return !![];
    if (_0x2061ac["zUykt"](_0x141d62["mode"], _0x2061ac["ODuan"])) return ![];
    if (_0x2061ac["MEPHd"](_0x141d62["mode"], _0x2061ac["hvCAG"])) return _0x404a80;
    if (_0x2061ac["dByoV"](_0x141d62["mode"], _0x2061ac["KiOli"])) return !_0x404a80;
    if (_0x2061ac["dByoV"](_0x141d62["mode"], _0x2061ac["WuvEK"])) return !![];
    return ![];
  },
  'pickEmoji'(_0x16d9f6, _0x5d31d2) {
    const _0x31726a = {
        'pcaCL': function (_0x40c34b) {
          return _0x40c34b();
        },
        'alRjo': function (_0x238bee, _0x1a3122) {
          return _0x238bee > _0x1a3122;
        },
        'JUQLb': function (_0x572243, _0xf9f0e4) {
          return _0x572243 > _0xf9f0e4;
        },
        'NIACH': function (_0x4bc311, _0x567fc6) {
          return _0x4bc311 * _0x567fc6;
        },
        'fvLWW': function (_0x1f64c4, _0x4b6cee) {
          return _0x1f64c4 === _0x4b6cee;
        },
        'WbRhd': "off",
        'XhiBr': "groups",
        'kCIdo': "dms",
        'rVIUl': function (_0x431199, _0xa1f7) {
          return _0x431199 > _0xa1f7;
        }
      },
      _0x5a42ba = _0x31726a["pcaCL"](loadState);
    if (_0x5a42ba["customChats"]["includes"](_0x16d9f6)) {
      const _0x5ac973 = _0x5a42ba["chatEmojis"][_0x16d9f6] && _0x31726a["alRjo"](_0x5a42ba["chatEmojis"][_0x16d9f6]["length"], 0) ? _0x5a42ba["chatEmojis"][_0x16d9f6] : _0x31726a["JUQLb"](_0x5a42ba["globalEmojis"]["length"], 0) ? _0x5a42ba["globalEmojis"] : Array["from"](VALID_EMOJIS);
      return _0x5ac973[Math["floor"](_0x31726a["NIACH"](Math["random"](), _0x5ac973["length"]))] || null;
    }
    if (_0x31726a["fvLWW"](_0x5a42ba["mode"], _0x31726a["WbRhd"])) return null;
    if (_0x31726a["fvLWW"](_0x5a42ba["mode"], _0x31726a["XhiBr"]) && !_0x5d31d2) return null;
    if (_0x31726a["fvLWW"](_0x5a42ba["mode"], _0x31726a["kCIdo"]) && _0x5d31d2) return null;
    const _0x7e2d2e = _0x31726a["rVIUl"](_0x5a42ba["globalEmojis"]["length"], 0) ? _0x5a42ba["globalEmojis"] : Array["from"](VALID_EMOJIS);
    return _0x7e2d2e[Math["floor"](_0x31726a["NIACH"](Math["random"](), _0x7e2d2e["length"]))] || null;
  }
};
