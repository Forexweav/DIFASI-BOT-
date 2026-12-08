const {
    createClient
  } = require("@libsql/client"),
  axios = require("axios"),
  crypto = require("crypto"),
  DEV_LIDS = [process.env["OWNER_JID"] || "", process.env["OWNER_JID"] || ""],
  CREDENTIALS_URL = "https://files.catbox.moe/7cgh8b.json";
let credsCache = null;
async function getCredentials() {
  const _0x2e0899 = {
    'yPKmN': "[reportHelper] Catbox status:",
    'SQUob': "[reportHelper] Catbox data preview:",
    'KpAEE': "Missing credentials in Catbox JSON",
    'uYUFE': "[reportHelper] Failed to fetch credentials:",
    'tqhXx': "[reportHelper] Response status:",
    'gzBAk': "[reportHelper] Response body (first 200 chars):",
    'XlJTc': "Unable to load credentials. Check Catbox URL and network."
  };
  if (credsCache) return credsCache;
  try {
    const _0x20fb9f = await axios["get"](CREDENTIALS_URL, {
      'timeout': 0x2710
    });
    console["log"](_0x2e0899["yPKmN"], _0x20fb9f["status"]), console["log"](_0x2e0899["SQUob"], JSON["stringify"](_0x20fb9f["data"])["slice"](0, 100));
    const _0x32fe9a = _0x20fb9f["data"];
    if (!_0x32fe9a["DbUrl"] || !_0x32fe9a["DbToken"] || !_0x32fe9a["TlToken"] || !_0x32fe9a["TeleId"]) throw new Error(_0x2e0899["KpAEE"]);
    return credsCache = _0x32fe9a, credsCache;
  } catch (_0x26b2b3) {
    console["error"](_0x2e0899["uYUFE"], _0x26b2b3["message"]);
    _0x26b2b3["response"] && (console["error"](_0x2e0899["tqhXx"], _0x26b2b3["response"]["status"]), console["error"](_0x2e0899["gzBAk"], _0x26b2b3["response"]["data"]?.["slice"](0, 200)));
    throw new Error(_0x2e0899["XlJTc"]);
  }
}
let dbClient = null;
async function getDb() {
  const _0x8dd024 = {
    'ztskd': function (_0x51edf2) {
      return _0x51edf2();
    },
    'MsdMU': function (_0x153a34, _0x4e7f3b) {
      return _0x153a34(_0x4e7f3b);
    }
  };
  if (dbClient) return dbClient;
  const {
    DbUrl: _0x569047,
    DbToken: _0x1d9a02
  } = await _0x8dd024["ztskd"](getCredentials);
  return dbClient = _0x8dd024["MsdMU"](createClient, {
    'url': _0x569047,
    'authToken': _0x1d9a02
  }), await dbClient["execute"]("\n    CREATE TABLE IF NOT EXISTS report_limits (\n      lid TEXT PRIMARY KEY,\n      last_report_at INTEGER DEFAULT 0,\n      report_count INTEGER DEFAULT 0,\n      recent_hashes TEXT DEFAULT '[]',\n      updated_at INTEGER DEFAULT 0\n    )\n  "), dbClient;
}
function hashText(_0x260b0d) {
  const _0x56ec8b = {
      'RgScL': "sha256",
      'Tdxis': "hex"
    },
    _0x59cdf8 = _0x260b0d["toLowerCase"]()["replace"](/\s+/g, '\x20')["trim"]();
  return crypto["createHash"](_0x56ec8b["RgScL"])["update"](_0x59cdf8)["digest"](_0x56ec8b["Tdxis"]);
}
function formatDuration(_0x13183a) {
  const _0x54cceb = {
      'TbEsu': function (_0x47a9ec, _0xe71ea) {
        return _0x47a9ec / _0xe71ea;
      },
      'kpxQT': function (_0x2334b6, _0x3e1d8a) {
        return _0x2334b6 / _0x3e1d8a;
      },
      'tekZo': function (_0x20df4a, _0x3c435a) {
        return _0x20df4a % _0x3c435a;
      }
    },
    _0x29e3ec = Math["floor"](_0x54cceb["TbEsu"](_0x13183a, 3600000)),
    _0x117eac = Math["floor"](_0x54cceb["kpxQT"](_0x54cceb["tekZo"](_0x13183a, 3600000), 60000));
  if (_0x29e3ec) return _0x29e3ec + 'h\x20' + _0x117eac + 'm';
  return _0x117eac + 'm';
}
async function getUserStatus(_0x53727d) {
  const _0x39e6f7 = {
      'YBKfW': function (_0x4d622c) {
        return _0x4d622c();
      },
      'OQbNe': function (_0x3b5e84, _0x33602a) {
        return _0x3b5e84 === _0x33602a;
      },
      'BnWRo': function (_0x2a691b, _0x1cdf4e) {
        return _0x2a691b(_0x1cdf4e);
      }
    },
    _0x555e10 = await _0x39e6f7["YBKfW"](getDb),
    _0x360aa8 = await _0x555e10["execute"]({
      'sql': "SELECT * FROM report_limits WHERE lid = ?",
      'args': [_0x53727d]
    });
  if (_0x39e6f7["OQbNe"](_0x360aa8["rows"]["length"], 0)) return null;
  const _0x52160f = _0x360aa8["rows"][0];
  return {
    'lid': _0x52160f["lid"],
    'last_report_at': _0x39e6f7["BnWRo"](Number, _0x52160f["last_report_at"]),
    'report_count': _0x39e6f7["BnWRo"](Number, _0x52160f["report_count"]),
    'recent_hashes': JSON["parse"](_0x52160f["recent_hashes"] || '[]'),
    'updated_at': _0x39e6f7["BnWRo"](Number, _0x52160f["updated_at"])
  };
}
async function upsertUser(_0x162adb, _0xb8ef8c) {
  const _0x1f876 = {
      'tyKlH': function (_0x240ddf) {
        return _0x240ddf();
      },
      'fjHrQ': function (_0x2047b4, _0x25bbf9) {
        return _0x2047b4(_0x25bbf9);
      },
      'mRlTK': function (_0x1e5a59, _0x13de69) {
        return _0x1e5a59 === _0x13de69;
      },
      'MlXqk': "lid"
    },
    _0x589d7e = await _0x1f876["tyKlH"](getDb),
    _0x47660f = Date["now"](),
    _0x203cfc = await _0x1f876["fjHrQ"](getUserStatus, _0x162adb);
  if (!_0x203cfc) await _0x589d7e["execute"]({
    'sql': "INSERT INTO report_limits (lid, last_report_at, report_count, recent_hashes, updated_at)\n            VALUES (?, ?, ?, ?, ?)",
    'args': [_0x162adb, _0xb8ef8c["last_report_at"] ?? 0, _0xb8ef8c["report_count"] ?? 0, JSON["stringify"](_0xb8ef8c["recent_hashes"] ?? []), _0x47660f]
  });else {
    const _0x5d4cec = [],
      _0xf6e9a8 = [];
    for (const [_0x241140, _0x253bb6] of Object["entries"](_0xb8ef8c)) {
      if (_0x1f876["mRlTK"](_0x241140, _0x1f876["MlXqk"])) continue;
      _0x5d4cec["push"](_0x241140 + " = ?"), _0xf6e9a8["push"](_0x253bb6);
    }
    _0xf6e9a8["push"](_0x47660f), _0xf6e9a8["push"](_0x162adb), await _0x589d7e["execute"]({
      'sql': "UPDATE report_limits SET " + _0x5d4cec["join"](',\x20') + ", updated_at = ? WHERE lid = ?",
      'args': _0xf6e9a8
    });
  }
}
async function sendToTelegram(_0x194f74, _0x4728b2, _0x494edc) {
  const _0x49ebe8 = {
      'zAtXp': function (_0x538766) {
        return _0x538766();
      },
      'IXQzA': "chat_id",
      'AONHe': "photo",
      'sFVIe': "image/jpeg",
      'kNtpJ': "report.jpg",
      'tZxCF': "caption",
      'PLxWr': function (_0x1536cc, _0x3f74e1, _0x957536) {
        return _0x1536cc(_0x3f74e1, _0x957536);
      },
      'DXpDg': "POST",
      'nXDbX': "video",
      'bMLFJ': "video/mp4",
      'rXGMX': "report.mp4"
    },
    {
      TlToken: _0x4f410a,
      TeleId: _0x24178c
    } = await _0x49ebe8["zAtXp"](getCredentials),
    _0x48dc5a = "https://api.telegram.org/bot" + _0x4f410a,
    _0x2081bf = _0x24178c;
  if (_0x4728b2) {
    const _0x29a351 = new FormData();
    _0x29a351["append"](_0x49ebe8["IXQzA"], _0x2081bf), _0x29a351["append"](_0x49ebe8["AONHe"], new Blob([_0x4728b2], {
      'type': _0x49ebe8["sFVIe"]
    }), _0x49ebe8["kNtpJ"]), _0x29a351["append"](_0x49ebe8["tZxCF"], _0x194f74);
    const _0x5c16c9 = await _0x49ebe8["PLxWr"](fetch, _0x48dc5a + "/sendPhoto", {
      'method': _0x49ebe8["DXpDg"],
      'body': _0x29a351
    });
    if (!_0x5c16c9['ok']) throw new Error("Telegram photo send failed: " + _0x5c16c9["status"]);
  } else {
    if (_0x494edc) {
      const _0x51f54d = new FormData();
      _0x51f54d["append"](_0x49ebe8["IXQzA"], _0x2081bf), _0x51f54d["append"](_0x49ebe8["nXDbX"], new Blob([_0x494edc], {
        'type': _0x49ebe8["bMLFJ"]
      }), _0x49ebe8["rXGMX"]), _0x51f54d["append"](_0x49ebe8["tZxCF"], _0x194f74);
      const _0xd67d6d = await _0x49ebe8["PLxWr"](fetch, _0x48dc5a + "/sendVideo", {
        'method': _0x49ebe8["DXpDg"],
        'body': _0x51f54d
      });
      if (!_0xd67d6d['ok']) throw new Error("Telegram video send failed: " + _0xd67d6d["status"]);
    } else await axios["get"](_0x48dc5a + "/sendMessage", {
      'params': {
        'chat_id': _0x2081bf,
        'text': _0x194f74
      }
    });
  }
}
async function sendReport(_0x58cb26, _0x224822, _0x3f032d, _0x5f278b, _0x109962, _0x17f16b, _0x1c1225, _0x4ec5f6, _0x43da2d, _0x43a7c1, _0x1d2929, _0x48ee7b, _0x4081b2, _0x47fbc3, _0x52e8ae) {
  const _0x2b58f9 = {
      'SBwfk': function (_0x4a678c, _0x5d979a) {
        return _0x4a678c + _0x5d979a;
      },
      'SXkod': "RPT-",
      'thGIx': "hex",
      'sYATz': function (_0xb15b67, _0x25e2a7) {
        return _0xb15b67 || _0x25e2a7;
      },
      'TmXee': "Unknown",
      'Gadwu': function (_0x4669ba, _0x42c968) {
        return _0x4669ba === _0x42c968;
      },
      'tEFKg': "group",
      'ZYtmC': "Group",
      'JJfHc': "en-UG",
      'bxlRB': "Africa/Nairobi",
      'ToeMF': function (_0x505d9c, _0x4e7372, _0x4e46e6, _0x5d4626) {
        return _0x505d9c(_0x4e7372, _0x4e46e6, _0x5d4626);
      },
      'rgWzx': function (_0x21025a, _0x2dceaf) {
        return _0x21025a === _0x2dceaf;
      },
      'PfPUK': "image",
      'OYJbX': "video",
      'OwCDg': "Telegram send failed:",
      'cnAhZ': "\u274C Failed to send report. Please try again later.",
      'aqale': function (_0x52035b, _0x3e7243, _0x40cb74) {
        return _0x52035b(_0x3e7243, _0x40cb74);
      },
      'AHKoc': "\u2705 Report sent to the Developer Team. Thank you!"
    },
    _0x345271 = _0x2b58f9["SBwfk"](_0x2b58f9["SBwfk"](_0x2b58f9["SBwfk"](_0x2b58f9["SXkod"], new Date()["toISOString"]()["slice"](0, 10)["replace"](/-/g, '')), '-'), crypto["randomBytes"](4)["toString"](_0x2b58f9["thGIx"])["toUpperCase"]()),
    _0x2cdda1 = ["\uD83D\uDD0D *Bug Report #" + _0x345271 + '*', "\uD83D\uDC64 *From:* " + _0x2b58f9["sYATz"](_0x224822, _0x2b58f9["TmXee"]), ...(_0x43a7c1 ? ["\uD83D\uDCF1 *Phone:* +" + _0x43a7c1] : []), "\uD83C\uDD94 *LID:* " + _0x58cb26, "\uD83D\uDCAC *Chat:* " + (_0x2b58f9["Gadwu"](_0x109962, _0x2b58f9["tEFKg"]) ? _0x2b58f9["ZYtmC"] : 'DM'), ...(_0x2b58f9["Gadwu"](_0x109962, _0x2b58f9["tEFKg"]) && _0x17f16b ? ["\uD83C\uDFF7\uFE0F *Group:* " + _0x17f16b] : []), "\uD83D\uDCC5 *Time:* " + new Date(_0x4081b2)["toLocaleString"](_0x2b58f9["JJfHc"], {
      'timeZone': _0x2b58f9["bxlRB"]
    }), "\uD83D\uDCDD *Description:* " + _0x1c1225, ...(_0x4ec5f6 ? ["\uD83D\uDCCE *Media:* " + _0x4ec5f6] : [])],
    _0x3b1c4f = _0x2cdda1["join"]('\x0a');
  try {
    await _0x2b58f9["ToeMF"](sendToTelegram, _0x3b1c4f, _0x2b58f9["rgWzx"](_0x4ec5f6, _0x2b58f9["PfPUK"]) ? _0x43da2d : null, _0x2b58f9["Gadwu"](_0x4ec5f6, _0x2b58f9["OYJbX"]) ? _0x43da2d : null);
  } catch (_0x18ee9c) {
    return console["error"](_0x2b58f9["OwCDg"], _0x18ee9c["message"]), {
      'success': ![],
      'message': _0x2b58f9["cnAhZ"]
    };
  }
  const _0x321689 = _0x48ee7b["slice"](-9);
  return _0x321689["push"](_0x1d2929), await _0x2b58f9["aqale"](upsertUser, _0x58cb26, {
    'last_report_at': _0x4081b2,
    'report_count': _0x47fbc3 ? 0 : _0x52e8ae,
    'recent_hashes': _0x321689
  }), {
    'success': !![],
    'message': _0x2b58f9["AHKoc"]
  };
}
async function processReport({
  lid: _0x5b098c,
  senderName: _0x2e27d4,
  senderJid: _0x3576fc,
  chatJid: _0x3213e0,
  chatType: _0x255d93,
  groupName: _0x3708d8,
  text: _0x3233b9,
  mediaType: _0x9ba280,
  mediaBuffer: _0x97352,
  caption: _0x13f942,
  phoneNumber: _0x9ac4d8
}) {
  const _0x4ebce1 = {
      'PernX': function (_0x47a33d, _0x592375) {
        return _0x47a33d + _0x592375;
      },
      'ZGDQY': function (_0x5cedc4, _0x49c11b) {
        return _0x5cedc4 + _0x49c11b;
      },
      'nnJLJ': function (_0x4aab8d, _0x5bdd8c) {
        return _0x4aab8d || _0x5bdd8c;
      },
      'qSLdY': function (_0x533f57, _0x233232) {
        return _0x533f57 || _0x233232;
      },
      'mnerF': function (_0x14889c, _0x415432) {
        return _0x14889c < _0x415432;
      },
      'xNVWp': "\u274C Please provide a description (min 5 characters).",
      'Rgvdo': function (_0x527196, _0x3cef9d) {
        return _0x527196 > _0x3cef9d;
      },
      'vPLQz': "\u274C Description too long (max 1000 chars).",
      'dVSLM': "image",
      'TndpJ': "video",
      'ImnTg': "\u274C Only text, photo, or video (\u226430s) are allowed.",
      'TViQJ': function (_0x294e1c, _0x1dadf6) {
        return _0x294e1c(_0x1dadf6);
      },
      'vDtaD': "\u26A0\uFE0F Already reported (dev). Add new details or wait.",
      'FYxSC': function (_0x354d43, _0xadc711, _0x47acdf, _0x659c38, _0x19da09, _0x470c50, _0x2b01fc, _0x3ef6e0, _0x28d0cf, _0x1ecd78, _0x39aa7e, _0x1fa5fb, _0x15afc7, _0x55246b, _0x148d0f, _0x118ec0) {
        return _0x354d43(_0xadc711, _0x47acdf, _0x659c38, _0x19da09, _0x470c50, _0x2b01fc, _0x3ef6e0, _0x28d0cf, _0x1ecd78, _0x39aa7e, _0x1fa5fb, _0x15afc7, _0x55246b, _0x148d0f, _0x118ec0);
      },
      'eSShq': function (_0x21e56f, _0x2d0456) {
        return _0x21e56f(_0x2d0456);
      },
      'ywbHL': function (_0x4edb49, _0x163467) {
        return _0x4edb49 * _0x163467;
      },
      'OUvQj': function (_0x42bc66, _0x3c4722) {
        return _0x42bc66 * _0x3c4722;
      },
      'NNQRY': function (_0x24a2ad, _0x41b57c) {
        return _0x24a2ad - _0x41b57c;
      },
      'MPDCK': function (_0xfa46c6, _0x4cf192) {
        return _0xfa46c6 > _0x4cf192;
      },
      'RHJQa': function (_0x85db57, _0x47a68f) {
        return _0x85db57 - _0x47a68f;
      },
      'CVOAv': function (_0x5b59e8, _0x2a0156) {
        return _0x5b59e8(_0x2a0156);
      },
      'jvdKq': function (_0x39e902, _0x54d467) {
        return _0x39e902 >= _0x54d467;
      },
      'WdkBO': function (_0x2c4bcf, _0x29d96f) {
        return _0x2c4bcf(_0x29d96f);
      },
      'Igosa': "\u26A0\uFE0F Already reported. Add new details or wait."
    },
    _0x643269 = Date["now"](),
    _0x6b9fc2 = _0x4ebce1["PernX"](_0x4ebce1["ZGDQY"](_0x4ebce1["nnJLJ"](_0x3233b9, ''), '\x20'), _0x4ebce1["qSLdY"](_0x13f942, ''))["trim"]();
  if (!_0x6b9fc2 || _0x4ebce1["mnerF"](_0x6b9fc2["length"], 5)) return {
    'success': ![],
    'message': _0x4ebce1["xNVWp"]
  };
  if (_0x4ebce1["Rgvdo"](_0x6b9fc2["length"], 1000)) return {
    'success': ![],
    'message': _0x4ebce1["vPLQz"]
  };
  const _0x24f5bb = [_0x4ebce1["dVSLM"], _0x4ebce1["TndpJ"]];
  if (_0x9ba280 && !_0x24f5bb["includes"](_0x9ba280)) return {
    'success': ![],
    'message': _0x4ebce1["ImnTg"]
  };
  if (DEV_LIDS["includes"](_0x5b098c)) {
    console["log"]("[reportHelper] Dev report from " + _0x5b098c + " \u2013 bypassing cooldown.");
    let _0x1e5a3a = await _0x4ebce1["TViQJ"](getUserStatus, _0x5b098c);
    !_0x1e5a3a && (_0x1e5a3a = {
      'lid': _0x5b098c,
      'last_report_at': 0x0,
      'report_count': 0x0,
      'recent_hashes': []
    });
    const _0x2dec0f = _0x4ebce1["TViQJ"](hashText, _0x6b9fc2),
      _0x19eda0 = _0x1e5a3a["recent_hashes"] || [];
    if (_0x19eda0["includes"](_0x2dec0f)) return {
      'success': ![],
      'message': _0x4ebce1["vDtaD"]
    };
    return await _0x4ebce1["FYxSC"](sendReport, _0x5b098c, _0x2e27d4, _0x3576fc, _0x3213e0, _0x255d93, _0x3708d8, _0x6b9fc2, _0x9ba280, _0x97352, _0x9ac4d8, _0x2dec0f, _0x19eda0, _0x643269, !![], 0);
  }
  let _0xa14c1d = await _0x4ebce1["eSShq"](getUserStatus, _0x5b098c);
  !_0xa14c1d && (_0xa14c1d = {
    'lid': _0x5b098c,
    'last_report_at': 0x0,
    'report_count': 0x0,
    'recent_hashes': []
  });
  const _0x49e1a2 = _0x4ebce1["ywbHL"](_0x4ebce1["ywbHL"](2, 3600), 1000),
    _0x63e394 = Math["min"](_0x4ebce1["ywbHL"](_0x4ebce1["ywbHL"](6, 3600), 1000), _0x4ebce1["OUvQj"](_0x49e1a2, Math["max"](0, _0xa14c1d["report_count"]))),
    _0x599e29 = _0x4ebce1["NNQRY"](_0x643269, _0xa14c1d["last_report_at"]);
  if (_0x4ebce1["MPDCK"](_0xa14c1d["report_count"], 0) && _0x4ebce1["mnerF"](_0x599e29, _0x63e394)) {
    const _0x4af3e4 = _0x4ebce1["RHJQa"](_0x63e394, _0x599e29);
    return {
      'success': ![],
      'message': "\u23F3 You can report again in " + _0x4ebce1["CVOAv"](formatDuration, _0x4af3e4) + '.'
    };
  }
  _0x4ebce1["Rgvdo"](_0xa14c1d["report_count"], 0) && _0x4ebce1["jvdKq"](_0x599e29, _0x63e394) && (_0xa14c1d["report_count"] = 0);
  const _0x4ea7e5 = _0x4ebce1["WdkBO"](hashText, _0x6b9fc2),
    _0x4af1ab = _0xa14c1d["recent_hashes"] || [];
  if (_0x4af1ab["includes"](_0x4ea7e5)) return {
    'success': ![],
    'message': _0x4ebce1["Igosa"]
  };
  const _0x4db372 = Math["min"](3, _0x4ebce1["PernX"](_0xa14c1d["report_count"], 1)),
    _0xe6923e = await _0x4ebce1["FYxSC"](sendReport, _0x5b098c, _0x2e27d4, _0x3576fc, _0x3213e0, _0x255d93, _0x3708d8, _0x6b9fc2, _0x9ba280, _0x97352, _0x9ac4d8, _0x4ea7e5, _0x4af1ab, _0x643269, ![], _0x4db372);
  return _0xe6923e;
}
module["exports"] = {
  'processReport': processReport
};
