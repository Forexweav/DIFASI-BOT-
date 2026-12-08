const path = require("path"),
  fs = require('fs'),
  {
    get
  } = require("./configContext"),
  dbInstances = new Map();
function getBaseDir() {
  const _0x1de81e = {
      'kZGpZ': function (_0x1103d9) {
        return _0x1103d9();
      }
    },
    _0x117107 = _0x1de81e["kZGpZ"](get);
  return _0x117107["baseDir"] || path["join"](__dirname, '..');
}
function initContactsDb(_0x585554) {
  const _0x434a53 = {
      'DpSZx': "src",
      'afmxy': "contacts.db",
      'ptlur': "contacts.json",
      'DIKwm': function (_0x583f90, _0x52a0d5) {
        return _0x583f90(_0x52a0d5);
      },
      'cRmfJ': "better-sqlite3",
      'AYmQw': "journal_mode = WAL",
      'SRvPm': "synchronous = NORMAL",
      'uUAqP': "sqlite",
      'fPSKn': "[ContactsDB] \uD83D\uDFE2 Ready: Using BetterSqlite3 \u2705",
      'DCHhm': "[ContactsDB] \uD83C\uDF43\uD83C\uDF43\uD83C\uDF43\uD83C\uDF43\uD83C\uDF43\uD83C\uDF43",
      'vaUki': "[ContactsDB] \u274C BetterSqlite3 compile failed \u2013 falling back to disk JSON \u2705",
      'aZYrJ': "[ContactsDB] \uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1\uD83D\uDCC1",
      'fuqcZ': "json",
      'MVIsn': function (_0x22aebe, _0x5d6c22) {
        return _0x22aebe(_0x5d6c22);
      }
    },
    _0x287878 = path["join"](_0x585554, _0x434a53["DpSZx"]);
  if (!fs["existsSync"](_0x287878)) fs["mkdirSync"](_0x287878, {
    'recursive': !![]
  });
  const _0x46dc7e = path["join"](_0x287878, _0x434a53["afmxy"]),
    _0x39ad08 = path["join"](_0x287878, _0x434a53["ptlur"]);
  let _0x570114 = null,
    _0x1aef72 = null;
  try {
    const _0x2fd9a9 = _0x434a53["DIKwm"](require, _0x434a53["cRmfJ"]);
    _0x1aef72 = new _0x2fd9a9(_0x46dc7e), _0x1aef72["pragma"](_0x434a53["AYmQw"]), _0x1aef72["pragma"](_0x434a53["SRvPm"]), _0x1aef72["exec"]("\n      CREATE TABLE IF NOT EXISTS contacts (\n        jid TEXT PRIMARY KEY,\n        name TEXT,\n        notify TEXT,\n        verified_name TEXT,\n        status TEXT,\n        is_business INTEGER DEFAULT 0,\n        last_updated INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_contacts_name ON contacts(notify);\n      CREATE INDEX IF NOT EXISTS idx_contacts_verified ON contacts(verified_name);\n    "), _0x570114 = _0x434a53["uUAqP"], console["log"](_0x434a53["fPSKn"]), console["log"](_0x434a53["DCHhm"]);
  } catch (_0x180a18) {
    console["log"](_0x434a53["vaUki"]), console["log"](_0x434a53["aZYrJ"]), _0x570114 = _0x434a53["fuqcZ"], _0x1aef72 = _0x434a53["MVIsn"](createJsonDb, _0x39ad08);
  }
  return _0x1aef72;
}
function getContactsDb() {
  const _0x48fc3b = {
      'fgzpE': function (_0x2156a3) {
        return _0x2156a3();
      },
      'FrNUG': function (_0x39baa6, _0x4ead87) {
        return _0x39baa6(_0x4ead87);
      }
    },
    _0x5e82ac = _0x48fc3b["fgzpE"](getBaseDir);
  return !dbInstances["has"](_0x5e82ac) && dbInstances["set"](_0x5e82ac, _0x48fc3b["FrNUG"](initContactsDb, _0x5e82ac)), dbInstances["get"](_0x5e82ac);
}
function createJsonDb(_0xdfcc20) {
  const _0x8b16c8 = {
    'mqkja': function (_0x4a6393, _0x388f4b) {
      return _0x4a6393 >= _0x388f4b;
    },
    'fcQbQ': function (_0x4f63f4) {
      return _0x4f63f4();
    },
    'gNpOb': function (_0x558201, _0x3c39be) {
      return _0x558201 + _0x3c39be;
    },
    'Edzbb': "Unsupported run() SQL: ",
    'ijXOj': "SELECT COUNT(*)",
    'vHSaT': "Unsupported get() SQL: ",
    'SXvir': function (_0x44f36c, ..._0x193c8e) {
      return _0x44f36c(..._0x193c8e);
    },
    'CKDid': "utf8"
  };
  let _0x216f14;
  try {
    fs["existsSync"](_0xdfcc20) ? _0x216f14 = JSON["parse"](fs["readFileSync"](_0xdfcc20, _0x8b16c8["CKDid"])) : _0x216f14 = {
      'contacts': []
    };
  } catch (_0x5195ed) {
    _0x216f14 = {
      'contacts': []
    };
  }
  function _0x51b59e() {
    try {
      fs["writeFileSync"](_0xdfcc20, JSON["stringify"](_0x216f14, null, 2));
    } catch (_0x2da812) {}
  }
  class _0x307150 {
    constructor(_0x465644) {
      this["sql"] = _0x465644["trim"]();
    }
    ["run"](..._0x87e5b9) {
      const _0x5b6750 = this["sql"]["match"](/INSERT\s+INTO\s+contacts\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i);
      if (_0x5b6750) {
        const _0x303dd3 = _0x5b6750[1]["split"](',')["map"](_0x3b4fac => _0x3b4fac["trim"]()),
          _0x26aaae = _0x87e5b9["map"](_0xdc9277 => _0xdc9277),
          _0x3518e7 = {};
        _0x303dd3["forEach"]((_0x105d30, _0x2a0be7) => {
          _0x3518e7[_0x105d30] = _0x26aaae[_0x2a0be7];
        });
        const _0x1d4563 = _0x3518e7["jid"],
          _0x37430a = _0x216f14["contacts"]["findIndex"](_0x528a61 => _0x528a61["jid"] === _0x1d4563);
        return _0x8b16c8["mqkja"](_0x37430a, 0) ? _0x216f14["contacts"][_0x37430a] = {
          ..._0x216f14["contacts"][_0x37430a],
          ..._0x3518e7
        } : _0x216f14["contacts"]["push"](_0x3518e7), _0x8b16c8["fcQbQ"](_0x51b59e), {
          'changes': 0x1
        };
      }
      throw new Error(_0x8b16c8["gNpOb"](_0x8b16c8["Edzbb"], this["sql"]));
    }
    ["get"](..._0x211395) {
      if (this["sql"]["startsWith"](_0x8b16c8["ijXOj"])) return {
        'count': _0x216f14["contacts"]["length"]
      };
      const _0x36d102 = this["sql"]["match"](/SELECT\s+\*\s+FROM\s+contacts\s+WHERE\s+(.+)/i);
      if (_0x36d102) {
        const _0x5eaaba = _0x36d102[1]["trim"](),
          _0x5d4f90 = _0x5eaaba["match"](/jid\s*=\s*\?/);
        if (_0x5d4f90) {
          const _0x192a5c = _0x211395[0];
          return _0x216f14["contacts"]["find"](_0x52cb30 => _0x52cb30["jid"] === _0x192a5c) || null;
        }
      }
      throw new Error(_0x8b16c8["gNpOb"](_0x8b16c8["vHSaT"], this["sql"]));
    }
    ["all"]() {
      return [];
    }
  }
  return {
    'prepare': _0x8ab744 => new _0x307150(_0x8ab744),
    'exec': () => {},
    'pragma': () => {},
    'transaction': _0x5ec8c6 => {
      const _0x5cb0f4 = {
        'BozTu': function (_0x5eecba, ..._0x403f88) {
          return _0x8b16c8["SXvir"](_0x5eecba, ..._0x403f88);
        },
        'oMLIf': function (_0x56cba9) {
          return _0x8b16c8["fcQbQ"](_0x56cba9);
        }
      };
      return (..._0x5b94d1) => {
        _0x5cb0f4["BozTu"](_0x5ec8c6, ..._0x5b94d1), _0x5cb0f4["oMLIf"](_0x51b59e);
      };
    }
  };
}
const upsertContact = _0x393a79 => {
    const _0x761fab = {
        'DGIdw': function (_0x5a1398) {
          return _0x5a1398();
        },
        'SzyZk': function (_0x3c8a41, _0x224059) {
          return _0x3c8a41 / _0x224059;
        }
      },
      _0x2054d3 = _0x761fab["DGIdw"](getContactsDb),
      _0x39866f = _0x2054d3["prepare"]("\n    INSERT INTO contacts (jid, name, notify, verified_name, status, is_business, last_updated)\n    VALUES (?, ?, ?, ?, ?, ?, ?)\n    ON CONFLICT(jid) DO UPDATE SET\n      name = excluded.name,\n      notify = excluded.notify,\n      verified_name = excluded.verified_name,\n      status = excluded.status,\n      is_business = excluded.is_business,\n      last_updated = excluded.last_updated\n  ");
    _0x39866f["run"](_0x393a79['id'], _0x393a79["name"] || null, _0x393a79["notify"] || null, _0x393a79["verifiedName"] || null, _0x393a79["status"] || null, _0x393a79["isBusiness"] ? 1 : 0, Math["floor"](_0x761fab["SzyZk"](Date["now"](), 1000)));
  },
  bulkUpsertContacts = _0xf98c4c => {
    const _0x38f57a = {
        'ZvmpN': function (_0x2a3bf5, _0x1fefea) {
          return _0x2a3bf5 / _0x1fefea;
        },
        'abQYc': function (_0xbcdb0f) {
          return _0xbcdb0f();
        },
        'AvWZG': function (_0x1bc263, _0x59494d) {
          return _0x1bc263 === _0x59494d;
        },
        'acLuL': "function",
        'oBzLy': function (_0xf2a8d7, _0x40f712) {
          return _0xf2a8d7(_0x40f712);
        }
      },
      _0x4b1cc1 = _0x38f57a["abQYc"](getContactsDb);
    if (_0x38f57a["AvWZG"](typeof _0x4b1cc1["transaction"], _0x38f57a["acLuL"])) {
      const _0x56e148 = _0x4b1cc1["prepare"]("\n      INSERT INTO contacts (jid, name, notify, verified_name, status, is_business, last_updated)\n      VALUES (?, ?, ?, ?, ?, ?, ?)\n      ON CONFLICT(jid) DO UPDATE SET\n        name = excluded.name,\n        notify = excluded.notify,\n        verified_name = excluded.verified_name,\n        status = excluded.status,\n        is_business = excluded.is_business,\n        last_updated = excluded.last_updated\n    "),
        _0x186936 = _0x4b1cc1["transaction"](_0x4e5141 => {
          for (const _0x4f6db0 of _0x4e5141) {
            _0x56e148["run"](_0x4f6db0['id'], _0x4f6db0["name"] || null, _0x4f6db0["notify"] || null, _0x4f6db0["verifiedName"] || null, _0x4f6db0["status"] || null, _0x4f6db0["isBusiness"] ? 1 : 0, Math["floor"](_0x38f57a["ZvmpN"](Date["now"](), 1000)));
          }
        });
      _0x38f57a["oBzLy"](_0x186936, _0xf98c4c);
    } else for (const _0x2003f6 of _0xf98c4c) {
      _0x38f57a["oBzLy"](upsertContact, _0x2003f6);
    }
    return _0xf98c4c["length"];
  },
  countContacts = () => {
    const _0x2d5725 = {
        'gDxwm': function (_0x1388e5) {
          return _0x1388e5();
        },
        'wWmVj': "SELECT COUNT(*) as count FROM contacts"
      },
      _0x1bede7 = _0x2d5725["gDxwm"](getContactsDb),
      _0xbef912 = _0x1bede7["prepare"](_0x2d5725["wWmVj"])["get"]();
    return _0xbef912["count"];
  },
  getContact = _0x5a4917 => {
    const _0x7b7129 = {
        'sPivq': function (_0x22df6b) {
          return _0x22df6b();
        },
        'lNxGv': "SELECT * FROM contacts WHERE jid = ?"
      },
      _0x5652ba = _0x7b7129["sPivq"](getContactsDb);
    return _0x5652ba["prepare"](_0x7b7129["lNxGv"])["get"](_0x5a4917) || null;
  },
  getAllContacts = () => {
    const _0x456b04 = {
        'aKiTP': function (_0xa04315) {
          return _0xa04315();
        },
        'RWDFR': "SELECT jid FROM contacts",
        'enioL': function (_0x29e770) {
          return _0x29e770();
        },
        'RMHMY': "src",
        'DjBPv': "contacts.json",
        'TKzpO': "utf8"
      },
      _0x1e43c1 = _0x456b04["aKiTP"](getContactsDb);
    try {
      const _0x4afc0b = _0x1e43c1["prepare"](_0x456b04["RWDFR"])["all"]();
      if (_0x4afc0b && _0x4afc0b["length"]) return _0x4afc0b;
    } catch (_0x3ad3d7) {}
    try {
      const _0x5c399a = path["join"](_0x456b04["enioL"](getBaseDir), _0x456b04["RMHMY"]),
        _0x4f33a1 = path["join"](_0x5c399a, _0x456b04["DjBPv"]);
      if (fs["existsSync"](_0x4f33a1)) {
        const _0x40cbdc = JSON["parse"](fs["readFileSync"](_0x4f33a1, _0x456b04["TKzpO"])),
          _0x43000b = Array["isArray"](_0x40cbdc) ? _0x40cbdc : Array["isArray"](_0x40cbdc["contacts"]) ? _0x40cbdc["contacts"] : [];
        return _0x43000b["map"](_0x1f6c11 => ({
          'jid': _0x1f6c11["jid"]
        }))["filter"](_0x500fcf => _0x500fcf["jid"]);
      }
    } catch (_0x3de2e5) {}
    return [];
  };
module["exports"] = {
  'getContactsDb': getContactsDb,
  'upsertContact': upsertContact,
  'bulkUpsertContacts': bulkUpsertContacts,
  'countContacts': countContacts,
  'getContact': getContact,
  'getAllContacts': getAllContacts
};
