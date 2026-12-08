const fs = require('fs'),
  path = require("path"),
  {
    jidToNum
  } = require("./utils"),
  {
    get
  } = require("./configContext"),
  logger = require("./logger"),
  getBaseDir = () => {
    const _0x8961ea = {
        'DIgGU': function (_0x416b6a) {
          return _0x416b6a();
        }
      },
      _0x2e5d3e = _0x8961ea["DIgGU"](get);
    return _0x2e5d3e["baseDir"] || path["join"](__dirname, '..');
  },
  getCounterDir = () => {
    const _0x3ea832 = {
      'blHwZ': function (_0x1aa36a) {
        return _0x1aa36a();
      },
      'OquOc': "groupstore",
      'oauGl': "messagecount"
    };
    return path["join"](_0x3ea832["blHwZ"](getBaseDir), _0x3ea832["OquOc"], _0x3ea832["oauGl"]);
  },
  pendingKicksMap = new Map();
function getPendingKicksMap() {
  const _0x8870f1 = {
      'CRqqm': function (_0x17563f) {
        return _0x17563f();
      }
    },
    _0x23a3d3 = _0x8870f1["CRqqm"](getBaseDir);
  return !pendingKicksMap["has"](_0x23a3d3) && pendingKicksMap["set"](_0x23a3d3, new Map()), pendingKicksMap["get"](_0x23a3d3);
}
const ensureDir = () => {
    const _0x543d82 = {
        'Jsvdz': function (_0x372a54) {
          return _0x372a54();
        }
      },
      _0xde877 = _0x543d82["Jsvdz"](getCounterDir);
    !fs["existsSync"](_0xde877) && fs["mkdirSync"](_0xde877, {
      'recursive': !![]
    });
  },
  getCounterFile = _0x1fa513 => {
    const _0x43f3ac = {
      'lWxls': function (_0x4f04ee) {
        return _0x4f04ee();
      },
      'DCxiL': function (_0x349dc1) {
        return _0x349dc1();
      }
    };
    return _0x43f3ac["lWxls"](ensureDir), path["join"](_0x43f3ac["DCxiL"](getCounterDir), _0x1fa513 + ".json");
  },
  getSettingsFile = _0x10da85 => {
    const _0x2cea17 = {
      'EXRJU': function (_0x4bbf2f) {
        return _0x4bbf2f();
      },
      'ifWsP': function (_0x48ddd2) {
        return _0x48ddd2();
      }
    };
    return _0x2cea17["EXRJU"](ensureDir), path["join"](_0x2cea17["ifWsP"](getCounterDir), _0x10da85 + "_settings.json");
  },
  cleanNum = _0x5a390b => {
    const _0x59e424 = {
      'fMArD': function (_0x36d6b9, _0x166362) {
        return _0x36d6b9(_0x166362);
      }
    };
    if (!_0x5a390b) return '';
    return _0x59e424["fMArD"](String, _0x5a390b)["replace"](/[^0-9]/g, '');
  },
  normalizeJid = _0x363414 => {
    const _0x36fb03 = {
      'qTspO': function (_0x59667a, _0x1b6b1e) {
        return _0x59667a(_0x1b6b1e);
      }
    };
    if (!_0x363414) return '';
    return _0x36fb03["qTspO"](String, _0x363414)["replace"](/:[0-9]+/, '')["toLowerCase"]();
  },
  ensureProperJid = _0x28e280 => {
    const _0x3dbbba = {
      'fJqbi': "@s.whatsapp.net",
      'nDCco': "@lid"
    };
    if (!_0x28e280) return null;
    if (_0x28e280["endsWith"](_0x3dbbba["fJqbi"])) return _0x28e280;
    if (_0x28e280["endsWith"](_0x3dbbba["nDCco"])) return null;
    if (_0x28e280["includes"]('@')) {
      const _0x1101cb = _0x28e280["split"]('@')[0]["replace"](/:/g, '');
      return _0x1101cb + "@s.whatsapp.net";
    }
    return _0x28e280 + "@s.whatsapp.net";
  },
  isActive = _0x1ee15d => {
    const _0x375713 = {
      'gwuPY': function (_0x2202c2, _0x1ba55f) {
        return _0x2202c2(_0x1ba55f);
      },
      'rDNWT': "utf8",
      'Zkjwo': function (_0x55c216, _0x43165d) {
        return _0x55c216 === _0x43165d;
      }
    };
    try {
      const _0xce9755 = _0x375713["gwuPY"](getSettingsFile, _0x1ee15d);
      if (!fs["existsSync"](_0xce9755)) return ![];
      const _0x51deb2 = JSON["parse"](fs["readFileSync"](_0xce9755, _0x375713["rDNWT"]));
      return _0x375713["Zkjwo"](_0x51deb2["active"], !![]);
    } catch {
      return ![];
    }
  },
  setActive = (_0x370eb4, _0x1d77dd) => {
    const _0x37dfff = {
      'kLYGd': function (_0x400754, _0xaff43a) {
        return _0x400754(_0xaff43a);
      },
      'ezPiH': function (_0x5eb586, _0x701f04) {
        return _0x5eb586(_0x701f04);
      }
    };
    try {
      const _0x97d119 = _0x37dfff["kLYGd"](getSettingsFile, _0x370eb4);
      if (!_0x1d77dd) {
        const _0x83b94b = _0x37dfff["ezPiH"](getCounterFile, _0x370eb4);
        if (fs["existsSync"](_0x83b94b)) fs["unlinkSync"](_0x83b94b);
        if (fs["existsSync"](_0x97d119)) fs["unlinkSync"](_0x97d119);
        return logger["info"]("Active counter cleared for " + _0x370eb4), !![];
      }
      return fs["writeFileSync"](_0x97d119, JSON["stringify"]({
        'active': !![],
        'startedAt': Date["now"]()
      }, null, 2)), logger["info"]("Active counter enabled for " + _0x370eb4), !![];
    } catch (_0x4d418) {
      return logger["error"]("Active counter setActive error: " + _0x4d418["message"]), ![];
    }
  },
  incrementCount = (_0x900a24, _0x2a5526) => {
    const _0x538f14 = {
      'zWRaE': function (_0x44526c, _0x6bad84) {
        return _0x44526c(_0x6bad84);
      },
      'VbHma': function (_0x1efb0c, _0x250031) {
        return _0x1efb0c(_0x250031);
      },
      'nhUJt': "utf8"
    };
    if (!_0x538f14["zWRaE"](isActive, _0x900a24)) return ![];
    try {
      const _0x403725 = _0x538f14["zWRaE"](ensureProperJid, _0x2a5526);
      if (!_0x403725) return logger["debug"]("Skipping count for invalid JID: " + _0x2a5526), ![];
      const _0xfc61c5 = _0x538f14["VbHma"](getCounterFile, _0x900a24),
        _0x38aa4f = _0x538f14["VbHma"](cleanNum, _0x538f14["VbHma"](jidToNum, _0x403725));
      if (!_0x38aa4f) return ![];
      let _0x5c86ec = {};
      return fs["existsSync"](_0xfc61c5) && (_0x5c86ec = JSON["parse"](fs["readFileSync"](_0xfc61c5, _0x538f14["nhUJt"]))), !_0x5c86ec[_0x38aa4f] && (_0x5c86ec[_0x38aa4f] = {
        'count': 0x0,
        'firstSeen': Date["now"](),
        'jid': _0x403725
      }), _0x5c86ec[_0x38aa4f]["count"]++, _0x5c86ec[_0x38aa4f]["lastActive"] = Date["now"](), _0x5c86ec[_0x38aa4f]["jid"] = _0x403725, fs["writeFileSync"](_0xfc61c5, JSON["stringify"](_0x5c86ec, null, 2)), !![];
    } catch (_0x56da23) {
      return logger["error"]("Active counter increment error: " + _0x56da23["message"]), ![];
    }
  },
  getData = _0x14dd44 => {
    const _0x2477c4 = {
      'ecPDe': function (_0x3cbcc1, _0x2216a) {
        return _0x3cbcc1(_0x2216a);
      },
      'cPILX': "utf8"
    };
    try {
      const _0x46af26 = _0x2477c4["ecPDe"](getCounterFile, _0x14dd44);
      if (!fs["existsSync"](_0x46af26)) return {};
      return JSON["parse"](fs["readFileSync"](_0x46af26, _0x2477c4["cPILX"]));
    } catch {
      return {};
    }
  },
  getSortedActive = _0x9c3826 => {
    const _0x125741 = {
        'geEom': function (_0x1b006f, _0x22f15f) {
          return _0x1b006f(_0x22f15f);
        }
      },
      _0x16e286 = _0x125741["geEom"](getData, _0x9c3826);
    return Object["entries"](_0x16e286)["map"](([_0x5b48a6, _0x3de3f1]) => ({
      'num': cleanNum(_0x5b48a6),
      'jid': _0x3de3f1["jid"] || cleanNum(_0x5b48a6) + "@s.whatsapp.net",
      'count': _0x3de3f1["count"] || 0,
      ..._0x3de3f1
    }))["sort"]((_0x416cb7, _0x4847cd) => _0x4847cd["count"] - _0x416cb7["count"]);
  },
  getInactiveUsers = async (_0x5a4435, _0x58def0) => {
    const _0x470112 = {
      'zzzfs': function (_0x282be0, _0x79777c) {
        return _0x282be0(_0x79777c);
      },
      'QjcQT': function (_0x4eed48, _0x29989d) {
        return _0x4eed48 !== _0x29989d;
      },
      'OeWDT': function (_0x415c9b, _0x571d95) {
        return _0x415c9b(_0x571d95);
      },
      'CvOEm': function (_0x6054f4, _0x218a94) {
        return _0x6054f4(_0x218a94);
      },
      'Djhkz': function (_0x23b6c3, _0x92848f) {
        return _0x23b6c3(_0x92848f);
      }
    };
    try {
      const _0x177886 = _0x470112["OeWDT"](getData, _0x58def0),
        _0xd2ea1a = new Set(Object["keys"](_0x177886)["map"](cleanNum)),
        _0x2314fd = await _0x5a4435["groupMetadata"](_0x58def0),
        _0x405d3c = _0x470112["CvOEm"](cleanNum, _0x470112["Djhkz"](jidToNum, _0x5a4435["user"]['id']));
      return _0x2314fd["participants"]["filter"](_0x3043c2 => {
        const _0x1ad45f = _0x470112["zzzfs"](cleanNum, _0x470112["zzzfs"](jidToNum, _0x3043c2['id']));
        return !_0xd2ea1a["has"](_0x1ad45f) && _0x470112["QjcQT"](_0x1ad45f, _0x405d3c);
      })["map"](_0x13a3f6 => ({
        'num': cleanNum(jidToNum(_0x13a3f6['id'])),
        'jid': _0x13a3f6['id'],
        'inactive': !![]
      }));
    } catch (_0x533326) {
      return logger["error"]("getInactiveUsers error: " + _0x533326["message"]), [];
    }
  },
  getAllParticipantsRanked = async (_0xdbc3f3, _0x2fcd71) => {
    const _0x40b6b8 = {
      'uWdfd': function (_0x272e2b, _0x3813b1) {
        return _0x272e2b(_0x3813b1);
      },
      'oOQzL': function (_0x33b1a8, _0x1f9d47) {
        return _0x33b1a8(_0x1f9d47);
      },
      'QLIcP': function (_0x5e4acf, _0x26ada0) {
        return _0x5e4acf !== _0x26ada0;
      },
      'SqLsR': function (_0x30206b, _0x218cb1) {
        return _0x30206b(_0x218cb1);
      },
      'vIKPK': function (_0x1edc10, _0x1f8999) {
        return _0x1edc10(_0x1f8999);
      },
      'MHbXu': function (_0x40db51, _0x543a0d) {
        return _0x40db51(_0x543a0d);
      }
    };
    try {
      const _0x1badab = await _0xdbc3f3["groupMetadata"](_0x2fcd71),
        _0x17d40f = _0x40b6b8["SqLsR"](cleanNum, _0x40b6b8["vIKPK"](jidToNum, _0xdbc3f3["user"]['id'])),
        _0x3b7ffe = _0x40b6b8["MHbXu"](getSortedActive, _0x2fcd71),
        _0x11d7cf = new Set(_0x3b7ffe["map"](_0x1c14dc => _0x1c14dc["num"])),
        _0x2c0ed8 = _0x1badab["participants"]["filter"](_0x36cd2d => {
          const _0x1fff88 = _0x40b6b8["uWdfd"](cleanNum, _0x40b6b8["oOQzL"](jidToNum, _0x36cd2d['id']));
          return !_0x11d7cf["has"](_0x1fff88) && _0x40b6b8["QLIcP"](_0x1fff88, _0x17d40f);
        })["map"](_0x3b462e => ({
          'num': cleanNum(jidToNum(_0x3b462e['id'])),
          'jid': _0x3b462e['id'],
          'count': 0x0,
          'inactive': !![]
        }))["sort"](() => Math["random"]() - 0.5);
      return [..._0x3b7ffe, ..._0x2c0ed8];
    } catch (_0x51088e) {
      return logger["error"]("getAllParticipantsRanked error: " + _0x51088e["message"]), [];
    }
  },
  getTopActive = (_0x439ab3, _0x11f0f5 = 5) => {
    const _0x323801 = {
      'gkDgN': function (_0x4a6474, _0x4901ab) {
        return _0x4a6474(_0x4901ab);
      }
    };
    return _0x323801["gkDgN"](getSortedActive, _0x439ab3)["slice"](0, _0x11f0f5);
  },
  pauseAndClear = _0x28da4d => {
    const _0x2dc9f4 = {
      'SAftS': function (_0x5e4e67, _0x515ebd) {
        return _0x5e4e67(_0x515ebd);
      },
      'rITwn': "utf8"
    };
    try {
      const _0x516c6e = _0x2dc9f4["SAftS"](getSettingsFile, _0x28da4d);
      if (fs["existsSync"](_0x516c6e)) {
        const _0x104cf8 = JSON["parse"](fs["readFileSync"](_0x516c6e, _0x2dc9f4["rITwn"]));
        _0x104cf8["active"] = ![], _0x104cf8["paused"] = !![], _0x104cf8["pausedAt"] = Date["now"](), fs["writeFileSync"](_0x516c6e, JSON["stringify"](_0x104cf8, null, 2));
      }
      return logger["info"]("Active counter paused for " + _0x28da4d), !![];
    } catch (_0x12751b) {
      return logger["error"]("pauseAndClear error: " + _0x12751b["message"]), ![];
    }
  },
  isPaused = _0x3530fb => {
    const _0x8f8aea = {
      'zGoYy': function (_0x308040, _0x4720df) {
        return _0x308040(_0x4720df);
      },
      'qcszr': "utf8",
      'ZUHeS': function (_0x56b491, _0xf27431) {
        return _0x56b491 === _0xf27431;
      }
    };
    try {
      const _0x3201b6 = _0x8f8aea["zGoYy"](getSettingsFile, _0x3530fb);
      if (!fs["existsSync"](_0x3201b6)) return ![];
      const _0x400d26 = JSON["parse"](fs["readFileSync"](_0x3201b6, _0x8f8aea["qcszr"]));
      return _0x8f8aea["ZUHeS"](_0x400d26["paused"], !![]);
    } catch {
      return ![];
    }
  },
  setPendingKick = (_0x2b76a8, _0x173a9e) => getPendingKicksMap()["set"](_0x2b76a8, _0x173a9e),
  getPendingKick = _0x33bf9f => getPendingKicksMap()["get"](_0x33bf9f),
  removePendingKick = _0x2e85cd => getPendingKicksMap()["delete"](_0x2e85cd),
  hasPendingKick = _0x551740 => getPendingKicksMap()["has"](_0x551740);
module["exports"] = {
  'isActive': isActive,
  'setActive': setActive,
  'incrementCount': incrementCount,
  'getData': getData,
  'getSortedActive': getSortedActive,
  'getInactiveUsers': getInactiveUsers,
  'getAllParticipantsRanked': getAllParticipantsRanked,
  'getTopActive': getTopActive,
  'pauseAndClear': pauseAndClear,
  'isPaused': isPaused,
  'setPendingKick': setPendingKick,
  'getPendingKick': getPendingKick,
  'removePendingKick': removePendingKick,
  'hasPendingKick': hasPendingKick,
  'cleanNum': cleanNum,
  'normalizeJid': normalizeJid
};
