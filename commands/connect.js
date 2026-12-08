const axios = require("axios"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  logger = require("../lib/logger"),
  PAIR_SITE = "https://vanguardmdpair.onrender.com",
  POLL_INTERVAL = 4000,
  POLL_TIMEOUT = 180000,
  FAQ_URL = "https://faq.whatsapp.com/1317564962315842/?helpref=uf_share",
  generateBotId = () => {
    const _0x55dc69 = {
        'xGEej': "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789",
        'LyKBg': "VANG",
        'DPzDK': function (_0x19998a, _0x50616c) {
          return _0x19998a < _0x50616c;
        },
        'vTndQ': function (_0x475054, _0xcd3d65) {
          return _0x475054 * _0xcd3d65;
        }
      },
      _0x43a7d8 = _0x55dc69["xGEej"];
    let _0x1fe899 = _0x55dc69["LyKBg"];
    for (let _0x496ed9 = 0; _0x55dc69["DPzDK"](_0x496ed9, 4); _0x496ed9++) _0x1fe899 += _0x43a7d8[Math["floor"](_0x55dc69["vTndQ"](Math["random"](), _0x43a7d8["length"]))];
    return _0x1fe899;
  },
  validateBotId = _0x226083 => /^[A-Za-z0-9]{3,15}$/["test"](_0x226083);
function decodeSessionId(_0x1b2ac7) {
  const _0x2a2169 = {
    'juUWA': "VANGUARD-MD;;;",
    'iiBUU': "base64",
    'QeYUo': "utf8"
  };
  if (_0x1b2ac7["startsWith"](_0x2a2169["juUWA"])) {
    const _0x5b017f = _0x1b2ac7["replace"](_0x2a2169["juUWA"], ''),
      _0x54a61a = Buffer["from"](_0x5b017f, _0x2a2169["iiBUU"]);
    return JSON["parse"](_0x54a61a["toString"](_0x2a2169["QeYUo"]));
  }
  return JSON["parse"](_0x1b2ac7);
}
function parseInput(_0x5dcfaf, _0x589322) {
  const _0xddd8c = {
      'tEoQZ': function (_0x373ab9, _0x2c977f) {
        return _0x373ab9 > _0x2c977f;
      },
      'txVCp': function (_0x5d11fe, _0x377526) {
        return _0x5d11fe + _0x377526;
      },
      'RMVjF': function (_0xe48c6b, _0x1a708c) {
        return _0xe48c6b || _0x1a708c;
      }
    },
    _0xe45acb = _0x5dcfaf["join"]('\x20')["trim"]();
  let _0x15debd = null;
  const _0x21eb29 = _0xe45acb["match"](/VANGUARD-MD;;;\S+/);
  if (_0x21eb29) _0x15debd = _0x21eb29[0];
  const _0x1bb6a9 = _0x15debd ? _0xe45acb["replace"](_0x15debd, '')["trim"]() : _0xe45acb;
  let _0x3206de = null,
    _0x34cc4a = null;
  const _0xee415b = _0x1bb6a9["split"](/\s+/)["filter"](Boolean);
  for (const _0x2cd88d of _0xee415b) {
    const _0x412bdc = _0x2cd88d["replace"](/[^\d]/g, ''),
      _0x10fa64 = /^[\d\s\-\(\)\+]+$/["test"](_0x2cd88d) && _0xddd8c["tEoQZ"](_0x412bdc["length"], 0);
    if (_0x10fa64) _0x3206de = _0xddd8c["txVCp"](_0xddd8c["RMVjF"](_0x3206de, ''), _0x412bdc);else /^[A-Za-z0-9]{3,15}$/["test"](_0x2cd88d) && !_0x34cc4a && (_0x34cc4a = _0x2cd88d);
  }
  const _0xf00b87 = !!(_0x589322?.["message"]?.["documentMessage"] || _0x589322?.["message"]?.["audioMessage"]);
  return {
    'sessionId': _0x15debd,
    'phone': _0x3206de,
    'botId': _0x34cc4a,
    'hasQuotedCreds': _0xf00b87
  };
}
async function startBotWithCreds(_0x43faf1, _0x52c022, _0x1e150e) {
  const _0x4d9797 = {
      'kCXBW': function (_0x147452, _0x239b5a) {
        return _0x147452(_0x239b5a);
      },
      'Ycfmq': "\u274C Invalid creds.json: missing `me.id`.",
      'WEIzg': function (_0x2ae9ba, _0x29e4f5) {
        return _0x2ae9ba(_0x29e4f5);
      },
      'Ctnar': "0|4|1|2|3",
      'FsabA': function (_0x5913cf, _0x2bb9e6) {
        return _0x5913cf(_0x2bb9e6);
      },
      'vTKOu': function (_0x56ffa4, _0x419ef1) {
        return _0x56ffa4 + _0x419ef1;
      },
      'YBlOM': function (_0xa4b009, _0x468402) {
        return _0xa4b009 + _0x468402;
      },
      'VmcYv': "\u274C Failed to create session: "
    },
    {
      manager: _0x8ee8cf,
      reply: _0xc73d6
    } = _0x43faf1;
  if (!_0x1e150e || !_0x1e150e['me']?.['id']) return _0x4d9797["kCXBW"](_0xc73d6, _0x4d9797["Ycfmq"]);
  const _0x335136 = _0x1e150e['me']['id']["split"](':')[0]["split"]('@')[0],
    _0x2e3736 = _0x8ee8cf["getBotByOwner"](_0x335136);
  if (_0x2e3736) return _0x4d9797["WEIzg"](_0xc73d6, "\u274C This account is already connected as " + _0x2e3736["botId"] + '.');
  try {
    const _0x176a2a = _0x4d9797["Ctnar"]["split"]('|');
    let _0x352e0e = 0;
    while (!![]) {
      switch (_0x176a2a[_0x352e0e++]) {
        case '0':
          _0x8ee8cf["createSession"](_0x52c022, _0x1e150e);
          continue;
        case '1':
          await new Promise(_0x248ca4 => setTimeout(_0x248ca4, 1000));
          continue;
        case '2':
          await _0x8ee8cf["startExistingBot"](_0x52c022);
          continue;
        case '3':
          logger["info"]("Master started bot: " + _0x52c022);
          continue;
        case '4':
          await _0x4d9797["FsabA"](_0xc73d6, _0x4d9797["vTKOu"](_0x4d9797["YBlOM"](_0x4d9797["YBlOM"]("\u2705 Bot connection initiated!\n", "\uD83E\uDD16 ID: " + _0x52c022 + '\x0a'), "\uD83D\uDC64 Owner: " + _0x335136 + '\x0a'), "\uD83D\uDD04 Starting..."));
          continue;
      }
      break;
    }
  } catch (_0x598ba5) {
    await _0x4d9797["FsabA"](_0xc73d6, _0x4d9797["vTKOu"](_0x4d9797["VmcYv"], _0x598ba5["message"]));
  }
}
async function handleQuotedCreds(_0x19de29, _0x4b3544) {
  const _0x4f4af5 = {
      'jvPUF': function (_0x53d33f, _0x83d797, _0x30adeb, _0x5362b5, _0x404f08) {
        return _0x53d33f(_0x83d797, _0x30adeb, _0x5362b5, _0x404f08);
      },
      'lHKVV': "buffer",
      'VaXQp': function (_0x4f43b8, _0x1c6b67) {
        return _0x4f43b8(_0x1c6b67);
      },
      'uIRGW': function (_0x1b9fa1, _0x1bd62b) {
        return _0x1b9fa1 + _0x1bd62b;
      },
      'WHqRv': "\u274C Failed to read creds.json from document: ",
      'OerKN': "utf8",
      'fsqCp': "\u274C Document is not valid JSON.",
      'RuuiT': function (_0x51914d, _0x541b09, _0x5a72e2, _0x3bca83) {
        return _0x51914d(_0x541b09, _0x5a72e2, _0x3bca83);
      }
    },
    {
      msg: _0x2b65d7,
      reply: _0x180d99,
      quoted: _0x3085af
    } = _0x19de29;
  let _0x4c5f94;
  try {
    _0x4c5f94 = await _0x4f4af5["jvPUF"](downloadMediaMessage, {
      'message': _0x3085af["message"],
      'key': _0x2b65d7["key"]
    }, _0x4f4af5["lHKVV"], {}, {
      'logger': {
        'info': () => {},
        'error': () => {},
        'warn': () => {},
        'debug': () => {}
      }
    });
  } catch (_0x41d660) {
    return _0x4f4af5["VaXQp"](_0x180d99, _0x4f4af5["uIRGW"](_0x4f4af5["WHqRv"], _0x41d660["message"]));
  }
  let _0x382773;
  try {
    _0x382773 = JSON["parse"](_0x4c5f94["toString"](_0x4f4af5["OerKN"]));
  } catch (_0xcc2998) {
    return _0x4f4af5["VaXQp"](_0x180d99, _0x4f4af5["fsqCp"]);
  }
  return _0x4f4af5["RuuiT"](startBotWithCreds, _0x19de29, _0x4b3544, _0x382773);
}
async function handleSessionId(_0x3deec0, _0x1839d9, _0x51da01) {
  const _0x35ccd8 = {
      'zYizz': function (_0x487505, _0x12b818) {
        return _0x487505(_0x12b818);
      },
      'CpoBx': function (_0x3d90e3, _0x27e3c5) {
        return _0x3d90e3 + _0x27e3c5;
      },
      'iEPwn': "\u274C Invalid session ID: ",
      'TSHue': function (_0x39b80a, _0x2f4d82, _0x27610a, _0x18323c) {
        return _0x39b80a(_0x2f4d82, _0x27610a, _0x18323c);
      }
    },
    {
      reply: _0x2817ec
    } = _0x3deec0;
  let _0x66ffb4;
  try {
    _0x66ffb4 = _0x35ccd8["zYizz"](decodeSessionId, _0x51da01);
  } catch (_0x57f48a) {
    return _0x35ccd8["zYizz"](_0x2817ec, _0x35ccd8["CpoBx"](_0x35ccd8["iEPwn"], _0x57f48a["message"]));
  }
  return _0x35ccd8["TSHue"](startBotWithCreds, _0x3deec0, _0x1839d9, _0x66ffb4);
}
async function handlePhonePair(_0x46ebe8, _0x5d4b8e, _0x21ed57) {
  const _0x607598 = {
      'obahZ': "Failed to start pairing session",
      'fldBg': function (_0x14e3ef, _0x2d9c91) {
        return _0x14e3ef(_0x2d9c91);
      },
      'sdOtg': function (_0x147490, _0x4a8558) {
        return _0x147490 + _0x4a8558;
      },
      'YbKUM': "Cannot reach pairing site.",
      'ZjiGt': function (_0x15ad1b, _0x2bbfd6) {
        return _0x15ad1b < _0x2bbfd6;
      },
      'fuEiS': function (_0x367009, _0x135ee0) {
        return _0x367009 - _0x135ee0;
      },
      'dwkQl': function (_0x479069, _0x19897a) {
        return _0x479069 === _0x19897a;
      },
      'qcDTG': "already_paired",
      'qhpZI': "\u274C Timed out waiting for pairing code.",
      'cLUti': function (_0x1f7ad9, _0x265157) {
        return _0x1f7ad9 + _0x265157;
      },
      'zGTXu': function (_0x4b9729, _0xc07980) {
        return _0x4b9729 + _0xc07980;
      },
      'tbipk': function (_0x43a576, _0x4a88c9) {
        return _0x43a576 + _0x4a88c9;
      },
      'Fpdus': function (_0x1d5935, _0x9ac94f) {
        return _0x1d5935 + _0x9ac94f;
      },
      'qSaBS': function (_0x28f53d, _0x54a3e1) {
        return _0x28f53d + _0x54a3e1;
      },
      'OeBbf': "\uD83D\uDCCB Copy Code",
      'eSLPh': "\u2753 WhatsApp FAQ",
      'ghoHF': function (_0xfaf92, _0x1c9356) {
        return _0xfaf92 < _0x1c9356;
      },
      'Ruoew': "base64",
      'QJUrp': function (_0x336db3, _0x503121) {
        return _0x336db3(_0x503121);
      },
      'qPXGy': "\u274C Credentials not received within time limit.",
      'QlOWw': "utf8",
      'dKcjO': "\u274C Failed to parse creds.json.",
      'uInFk': function (_0x5888b8, _0x1654dc, _0x48ef6e, _0x4b736d) {
        return _0x5888b8(_0x1654dc, _0x48ef6e, _0x4b736d);
      }
    },
    {
      sock: _0x596209,
      msg: _0x28815a,
      jid: _0x267ed8,
      reply: _0x38b22c
    } = _0x46ebe8,
    _0x5de518 = await _0x596209["sendMessage"](_0x267ed8, {
      'text': "\u23F3 Requesting pair code for +" + _0x21ed57 + "..."
    }, {
      'quoted': _0x28815a
    }),
    _0x1819f6 = _0x5de518["key"];
  let _0x252c94;
  try {
    const {
      data: _0x965b2a
    } = await axios["post"]("https://vanguardmdpair.onrender.com/generate-max", {
      'phone': _0x21ed57
    }, {
      'timeout': 0x2710
    });
    if (!_0x965b2a["success"]) throw new Error(_0x607598["obahZ"]);
    _0x252c94 = _0x965b2a["sessionId"];
  } catch (_0x236335) {
    try {
      await _0x596209["sendMessage"](_0x267ed8, {
        'text': '',
        'edit': _0x1819f6
      });
    } catch (_0x4536f1) {}
    return _0x607598["fldBg"](_0x38b22c, _0x607598["sdOtg"]('❌\x20', _0x236335["message"] || _0x607598["YbKUM"]));
  }
  let _0x40b0d6 = null;
  const _0x5b38aa = Date["now"]();
  while (!_0x40b0d6 && _0x607598["ZjiGt"](_0x607598["fuEiS"](Date["now"](), _0x5b38aa), POLL_TIMEOUT)) {
    await new Promise(_0x2ef6b4 => setTimeout(_0x2ef6b4, POLL_INTERVAL));
    try {
      const {
        data: _0x3c08a3
      } = await axios["get"]("https://vanguardmdpair.onrender.com/getcode/" + _0x252c94, {
        'timeout': 0x1f40
      });
      if (_0x3c08a3?.["code"]) {
        _0x40b0d6 = _0x3c08a3["code"];
        break;
      }
      if (_0x607598["dwkQl"](_0x3c08a3?.["status"], _0x607598["qcDTG"])) break;
    } catch (_0x5ecd70) {}
  }
  if (!_0x40b0d6) {
    try {
      await _0x596209["sendMessage"](_0x267ed8, {
        'text': '',
        'edit': _0x1819f6
      });
    } catch (_0x4e6a46) {}
    return _0x607598["fldBg"](_0x38b22c, _0x607598["qhpZI"]);
  }
  await _0x596209["sendMessage"](_0x267ed8, {
    'text': _0x607598["cLUti"](_0x607598["zGTXu"](_0x607598["tbipk"](_0x607598["Fpdus"](_0x607598["Fpdus"](_0x607598["qSaBS"](_0x607598["cLUti"]("\u2705 Pair Code For +" + _0x21ed57 + " = " + _0x40b0d6 + '\x0a\x0a', "\uD83E\uDD16 Bot ID: " + _0x5d4b8e + '\x0a\x0a'), "\uD83D\uDCF2 How To Link\n"), "1. Open WhatsApp Settings\n"), "2. Tap Linked Devices\n"), "3. Tap \"Link with phone number\"\n"), "4. Enter the pairing code\n"), "\u26A0\uFE0F Code expires soon."),
    'footer': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 | Sub-Bot Pairing",
    'nativeFlow': [{
      'text': _0x607598["OeBbf"],
      'copy': _0x40b0d6
    }, {
      'text': _0x607598["eSLPh"],
      'url': FAQ_URL,
      'useWebview': !![]
    }]
  }, {
    'quoted': _0x28815a
  });
  try {
    await _0x596209["sendMessage"](_0x267ed8, {
      'text': '',
      'edit': _0x1819f6
    });
  } catch (_0x1e64a7) {}
  let _0xff4c3a = null;
  const _0x4d2e75 = Date["now"]();
  while (!_0xff4c3a && _0x607598["ghoHF"](_0x607598["fuEiS"](Date["now"](), _0x4d2e75), POLL_TIMEOUT)) {
    await new Promise(_0x6697bf => setTimeout(_0x6697bf, POLL_INTERVAL));
    try {
      const {
        data: _0x52f3da
      } = await axios["get"]("https://vanguardmdpair.onrender.com/getcreds/" + _0x252c94, {
        'timeout': 0x1f40
      });
      if (_0x52f3da?.["success"] && _0x52f3da["creds"]) {
        _0xff4c3a = Buffer["from"](_0x52f3da["creds"], _0x607598["Ruoew"]);
        break;
      }
    } catch (_0x5db58d) {}
  }
  if (!_0xff4c3a) return _0x607598["QJUrp"](_0x38b22c, _0x607598["qPXGy"]);
  let _0x1fa8fb;
  try {
    _0x1fa8fb = JSON["parse"](_0xff4c3a["toString"](_0x607598["QlOWw"]));
  } catch (_0x43239d) {
    return _0x607598["fldBg"](_0x38b22c, _0x607598["dKcjO"]);
  }
  return _0x607598["uInFk"](startBotWithCreds, _0x46ebe8, _0x5d4b8e, _0x1fa8fb);
}
module["exports"] = async _0x236dcf => {
  const _0x295421 = {
      'bXwuk': function (_0x722ef5, _0x58baa6) {
        return _0x722ef5 || _0x58baa6;
      },
      'ZogJc': function (_0x466054, _0x4270e0) {
        return _0x466054(_0x4270e0);
      },
      'bzPpn': "\u274C Only the master bot can use this command.",
      'ohvcl': function (_0x1c8549, _0x13f8ea) {
        return _0x1c8549 === _0x13f8ea;
      },
      'Tyfrf': "self",
      'PSqOP': "\u274C Multi-session mode is *SELF*. Only the master owner can add bots.",
      'nTGbN': function (_0x58afbd, _0x2c0a86, _0x3930ba) {
        return _0x58afbd(_0x2c0a86, _0x3930ba);
      },
      'tuWON': function (_0x19b702, _0xc63030) {
        return _0x19b702(_0xc63030);
      },
      'NBWEH': function (_0x2b940c) {
        return _0x2b940c();
      },
      'ureYp': function (_0x4668ba, _0x13af60, _0x4014e1, _0x4f2b22) {
        return _0x4668ba(_0x13af60, _0x4014e1, _0x4f2b22);
      },
      'kmVqM': function (_0xf6a6f4, _0x2295b4, _0x33545b) {
        return _0xf6a6f4(_0x2295b4, _0x33545b);
      },
      'oWVDF': function (_0x1480e4, _0x37ad90) {
        return _0x1480e4 >= _0x37ad90;
      },
      'wcLiD': function (_0x4a6a4d, _0x45148a, _0x4f1512, _0x5639a1) {
        return _0x4a6a4d(_0x45148a, _0x4f1512, _0x5639a1);
      },
      'UyaQU': function (_0x31f12e, _0x27a2db) {
        return _0x31f12e(_0x27a2db);
      },
      'GWrXd': function (_0xf006aa, _0x59a57f) {
        return _0xf006aa + _0x59a57f;
      },
      'brpay': function (_0x21192e, _0x233e1) {
        return _0x21192e + _0x233e1;
      },
      'CDbNS': function (_0x278937, _0x4a3d49) {
        return _0x278937 + _0x4a3d49;
      },
      'ZOUge': "\u274C Usage:\n",
      'HZcCy': "\u2022 Reply to a creds.json document with `.connect [botID]`\n",
      'PpgbA': "\u2022 `.connect [botID] VANGUARD-MD;;;...`  (session ID)\n",
      'VsEum': "\u2022 `.connect 254 110 442 027 [botID]`  (pair by phone)\n",
      'hwsoc': "\u2022 If botID is omitted, one is auto-generated."
    },
    {
      reply: _0x2f39f5,
      isMaster: _0x3ada8a,
      manager: _0x160e8e,
      isOwner: _0xa3c195
    } = _0x236dcf;
  if (_0x295421["bXwuk"](!_0x3ada8a, !_0x160e8e)) return _0x295421["ZogJc"](_0x2f39f5, _0x295421["bzPpn"]);
  const _0x1bd996 = _0x160e8e["getMode"]();
  if (_0x295421["ohvcl"](_0x1bd996, _0x295421["Tyfrf"]) && !_0xa3c195) return _0x295421["ZogJc"](_0x2f39f5, _0x295421["PSqOP"]);
  const _0x6469b8 = _0x295421["nTGbN"](parseInput, _0x236dcf["args"], _0x236dcf["quoted"]),
    _0x2b5086 = _0x6469b8["botId"] && _0x295421["tuWON"](validateBotId, _0x6469b8["botId"]) ? _0x6469b8["botId"] : _0x295421["NBWEH"](generateBotId);
  if (_0x6469b8["sessionId"]) return _0x295421["ureYp"](handleSessionId, _0x236dcf, _0x2b5086, _0x6469b8["sessionId"]);
  if (_0x6469b8["hasQuotedCreds"]) return _0x295421["kmVqM"](handleQuotedCreds, _0x236dcf, _0x2b5086);
  if (_0x6469b8["phone"] && _0x295421["oWVDF"](_0x6469b8["phone"]["length"], 9)) return _0x295421["wcLiD"](handlePhonePair, _0x236dcf, _0x2b5086, _0x6469b8["phone"]);
  return _0x295421["UyaQU"](_0x2f39f5, _0x295421["GWrXd"](_0x295421["GWrXd"](_0x295421["brpay"](_0x295421["CDbNS"](_0x295421["ZOUge"], _0x295421["HZcCy"]), _0x295421["PpgbA"]), _0x295421["VsEum"]), _0x295421["hwsoc"]));
};
