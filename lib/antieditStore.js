const fs = require('fs'),
  path = require("path"),
  {
    getDb,
    getEngine
  } = require("./database"),
  {
    get: getCtx
  } = require("./configContext"),
  TTL_MS = 1200000,
  CLEANUP_INTERVAL = 300000,
  BOOT_CLEANUP = !![],
  MAX_JSON_EDITS = 500;
function getBaseDir() {
  const _0x4b0366 = {
      'ljXgC': function (_0x3eb048) {
        return _0x3eb048();
      }
    },
    _0x449a08 = _0x4b0366["ljXgC"](getCtx);
  return _0x449a08["baseDir"] || path["join"](__dirname, '..');
}
function jsonCachePath() {
  const _0x2b9bb5 = {
    'dRoai': function (_0x3c66b5) {
      return _0x3c66b5();
    },
    'FolEu': "database",
    'AhOMo': "antiedit_cache.json"
  };
  return path["join"](_0x2b9bb5["dRoai"](getBaseDir), _0x2b9bb5["FolEu"], _0x2b9bb5["AhOMo"]);
}
function jsonAuditPath() {
  const _0x55dd96 = {
    'mZzXw': function (_0x94c04b) {
      return _0x94c04b();
    },
    'tVbxH': "database",
    'JmCmA': "message_edits.json"
  };
  return path["join"](_0x55dd96["mZzXw"](getBaseDir), _0x55dd96["tVbxH"], _0x55dd96["JmCmA"]);
}
function loadJson(_0x31cf7f) {
  const _0x431a3e = {
    'fWQFA': "utf8",
    'gFZdl': function (_0x2357eb, _0x23eca8) {
      return _0x2357eb === _0x23eca8;
    },
    'edReX': "object"
  };
  try {
    if (!fs["existsSync"](_0x31cf7f)) return {};
    const _0x1ca91d = fs["readFileSync"](_0x31cf7f, _0x431a3e["fWQFA"]),
      _0x3bb2a2 = JSON["parse"](_0x1ca91d);
    return _0x3bb2a2 && _0x431a3e["gFZdl"](typeof _0x3bb2a2, _0x431a3e["edReX"]) ? _0x3bb2a2 : {};
  } catch {
    return {};
  }
}
function saveJson(_0x1f2033, _0x2aaf95) {
  const _0x31c9a3 = {
    'YWqEL': "[antieditStore] json save:"
  };
  try {
    fs["mkdirSync"](path["dirname"](_0x1f2033), {
      'recursive': !![]
    }), fs["writeFileSync"](_0x1f2033, JSON["stringify"](_0x2aaf95));
  } catch (_0x24e2ec) {
    console["error"](_0x31c9a3["YWqEL"], _0x24e2ec["message"]);
  }
}
function ensureSqliteTables(_0x13e34c) {
  _0x13e34c["exec"]("\n    CREATE TABLE IF NOT EXISTS antiedit_cache (\n      id          TEXT PRIMARY KEY,\n      remote_jid  TEXT NOT NULL,\n      sender      TEXT,\n      push_name   TEXT,\n      body        TEXT,\n      secret      TEXT,\n      timestamp   INTEGER,\n      saved_at    INTEGER\n    );\n    CREATE INDEX IF NOT EXISTS idx_antiedit_saved_at ON antiedit_cache(saved_at);\n\n    CREATE TABLE IF NOT EXISTS message_edits (\n      id                  TEXT,\n      remote_jid          TEXT,\n      sender              TEXT,\n      original_body       TEXT,\n      new_body            TEXT,\n      original_timestamp  INTEGER,\n      edit_timestamp      INTEGER,\n      alert_sent          INTEGER DEFAULT 0\n    );\n  ");
  try {
    _0x13e34c["exec"]("ALTER TABLE antiedit_cache ADD COLUMN secret TEXT");
  } catch (_0x308391) {}
}
let _timer = null,
  _running = ![];
