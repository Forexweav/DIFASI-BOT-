const fs = require('fs'),
  path = require("path"),
  STORE_DIR_NAME = "baileysstore";
function getStoreDir(_0x3ddc42) {
  return path["join"](_0x3ddc42, STORE_DIR_NAME);
}
function getGroupDir(_0x584035, _0x3f0363) {
  const _0x30433e = {
    'EGhhT': function (_0x204b0a, _0x4620cf) {
      return _0x204b0a(_0x4620cf);
    }
  };
  return path["join"](_0x30433e["EGhhT"](getStoreDir, _0x584035), _0x3f0363);
}
function ensureGroupDir(_0x50beda, _0x561bcc) {
  const _0xd24a7f = {
      'QSvlr': function (_0x300929, _0x3b7785, _0x4ddf4d) {
        return _0x300929(_0x3b7785, _0x4ddf4d);
      }
    },
    _0x131512 = _0xd24a7f["QSvlr"](getGroupDir, _0x50beda, _0x561bcc);
  if (!fs["existsSync"](_0x131512)) fs["mkdirSync"](_0x131512, {
    'recursive': !![]
  });
  return _0x131512;
}
function getMembersFile(_0xb86f37, _0xe2e1e0) {
  const _0x32c2c1 = {
    'wzMcn': function (_0x6cffbb, _0x21935f, _0x527254) {
      return _0x6cffbb(_0x21935f, _0x527254);
    },
    'jBSec': "members.json"
  };
  return path["join"](_0x32c2c1["wzMcn"](getGroupDir, _0xb86f37, _0xe2e1e0), _0x32c2c1["jBSec"]);
}
function getAdminsFile(_0x51b636, _0x56fc54) {
  const _0x363e91 = {
    'rYIxE': function (_0x55f59f, _0x2bbca2, _0x14eb73) {
      return _0x55f59f(_0x2bbca2, _0x14eb73);
    },
    'Mzqnq': "admins.json"
  };
  return path["join"](_0x363e91["rYIxE"](getGroupDir, _0x51b636, _0x56fc54), _0x363e91["Mzqnq"]);
}
function saveGroupStore(_0x151e4e, _0x5052e8, _0x705e38) {
  const _0x120eee = {
    'YNSMc': function (_0x2460d2, _0x445f0a, _0x2b1173) {
      return _0x2460d2(_0x445f0a, _0x2b1173);
    }
  };
  _0x120eee["YNSMc"](ensureGroupDir, _0x151e4e, _0x5052e8);
  const _0x3e7ba7 = _0x705e38["map"](_0x1cb7e2 => ({
      'id': _0x1cb7e2['id'] || _0x1cb7e2["lid"] || null,
      'lid': _0x1cb7e2["lid"] || null,
      'admin': _0x1cb7e2["admin"] || null
    })),
    _0x1b15fe = _0x3e7ba7["filter"](_0xbe1cfa => _0xbe1cfa["admin"] === "admin" || _0xbe1cfa["admin"] === "superadmin")["map"](_0x2c178b => _0x2c178b['id'] || _0x2c178b["lid"]);
  fs["writeFileSync"](_0x120eee["YNSMc"](getMembersFile, _0x151e4e, _0x5052e8), JSON["stringify"](_0x3e7ba7, null, 2)), fs["writeFileSync"](_0x120eee["YNSMc"](getAdminsFile, _0x151e4e, _0x5052e8), JSON["stringify"](_0x1b15fe, null, 2));
}
function loadGroupStore(_0x4f2585, _0x508999) {
  const _0x3433ce = {
      'gyzPj': function (_0x3aa9b9, _0xf1cf99, _0x2cc6fa) {
        return _0x3aa9b9(_0xf1cf99, _0x2cc6fa);
      },
      'aPbIt': "utf8"
    },
    _0x493e41 = _0x3433ce["gyzPj"](getMembersFile, _0x4f2585, _0x508999),
    _0x36ef8d = _0x3433ce["gyzPj"](getAdminsFile, _0x4f2585, _0x508999);
  if (!fs["existsSync"](_0x493e41) || !fs["existsSync"](_0x36ef8d)) return null;
  try {
    const _0x5ce38c = JSON["parse"](fs["readFileSync"](_0x493e41, _0x3433ce["aPbIt"])),
      _0x35da7f = JSON["parse"](fs["readFileSync"](_0x36ef8d, _0x3433ce["aPbIt"]));
    return {
      'members': _0x5ce38c,
      'admins': _0x35da7f
    };
  } catch (_0x3ec0e6) {
    return null;
  }
}
function normalizeJid(_0x448f0f) {
  if (!_0x448f0f) return null;
  return _0x448f0f["replace"](/:[0-9]+@/, '@');
}
function extractParticipantJid(_0x4ad131) {
  const _0x5001af = {
    'yAXWu': function (_0x3a3968, _0x59bd51) {
      return _0x3a3968 === _0x59bd51;
    },
    'cnTHK': "string",
    'JEAKO': "object"
  };
  if (_0x5001af["yAXWu"](typeof _0x4ad131, _0x5001af["cnTHK"])) return {
    'id': _0x4ad131,
    'lid': null
  };
  if (_0x4ad131 && _0x5001af["yAXWu"](typeof _0x4ad131, _0x5001af["JEAKO"])) return {
    'id': _0x4ad131['id'] || null,
    'lid': _0x4ad131["lid"] || null
  };
  return {
    'id': null,
    'lid': null
  };
}
function matchParticipant(_0x16de05, _0x428207, _0x2fd33b) {
  const _0x4a77f5 = {
      'Lixkp': function (_0x1f7cca, _0x87c5e4) {
        return _0x1f7cca(_0x87c5e4);
      },
      'KJTQs': function (_0x301bc4, _0x5052c1) {
        return _0x301bc4(_0x5052c1);
      },
      'JQXkM': function (_0x3fb193, _0x54cf02) {
        return _0x3fb193(_0x54cf02);
      },
      'imYRH': function (_0x106139, _0x4283ff) {
        return _0x106139 && _0x4283ff;
      },
      'zAyQY': function (_0x407321, _0x1eaea6) {
        return _0x407321 === _0x1eaea6;
      },
      'tWOJl': function (_0x3357a6, _0x2805a4) {
        return _0x3357a6 && _0x2805a4;
      },
      'gemrF': function (_0x371ada, _0x35e9dd) {
        return _0x371ada && _0x35e9dd;
      },
      'AQxkN': function (_0x1f67fa, _0x38ab0e) {
        return _0x1f67fa === _0x38ab0e;
      },
      'FdnQI': function (_0x1a4ede, _0x15ca28) {
        return _0x1a4ede === _0x15ca28;
      }
    },
    _0x52f16d = _0x4a77f5["Lixkp"](normalizeJid, _0x428207),
    _0x5af9b5 = _0x4a77f5["KJTQs"](normalizeJid, _0x2fd33b),
    _0x21358a = _0x4a77f5["KJTQs"](normalizeJid, _0x16de05['id']),
    _0x2911a4 = _0x4a77f5["JQXkM"](normalizeJid, _0x16de05["lid"]);
  return _0x4a77f5["imYRH"](_0x52f16d, _0x21358a) && _0x4a77f5["zAyQY"](_0x52f16d, _0x21358a) || _0x4a77f5["tWOJl"](_0x5af9b5, _0x2911a4) && _0x4a77f5["zAyQY"](_0x5af9b5, _0x2911a4) || _0x4a77f5["gemrF"](_0x52f16d, _0x2911a4) && _0x4a77f5["AQxkN"](_0x52f16d, _0x2911a4) || _0x4a77f5["tWOJl"](_0x5af9b5, _0x21358a) && _0x4a77f5["FdnQI"](_0x5af9b5, _0x21358a);
}
function findParticipant(_0x5dba0d, _0x2cca36, _0x437bd7) {
  return _0x5dba0d["find"](_0x53c4ca => matchParticipant(_0x53c4ca, _0x2cca36, _0x437bd7)) || null;
}
function getBotAdminFromStore(_0x266059, _0xafc1ce, _0x565f4d, _0x2cc612) {
  const _0x1e5b7d = {
      'FOiOV': function (_0xbbbc21, _0x4d2272, _0x463f78) {
        return _0xbbbc21(_0x4d2272, _0x463f78);
      },
      'ruGND': function (_0x593648, _0x45ef74, _0x5bff9a, _0x7eada0) {
        return _0x593648(_0x45ef74, _0x5bff9a, _0x7eada0);
      },
      'eIYCX': function (_0x329f55, _0x3e5cd1) {
        return _0x329f55 === _0x3e5cd1;
      },
      'zhjWd': "admin",
      'CFGFb': function (_0x22cbc0, _0x3f88bf) {
        return _0x22cbc0 === _0x3f88bf;
      },
      'bDMAB': "superadmin"
    },
    _0x55fa0e = _0x1e5b7d["FOiOV"](loadGroupStore, _0x266059, _0xafc1ce);
  if (!_0x55fa0e) return null;
  const _0x2a214c = _0x1e5b7d["ruGND"](findParticipant, _0x55fa0e["members"], _0x565f4d, _0x2cc612);
  if (!_0x2a214c) return null;
  return _0x1e5b7d["eIYCX"](_0x2a214c["admin"], _0x1e5b7d["zhjWd"]) || _0x1e5b7d["CFGFb"](_0x2a214c["admin"], _0x1e5b7d["bDMAB"]);
}
function getSenderAdminFromStore(_0x58c8e3, _0x2d924f, _0x11083a) {
  const _0x32ef07 = {
      'tRMsj': function (_0x1ff8fe, _0x19185f, _0x60537b) {
        return _0x1ff8fe(_0x19185f, _0x60537b);
      },
      'Uvovj': function (_0x1be8b3, _0x2b653f, _0x23e961, _0x29b973) {
        return _0x1be8b3(_0x2b653f, _0x23e961, _0x29b973);
      },
      'MVnNn': function (_0x2d05f9, _0xf65bd) {
        return _0x2d05f9 === _0xf65bd;
      },
      'fUXIB': "admin",
      'creMH': function (_0xcb6f8f, _0x323d71) {
        return _0xcb6f8f === _0x323d71;
      },
      'XdOWy': "superadmin"
    },
    _0x4f74b7 = _0x32ef07["tRMsj"](loadGroupStore, _0x58c8e3, _0x2d924f);
  if (!_0x4f74b7) return null;
  const _0x5c892b = _0x32ef07["Uvovj"](findParticipant, _0x4f74b7["members"], _0x11083a, null);
  if (!_0x5c892b) return null;
  return _0x32ef07["MVnNn"](_0x5c892b["admin"], _0x32ef07["fUXIB"]) || _0x32ef07["creMH"](_0x5c892b["admin"], _0x32ef07["XdOWy"]);
}
function updateStore(_0x4cfa61, _0x2b683c, _0x4e94c2, _0x11496e) {
  const _0x5689e1 = {
    'CQFZp': function (_0x3a8853, _0x1a99b3, _0xc3882a) {
      return _0x3a8853(_0x1a99b3, _0xc3882a);
    },
    'Skpjr': function (_0x56c16b, _0x35303e) {
      return _0x56c16b(_0x35303e);
    },
    'dQqzx': function (_0x8136e5, _0x101857) {
      return _0x8136e5 && _0x101857;
    },
    'nYMWS': function (_0x342e45, _0x580d3d) {
      return _0x342e45 === _0x580d3d;
    },
    'OymnB': "add",
    'nKwHG': function (_0x428972, _0x209362) {
      return _0x428972 === _0x209362;
    },
    'SovsT': "remove",
    'JUTmh': function (_0x51e53b, _0x5b2c30) {
      return _0x51e53b !== _0x5b2c30;
    },
    'gDaOi': "promote",
    'drCiD': function (_0x43c18c, _0x557f2f) {
      return _0x43c18c !== _0x557f2f;
    },
    'RZaAF': "admin",
    'gvlPp': "demote",
    'aykFo': function (_0x21e9c3, _0x4f644f, _0x548d12) {
      return _0x21e9c3(_0x4f644f, _0x548d12);
    }
  };
  let _0x27d2c9 = _0x5689e1["CQFZp"](loadGroupStore, _0x4cfa61, _0x2b683c);
  !_0x27d2c9 && (_0x27d2c9 = {
    'members': [],
    'admins': []
  });
  const _0xa4d2ec = _0x27d2c9["members"];
  for (const _0x4709df of _0x4e94c2) {
    const {
      id: _0x43e2ae,
      lid: _0x5b35db
    } = _0x5689e1["Skpjr"](extractParticipantJid, _0x4709df);
    if (_0x5689e1["dQqzx"](!_0x43e2ae, !_0x5b35db)) continue;
    const _0x280762 = _0xa4d2ec["findIndex"](_0xc60cfb => matchParticipant(_0xc60cfb, _0x43e2ae, _0x5b35db));
    if (_0x5689e1["nYMWS"](_0x11496e, _0x5689e1["OymnB"])) _0x5689e1["nKwHG"](_0x280762, -1) && _0xa4d2ec["push"]({
      'id': _0x43e2ae,
      'lid': _0x5b35db,
      'admin': null
    });else {
      if (_0x5689e1["nKwHG"](_0x11496e, _0x5689e1["SovsT"])) _0x5689e1["JUTmh"](_0x280762, -1) && _0xa4d2ec["splice"](_0x280762, 1);else {
        if (_0x5689e1["nYMWS"](_0x11496e, _0x5689e1["gDaOi"])) _0x5689e1["drCiD"](_0x280762, -1) ? _0xa4d2ec[_0x280762]["admin"] = _0x5689e1["RZaAF"] : _0xa4d2ec["push"]({
          'id': _0x43e2ae,
          'lid': _0x5b35db,
          'admin': _0x5689e1["RZaAF"]
        });else _0x5689e1["nKwHG"](_0x11496e, _0x5689e1["gvlPp"]) && _0x5689e1["drCiD"](_0x280762, -1) && (_0xa4d2ec[_0x280762]["admin"] = null);
      }
    }
  }
  const _0x57caac = _0xa4d2ec["filter"](_0x4998d6 => _0x4998d6["admin"] === "admin" || _0x4998d6["admin"] === "superadmin")["map"](_0x586cc5 => _0x586cc5['id'] || _0x586cc5["lid"]);
  _0x5689e1["CQFZp"](ensureGroupDir, _0x4cfa61, _0x2b683c), fs["writeFileSync"](_0x5689e1["aykFo"](getMembersFile, _0x4cfa61, _0x2b683c), JSON["stringify"](_0xa4d2ec, null, 2)), fs["writeFileSync"](_0x5689e1["CQFZp"](getAdminsFile, _0x4cfa61, _0x2b683c), JSON["stringify"](_0x57caac, null, 2));
}
async function buildAllStores(_0x4205c6, _0x1e033a) {
  const _0x388fee = {
    'SSLVI': function (_0x55230b, _0x3ca939, _0x3dd7ee, _0x273d08) {
      return _0x55230b(_0x3ca939, _0x3dd7ee, _0x273d08);
    },
    'ljyEr': "[BaileysStore] buildAllStores error:"
  };
  try {
    const _0x1b6dc6 = await _0x4205c6["groupFetchAllParticipating"](),
      _0x137e8d = Object["keys"](_0x1b6dc6);
    for (const _0x1735c7 of _0x137e8d) {
      const _0x415369 = _0x1b6dc6[_0x1735c7];
      _0x388fee["SSLVI"](saveGroupStore, _0x1e033a, _0x1735c7, _0x415369["participants"] || []);
    }
    console["log"]("[BaileysStore] Built stores for " + _0x137e8d["length"] + " groups");
  } catch (_0x7be8da) {
    console["error"](_0x388fee["ljyEr"], _0x7be8da["message"]);
  }
}
module["exports"] = {
  'buildAllStores': buildAllStores,
  'updateStore': updateStore,
  'loadGroupStore': loadGroupStore,
  'getBotAdminFromStore': getBotAdminFromStore,
  'getSenderAdminFromStore': getSenderAdminFromStore,
  'saveGroupStore': saveGroupStore
};
