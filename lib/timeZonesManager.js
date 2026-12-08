'use strict';

const fs = require('fs'),
  path = require("path"),
  {
    get: getCtx
  } = require("./configContext"),
  levenshteinDistance = require("../functions/leven"),
  TURSO_URL = process["env"]["TURSO_URL"] || process.env["TURSO_URL"] || "",
  TURSO_TOKEN = process["env"]["TURSO_TOKEN"] || "" + "" + (process.env["TURSO_TOKEN"] || "") + "",
  TURSO_TABLE = "timezones";
let MASTER = [];
try {
  MASTER = require("./localTimeZones.json");
  if (!Array["isArray"](MASTER)) MASTER = [];
} catch (_0x188443) {
  MASTER = [];
}
const VALID = MASTER["filter"](_0x5bc9e8 => {
    const _0x35ebaf = {
      'jAKQT': function (_0x40b6d0, _0x1dc67f) {
        return _0x40b6d0 !== _0x1dc67f;
      },
      'aJKKn': "string",
      'wRsRr': "en-US"
    };
    if (!_0x5bc9e8 || _0x35ebaf["jAKQT"](typeof _0x5bc9e8["value"], _0x35ebaf["aJKKn"])) return ![];
    try {
      return new Intl["DateTimeFormat"](_0x35ebaf["wRsRr"], {
        'timeZone': _0x5bc9e8["value"]
      })["format"](), !![];
    } catch (_0x6b2152) {
      return ![];
    }
  }),
  VALID_SET = new Set(VALID["map"](_0x457f4f => _0x457f4f["value"])),
  VALID_LOWER = new Map(VALID["map"](_0x5266a7 => [_0x5266a7["value"]["toLowerCase"](), _0x5266a7["value"]])),
  BY_CITY = new Map();
for (const e of VALID) {
  const k = String(e["city"] || '')["toLowerCase"]();
  if (!k) continue;
  if (!BY_CITY["has"](k)) BY_CITY["set"](k, []);
  BY_CITY["get"](k)["push"](e["value"]);
}
const _caches = new Map();
function dataPath() {
  const _0x142252 = {
      'WTGjt': function (_0x114927) {
        return _0x114927();
      },
      'mVkCa': "data",
      'nKxKK': "timezones.json"
    },
    _0x42b649 = _0x142252["WTGjt"](getCtx) || {},
    _0x4afa44 = _0x42b649["baseDir"] || path["join"](__dirname, '..'),
    _0x3421cb = path["join"](_0x4afa44, _0x142252["mVkCa"]);
  try {
    fs["mkdirSync"](_0x3421cb, {
      'recursive': !![]
    });
  } catch (_0x51fdb4) {}
  return path["join"](_0x3421cb, _0x142252["nKxKK"]);
}
function normalizePhone(_0x506cbb) {
  const _0x4a72dd = {
    'zmpSx': function (_0xffd66, _0x5ea330) {
      return _0xffd66(_0x5ea330);
    },
    'NhYnr': function (_0x25d4ae, _0x578237) {
      return _0x25d4ae || _0x578237;
    }
  };
  return _0x4a72dd["zmpSx"](String, _0x4a72dd["NhYnr"](_0x506cbb, ''))["replace"](/[^0-9]/g, '');
}
function loadLocal() {
  const _0x37ff0b = {
      'ovylY': function (_0x2e9af0) {
        return _0x2e9af0();
      },
      'lNEks': "utf8",
      'BeimF': function (_0x57bb75, _0x4d8c78) {
        return _0x57bb75 !== _0x4d8c78;
      },
      'RdsQm': "object"
    },
    _0x5f410a = _0x37ff0b["ovylY"](dataPath);
  if (_caches["has"](_0x5f410a)) return _caches["get"](_0x5f410a);
  let _0x143a4b = {};
  try {
    if (fs["existsSync"](_0x5f410a)) {
      _0x143a4b = JSON["parse"](fs["readFileSync"](_0x5f410a, _0x37ff0b["lNEks"])) || {};
      if (_0x37ff0b["BeimF"](typeof _0x143a4b, _0x37ff0b["RdsQm"]) || Array["isArray"](_0x143a4b)) _0x143a4b = {};
    }
  } catch (_0x2680df) {
    _0x143a4b = {};
  }
  return _caches["set"](_0x5f410a, _0x143a4b), _0x143a4b;
}
function saveLocal() {
  const _0x308db7 = {
      'etZVt': function (_0x1a95a8) {
        return _0x1a95a8();
      }
    },
    _0x46d1e2 = _0x308db7["etZVt"](dataPath),
    _0xb3a4a9 = _caches["get"](_0x46d1e2) || {};
  try {
    fs["writeFileSync"](_0x46d1e2, JSON["stringify"](_0xb3a4a9, null, 2));
  } catch (_0x2eaa48) {}
}
let _turso = null,
  _tursoReady = ![],
  _tursoDead = ![];