function _tick() {
  const _0x1ba702 = {
    'gBFeI': function (_0x296e68) {
      return _0x296e68();
    },
    'UwYri': "[antieditStore] cleanup tick:"
  };
  try {
    _0x1ba702["gBFeI"](cleanup);
  } catch (_0x366dcf) {
    console["error"](_0x1ba702["UwYri"], _0x366dcf["message"]);
  }
}
function startCleanup() {
  const _0x160cff = {
      'uSowO': "1|2|0|4|3",
      'mhGig': function (_0x2473b5, _0x417cf2, _0x220b08) {
        return _0x2473b5(_0x417cf2, _0x220b08);
      },
      'vKOIh': function (_0x247db9) {
        return _0x247db9();
      }
    },
    _0x463c44 = _0x160cff["uSowO"]["split"]('|');
  let _0x11d2cf = 0;
  while (!![]) {
    switch (_0x463c44[_0x11d2cf++]) {
      case '0':
        _timer = _0x160cff["mhGig"](setInterval, _tick, CLEANUP_INTERVAL);
        continue;
      case '1':
        if (_timer) return;
        continue;
      case '2':
        if (BOOT_CLEANUP) _0x160cff["vKOIh"](_tick);
        continue;
      case '3':
        _running = !![];
        continue;
      case '4':
        if (_timer["unref"]) _timer["unref"]();
        continue;
    }
    break;
  }
}
function stopCleanup() {
  const _0xd1fdfc = {
    'nhOnp': function (_0x4e6f59, _0x382544) {
      return _0x4e6f59(_0x382544);
    }
  };
  _timer && (_0xd1fdfc["nhOnp"](clearInterval, _timer), _timer = null), _running = ![];
}
function isSchedulerRunning() {
  return _running;
}
async function store(_0x1265c5) {
  const _0x39c386 = {
    'jIRys': function (_0x5c1374) {
      return _0x5c1374();
    },
    'tEPUT': function (_0x4aa0dc, _0x3a19a7) {
      return _0x4aa0dc === _0x3a19a7;
    },
    'FoFfQ': function (_0x2cc4fd) {
      return _0x2cc4fd();
    },
    'cLJnF': "sqlite",
    'PSYTh': function (_0x58280f) {
      return _0x58280f();
    },
    'hbAOE': function (_0xe31187, _0x487519) {
      return _0xe31187(_0x487519);
    },
    'Buwxx': function (_0x234e6c, _0x565082, _0x26d037) {
      return _0x234e6c(_0x565082, _0x26d037);
    },
    'SFNTn': function (_0x5a7dca) {
      return _0x5a7dca();
    },
    'Wqthy': "[antieditStore] store:"
  };
  if (!_0x1265c5 || !_0x1265c5['id']) return ![];
  if (!_timer) _0x39c386["jIRys"](startCleanup);
  const _0x2cd456 = Date["now"](),
    _0x383ff5 = {
      'id': _0x1265c5['id'],
      'remote_jid': _0x1265c5["remote_jid"] || '',
      'sender': _0x1265c5["sender"] || '',
      'push_name': _0x1265c5["push_name"] || '',
      'body': _0x1265c5["body"] || '',
      'secret': _0x1265c5["secret"] || null,
      'timestamp': _0x1265c5["timestamp"] || _0x2cd456,
      'saved_at': _0x2cd456
    };
  try {
    if (_0x39c386["tEPUT"](_0x39c386["FoFfQ"](getEngine), _0x39c386["cLJnF"])) {
      const _0x176c98 = _0x39c386["PSYTh"](getDb);
      _0x39c386["hbAOE"](ensureSqliteTables, _0x176c98), _0x176c98["prepare"]("\n        INSERT OR REPLACE INTO antiedit_cache\n        (id, remote_jid, sender, push_name, body, secret, timestamp, saved_at)\n        VALUES (?, ?, ?, ?, ?, ?, ?, ?)\n      ")["run"](_0x383ff5['id'], _0x383ff5["remote_jid"], _0x383ff5["sender"], _0x383ff5["push_name"], _0x383ff5["body"], _0x383ff5["secret"], _0x383ff5["timestamp"], _0x383ff5["saved_at"]);
    } else {
      const _0x39132d = _0x39c386["hbAOE"](loadJson, _0x39c386["PSYTh"](jsonCachePath));
      _0x39132d[_0x383ff5['id']] = _0x383ff5, _0x39c386["Buwxx"](saveJson, _0x39c386["SFNTn"](jsonCachePath), _0x39132d);
    }
    return !![];
  } catch (_0x188f52) {
    return console["error"](_0x39c386["Wqthy"], _0x188f52["message"]), ![];
  }
}
async function get(_0x3797b7) {
  const _0x2320fc = {
    'FPqkm': function (_0x14a086, _0x68b38b) {
      return _0x14a086 - _0x68b38b;
    },
    'Mhmyr': function (_0x274fa2, _0x5ad68f) {
      return _0x274fa2 === _0x5ad68f;
    },
    'viMXx': function (_0x49adc3) {
      return _0x49adc3();
    },
    'HdzAv': "sqlite",
    'MZdXZ': function (_0x540f2a, _0x451e6a) {
      return _0x540f2a(_0x451e6a);
    },
    'xlbTe': function (_0x15d076, _0x884fd1) {
      return _0x15d076 || _0x884fd1;
    },
    'VigIj': function (_0x2db0fe) {
      return _0x2db0fe();
    },
    'jTqYb': function (_0x5b8737, _0x316d23) {
      return _0x5b8737 < _0x316d23;
    },
    'pEkbd': "[antieditStore] get:"
  };
  if (!_0x3797b7) return null;
  const _0x4a1ad4 = _0x2320fc["FPqkm"](Date["now"](), TTL_MS);
  try {
    if (_0x2320fc["Mhmyr"](_0x2320fc["viMXx"](getEngine), _0x2320fc["HdzAv"])) {
      const _0x115d3b = _0x2320fc["viMXx"](getDb);
      _0x2320fc["MZdXZ"](ensureSqliteTables, _0x115d3b);
      const _0xe4b0e0 = _0x115d3b["prepare"]("\n        SELECT * FROM antiedit_cache\n        WHERE id = ? AND saved_at >= ?\n      ")["get"](_0x3797b7, _0x4a1ad4);
      return _0x2320fc["xlbTe"](_0xe4b0e0, null);
    } else {
      const _0x1449bd = _0x2320fc["MZdXZ"](loadJson, _0x2320fc["VigIj"](jsonCachePath)),
        _0xb2b161 = _0x1449bd[_0x3797b7];
      if (!_0xb2b161) return null;
      if (_0x2320fc["jTqYb"](_0xb2b161["saved_at"] || 0, _0x4a1ad4)) return null;
      return _0xb2b161;
    }
  } catch (_0x3f682a) {
    return console["error"](_0x2320fc["pEkbd"], _0x3f682a["message"]), null;
  }
}
async function remove(_0x445ba8) {
  const _0x4e485 = {
    'YSfAI': function (_0x599377, _0x36eb4e) {
      return _0x599377 === _0x36eb4e;
    },
    'bKCgB': function (_0x854288) {
      return _0x854288();
    },
    'XUozr': "sqlite",
    'axOAk': function (_0x47ec4d, _0x12a279) {
      return _0x47ec4d(_0x12a279);
    },
    'yFAwB': "DELETE FROM antiedit_cache WHERE id = ?",
    'AxSgA': function (_0x23558) {
      return _0x23558();
    },
    'ghKhq': function (_0x50919d, _0x58a103, _0x5af082) {
      return _0x50919d(_0x58a103, _0x5af082);
    },
    'lYNDS': "[antieditStore] remove:"
  };
  if (!_0x445ba8) return ![];
  try {
    if (_0x4e485["YSfAI"](_0x4e485["bKCgB"](getEngine), _0x4e485["XUozr"])) {
      const _0x2a7e29 = _0x4e485["bKCgB"](getDb);
      _0x4e485["axOAk"](ensureSqliteTables, _0x2a7e29), _0x2a7e29["prepare"](_0x4e485["yFAwB"])["run"](_0x445ba8);
    } else {
      const _0xa40fa8 = _0x4e485["axOAk"](loadJson, _0x4e485["AxSgA"](jsonCachePath));
      _0xa40fa8[_0x445ba8] && (delete _0xa40fa8[_0x445ba8], _0x4e485["ghKhq"](saveJson, _0x4e485["AxSgA"](jsonCachePath), _0xa40fa8));
    }
    return !![];
  } catch (_0x1e346e) {
    return console["error"](_0x4e485["lYNDS"], _0x1e346e["message"]), ![];
  }
}
function cleanup() {
  const _0x37bcce = {
      'KBajn': function (_0x1b492f, _0x1edc17) {
        return _0x1b492f - _0x1edc17;
      },
      'jSbKM': function (_0xe55d3d, _0x23d56b) {
        return _0xe55d3d === _0x23d56b;
      },
      'vFqGV': function (_0x166136) {
        return _0x166136();
      },
      'fCbbz': "sqlite",
      'wCldc': function (_0x5b7c6b) {
        return _0x5b7c6b();
      },
      'Oaglz': function (_0x442b6f, _0x26b6cb) {
        return _0x442b6f(_0x26b6cb);
      },
      'bspKt': "DELETE FROM antiedit_cache WHERE saved_at < ?",
      'OWVhr': function (_0x3a87f7) {
        return _0x3a87f7();
      },
      'byBIx': function (_0x18977a, _0x498c40) {
        return _0x18977a < _0x498c40;
      },
      'VNXAw': function (_0x1b020c, _0x1849ff, _0x2b6fe8) {
        return _0x1b020c(_0x1849ff, _0x2b6fe8);
      },
      'OKAzY': "[antieditStore] cleanup:"
    },
    _0x838e09 = _0x37bcce["KBajn"](Date["now"](), TTL_MS);
  try {
    if (_0x37bcce["jSbKM"](_0x37bcce["vFqGV"](getEngine), _0x37bcce["fCbbz"])) {
      const _0x1e05d9 = _0x37bcce["wCldc"](getDb);
      _0x37bcce["Oaglz"](ensureSqliteTables, _0x1e05d9), _0x1e05d9["prepare"](_0x37bcce["bspKt"])["run"](_0x838e09);
    } else {
      const _0x5b07f1 = _0x37bcce["OWVhr"](jsonCachePath),
        _0x506b05 = _0x37bcce["Oaglz"](loadJson, _0x5b07f1);
      let _0x5155e3 = ![];
      for (const _0x349386 of Object["keys"](_0x506b05)) {
        _0x37bcce["byBIx"](_0x506b05[_0x349386]["saved_at"] || 0, _0x838e09) && (delete _0x506b05[_0x349386], _0x5155e3 = !![]);
      }
      if (_0x5155e3) _0x37bcce["VNXAw"](saveJson, _0x5b07f1, _0x506b05);
    }
  } catch (_0x1e796c) {
    console["error"](_0x37bcce["OKAzY"], _0x1e796c["message"]);
  }
}
async function logEdit(_0x7b9b81) {
  const _0x2d71df = {
    'mlFQC': function (_0x43aa8e, _0x2bbcca) {
      return _0x43aa8e === _0x2bbcca;
    },
    'uBbxg': function (_0x1cebb4) {
      return _0x1cebb4();
    },
    'JNniZ': "sqlite",
    'ZXWbp': function (_0x5f30e6) {
      return _0x5f30e6();
    },
    'UbKZo': function (_0x51c4b0, _0xa5a153) {
      return _0x51c4b0(_0xa5a153);
    },
    'NQESh': "utf8",
    'AuaiM': function (_0x3ce3bc, _0x575bb4) {
      return _0x3ce3bc > _0x575bb4;
    },
    'fgSac': "[antieditStore] logEdit:"
  };
  if (!_0x7b9b81 || !_0x7b9b81['id']) return ![];
  const _0x11d6c6 = Date["now"]();
  try {
    if (_0x2d71df["mlFQC"](_0x2d71df["uBbxg"](getEngine), _0x2d71df["JNniZ"])) {
      const _0x5945f0 = _0x2d71df["ZXWbp"](getDb);
      return _0x2d71df["UbKZo"](ensureSqliteTables, _0x5945f0), _0x5945f0["prepare"]("\n        INSERT INTO message_edits\n        (id, remote_jid, sender, original_body, new_body,\n         original_timestamp, edit_timestamp, alert_sent)\n        VALUES (?, ?, ?, ?, ?, ?, ?, 0)\n      ")["run"](_0x7b9b81['id'], _0x7b9b81["remote_jid"] || '', _0x7b9b81["sender"] || '', _0x7b9b81["original_body"] || '', _0x7b9b81["new_body"] || '', _0x7b9b81["original_timestamp"] || _0x11d6c6, _0x7b9b81["edit_timestamp"] || _0x11d6c6), !![];
    } else {
      const _0x5e3498 = _0x2d71df["uBbxg"](jsonAuditPath);
      fs["mkdirSync"](path["dirname"](_0x5e3498), {
        'recursive': !![]
      });
      let _0x1652fc = [];
      if (fs["existsSync"](_0x5e3498)) try {
        _0x1652fc = JSON["parse"](fs["readFileSync"](_0x5e3498, _0x2d71df["NQESh"])) || [];
      } catch {
        _0x1652fc = [];
      }
      _0x1652fc["push"]({
        'id': _0x7b9b81['id'],
        'remote_jid': _0x7b9b81["remote_jid"] || '',
        'sender': _0x7b9b81["sender"] || '',
        'original_body': _0x7b9b81["original_body"] || '',
        'new_body': _0x7b9b81["new_body"] || '',
        'original_timestamp': _0x7b9b81["original_timestamp"] || _0x11d6c6,
        'edit_timestamp': _0x7b9b81["edit_timestamp"] || _0x11d6c6,
        'alert_sent': 0x0
      });
      if (_0x2d71df["AuaiM"](_0x1652fc["length"], MAX_JSON_EDITS)) _0x1652fc = _0x1652fc["slice"](-MAX_JSON_EDITS);
      return fs["writeFileSync"](_0x5e3498, JSON["stringify"](_0x1652fc, null, 2)), !![];
    }
  } catch (_0x11aee8) {
    return console["error"](_0x2d71df["fgSac"], _0x11aee8["message"]), ![];
  }
}
module["exports"] = {
  'store': store,
  'get': get,
  'remove': remove,
  'cleanup': cleanup,
  'logEdit': logEdit,
  'startCleanup': startCleanup,
  'stopCleanup': stopCleanup,
  'isSchedulerRunning': isSchedulerRunning,
  'TTL_MS': TTL_MS,
  'CLEANUP_INTERVAL': CLEANUP_INTERVAL
};
