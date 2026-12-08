const {
    createClient
  } = require("@libsql/client"),
  config = require("../config"),
  defaults = require("../defaults"),
  TURSO_DB_URL = process.env["TURSO_URL"] || "",
  TURSO_AUTH_TOKEN = "" + "" + (process.env["TURSO_TOKEN"] || "") + "";
let db;
function getDB() {
  const _0x34f7f3 = {
    'wnMxp': function (_0x3dde5a, _0xabe919) {
      return _0x3dde5a(_0xabe919);
    }
  };
  if (!db) db = _0x34f7f3["wnMxp"](createClient, {
    'url': TURSO_DB_URL,
    'authToken': TURSO_AUTH_TOKEN
  });
  return db;
}
function getStartingBalance() {
  const _0x53695d = {
      'ivuyI': function (_0x27baa0, _0x424a2c) {
        return _0x27baa0(_0x424a2c);
      },
      'RmPRz': "./configContext"
    },
    _0x3da219 = _0x53695d["ivuyI"](require, _0x53695d["RmPRz"])["get"](),
    _0x50d50c = _0x3da219?.["config"] || config;
  return _0x50d50c["startingBalance"] ?? (defaults["startingBalance"] || 1000);
}
function getUserLid(_0x4560f9) {
  const _0x44b64f = {
    'lKOYV': function (_0x56d049, _0x36815b) {
      return _0x56d049 === _0x36815b;
    },
    'bGEez': "string"
  };
  if (!_0x4560f9) return null;
  if (_0x44b64f["lKOYV"](typeof _0x4560f9, _0x44b64f["bGEez"])) return _0x4560f9["replace"](/:[0-9]+@/, '@');
  const _0x374f57 = _0x4560f9["msg"] || _0x4560f9["message"] || _0x4560f9,
    _0x251f74 = _0x374f57["key"] || {},
    _0x522ceb = _0x251f74["remoteJid"] || _0x251f74["participant"] || _0x251f74["participantLid"] || _0x374f57["sender"] || _0x374f57["senderLid"];
  return _0x522ceb ? _0x522ceb["replace"](/:[0-9]+@/, '@') : null;
}
let initialized = ![];
async function init() {
  const _0x2781ef = {
    'yOZvi': function (_0x3c1429) {
      return _0x3c1429();
    },
    'fZsVH': "lastWeekly",
    'WfTOy': "lastMonthly"
  };
  if (initialized) return;
  const _0x4ea9d1 = _0x2781ef["yOZvi"](getDB);
  await _0x4ea9d1["execute"]("\n    CREATE TABLE IF NOT EXISTS economy (\n      lid TEXT PRIMARY KEY,\n      balance INTEGER NOT NULL DEFAULT 0,\n      lastDaily TEXT,\n      lastWork TEXT,\n      lastRob TEXT,\n      lastWeekly TEXT,\n      lastMonthly TEXT\n    )\n  ");
  const _0x10c4cd = [_0x2781ef["fZsVH"], _0x2781ef["WfTOy"]];
  for (const _0x949e2b of _0x10c4cd) {
    try {
      await _0x4ea9d1["execute"]("ALTER TABLE economy ADD COLUMN " + _0x949e2b + " TEXT");
    } catch (_0x128f9f) {}
  }
  initialized = !![];
}
async function getBalance(_0x3ed72b) {
  const _0x185995 = {
      'lwCMJ': function (_0x21857d, _0x538683) {
        return _0x21857d === _0x538683;
      },
      'itezR': "string",
      'xCngD': function (_0x5c41c6, _0x514860) {
        return _0x5c41c6(_0x514860);
      },
      'HAmuN': "No LID found",
      'fzKWb': function (_0xa50ac0) {
        return _0xa50ac0();
      },
      'madtX': "SELECT * FROM economy WHERE lid = ?",
      'pkDSH': function (_0x2ee5e9, _0x14def5) {
        return _0x2ee5e9 > _0x14def5;
      },
      'ptOJx': function (_0x22aa4c) {
        return _0x22aa4c();
      },
      'IpNnK': "INSERT INTO economy (lid, balance) VALUES (?, ?)"
    },
    _0x16edc7 = _0x185995["lwCMJ"](typeof _0x3ed72b, _0x185995["itezR"]) ? _0x3ed72b : _0x185995["xCngD"](getUserLid, _0x3ed72b);
  if (!_0x16edc7) throw new Error(_0x185995["HAmuN"]);
  await _0x185995["fzKWb"](init);
  const _0x21955a = _0x185995["fzKWb"](getDB),
    _0x1e1853 = await _0x21955a["execute"]({
      'sql': _0x185995["madtX"],
      'args': [_0x16edc7]
    });
  if (_0x185995["pkDSH"](_0x1e1853["rows"]["length"], 0)) return _0x1e1853["rows"][0];
  const _0x5e1725 = _0x185995["ptOJx"](getStartingBalance);
  return await _0x21955a["execute"]({
    'sql': _0x185995["IpNnK"],
    'args': [_0x16edc7, _0x5e1725]
  }), {
    'lid': _0x16edc7,
    'balance': _0x5e1725,
    'lastDaily': null,
    'lastWork': null,
    'lastRob': null,
    'lastWeekly': null,
    'lastMonthly': null
  };
}
async function setBalance(_0x50a3a8, _0x3769f4) {
  const _0x2756dd = {
      'zPwns': function (_0x103e7a, _0x41563c) {
        return _0x103e7a === _0x41563c;
      },
      'TYKVb': "string",
      'ESTEx': function (_0x1cee61, _0x46b130) {
        return _0x1cee61(_0x46b130);
      },
      'wiuvq': "No LID found",
      'LYaWu': function (_0x43082c) {
        return _0x43082c();
      }
    },
    _0x4b9d59 = _0x2756dd["zPwns"](typeof _0x50a3a8, _0x2756dd["TYKVb"]) ? _0x50a3a8 : _0x2756dd["ESTEx"](getUserLid, _0x50a3a8);
  if (!_0x4b9d59) throw new Error(_0x2756dd["wiuvq"]);
  await _0x2756dd["LYaWu"](init);
  const _0x8f075f = _0x2756dd["LYaWu"](getDB);
  await _0x8f075f["execute"]({
    'sql': "INSERT INTO economy (lid, balance) VALUES (?, ?)\n          ON CONFLICT(lid) DO UPDATE SET balance = excluded.balance",
    'args': [_0x4b9d59, _0x3769f4]
  });
}
async function addBalance(_0x4171b0, _0x3f22ef) {
  const _0x49df52 = {
      'iYIUv': function (_0x585825, _0x4089c7) {
        return _0x585825 === _0x4089c7;
      },
      'wkjLx': "string",
      'lvHAO': function (_0x410aa2, _0x31bd5e) {
        return _0x410aa2(_0x31bd5e);
      },
      'ewtEm': "No LID found",
      'onDsV': function (_0x3dd7c1, _0x453ebc) {
        return _0x3dd7c1(_0x453ebc);
      },
      'oTQmy': function (_0x18ff62) {
        return _0x18ff62();
      },
      'wKhaP': "UPDATE economy SET balance = balance + ? WHERE lid = ?"
    },
    _0x5cd386 = _0x49df52["iYIUv"](typeof _0x4171b0, _0x49df52["wkjLx"]) ? _0x4171b0 : _0x49df52["lvHAO"](getUserLid, _0x4171b0);
  if (!_0x5cd386) throw new Error(_0x49df52["ewtEm"]);
  await _0x49df52["onDsV"](getBalance, _0x5cd386);
  const _0x3417a7 = _0x49df52["oTQmy"](getDB);
  await _0x3417a7["execute"]({
    'sql': _0x49df52["wKhaP"],
    'args': [_0x3f22ef, _0x5cd386]
  });
}
async function transfer(_0x165ab9, _0x4be7fc, _0x123d71) {
  const _0x18ba98 = {
      'japYh': function (_0x49056b, _0x4d97ff) {
        return _0x49056b === _0x4d97ff;
      },
      'MGvol': "string",
      'bXSaG': function (_0x5b5445, _0x44ba51) {
        return _0x5b5445(_0x44ba51);
      },
      'KhpBU': function (_0x312713, _0x29d139) {
        return _0x312713 === _0x29d139;
      },
      'vLafs': function (_0x18ed60, _0x343639) {
        return _0x18ed60 || _0x343639;
      },
      'IhqSr': function (_0x574442, _0x36785) {
        return _0x574442(_0x36785);
      },
      'QwFZB': function (_0x5d503a, _0x2db744) {
        return _0x5d503a < _0x2db744;
      },
      'UoMVf': function (_0x2ca1de, _0x836263, _0x39cbf7) {
        return _0x2ca1de(_0x836263, _0x39cbf7);
      },
      'lXqkM': function (_0x14db45, _0x3dbcf9, _0x5b52c4) {
        return _0x14db45(_0x3dbcf9, _0x5b52c4);
      }
    },
    _0x535b30 = _0x18ba98["japYh"](typeof _0x165ab9, _0x18ba98["MGvol"]) ? _0x165ab9 : _0x18ba98["bXSaG"](getUserLid, _0x165ab9),
    _0x56d57d = _0x18ba98["KhpBU"](typeof _0x4be7fc, _0x18ba98["MGvol"]) ? _0x4be7fc : _0x18ba98["bXSaG"](getUserLid, _0x4be7fc);
  if (_0x18ba98["vLafs"](!_0x535b30, !_0x56d57d) || _0x18ba98["japYh"](_0x535b30, _0x56d57d)) return ![];
  const _0x1f8c1 = await _0x18ba98["IhqSr"](getBalance, _0x535b30);
  if (_0x18ba98["QwFZB"](_0x1f8c1["balance"], _0x123d71)) return ![];
  return await _0x18ba98["UoMVf"](addBalance, _0x535b30, -_0x123d71), await _0x18ba98["lXqkM"](addBalance, _0x56d57d, _0x123d71), !![];
}
async function getTopUsers(_0x534b8b = 100) {
  const _0x2ef358 = {
    'gLMTN': function (_0x3226f0) {
      return _0x3226f0();
    },
    'pvVWZ': function (_0x3a4c1b) {
      return _0x3a4c1b();
    },
    'PJfgV': "SELECT lid, balance FROM economy ORDER BY balance DESC LIMIT ?"
  };
  await _0x2ef358["gLMTN"](init);
  const _0x246f29 = _0x2ef358["pvVWZ"](getDB),
    _0x1c2133 = await _0x246f29["execute"]({
      'sql': _0x2ef358["PJfgV"],
      'args': [_0x534b8b]
    });
  return _0x1c2133["rows"];
}
async function updateCooldown(_0xff5746, _0x3b96dd) {
  const _0x34a80e = {
      'rHRSP': function (_0x2e5d44, _0x10d97f) {
        return _0x2e5d44 === _0x10d97f;
      },
      'SwLTG': "string",
      'jWkaO': function (_0x4fea36, _0x54dde4) {
        return _0x4fea36(_0x54dde4);
      },
      'WSPUC': "No LID found",
      'YSzTk': function (_0x1e315a) {
        return _0x1e315a();
      },
      'ONKYX': function (_0x2d72d7) {
        return _0x2d72d7();
      }
    },
    _0x188098 = _0x34a80e["rHRSP"](typeof _0xff5746, _0x34a80e["SwLTG"]) ? _0xff5746 : _0x34a80e["jWkaO"](getUserLid, _0xff5746);
  if (!_0x188098) throw new Error(_0x34a80e["WSPUC"]);
  await _0x34a80e["YSzTk"](init);
  const _0x45ced3 = _0x34a80e["ONKYX"](getDB);
  await _0x45ced3["execute"]({
    'sql': "UPDATE economy SET " + _0x3b96dd + " = ? WHERE lid = ?",
    'args': [new Date()["toISOString"](), _0x188098]
  });
}
function getCooldownRemaining(_0x5c1251, _0x17af18) {
  const _0x2099bb = {
    'euFsw': function (_0x403028, _0x37f9fd) {
      return _0x403028 - _0x37f9fd;
    }
  };
  if (!_0x5c1251) return 0;
  const _0x46b8ef = _0x2099bb["euFsw"](Date["now"](), new Date(_0x5c1251)["getTime"]());
  return Math["max"](0, _0x2099bb["euFsw"](_0x17af18, _0x46b8ef));
}
async function getUserRank(_0x6e2d16) {
  const _0x5d8b68 = {
      'ncZIX': function (_0x2b28bc, _0x4da7a6) {
        return _0x2b28bc === _0x4da7a6;
      },
      'imZTq': "string",
      'lKfbI': function (_0x4ec4de, _0x452e90) {
        return _0x4ec4de(_0x452e90);
      },
      'xHCUS': function (_0x12d249) {
        return _0x12d249();
      },
      'SgsFf': function (_0x98db8e) {
        return _0x98db8e();
      },
      'Ioqob': "SELECT COUNT(*) as rank FROM economy WHERE balance > (SELECT balance FROM economy WHERE lid = ?)",
      'hehFO': function (_0x3fdb5f, _0x488aa4) {
        return _0x3fdb5f + _0x488aa4;
      }
    },
    _0x301912 = _0x5d8b68["ncZIX"](typeof _0x6e2d16, _0x5d8b68["imZTq"]) ? _0x6e2d16 : _0x5d8b68["lKfbI"](getUserLid, _0x6e2d16);
  await _0x5d8b68["xHCUS"](init);
  const _0x5074dd = _0x5d8b68["SgsFf"](getDB),
    _0x44b702 = await _0x5074dd["execute"]({
      'sql': _0x5d8b68["Ioqob"],
      'args': [_0x301912]
    });
  return _0x5d8b68["hehFO"](_0x44b702["rows"][0]["rank"], 1);
}
async function spin(_0x8bcbfe) {
  const _0xc6749f = {
      'vhYVq': function (_0x797d6e, _0x1cb123) {
        return _0x797d6e === _0x1cb123;
      },
      'dvGCV': "string",
      'FCWQy': function (_0x276cf0, _0x149b4e) {
        return _0x276cf0(_0x149b4e);
      },
      'DPzfT': "No LID found",
      'tbUev': function (_0x806908) {
        return _0x806908();
      },
      'OnONF': function (_0x52baa8, _0x471ba7) {
        return _0x52baa8 < _0x471ba7;
      },
      'xOFfU': function (_0x5c2412, _0x5427c6) {
        return _0x5c2412 < _0x5427c6;
      },
      'BKLkv': function (_0x1b9935, _0x137db6) {
        return _0x1b9935 + _0x137db6;
      },
      'KNBUq': function (_0x20e047, _0x191efc) {
        return _0x20e047 * _0x191efc;
      },
      'uCsaD': function (_0x375c1d, _0x2e5417, _0x500f1c) {
        return _0x375c1d(_0x2e5417, _0x500f1c);
      }
    },
    _0x112825 = _0xc6749f["vhYVq"](typeof _0x8bcbfe, _0xc6749f["dvGCV"]) ? _0x8bcbfe : _0xc6749f["FCWQy"](getUserLid, _0x8bcbfe);
  if (!_0x112825) throw new Error(_0xc6749f["DPzfT"]);
  await _0xc6749f["tbUev"](init);
  const _0x1053ca = Math["random"]();
  let _0x122da4 = ![],
    _0xc2235e = 0,
    _0x424ffd = ![];
  if (_0xc6749f["OnONF"](_0x1053ca, 0.001)) _0x122da4 = !![], _0x424ffd = !![], _0xc2235e = 10000;else _0xc6749f["xOFfU"](_0x1053ca, 0.1) && (_0x122da4 = !![], _0xc2235e = _0xc6749f["BKLkv"](100, Math["floor"](_0xc6749f["KNBUq"](Math["random"](), 501))));
  return _0x122da4 && (await _0xc6749f["uCsaD"](addBalance, _0x112825, _0xc2235e)), {
    'won': _0x122da4,
    'amount': _0xc2235e,
    'jackpot': _0x424ffd
  };
}
module["exports"] = {
  'getBalance': getBalance,
  'setBalance': setBalance,
  'addBalance': addBalance,
  'transfer': transfer,
  'getUserLid': getUserLid,
  'getTopUsers': getTopUsers,
  'getUserRank': getUserRank,
  'updateCooldown': updateCooldown,
  'getCooldownRemaining': getCooldownRemaining,
  'spin': spin
};