function turso() {
  const _0x1c8430 = {
    'ZbfqD': function (_0x30fb21, _0x2197e9) {
      return _0x30fb21 === _0x2197e9;
    },
    'fBwzZ': "PASTE_YOUR_TURSO_TOKEN_HERE",
    'ApqIt': function (_0x50f6f0, _0x4559fc) {
      return _0x50f6f0(_0x4559fc);
    },
    'WNnxp': "@libsql/client"
  };
  if (_tursoDead) return null;
  if (_turso) return _turso;
  if (!TURSO_TOKEN || _0x1c8430["ZbfqD"](TURSO_TOKEN, _0x1c8430["fBwzZ"])) return _tursoDead = !![], null;
  let _0x192aac = null;
  try {
    _0x192aac = _0x1c8430["ApqIt"](require, _0x1c8430["WNnxp"])["createClient"];
  } catch (_0x26149b) {
    return _tursoDead = !![], null;
  }
  try {
    return _turso = _0x1c8430["ApqIt"](_0x192aac, {
      'url': TURSO_URL,
      'authToken': TURSO_TOKEN
    }), _turso;
  } catch (_0x334d0a) {
    return _tursoDead = !![], null;
  }
}
async function ensureTable() {
  const _0x3f8c51 = {
    'IyDZn': function (_0x4d7796) {
      return _0x4d7796();
    },
    'tbaPc': function (_0x5c69c1, _0x2c7db9) {
      return _0x5c69c1 + _0x2c7db9;
    },
    'qqHXu': function (_0x441d23, _0x1dc0df) {
      return _0x441d23 + _0x1dc0df;
    }
  };
  if (_tursoReady) return !![];
  const _0x5b1d42 = _0x3f8c51["IyDZn"](turso);
  if (!_0x5b1d42) return ![];
  try {
    return await _0x5b1d42["execute"](_0x3f8c51["tbaPc"](_0x3f8c51["qqHXu"](_0x3f8c51["tbaPc"]("CREATE TABLE IF NOT EXISTS timezones (", "phone TEXT PRIMARY KEY, "), "tz TEXT NOT NULL, "), "updated_at INTEGER NOT NULL)")), _tursoReady = !![], !![];
  } catch (_0x1812d1) {
    return ![];
  }
}
let _queue = Promise["resolve"]();
function enqueue(_0x28e6bf) {
  return _queue = _queue["then"](_0x28e6bf)["catch"](() => {}), _queue;
}
async function cloudUpsert(_0x5c625b, _0x1156c9) {
  const _0x166508 = {
      'vKwJx': function (_0xbcd775) {
        return _0xbcd775();
      },
      'QooPF': function (_0x56274b) {
        return _0x56274b();
      },
      'KzUPk': function (_0x3cc44b, _0x3401ed) {
        return _0x3cc44b + _0x3401ed;
      },
      'JCrVA': function (_0x183d6d, _0x3c7e67) {
        return _0x183d6d + _0x3c7e67;
      }
    },
    _0x48d14e = _0x166508["vKwJx"](turso);
  if (!_0x48d14e) return;
  if (!(await _0x166508["QooPF"](ensureTable))) return;
  try {
    await _0x48d14e["execute"]({
      'sql': _0x166508["KzUPk"](_0x166508["JCrVA"]("INSERT INTO timezones (phone, tz, updated_at) ", "VALUES (?, ?, ?) "), "ON CONFLICT(phone) DO UPDATE SET tz = excluded.tz, updated_at = excluded.updated_at"),
      'args': [_0x5c625b, _0x1156c9, Date["now"]()]
    });
  } catch (_0x511ff5) {}
}
async function cloudDelete(_0x5d520e) {
  const _0x3b8c0c = {
      'SNJjn': function (_0x5bcf68) {
        return _0x5bcf68();
      },
      'xNMQA': function (_0x899556) {
        return _0x899556();
      }
    },
    _0x75568d = _0x3b8c0c["SNJjn"](turso);
  if (!_0x75568d) return;
  if (!(await _0x3b8c0c["xNMQA"](ensureTable))) return;
  try {
    await _0x75568d["execute"]({
      'sql': "DELETE FROM timezones WHERE phone = ?",
      'args': [_0x5d520e]
    });
  } catch (_0x478fa3) {}
}
function flush() {
  return _queue;
}
async function hydrate() {
  const _0x3f812c = {
      'OijAZ': function (_0x440ef3) {
        return _0x440ef3();
      },
      'aMkLH': "cloud-disabled",
      'gWLcF': function (_0x546b8d) {
        return _0x546b8d();
      },
      'tWFpx': "table-init-failed",
      'CTRcG': function (_0x5761f6) {
        return _0x5761f6();
      },
      'iLNlx': function (_0x2a2f8f, _0x355ea4) {
        return _0x2a2f8f(_0x355ea4);
      },
      'dvEwZ': function (_0x3eb1f4, _0xf2946b) {
        return _0x3eb1f4(_0xf2946b);
      },
      'EGtsp': function (_0x3b23b3) {
        return _0x3b23b3();
      },
      'gwJxw': "hydrate-failed"
    },
    _0x201ba3 = _0x3f812c["OijAZ"](turso);
  if (!_0x201ba3) return {
    'ok': ![],
    'reason': _0x3f812c["aMkLH"],
    'loaded': 0x0
  };
  if (!(await _0x3f812c["gWLcF"](ensureTable))) return {
    'ok': ![],
    'reason': _0x3f812c["tWFpx"],
    'loaded': 0x0
  };
  try {
    const _0x255d32 = await _0x201ba3["execute"]("SELECT phone, tz FROM timezones"),
      _0x55e366 = _0x3f812c["CTRcG"](loadLocal);
    let _0x1790d6 = 0;
    for (const _0x4d3f19 of _0x255d32["rows"]) {
      const _0x4ee753 = _0x3f812c["iLNlx"](normalizePhone, _0x4d3f19["phone"]),
        _0x1c3313 = _0x3f812c["dvEwZ"](String, _0x4d3f19['tz'] || '');
      if (!_0x4ee753) continue;
      if (!VALID_SET["has"](_0x1c3313)) continue;
      _0x55e366[_0x4ee753] = _0x1c3313, _0x1790d6++;
    }
    return _0x3f812c["EGtsp"](saveLocal), {
      'ok': !![],
      'loaded': _0x1790d6,
      'total': _0x255d32["rows"]["length"]
    };
  } catch (_0x27ecc5) {
    return {
      'ok': ![],
      'reason': _0x27ecc5["message"] || _0x3f812c["gwJxw"],
      'loaded': 0x0
    };
  }
}
function defaultTz() {
  const _0x44ca16 = {
      'mmAcJ': function (_0x8c2c6) {
        return _0x8c2c6();
      },
      'MQgeX': "Africa/Nairobi"
    },
    _0x197be9 = _0x44ca16["mmAcJ"](getCtx) || {},
    _0x2ef8ab = _0x197be9["config"] || {},
    _0x324ba7 = _0x197be9["defaults"] || {};
  return _0x2ef8ab["defaultTimezone"] || _0x324ba7["defaultTimezone"] || _0x44ca16["MQgeX"];
}
function getTz(_0x185f18) {
  const _0x5b3925 = {
      'mBcVc': function (_0x3c7660, _0xbabd8) {
        return _0x3c7660(_0xbabd8);
      },
      'bNHrB': function (_0x467270) {
        return _0x467270();
      }
    },
    _0x2ad564 = _0x5b3925["mBcVc"](normalizePhone, _0x185f18);
  if (!_0x2ad564) return null;
  const _0x4c4cc4 = _0x5b3925["bNHrB"](loadLocal);
  return _0x4c4cc4[_0x2ad564] || null;
}
function getTzOrDefault(_0x3c9d5d) {
  const _0xf85d25 = {
    'uoeaD': function (_0x1d99e4, _0x5a2051) {
      return _0x1d99e4(_0x5a2051);
    },
    'humII': function (_0x5d1717) {
      return _0x5d1717();
    }
  };
  return _0xf85d25["uoeaD"](getTz, _0x3c9d5d) || _0xf85d25["humII"](defaultTz);
}
function setTz(_0x3c262b, _0x357b6a) {
  const _0x490e02 = {
      'XigIY': function (_0x382e91, _0x1ddc02) {
        return _0x382e91(_0x1ddc02);
      },
      'YlYLi': "bad-phone",
      'CSMmT': "bad-zone",
      'fbhvA': function (_0x1102a4) {
        return _0x1102a4();
      },
      'iUVmi': function (_0x5ec134, _0x1d42ae) {
        return _0x5ec134 === _0x1d42ae;
      },
      'tYexF': function (_0x21adde) {
        return _0x21adde();
      },
      'pAKoC': function (_0x1c07a5, _0x1dda57) {
        return _0x1c07a5(_0x1dda57);
      }
    },
    _0x15fcca = _0x490e02["XigIY"](normalizePhone, _0x3c262b);
  if (!_0x15fcca) return {
    'ok': ![],
    'reason': _0x490e02["YlYLi"]
  };
  if (!VALID_SET["has"](_0x357b6a)) return {
    'ok': ![],
    'reason': _0x490e02["CSMmT"]
  };
  const _0x4d299b = _0x490e02["fbhvA"](loadLocal);
  return _0x4d299b[_0x15fcca] = _0x357b6a, _0x490e02["fbhvA"](saveLocal), _0x490e02["iUVmi"](_0x357b6a, _0x490e02["tYexF"](defaultTz)) ? _0x490e02["XigIY"](enqueue, () => cloudDelete(_0x15fcca)) : _0x490e02["pAKoC"](enqueue, () => cloudUpsert(_0x15fcca, _0x357b6a)), {
    'ok': !![],
    'tz': _0x357b6a
  };
}
function clearTz(_0x2ce5a6) {
  const _0x24857a = {
      'WGIVP': function (_0x16790d, _0x2d6d58) {
        return _0x16790d(_0x2d6d58);
      },
      'opoAm': "bad-phone",
      'BEGij': function (_0x16955b) {
        return _0x16955b();
      },
      'JkRqu': function (_0x5ab5ee, _0x37135c) {
        return _0x5ab5ee in _0x37135c;
      },
      'PDEtA': "not-set",
      'JXOdv': function (_0x4125ad) {
        return _0x4125ad();
      },
      'cKcTq': function (_0x1a50a8, _0x531cc3) {
        return _0x1a50a8(_0x531cc3);
      }
    },
    _0x593bd3 = _0x24857a["WGIVP"](normalizePhone, _0x2ce5a6);
  if (!_0x593bd3) return {
    'ok': ![],
    'reason': _0x24857a["opoAm"]
  };
  const _0xa4a180 = _0x24857a["BEGij"](loadLocal);
  if (!_0x24857a["JkRqu"](_0x593bd3, _0xa4a180)) return {
    'ok': ![],
    'reason': _0x24857a["PDEtA"]
  };
  return delete _0xa4a180[_0x593bd3], _0x24857a["JXOdv"](saveLocal), _0x24857a["cKcTq"](enqueue, () => cloudDelete(_0x593bd3)), {
    'ok': !![]
  };
}
function isValidTz(_0x413bff) {
  return VALID_SET["has"](_0x413bff);
}
function getEntry(_0x150e42) {
  const _0x29918d = {
    'DMqLI': function (_0x1a4dae, _0x413d6d) {
      return _0x1a4dae(_0x413d6d);
    },
    'PkRQi': function (_0x2b775b, _0x6b55d1) {
      return _0x2b775b === _0x6b55d1;
    }
  };
  if (!_0x29918d["DMqLI"](isValidTz, _0x150e42)) return null;
  for (const _0x835725 of VALID) if (_0x29918d["PkRQi"](_0x835725["value"], _0x150e42)) return _0x835725;
  return null;
}
function suggest(_0x33a594, _0x5da93c = 6) {
  const _0x3437b0 = {
      'SsoMJ': function (_0x48e80d, _0x19c967) {
        return _0x48e80d(_0x19c967);
      },
      'iPIOW': function (_0x25e6b9, _0x3f548e) {
        return _0x25e6b9 || _0x3f548e;
      }
    },
    _0x460799 = _0x3437b0["SsoMJ"](String, _0x3437b0["iPIOW"](_0x33a594, ''))["trim"]();
  if (!_0x460799) return [];
  const _0x1a70df = _0x460799["toLowerCase"]();
  if (VALID_LOWER["has"](_0x1a70df)) return [VALID_LOWER["get"](_0x1a70df)];
  if (BY_CITY["has"](_0x1a70df)) return BY_CITY["get"](_0x1a70df)["slice"](0, _0x5da93c);
  const _0x298478 = _0x1a70df["replace"](/\s+/g, '_'),
    _0x3c1f83 = VALID["map"](_0x3036a8 => ({
      'v': _0x3036a8["value"],
      'd': levenshteinDistance(_0x298478, _0x3036a8["value"]["toLowerCase"]())
    }));
  return _0x3c1f83["sort"]((_0x18d369, _0x423b7b) => _0x18d369['d'] - _0x423b7b['d']), _0x3c1f83["filter"](_0x5ed9b5 => _0x5ed9b5['d'] <= Math["max"](3, Math["floor"](_0x298478["length"] / 2)))["slice"](0, _0x5da93c)["map"](_0xd5eb03 => _0xd5eb03['v']);
}
function search(_0x53b699, _0x228266 = 20) {
  const _0x92ac4 = {
      'oLQPA': function (_0x32844f, _0x46f605) {
        return _0x32844f(_0x46f605);
      },
      'CSoUl': function (_0xfcb2a1, _0x47ce60) {
        return _0xfcb2a1 || _0x47ce60;
      },
      'GtQba': function (_0x3ebf64, _0x15c0b5) {
        return _0x3ebf64(_0x15c0b5);
      },
      'qAYwk': function (_0x56b29d, _0x3ad155) {
        return _0x56b29d >= _0x3ad155;
      }
    },
    _0x38de33 = _0x92ac4["oLQPA"](String, _0x92ac4["CSoUl"](_0x53b699, ''))["toLowerCase"]()["trim"]();
  if (!_0x38de33) return [];
  const _0x1ad5b8 = [];
  for (const _0x14e5c7 of VALID) {
    const _0xb5fccd = _0x14e5c7["value"]["toLowerCase"](),
      _0x5035db = _0x92ac4["GtQba"](String, _0x14e5c7["city"] || '')["toLowerCase"](),
      _0x17c4c9 = _0x92ac4["oLQPA"](String, _0x14e5c7["group"] || '')["toLowerCase"]();
    if (_0xb5fccd["includes"](_0x38de33) || _0x5035db["includes"](_0x38de33) || _0x17c4c9["includes"](_0x38de33)) {
      _0x1ad5b8["push"](_0x14e5c7["value"]);
      if (_0x92ac4["qAYwk"](_0x1ad5b8["length"], _0x228266)) break;
    }
  }
  return _0x1ad5b8;
}
function listRegions() {
  const _0x2868ad = {
      'gTgLl': function (_0x206bed, _0x1a1fc0) {
        return _0x206bed === _0x1a1fc0;
      },
      'tBiSF': "Etc",
      'BIqrP': function (_0x2f4237, _0x496f1e) {
        return _0x2f4237 + _0x496f1e;
      }
    },
    _0x3672d0 = {};
  for (const _0x58d6a6 of VALID) {
    if (_0x2868ad["gTgLl"](_0x58d6a6["group"], _0x2868ad["tBiSF"])) continue;
    _0x3672d0[_0x58d6a6["group"]] = _0x2868ad["BIqrP"](_0x3672d0[_0x58d6a6["group"]] || 0, 1);
  }
  return Object["entries"](_0x3672d0)["sort"]((_0x4b3cc4, _0x5c70d2) => _0x4b3cc4[0]["localeCompare"](_0x5c70d2[0]));
}
function listByRegion(_0x38d42e, _0x20763c = 80) {
  const _0x334754 = {
      'vLSnI': function (_0x45b285, _0x58784b) {
        return _0x45b285(_0x58784b);
      },
      'vqyms': function (_0x5b9ce7, _0x57d586) {
        return _0x5b9ce7 || _0x57d586;
      },
      'pzURZ': function (_0x28b99c, _0x314ce7) {
        return _0x28b99c === _0x314ce7;
      },
      'PdCoa': "Etc",
      'BkcyE': function (_0x32a326, _0x27c7ee) {
        return _0x32a326(_0x27c7ee);
      },
      'BrDbg': function (_0x58e53d, _0x5b2b13) {
        return _0x58e53d >= _0x5b2b13;
      }
    },
    _0x288ac0 = _0x334754["vLSnI"](String, _0x334754["vqyms"](_0x38d42e, ''))["toLowerCase"]()["trim"]();
  if (!_0x288ac0) return [];
  const _0x54c0a4 = [];
  for (const _0x5acf49 of VALID) {
    if (_0x334754["pzURZ"](_0x5acf49["group"], _0x334754["PdCoa"])) continue;
    if (_0x334754["pzURZ"](_0x334754["BkcyE"](String, _0x5acf49["group"] || '')["toLowerCase"](), _0x288ac0)) {
      _0x54c0a4["push"](_0x5acf49["value"]);
      if (_0x334754["BrDbg"](_0x54c0a4["length"], _0x20763c)) break;
    }
  }
  return _0x54c0a4;
}
function tzOffsetMinutes(_0x110614, _0x35dd1e = new Date()) {
  const _0x1a3573 = {
    'IwGgi': "en-US",
    'pgFrC': "numeric",
    'iTmmI': "2-digit",
    'csTXY': function (_0x44a900, _0x324cf5) {
      return _0x44a900 === _0x324cf5;
    },
    'sJhlS': function (_0x494ba5, _0x5547e1) {
      return _0x494ba5(_0x5547e1);
    },
    'oTzhN': function (_0x3677e6, _0x5f2ef4) {
      return _0x3677e6(_0x5f2ef4);
    },
    'Lrnap': function (_0x49db41, _0x11d4ef) {
      return _0x49db41 - _0x11d4ef;
    },
    'rxYLy': function (_0x3923d2, _0x1e12c2) {
      return _0x3923d2(_0x1e12c2);
    },
    'AXipc': function (_0x584222, _0xce84c2) {
      return _0x584222(_0xce84c2);
    },
    'DZtLW': function (_0x25089f, _0x1a2094) {
      return _0x25089f / _0x1a2094;
    },
    'jSbNE': function (_0x43110e, _0x896e77) {
      return _0x43110e - _0x896e77;
    }
  };
  try {
    const _0x339b7e = new Intl["DateTimeFormat"](_0x1a3573["IwGgi"], {
        'timeZone': _0x110614,
        'year': _0x1a3573["pgFrC"],
        'month': _0x1a3573["iTmmI"],
        'day': _0x1a3573["iTmmI"],
        'hour': _0x1a3573["iTmmI"],
        'minute': _0x1a3573["iTmmI"],
        'second': _0x1a3573["iTmmI"],
        'hour12': ![]
      }),
      _0x49732b = {};
    for (const _0x495acb of _0x339b7e["formatToParts"](_0x35dd1e)) _0x49732b[_0x495acb["type"]] = _0x495acb["value"];
    const _0x24fd99 = _0x1a3573["csTXY"](_0x49732b["hour"], '24') ? 0 : _0x1a3573["sJhlS"](Number, _0x49732b["hour"]),
      _0x525294 = Date["UTC"](_0x1a3573["oTzhN"](Number, _0x49732b["year"]), _0x1a3573["Lrnap"](_0x1a3573["sJhlS"](Number, _0x49732b["month"]), 1), _0x1a3573["rxYLy"](Number, _0x49732b["day"]), _0x24fd99, _0x1a3573["rxYLy"](Number, _0x49732b["minute"]), _0x1a3573["AXipc"](Number, _0x49732b["second"]));
    return Math["round"](_0x1a3573["DZtLW"](_0x1a3573["jSbNE"](_0x525294, _0x35dd1e["getTime"]()), 60000));
  } catch (_0x50c992) {
    return 0;
  }
}
function currentOffset(_0x309ffe, _0x1e7530 = new Date()) {
  const _0x20d949 = {
    'eAAYj': function (_0x203457, _0x47cb0d) {
      return _0x203457(_0x47cb0d);
    },
    'ToJYd': function (_0x520375, _0x45ade5, _0x5af817) {
      return _0x520375(_0x45ade5, _0x5af817);
    },
    'fUMvT': function (_0x1c9da7, _0x43fa9d) {
      return _0x1c9da7 >= _0x43fa9d;
    },
    'InRkn': function (_0x7b558a, _0x4ae4d5) {
      return _0x7b558a / _0x4ae4d5;
    },
    'EFoJQ': function (_0x387170, _0x129f54) {
      return _0x387170 % _0x129f54;
    }
  };
  if (!_0x20d949["eAAYj"](isValidTz, _0x309ffe)) return null;
  const _0x2cd75b = _0x20d949["ToJYd"](tzOffsetMinutes, _0x309ffe, _0x1e7530),
    _0x353563 = _0x20d949["fUMvT"](_0x2cd75b, 0) ? '+' : '-',
    _0x1ee90f = Math["abs"](_0x2cd75b),
    _0x3b5410 = _0x20d949["eAAYj"](String, Math["floor"](_0x20d949["InRkn"](_0x1ee90f, 60)))["padStart"](2, '0'),
    _0x150423 = _0x20d949["eAAYj"](String, _0x20d949["EFoJQ"](_0x1ee90f, 60))["padStart"](2, '0');
  return "UTC" + _0x353563 + _0x3b5410 + ':' + _0x150423;
}
function formatTime(_0x484fd2, _0x57dccd = new Date()) {
  const _0x2847c2 = {
    'vMZSS': function (_0x216373, _0x115c9c) {
      return _0x216373(_0x115c9c);
    },
    'eOiVS': "en-GB",
    'TmeNm': "2-digit"
  };
  if (!_0x2847c2["vMZSS"](isValidTz, _0x484fd2)) return null;
  try {
    return new Intl["DateTimeFormat"](_0x2847c2["eOiVS"], {
      'timeZone': _0x484fd2,
      'hour': _0x2847c2["TmeNm"],
      'minute': _0x2847c2["TmeNm"],
      'second': _0x2847c2["TmeNm"],
      'hour12': ![]
    })["format"](_0x57dccd);
  } catch (_0x3a1436) {
    return null;
  }
}
function formatTimeShort(_0x3124ec, _0x1bd456 = new Date()) {
  const _0x2744a6 = {
    'zmBEi': function (_0x5fb8ec, _0x307b62) {
      return _0x5fb8ec(_0x307b62);
    },
    'GFtuD': "en-GB",
    'fXZOT': "2-digit"
  };
  if (!_0x2744a6["zmBEi"](isValidTz, _0x3124ec)) return null;
  try {
    return new Intl["DateTimeFormat"](_0x2744a6["GFtuD"], {
      'timeZone': _0x3124ec,
      'hour': _0x2744a6["fXZOT"],
      'minute': _0x2744a6["fXZOT"],
      'hour12': ![]
    })["format"](_0x1bd456);
  } catch (_0x3a6f09) {
    return null;
  }
}
function formatDate(_0x365f01, _0x4f52c6 = new Date()) {
  const _0x1fc107 = {
    'cRhhn': function (_0x488a75, _0x51498d) {
      return _0x488a75(_0x51498d);
    },
    'BzBHu': "en-GB",
    'SPLol': "long",
    'JHSYk': "numeric"
  };
  if (!_0x1fc107["cRhhn"](isValidTz, _0x365f01)) return null;
  try {
    return new Intl["DateTimeFormat"](_0x1fc107["BzBHu"], {
      'timeZone': _0x365f01,
      'weekday': _0x1fc107["SPLol"],
      'year': _0x1fc107["JHSYk"],
      'month': _0x1fc107["SPLol"],
      'day': _0x1fc107["JHSYk"]
    })["format"](_0x4f52c6);
  } catch (_0x39b774) {
    return null;
  }
}
function formatFull(_0x2f615a, _0x293007 = new Date()) {
  const _0x13a921 = {
    'DXtzj': function (_0x22a348, _0x5ee797) {
      return _0x22a348(_0x5ee797);
    },
    'YMNlx': "en-GB",
    'XDbBK': "long",
    'eDwZV': "numeric",
    'CKazc': "2-digit"
  };
  if (!_0x13a921["DXtzj"](isValidTz, _0x2f615a)) return null;
  try {
    return new Intl["DateTimeFormat"](_0x13a921["YMNlx"], {
      'timeZone': _0x2f615a,
      'weekday': _0x13a921["XDbBK"],
      'year': _0x13a921["eDwZV"],
      'month': _0x13a921["XDbBK"],
      'day': _0x13a921["eDwZV"],
      'hour': _0x13a921["CKazc"],
      'minute': _0x13a921["CKazc"],
      'second': _0x13a921["CKazc"],
      'hour12': ![]
    })["format"](_0x293007);
  } catch (_0x389e8e) {
    return null;
  }
}
function convertWallTime(_0x244274, _0x184512, _0x54bb80 = "UTC", _0x152aca = null) {
  const _0x34581b = {
      'JbIsv': function (_0x27ec30, _0x57ab56) {
        return _0x27ec30(_0x57ab56);
      },
      'UFGWr': function (_0x4dbeda, _0x3a7f50) {
        return _0x4dbeda || _0x3a7f50;
      },
      'YMrhB': function (_0x4abda7, _0x42739b) {
        return _0x4abda7(_0x42739b);
      },
      'PzPci': function (_0x1f41f4, _0x284d) {
        return _0x1f41f4(_0x284d);
      },
      'THjeA': function (_0x461503, _0x393ddd) {
        return _0x461503 > _0x393ddd;
      },
      'QqFoD': function (_0x1d2da5, _0x3315d6) {
        return _0x1d2da5 > _0x3315d6;
      },
      'yeQtI': function (_0x392e7d, _0x5438c9) {
        return _0x392e7d(_0x5438c9);
      },
      'CBmMQ': function (_0x1648c1, _0x18fc1e) {
        return _0x1648c1(_0x18fc1e);
      },
      'oKAnV': "en-CA",
      'FUKfd': "numeric",
      'tztSX': "2-digit",
      'EBMir': function (_0x2353b0, _0x3e5baa) {
        return _0x2353b0 - _0x3e5baa;
      },
      'HnMmU': function (_0x10aefc, _0x37fdd5) {
        return _0x10aefc < _0x37fdd5;
      },
      'tNjVt': function (_0x5a5f97, _0x35ccf2) {
        return _0x5a5f97 * _0x35ccf2;
      },
      'MDhOT': function (_0x3fe096, _0x596a9b, _0x528e3a) {
        return _0x3fe096(_0x596a9b, _0x528e3a);
      },
      'vIhAE': function (_0x4a9e07, _0x47f341) {
        return _0x4a9e07 - _0x47f341;
      },
      'JfdxY': function (_0x5f41f8, _0x526571) {
        return _0x5f41f8 - _0x526571;
      },
      'qzhfw': function (_0x1d97d8, _0x3a5cfe) {
        return _0x1d97d8 === _0x3a5cfe;
      },
      'ayKkA': function (_0x785262, _0x39801e, _0x317a65) {
        return _0x785262(_0x39801e, _0x317a65);
      },
      'foqVu': function (_0x46eab8, _0x55bdc6, _0x3c8a6a) {
        return _0x46eab8(_0x55bdc6, _0x3c8a6a);
      }
    },
    _0x420903 = _0x34581b["JbIsv"](String, _0x34581b["UFGWr"](_0x244274, ''))["trim"]()["match"](/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!_0x420903) return null;
  const _0x2682a3 = _0x34581b["YMrhB"](Number, _0x420903[1]),
    _0x47c33d = _0x34581b["PzPci"](Number, _0x420903[2]),
    _0x9e1a0c = _0x34581b["PzPci"](Number, _0x420903[3] || 0);
  if (_0x34581b["THjeA"](_0x2682a3, 23) || _0x34581b["QqFoD"](_0x47c33d, 59) || _0x34581b["THjeA"](_0x9e1a0c, 59)) return null;
  if (!_0x34581b["yeQtI"](isValidTz, _0x54bb80) || !_0x34581b["CBmMQ"](isValidTz, _0x184512)) return null;
  const _0x19be93 = _0x152aca ? new Date(_0x152aca) : new Date(),
    _0x428eaa = new Intl["DateTimeFormat"](_0x34581b["oKAnV"], {
      'timeZone': _0x54bb80,
      'year': _0x34581b["FUKfd"],
      'month': _0x34581b["tztSX"],
      'day': _0x34581b["tztSX"]
    }),
    [_0x2be569, _0x581846, _0x1cb64d] = _0x428eaa["format"](_0x19be93)["split"]('-')["map"](Number);
  let _0x33fd7f = Date["UTC"](_0x2be569, _0x34581b["EBMir"](_0x581846, 1), _0x1cb64d, _0x2682a3, _0x47c33d, _0x9e1a0c);
  for (let _0x565f62 = 0; _0x34581b["HnMmU"](_0x565f62, 3); _0x565f62++) {
    const _0xd6de19 = _0x34581b["tNjVt"](_0x34581b["MDhOT"](tzOffsetMinutes, _0x54bb80, new Date(_0x33fd7f)), 60000),
      _0xe27688 = _0x34581b["vIhAE"](Date["UTC"](_0x2be569, _0x34581b["JfdxY"](_0x581846, 1), _0x1cb64d, _0x2682a3, _0x47c33d, _0x9e1a0c), _0xd6de19);
    if (_0x34581b["qzhfw"](_0xe27688, _0x33fd7f)) break;
    _0x33fd7f = _0xe27688;
  }
  const _0x539140 = new Date(_0x33fd7f);
  return {
    'input': {
      'hh': _0x2682a3,
      'mm': _0x47c33d,
      'tz': _0x54bb80
    },
    'output': {
      'time': _0x34581b["ayKkA"](formatTimeShort, _0x184512, _0x539140),
      'date': _0x34581b["foqVu"](formatDate, _0x184512, _0x539140),
      'tz': _0x184512,
      'offset': _0x34581b["ayKkA"](currentOffset, _0x184512, _0x539140)
    },
    'utcISO': _0x539140["toISOString"]()
  };
}
function stats() {
  const _0x2957ea = {
      'Weavj': function (_0x3d21aa) {
        return _0x3d21aa();
      },
      'mZqrM': function (_0x166652, _0x4313d6) {
        return _0x166652 - _0x4313d6;
      },
      'ZSyXi': function (_0x50137f, _0x43fe36) {
        return _0x50137f(_0x43fe36);
      },
      'hIiWz': function (_0xeb0277, _0x570a68) {
        return _0xeb0277 !== _0x570a68;
      },
      'DQFTI': "PASTE_YOUR_TURSO_TOKEN_HERE",
      'piurh': function (_0x38deb7) {
        return _0x38deb7();
      }
    },
    _0x3c9977 = _0x2957ea["Weavj"](loadLocal);
  return {
    'masterTotal': MASTER["length"],
    'validTotal': VALID["length"],
    'invalidTotal': _0x2957ea["mZqrM"](MASTER["length"], VALID["length"]),
    'localUsers': Object["keys"](_0x3c9977)["length"],
    'cloudEnabled': _0x2957ea["ZSyXi"](Boolean, TURSO_TOKEN) && _0x2957ea["hIiWz"](TURSO_TOKEN, _0x2957ea["DQFTI"]),
    'cloudConnected': _tursoReady,
    'cloudDead': _tursoDead,
    'defaultTz': _0x2957ea["piurh"](defaultTz)
  };
}
module["exports"] = {
  'hydrate': hydrate,
  'flush': flush,
  'getTz': getTz,
  'getTzOrDefault': getTzOrDefault,
  'setTz': setTz,
  'clearTz': clearTz,
  'defaultTz': defaultTz,
  'isValidTz': isValidTz,
  'getEntry': getEntry,
  'suggest': suggest,
  'search': search,
  'listRegions': listRegions,
  'listByRegion': listByRegion,
  'currentOffset': currentOffset,
  'formatTime': formatTime,
  'formatTimeShort': formatTimeShort,
  'formatDate': formatDate,
  'formatFull': formatFull,
  'convertWallTime': convertWallTime,
  'stats': stats,
  'MASTER': MASTER,
  'VALID': VALID
};
