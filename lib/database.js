const path = require("path"),
  fs = require('fs'),
  {
    get
  } = require("./configContext"),
  dbInstances = new Map();
function getBaseDir() {
  const _0x6208c8 = {
      'aaNmv': function (_0xa27bb) {
        return _0xa27bb();
      }
    },
    _0x2dc205 = _0x6208c8["aaNmv"](get);
  return _0x2dc205["baseDir"] || path["join"](__dirname, '..');
}
function initDbForBaseDir(_0x1d1883) {
  const _0x1f329e = {
      'MrsbT': "src",
      'kKXLt': "vanguard.db",
      'RJVQo': "vanguard.json",
      'gkDEU': function (_0xbe9f01, _0xf7ee49) {
        return _0xbe9f01(_0xf7ee49);
      },
      'dxXFh': "better-sqlite3",
      'CIFrF': "journal_mode = WAL",
      'qowFi': "synchronous = NORMAL",
      'wmUCf': "cache_size = -16000",
      'PRQwb': "sqlite",
      'mDtHv': "[Database] \uD83D\uDFE2 Ready: Using BetterSqlite3 \u2705",
      'SubXW': "[Database] \uD83C\uDF43\uD83C\uDF43\uD83C\uDF43\uD83C\uDF43\uD83C\uDF43\uD83C\uDF43",
      'mPDYc': "[Database] \u274C BetterSqlite3 compile failed \u2013 falling back to disk JSON \u2705",
      'paWdG': "[Database] \uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1",
      'YWzJs': "json"
    },
    _0x548dee = path["join"](_0x1d1883, _0x1f329e["MrsbT"]);
  if (!fs["existsSync"](_0x548dee)) fs["mkdirSync"](_0x548dee, {
    'recursive': !![]
  });
  const _0x4d7965 = path["join"](_0x548dee, _0x1f329e["kKXLt"]),
    _0x333073 = path["join"](_0x548dee, _0x1f329e["RJVQo"]);
  let _0x4b4c53 = null,
    _0xf5fac0 = null;
  try {
    const _0x4ebe19 = _0x1f329e["gkDEU"](require, _0x1f329e["dxXFh"]);
    _0xf5fac0 = new _0x4ebe19(_0x4d7965), _0xf5fac0["pragma"](_0x1f329e["CIFrF"]), _0xf5fac0["pragma"](_0x1f329e["qowFi"]), _0xf5fac0["pragma"](_0x1f329e["wmUCf"]), _0xf5fac0["exec"]("\n      CREATE TABLE IF NOT EXISTS messages (\n        id TEXT PRIMARY KEY,\n        remote_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        push_name TEXT,\n        body TEXT,\n        media_type TEXT,\n        media_path TEXT,\n        caption TEXT,\n        mimetype TEXT,\n        file_name TEXT,\n        ptt INTEGER DEFAULT 0,\n        from_me INTEGER DEFAULT 0,\n        saved_at INTEGER NOT NULL,\n        timestamp INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_messages_jid ON messages(remote_jid);\n      CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender);\n      CREATE INDEX IF NOT EXISTS idx_messages_saved_at ON messages(saved_at);\n\n      CREATE TABLE IF NOT EXISTS view_once (\n        id TEXT PRIMARY KEY,\n        remote_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        push_name TEXT,\n        media_type TEXT,\n        media_path TEXT,\n        mimetype TEXT,\n        file_name TEXT,\n        ptt INTEGER DEFAULT 0,\n        saved_at INTEGER NOT NULL,\n        timestamp INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_view_once_jid ON view_once(remote_jid);\n\n      CREATE TABLE IF NOT EXISTS message_edits (\n        id TEXT PRIMARY KEY,\n        remote_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        original_body TEXT NOT NULL,\n        new_body TEXT NOT NULL,\n        original_timestamp INTEGER,\n        edit_timestamp INTEGER NOT NULL,\n        alert_sent INTEGER DEFAULT 0\n      );\n      CREATE INDEX IF NOT EXISTS idx_edits_jid ON message_edits(remote_jid);\n\n      CREATE TABLE IF NOT EXISTS chat_memory (\n        id TEXT PRIMARY KEY,\n        chat_jid TEXT NOT NULL,\n        user_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        message TEXT NOT NULL,\n        timestamp INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_chat_memory ON chat_memory(chat_jid, user_jid);\n    "), _0x4b4c53 = _0x1f329e["PRQwb"], console["log"](_0x1f329e["mDtHv"]), console["log"](_0x1f329e["SubXW"]);
  } catch (_0x1862dc) {
    console["log"](_0x1f329e["mPDYc"]), console["log"](_0x1f329e["paWdG"]), _0x4b4c53 = _0x1f329e["YWzJs"], _0xf5fac0 = _0x1f329e["gkDEU"](createJsonDb, _0x333073);
  }
  return {
    'db': _0xf5fac0,
    'engine': _0x4b4c53
  };
}
function getDbInstance() {
  const _0x3a59b5 = {
      'JxQsS': function (_0x1a107e) {
        return _0x1a107e();
      },
      'WrMUr': function (_0x18eae5, _0x8c9815) {
        return _0x18eae5(_0x8c9815);
      }
    },
    _0x59c851 = _0x3a59b5["JxQsS"](getBaseDir);
  return !dbInstances["has"](_0x59c851) && dbInstances["set"](_0x59c851, _0x3a59b5["WrMUr"](initDbForBaseDir, _0x59c851)), dbInstances["get"](_0x59c851);
}
function getDb() {
  const _0x1e4088 = {
    'EazTt': function (_0x152f10) {
      return _0x152f10();
    }
  };
  return _0x1e4088["EazTt"](getDbInstance)['db'];
}
function getEngine() {
  const _0x557853 = {
    'YMKSP': function (_0x27e166) {
      return _0x27e166();
    }
  };
  return _0x557853["YMKSP"](getDbInstance)["engine"];
}
function createJsonDb(_0x3667d6) {
  const _0x532be2 = {
      'hlpkQ': function (_0x5a18ee, _0x127c78) {
        return _0x5a18ee >= _0x127c78;
      },
      'WXQAN': function (_0x20993d) {
        return _0x20993d();
      },
      'tuUbW': function (_0x320464, _0x5ab6d2) {
        return _0x320464 - _0x5ab6d2;
      },
      'GjKEa': function (_0x49b0bb, _0x28b38e) {
        return _0x49b0bb + _0x28b38e;
      },
      'zFgiZ': "Unsupported run() SQL: ",
      'HMaQs': "SELECT COUNT(*)",
      'OVDIw': function (_0x2478e1, _0x4625e4) {
        return _0x2478e1 + _0x4625e4;
      },
      'mqeml': "Unsupported get() SQL: ",
      'qBMMS': function (_0x11f6c3, _0x448f72) {
        return _0x11f6c3 === _0x448f72;
      },
      'SQrWq': function (_0x1a96a9, _0x5e3e7d) {
        return _0x1a96a9 == _0x5e3e7d;
      },
      'iRpAU': function (_0x44ab56, _0x4cf7cb) {
        return _0x44ab56 === _0x4cf7cb;
      },
      'hbCzf': function (_0x398bc7, _0x40a449) {
        return _0x398bc7 < _0x40a449;
      },
      'rRkyX': function (_0x3369a4, _0x1c1563) {
        return _0x3369a4 + _0x1c1563;
      },
      'albAg': "Unsupported all() SQL: ",
      'Nuvsw': "DESC",
      'gAHAD': function (_0x3fea93, _0x5782a4) {
        return _0x3fea93(_0x5782a4);
      },
      'GFBam': "messages",
      'cLCkN': "view_once",
      'nRMfR': "message_edits",
      'OMWzv': "chat_memory",
      'wSXXO': "utf8"
    },
    _0x4dad12 = [_0x532be2["GFBam"], _0x532be2["cLCkN"], _0x532be2["nRMfR"], _0x532be2["OMWzv"]];
  let _0x3ceb57;
  try {
    fs["existsSync"](_0x3667d6) ? _0x3ceb57 = JSON["parse"](fs["readFileSync"](_0x3667d6, _0x532be2["wSXXO"])) : _0x3ceb57 = {};
  } catch (_0x5e1943) {
    _0x3ceb57 = {};
  }
  for (const _0x57ba81 of _0x4dad12) {
    if (!Array["isArray"](_0x3ceb57[_0x57ba81])) _0x3ceb57[_0x57ba81] = [];
  }
  function _0x46e942() {
    try {
      fs["writeFileSync"](_0x3667d6, JSON["stringify"](_0x3ceb57, null, 2));
    } catch (_0x4915d0) {}
  }
  class _0x48c158 {
    constructor(_0x5c279a) {
      this["sql"] = _0x5c279a["trim"]();
    }
    ["run"](..._0x57abdd) {
      const _0x2f597a = this["sql"]["match"](/INSERT\s+OR\s+REPLACE\s+INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i);
      if (_0x2f597a) {
        const _0x3e7bda = _0x2f597a[1],
          _0x2a284a = _0x2f597a[2]["split"](',')["map"](_0x584dd8 => _0x584dd8["trim"]()),
          _0x278343 = _0x57abdd["map"](_0x46074e => typeof _0x46074e === "string" ? _0x46074e : _0x46074e),
          _0x5c1e65 = {};
        _0x2a284a["forEach"]((_0x5d1653, _0x163f56) => {
          _0x5c1e65[_0x5d1653] = _0x278343[_0x163f56];
        });
        if (!_0x3ceb57[_0x3e7bda]) _0x3ceb57[_0x3e7bda] = [];
        const _0x5e99b2 = _0x3ceb57[_0x3e7bda]["findIndex"](_0x1450d0 => _0x1450d0['id'] === _0x5c1e65['id']);
        if (_0x532be2["hlpkQ"](_0x5e99b2, 0)) _0x3ceb57[_0x3e7bda][_0x5e99b2] = _0x5c1e65;else _0x3ceb57[_0x3e7bda]["push"](_0x5c1e65);
        return _0x532be2["WXQAN"](_0x46e942), {
          'changes': 0x1
        };
      }
      const _0x403590 = this["sql"]["match"](/DELETE\s+FROM\s+(\w+)\s+WHERE\s+id\s*=\s*\?/i);
      if (_0x403590) {
        const _0x70300d = _0x403590[1],
          _0x3b69fa = _0x57abdd[0];
        if (!_0x3ceb57[_0x70300d]) return {
          'changes': 0x0
        };
        const _0x20d7fb = _0x3ceb57[_0x70300d]["length"];
        return _0x3ceb57[_0x70300d] = _0x3ceb57[_0x70300d]["filter"](_0x59b3da => _0x59b3da['id'] != _0x3b69fa), _0x532be2["WXQAN"](_0x46e942), {
          'changes': _0x532be2["tuUbW"](_0x20d7fb, _0x3ceb57[_0x70300d]["length"])
        };
      }
      const _0x42f269 = this["sql"]["match"](/DELETE\s+FROM\s+(\w+)\s+WHERE\s+(.+)/i);
      if (_0x42f269) {
        const _0x133b09 = _0x42f269[1],
          _0x2850c4 = _0x42f269[2]["replace"](/\s+/g, '\x20')["trim"](),
          _0x484191 = _0x2850c4["match"](/^(\w+)\s*<\s*\?$/);
        if (_0x484191) {
          const _0x4ab135 = _0x484191[1],
            _0x25af19 = _0x57abdd[0];
          if (!_0x3ceb57[_0x133b09]) _0x3ceb57[_0x133b09] = [];
          const _0x412675 = _0x3ceb57[_0x133b09]["length"];
          return _0x3ceb57[_0x133b09] = _0x3ceb57[_0x133b09]["filter"](_0x5763d1 => _0x5763d1[_0x4ab135] >= _0x25af19), _0x532be2["WXQAN"](_0x46e942), {
            'changes': _0x532be2["tuUbW"](_0x412675, _0x3ceb57[_0x133b09]["length"])
          };
        }
      }
      throw new Error(_0x532be2["GjKEa"](_0x532be2["zFgiZ"], this["sql"]));
    }
    ["get"](..._0x1e2d84) {
      const _0x3f593e = this["sql"]["match"](/SELECT\s+\*\s+FROM\s+(\w+)\s+WHERE\s+(.+)/i);
      if (_0x3f593e) {
        const _0xead1cf = _0x3f593e[1],
          _0x575f09 = _0x3f593e[2]["replace"](/\s+/g, '\x20')["trim"]();
        if (!_0x3ceb57[_0xead1cf]) return null;
        const _0x3bbebb = _0x575f09["match"](/^id\s*=\s*\?$/);
        if (_0x3bbebb) {
          const _0x3a4b11 = _0x1e2d84[0];
          return _0x3ceb57[_0xead1cf]["find"](_0x149e62 => _0x149e62['id'] === _0x3a4b11) || null;
        }
      }
      if (this["sql"]["startsWith"](_0x532be2["HMaQs"])) {
        const _0x1f9d23 = this["sql"]["match"](/FROM\s+(\w+)/i);
        if (_0x1f9d23) {
          const _0x395027 = _0x1f9d23[1];
          return {
            'count': (_0x3ceb57[_0x395027] || [])["length"]
          };
        }
      }
      throw new Error(_0x532be2["OVDIw"](_0x532be2["mqeml"], this["sql"]));
    }
    ["all"](..._0x5555a4) {
      const _0x5d7215 = {
          'VtVeX': function (_0x13029a, _0x53dcb8) {
            return _0x532be2["qBMMS"](_0x13029a, _0x53dcb8);
          },
          'csPRo': function (_0x1fc2e6, _0x3db1b5) {
            return _0x532be2["SQrWq"](_0x1fc2e6, _0x3db1b5);
          },
          'fkuCP': function (_0x442ccb, _0x51fb70) {
            return _0x532be2["iRpAU"](_0x442ccb, _0x51fb70);
          },
          'dvAPH': function (_0x437d57, _0x3519ee) {
            return _0x532be2["hbCzf"](_0x437d57, _0x3519ee);
          }
        },
        _0x32c7c4 = this["sql"]["match"](/SELECT\s+(.+)\s+FROM\s+(\w+)\s*(WHERE\s+(.+?)\s*)?(ORDER\s+BY\s+(.+))?\s*(LIMIT\s+(\d+))?\s*$/i);
      if (!_0x32c7c4) throw new Error(_0x532be2["rRkyX"](_0x532be2["albAg"], this["sql"]));
      const _0x38c075 = _0x532be2["iRpAU"](_0x32c7c4[1], '*') ? null : _0x32c7c4[1]["split"](',')["map"](_0xfb4fa7 => _0xfb4fa7["trim"]()),
        _0x5d7681 = _0x32c7c4[2];
      if (!_0x3ceb57[_0x5d7681]) _0x3ceb57[_0x5d7681] = [];
      let _0x54b843 = _0x3ceb57[_0x5d7681]["slice"]();
      const _0x519abd = _0x32c7c4[4] ? _0x32c7c4[4]["trim"]() : null;
      if (_0x519abd) {
        const _0x1ec1a3 = _0x519abd["split"](/\s+AND\s+/i)["map"](_0xac139e => _0xac139e["trim"]());
        _0x54b843 = _0x54b843["filter"](_0x6f9ebe => {
          const _0x336338 = {
            'WWzwF': function (_0x102faa, _0x6f94fa) {
              return _0x5d7215["VtVeX"](_0x102faa, _0x6f94fa);
            },
            'YBeKB': function (_0x355747, _0x3e0ac0) {
              return _0x5d7215["csPRo"](_0x355747, _0x3e0ac0);
            },
            'UqTBZ': function (_0x109f4d, _0x48e9b6) {
              return _0x5d7215["fkuCP"](_0x109f4d, _0x48e9b6);
            },
            'OtxdQ': function (_0x5c94b7, _0x33f0d9) {
              return _0x5d7215["dvAPH"](_0x5c94b7, _0x33f0d9);
            }
          };
          return _0x1ec1a3["every"](_0x4d2bb5 => {
            const _0x3c5697 = _0x4d2bb5["split"](/\s+/);
            if (_0x336338["WWzwF"](_0x3c5697["length"], 3) && _0x336338["WWzwF"](_0x3c5697[1], '=')) {
              const _0x80c69b = _0x3c5697[0],
                _0x11c681 = _0x3c5697[2]["startsWith"]('?') ? _0x5555a4["shift"]() : _0x3c5697[2]["replace"](/'/g, '');
              return _0x336338["YBeKB"](_0x6f9ebe[_0x80c69b], _0x11c681);
            }
            if (_0x336338["WWzwF"](_0x3c5697["length"], 3) && _0x336338["UqTBZ"](_0x3c5697[1], '<')) {
              const _0x448c11 = _0x3c5697[0],
                _0x29f328 = _0x3c5697[2]["startsWith"]('?') ? _0x5555a4["shift"]() : _0x3c5697[2];
              return _0x336338["OtxdQ"](_0x6f9ebe[_0x448c11], _0x29f328);
            }
            return !![];
          });
        });
      }
      const _0xd5c9ab = _0x32c7c4[6] ? _0x32c7c4[6]["trim"]() : null;
      if (_0xd5c9ab) {
        const [_0x44f2bc, _0x34334e] = _0xd5c9ab["split"](/\s+/),
          _0x5cbfa3 = _0x532be2["qBMMS"](_0x34334e?.["toUpperCase"](), _0x532be2["Nuvsw"]) ? -1 : 1;
        _0x54b843["sort"]((_0x438695, _0x1834e8) => _0x438695[_0x44f2bc] < _0x1834e8[_0x44f2bc] ? -_0x5cbfa3 : _0x438695[_0x44f2bc] > _0x1834e8[_0x44f2bc] ? _0x5cbfa3 : 0);
      }
      const _0x41bc6e = _0x32c7c4[8] ? _0x532be2["gAHAD"](parseInt, _0x32c7c4[8]) : null;
      if (_0x41bc6e) _0x54b843 = _0x54b843["slice"](0, _0x41bc6e);
      if (_0x38c075) return _0x54b843["map"](_0x5b5115 => {
        const _0x16924a = {};
        return _0x38c075["forEach"](_0x149772 => _0x16924a[_0x149772] = _0x5b5115[_0x149772]), _0x16924a;
      });
      return _0x54b843;
    }
  }
  return {
    'prepare': _0x53c800 => new _0x48c158(_0x53c800),
    'exec': () => {},
    'pragma': () => {}
  };
}
module["exports"] = {
  'getDb': getDb,
  'getEngine': getEngine,
  get 'engine'() {
    const _0x4e5349 = {
      'MZzLo': function (_0x3b6136) {
        return _0x3b6136();
      }
    };
    return _0x4e5349["MZzLo"](getEngine);
  }
};
