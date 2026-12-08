const axios = require("axios"),
  fs = require('fs'),
  path = require("path"),
  {
    getDb,
    getEngine
  } = require("./database"),
  {
    get
  } = require("./configContext"),
  {
    matchIdentity,
    getRandomIdentityReply
  } = require("./chatbotPatterns"),
  localReplies = require("./chatbotLocal.json"),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    isBotAdmin,
    isSenderAdmin
  } = require("./utils"),
  PERSONA_PROMPT = "You are \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16, a warm, witty WhatsApp assistant made by YOUR_NAME.\nReply naturally \u2013 match the user's energy. No intro, no labels.\nIf you see @number, it means a person. You can refer to them using that.\nNever admit you're AI. Keep replies short and human.",
  CHAT_API_ENDPOINTS = [{
    'url': "https://api-faa.my.id/faa/claude-ai",
    'param': "text",
    'parse': _0x504136 => _0x504136["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/claude",
    'param': "text",
    'parse': _0x415519 => _0x415519["result"]
  }, {
    'url': "https://api-faa.my.id/faa/deep-ai",
    'param': "text",
    'parse': _0x54d5f6 => _0x54d5f6["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/copilot",
    'param': "text",
    'parse': _0x20cecc => _0x20cecc["result"]
  }, {
    'url': "https://api-faa.my.id/faa/feloai",
    'param': "text",
    'parse': _0x25f702 => _0x25f702["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/deepsearch",
    'param': "text",
    'parse': _0x288085 => _0x288085["result"]
  }, {
    'url': "https://api-faa.my.id/faa/jeeves-ai",
    'param': "text",
    'parse': _0x1ae0fc => _0x1ae0fc["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/gpt-3.5-turbo",
    'param': "text",
    'parse': _0x4860b8 => _0x4860b8["result"]
  }, {
    'url': "https://api-faa.my.id/faa/powerbrain-ai",
    'param': "text",
    'parse': _0x4c6ec8 => _0x4c6ec8["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/jeeves",
    'param': "text",
    'parse': _0x50a8c8 => _0x50a8c8["result"]
  }, {
    'url': "https://api-faa.my.id/faa/quillbot",
    'param': "text",
    'parse': _0xc5e5e9 => _0xc5e5e9["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/llamacoder",
    'param': "text",
    'parse': _0x4501e7 => _0x4501e7["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/overchat",
    'param': "text",
    'parse': _0x50940b => _0x50940b["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/powerbrain",
    'param': "text",
    'parse': _0x25c9dc => _0x25c9dc["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/quillbot",
    'param': "text",
    'parse': _0x343ce6 => _0x343ce6["result"]
  }, {
    'url': "https://api.nexray.eu.cc/ai/turboseek",
    'param': "text",
    'parse': _0x372aee => _0x372aee["result"]
  }],
  MAX_MEMORY = 6,
  MAX_AI_RETRIES = 5,
  AI_TIMEOUT = 20000,
  MAX_STORED_LENGTH = 500,
  instances = new Map();
function getBaseDir() {
  const _0x218e79 = {
      'EBMjg': function (_0x678f2c) {
        return _0x678f2c();
      }
    },
    _0x35e400 = _0x218e79["EBMjg"](get);
  return _0x35e400["baseDir"] || path["join"](__dirname, '..');
}
function getInstance() {
  const _0x16df8c = {
      'qhrZw': function (_0x442614) {
        return _0x442614();
      }
    },
    _0x2e2cdd = _0x16df8c["qhrZw"](getBaseDir);
  return !instances["has"](_0x2e2cdd) && instances["set"](_0x2e2cdd, new ChatbotEngine(_0x2e2cdd)), instances["get"](_0x2e2cdd);
}
class ChatbotEngine {
  constructor(_0x3c3110) {
    const _0x4c4a36 = {
        'SFlMB': "6|5|3|7|0|2|8|4|1",
        'TuXTe': "database",
        'RGZJD': "chatbot",
        'bOQhj': "assets",
        'NoKFG': "stickers"
      },
      _0x576b70 = _0x4c4a36["SFlMB"]["split"]('|');
    let _0x5b1a44 = 0;
    while (!![]) {
      switch (_0x576b70[_0x5b1a44++]) {
        case '0':
          this["stickerStreaks"] = new Map();
          continue;
        case '1':
          try {
            fs["existsSync"](this["stickerDir"]) && (this["stickerFiles"] = fs["readdirSync"](this["stickerDir"])["filter"](_0x31ae7c => _0x31ae7c["endsWith"](".webp")));
          } catch (_0x1b8977) {}
          continue;
        case '2':
          this["memoryBase"] = path["join"](_0x3c3110, _0x4c4a36["TuXTe"], _0x4c4a36["RGZJD"]);
          continue;
        case '3':
          this["lastReply"] = new Map();
          continue;
        case '4':
          this["stickerFiles"] = [];
          continue;
        case '5':
          this["chatApiIndex"] = 0;
          continue;
        case '6':
          this["baseDir"] = _0x3c3110;
          continue;
        case '7':
          this["mentionCache"] = new Map();
          continue;
        case '8':
          this["stickerDir"] = path["join"](__dirname, '..', _0x4c4a36["bOQhj"], _0x4c4a36["NoKFG"]);
          continue;
      }
      break;
    }
  }
  ["trimForStorage"](_0x2d6a07) {
    const _0x273b0e = {
      'yjddP': function (_0x52f46d, _0x1f5bb1) {
        return _0x52f46d <= _0x1f5bb1;
      },
      'lcBPO': function (_0x2ff242, _0xd02e5d) {
        return _0x2ff242 + _0xd02e5d;
      },
      'FfkZV': "... (#\uD83E\uDD16Trimmed)"
    };
    if (!_0x2d6a07) return _0x2d6a07;
    if (_0x273b0e["yjddP"](_0x2d6a07["length"], MAX_STORED_LENGTH)) return _0x2d6a07;
    return _0x273b0e["lcBPO"](_0x2d6a07["slice"](0, MAX_STORED_LENGTH), _0x273b0e["FfkZV"]);
  }
  async ["isBotMentionedOrQuoted"](_0x4a8499) {
    const _0x33176e = {
        'XNWcC': function (_0x50d6ba, _0x1b18f2) {
          return _0x50d6ba === _0x1b18f2;
        },
        'iKnpk': function (_0x4c2dc8, _0x17a715) {
          return _0x4c2dc8 === _0x17a715;
        },
        'sTjEC': function (_0x532e36, _0x54d57d) {
          return _0x532e36 + _0x54d57d;
        },
        'badmn': "@s.whatsapp.net",
        'XmhVp': function (_0x397653, _0x4df498) {
          return _0x397653(_0x4df498);
        }
      },
      {
        sock: _0x2987b2,
        msg: _0x13590a
      } = _0x4a8499;
    if (!_0x2987b2?.["user"]?.['id']) return ![];
    const _0xa5643d = _0x33176e["sTjEC"](_0x2987b2["user"]['id']["split"](':')[0], _0x33176e["badmn"]),
      _0x4bb4b2 = _0xa5643d["split"]('@')[0];
    let _0x319ae8 = null;
    try {
      _0x2987b2["signalRepository"]?.["lidMapping"]?.["getLIDForPN"] && (_0x319ae8 = await _0x2987b2["signalRepository"]["lidMapping"]["getLIDForPN"](_0xa5643d));
    } catch (_0x3fce6e) {}
    const _0x336a98 = _0x319ae8 ? _0x319ae8["split"]('@')[0] : null,
      _0x5c966c = _0x30f6c7 => {
        if (!_0x30f6c7) return ![];
        const _0x42828a = _0x30f6c7["split"]('@')[0];
        return _0x33176e["XNWcC"](_0x42828a, _0x4bb4b2) || _0x336a98 && _0x33176e["iKnpk"](_0x42828a, _0x336a98);
      };
    for (const _0x419482 of Object["keys"](_0x13590a["message"] || {})) {
      const _0x340ede = _0x13590a["message"][_0x419482],
        _0x1db61d = _0x340ede?.["contextInfo"];
      if (!_0x1db61d) continue;
      const _0x15c46d = _0x1db61d["mentionedJid"] || [];
      if (_0x15c46d["some"](_0x5c966c)) return !![];
      const _0x1f9516 = _0x1db61d["participant"] || _0x1db61d["remoteJid"];
      if (_0x33176e["XmhVp"](_0x5c966c, _0x1f9516)) return !![];
    }
    return ![];
  }
  ["preprocessMentions"](_0x297a62, _0x1de623) {
    const _0x4d4eb5 = [];
    for (const _0xedc404 of Object["keys"](_0x1de623["message"] || {})) {
      const _0x35efe5 = _0x1de623["message"][_0xedc404];
      _0x35efe5?.["contextInfo"]?.["mentionedJid"]?.["length"] && _0x4d4eb5["push"](..._0x35efe5["contextInfo"]["mentionedJid"]);
    }
    for (const _0x59bd58 of _0x4d4eb5) {
      const _0x2cddf2 = _0x59bd58["split"]('@')[0];
      this["mentionCache"]["set"](_0x2cddf2, _0x59bd58);
    }
    return {
      'processed': _0x297a62
    };
  }
  ["postprocessReply"](_0x3a44bb) {
    const _0x1c6470 = {
      'duiIf': function (_0x290d96, _0x29e74c) {
        return _0x290d96(_0x29e74c);
      }
    };
    if (!_0x3a44bb) return {
      'clean': '',
      'mentions': []
    };
    let _0x1587ae = _0x1c6470["duiIf"](String, _0x3a44bb)["replace"](/[*_~`]/g, '')["trim"]();
    const _0x47f2d0 = _0x1587ae["match"](/@(\d+)/g) || [],
      _0x4b5f07 = new Set();
    for (const _0x1d3882 of _0x47f2d0) {
      const _0x1d1022 = _0x1d3882["slice"](1),
        _0x129556 = this["mentionCache"]["get"](_0x1d1022);
      if (_0x129556) _0x4b5f07["add"](_0x129556);
    }
    return {
      'clean': _0x1587ae,
      'mentions': Array["from"](_0x4b5f07)
    };
  }
  ["memoryFilePath"](_0x21c2c7, _0x182e74) {
    const _0x126893 = {
      'dkGkM': "@g.us",
      'MRytQ': "group",
      'rYdXL': "inbox"
    };
    if (_0x21c2c7["endsWith"](_0x126893["dkGkM"])) {
      const _0x5d94ad = path["join"](this["memoryBase"], _0x126893["MRytQ"], _0x21c2c7);
      return {
        'dir': _0x5d94ad,
        'file': path["join"](_0x5d94ad, _0x182e74 + ".json")
      };
    } else {
      const _0x2e75b9 = path["join"](this["memoryBase"], _0x126893["rYdXL"]);
      return {
        'dir': _0x2e75b9,
        'file': path["join"](_0x2e75b9, _0x21c2c7 + ".json")
      };
    }
  }
  ["loadMemoryFile"](_0x2f5c90, _0x456c1d) {
    const _0x84e6b2 = {
        'IpbnM': "utf8",
        'ZXBHs': "[memory] loadMemoryFile error:"
      },
      {
        file: _0x27cbc6
      } = this["memoryFilePath"](_0x2f5c90, _0x456c1d);
    try {
      if (fs["existsSync"](_0x27cbc6)) return JSON["parse"](fs["readFileSync"](_0x27cbc6, _0x84e6b2["IpbnM"]));
    } catch (_0x34f769) {
      console["error"](_0x84e6b2["ZXBHs"], _0x34f769["message"]);
    }
    return [];
  }
  ["saveMemoryFile"](_0x4293e7, _0x37c803, _0x3816ab) {
    const _0x50558e = {
        'KtwVN': "[memory] saveMemoryFile error:"
      },
      {
        dir: _0x2225fc,
        file: _0x529db9
      } = this["memoryFilePath"](_0x4293e7, _0x37c803);
    try {
      if (!fs["existsSync"](_0x2225fc)) fs["mkdirSync"](_0x2225fc, {
        'recursive': !![]
      });
      fs["writeFileSync"](_0x529db9, JSON["stringify"](_0x3816ab, null, 2));
    } catch (_0x14558f) {
      console["error"](_0x50558e["KtwVN"], _0x14558f["message"]);
    }
  }
  ["saveToMemory"](_0x557a9b, _0x3516f1, _0x114246, _0x364b2f) {
    const _0x2aea47 = {
        'mzgke': function (_0x3a90c9) {
          return _0x3a90c9();
        },
        'bOOOI': function (_0x55199a, _0x2c8d73) {
          return _0x55199a === _0x2c8d73;
        },
        'NDxiF': "sqlite",
        'NKHeo': function (_0x5268ac, _0x52437c) {
          return _0x5268ac + _0x52437c;
        },
        'WdEdV': "mem_",
        'sYLcH': function (_0x4cfefc, _0x49a9f4) {
          return _0x4cfefc > _0x49a9f4;
        },
        'jZfvK': function (_0x45db84, _0x59dbda) {
          return _0x45db84 - _0x59dbda;
        },
        'Yrlwl': "DELETE FROM chat_memory WHERE id = ?"
      },
      _0x331d55 = _0x364b2f["replace"](/\$/g, ''),
      _0x47ef32 = _0x2aea47["mzgke"](getEngine);
    if (_0x2aea47["bOOOI"](_0x47ef32, _0x2aea47["NDxiF"])) {
      const _0x3dba0d = _0x2aea47["mzgke"](getDb),
        _0x2588fe = _0x2aea47["NKHeo"](_0x2aea47["NKHeo"](_0x2aea47["NKHeo"](_0x2aea47["WdEdV"], Date["now"]()["toString"](36)), '_'), Math["random"]()["toString"](36)["slice"](2, 10));
      _0x3dba0d["prepare"]("\n        INSERT OR REPLACE INTO chat_memory (id, chat_jid, user_jid, sender, message, timestamp)\n        VALUES (?, ?, ?, ?, ?, ?)\n      ")["run"](_0x2588fe, _0x557a9b, _0x3516f1, _0x114246, _0x331d55, Date["now"]());
      const _0x197ff7 = _0x3dba0d["prepare"]("\n        SELECT id FROM chat_memory\n        WHERE chat_jid = ? AND user_jid = ?\n        ORDER BY timestamp ASC\n      ")["all"](_0x557a9b, _0x3516f1);
      if (_0x2aea47["sYLcH"](_0x197ff7["length"], MAX_MEMORY)) {
        const _0x14df48 = _0x197ff7["slice"](0, _0x2aea47["jZfvK"](_0x197ff7["length"], MAX_MEMORY)),
          _0x2a87c4 = _0x3dba0d["prepare"](_0x2aea47["Yrlwl"]);
        for (const _0x5a3a06 of _0x14df48) _0x2a87c4["run"](_0x5a3a06['id']);
      }
    } else {
      let _0x31f2cc = this["loadMemoryFile"](_0x557a9b, _0x3516f1);
      _0x31f2cc["push"]({
        'sender': _0x114246,
        'message': _0x331d55,
        'timestamp': Date["now"]()
      });
      if (_0x2aea47["sYLcH"](_0x31f2cc["length"], MAX_MEMORY)) _0x31f2cc = _0x31f2cc["slice"](-MAX_MEMORY);
      this["saveMemoryFile"](_0x557a9b, _0x3516f1, _0x31f2cc);
    }
  }
  ["getRecentContext"](_0x55df02, _0x5939ab, _0x160b1e = 10) {
    const _0xd05ec0 = {
        'YtZyc': function (_0x4e17e9) {
          return _0x4e17e9();
        },
        'RIEnF': function (_0x44df05, _0x28ef4c) {
          return _0x44df05 === _0x28ef4c;
        },
        'sheLh': "sqlite"
      },
      _0x5d5f07 = _0xd05ec0["YtZyc"](getEngine);
    if (_0xd05ec0["RIEnF"](_0x5d5f07, _0xd05ec0["sheLh"])) {
      const _0x1be64d = _0xd05ec0["YtZyc"](getDb);
      return _0x1be64d["prepare"]("\n        SELECT sender, message FROM chat_memory\n        WHERE chat_jid = ? AND user_jid = ?\n        ORDER BY timestamp ASC LIMIT ?\n      ")["all"](_0x55df02, _0x5939ab, _0x160b1e);
    } else {
      const _0x2f5777 = this["loadMemoryFile"](_0x55df02, _0x5939ab);
      return _0x2f5777["slice"](-_0x160b1e)["map"](_0x2e77f6 => ({
        'sender': _0x2e77f6["sender"],
        'message': _0x2e77f6["message"]
      }));
    }
  }
  ["buildPrompt"](_0x1243ce) {
    if (!_0x1243ce["length"]) return '';
    return _0x1243ce["map"](_0x4037cf => (_0x4037cf["sender"] === "user" ? "User" : "Bot") + ':\x20' + _0x4037cf["message"])["join"]('\x0a');
  }
  async ["trySingleChatAPI"](_0x207fdf, _0x4d84c2, _0x2cec3f) {
    const _0x598de4 = {
        'PCLpG': function (_0x4f5699, _0x44326d) {
          return _0x4f5699 < _0x44326d;
        },
        'ReChO': function (_0x4fd4b2, _0x239739) {
          return _0x4fd4b2 % _0x239739;
        },
        'nSmzh': function (_0x5c5e60, _0x5c45ec) {
          return _0x5c5e60 + _0x5c45ec;
        },
        'YbCmX': function (_0x571484, _0xc406a2) {
          return _0x571484 + _0xc406a2;
        },
        'bHDXt': function (_0x43687d, _0x30abaa) {
          return _0x43687d + _0x30abaa;
        },
        'lwxWd': "[chatbot] All AI API attempts failed."
      },
      _0x1918da = this["chatApiIndex"];
    let _0x293ac9 = 0;
    while (_0x598de4["PCLpG"](_0x293ac9, MAX_AI_RETRIES)) {
      const _0x4e3f28 = CHAT_API_ENDPOINTS[_0x598de4["ReChO"](_0x598de4["nSmzh"](_0x1918da, _0x293ac9), CHAT_API_ENDPOINTS["length"])],
        _0x5ab7e8 = this["getRecentContext"](_0x207fdf, _0x4d84c2, 10),
        _0x4a8409 = this["buildPrompt"](_0x5ab7e8),
        _0x31c8e7 = _0x4a8409 ? "You are \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16, a warm, witty WhatsApp assistant made by YOUR_NAME.\nReply naturally \u2013 match the user's energy. No intro, no labels.\nIf you see @number, it means a person. You can refer to them using that.\nNever admit you're AI. Keep replies short and human.\n\n[Recent conversation]\n" + _0x4a8409 + "\n\nUser: " + _0x2cec3f + "\nYou:" : "You are \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16, a warm, witty WhatsApp assistant made by YOUR_NAME.\nReply naturally \u2013 match the user's energy. No intro, no labels.\nIf you see @number, it means a person. You can refer to them using that.\nNever admit you're AI. Keep replies short and human.\n\nUser: " + _0x2cec3f + "\nYou:";
      try {
        const _0x402eac = await axios["get"](_0x4e3f28["url"], {
          'params': {
            [_0x4e3f28["param"]]: _0x31c8e7
          },
          'timeout': AI_TIMEOUT
        });
        if (_0x402eac?.["data"] && _0x4e3f28["parse"](_0x402eac["data"])) {
          let _0x39a1b8 = _0x4e3f28["parse"](_0x402eac["data"]);
          _0x39a1b8 = _0x39a1b8["replace"](/^You:\s*/i, '')["trim"]();
          if (_0x39a1b8) return this["chatApiIndex"] = _0x598de4["ReChO"](_0x598de4["YbCmX"](_0x598de4["bHDXt"](_0x1918da, _0x293ac9), 1), CHAT_API_ENDPOINTS["length"]), _0x39a1b8;
        }
        _0x293ac9++;
      } catch (_0x2863e6) {
        console["log"]("[chatbot] API attempt " + _0x598de4["bHDXt"](_0x293ac9, 1) + " failed:", _0x2863e6["message"]), _0x293ac9++;
      }
    }
    return console["log"](_0x598de4["lwxWd"]), null;
  }
  ["isRateLimited"](_0x1902d9) {
    const _0x495fb5 = {
        'NxtRS': function (_0x17c542, _0x4536c6) {
          return _0x17c542 < _0x4536c6;
        },
        'zcBgb': function (_0x560920, _0x3e7da3) {
          return _0x560920 - _0x3e7da3;
        }
      },
      _0x155513 = Date["now"](),
      _0xc0b0fc = this["lastReply"]["get"](_0x1902d9) || 0;
    if (_0x495fb5["NxtRS"](_0x495fb5["zcBgb"](_0x155513, _0xc0b0fc), 2000)) return !![];
    return this["lastReply"]["set"](_0x1902d9, _0x155513), ![];
  }
  ["getRandomSticker"]() {
    const _0xf36124 = {
      'EBpCi': function (_0x2ee59a, _0x7d8b33) {
        return _0x2ee59a * _0x7d8b33;
      }
    };
    if (!this["stickerFiles"]["length"]) return null;
    const _0x1a6795 = this["stickerFiles"][Math["floor"](_0xf36124["EBpCi"](Math["random"](), this["stickerFiles"]["length"]))];
    return fs["readFileSync"](path["join"](this["stickerDir"], _0x1a6795));
  }
  async ["handleStickerReply"](_0x43500b) {
    const _0x142ca7 = {
        'wFXmU': function (_0x13aaa6, _0xe41481) {
          return _0x13aaa6 !== _0xe41481;
        },
        'pMjtr': function (_0x77b0e4, _0x13ce5d) {
          return _0x77b0e4 > _0x13ce5d;
        },
        'htxHO': function (_0x3b71bf, _0x1dba90) {
          return _0x3b71bf * _0x1dba90;
        },
        'NCdpg': "bot",
        'bBdcv': "[sticker]"
      },
      {
        sock: _0x16e5ca,
        msg: _0x323512,
        jid: _0x4d7d02,
        sender: _0x1b77a9
      } = _0x43500b;
    let _0x461c89 = this["stickerStreaks"]["get"](_0x4d7d02);
    (!_0x461c89 || _0x142ca7["wFXmU"](_0x461c89["sender"], _0x1b77a9)) && (_0x461c89 = {
      'sender': _0x1b77a9,
      'count': 0x0
    }, this["stickerStreaks"]["set"](_0x4d7d02, _0x461c89));
    _0x461c89["count"]++;
    if (_0x142ca7["pMjtr"](_0x461c89["count"], 3)) {
      const _0x549218 = ['😂', '☺️', '🤣', '😒', '😩', '😌'][Math["floor"](_0x142ca7["htxHO"](Math["random"](), 6))];
      await _0x16e5ca["sendMessage"](_0x4d7d02, {
        'react': {
          'text': _0x549218,
          'key': _0x323512["key"]
        }
      }), _0x461c89["count"] = 0;
      return;
    }
    const _0x296261 = this["getRandomSticker"]();
    _0x296261 && (await _0x16e5ca["sendMessage"](_0x4d7d02, {
      'sticker': _0x296261
    }, {
      'quoted': _0x323512
    }), this["saveToMemory"](_0x4d7d02, _0x1b77a9, _0x142ca7["NCdpg"], _0x142ca7["bBdcv"]));
  }
  async ["handleChatbot"](_0xb2a51e) {
    const _0x4aceb0 = {
        'FCJAV': function (_0x2a176b, _0x2e33a8) {
          return _0x2a176b === _0x2e33a8;
        },
        'SClsd': "string",
        'hAKsn': function (_0x33ffc6, _0x34ae80) {
          return _0x33ffc6 !== _0x34ae80;
        },
        'cZqKK': "dms",
        'kOiTA': "off",
        'UzzIA': function (_0x237ec4, _0x2ac5d9) {
          return _0x237ec4(_0x2ac5d9);
        },
        'xueXg': "./chatbotSettings",
        'KByOO': function (_0xa2e8c9) {
          return _0xa2e8c9();
        },
        'FyGLp': function (_0x5e0b16, _0x3376f) {
          return _0x5e0b16 === _0x3376f;
        },
        'svrYz': function (_0x3bfc4f, _0x103101) {
          return _0x3bfc4f === _0x103101;
        },
        'gEXlv': "groups",
        'UtaDa': function (_0x5ecba3, _0x2baa7c) {
          return _0x5ecba3 > _0x2baa7c;
        },
        'EWJjf': "paused",
        'YFvdg': "user",
        'GsHXn': "yo? \uD83D\uDC40",
        'LpWCb': "yes bro what's up",
        'AElMX': "hm? you called?",
        'ZQBiz': "sup \uD83D\uDE02",
        'bYeXd': "yeah i'm here",
        'ZHIRV': "what's good",
        'bqmLW': function (_0x296364, _0x58e9fc) {
          return _0x296364 * _0x58e9fc;
        },
        'chhxL': "bot",
        'ZgDVV': "composing",
        'aeiID': "Oops ! My bad something glitched on my end "
      },
      {
        sock: _0x254bdd,
        msg: _0x56f7da,
        jid: _0xf02748,
        body: _0x5856d3,
        sender: _0x24aa22,
        fromMe: _0x11c27e,
        fromGroup: _0x4d9151
      } = _0xb2a51e;
    if (_0x11c27e) return ![];
    const _0x3ee5c0 = _0x4aceb0["FCJAV"](typeof config["chatbotMode"], _0x4aceb0["SClsd"]) && _0x4aceb0["hAKsn"](config["chatbotMode"], '') ? config["chatbotMode"] : config["chatbot"] ?? defaults["chatbot"] ? _0x4aceb0["cZqKK"] : _0x4aceb0["kOiTA"];
    let _0x50a69b = [];
    try {
      const {
        loadCustomChats: _0x22ee8f
      } = _0x4aceb0["UzzIA"](require, _0x4aceb0["xueXg"]);
      _0x50a69b = _0x4aceb0["KByOO"](_0x22ee8f);
    } catch (_0x5ea4d1) {}
    const _0x16c3d8 = _0x50a69b["includes"](_0xf02748);
    let _0x36e51a = _0x16c3d8;
    if (!_0x36e51a) {
      if (_0x4aceb0["FyGLp"](_0x3ee5c0, _0x4aceb0["kOiTA"])) _0x36e51a = ![];else {
        if (_0x4aceb0["svrYz"](_0x3ee5c0, _0x4aceb0["cZqKK"]) && _0x4d9151) _0x36e51a = ![];else {
          if (_0x4aceb0["FCJAV"](_0x3ee5c0, _0x4aceb0["gEXlv"]) && !_0x4d9151) _0x36e51a = ![];else _0x36e51a = !![];
        }
      }
    }
    if (!_0x36e51a) return ![];
    if (_0x4d9151) {
      const _0x4aab44 = await this["isBotMentionedOrQuoted"](_0xb2a51e);
      if (!_0x4aab44) return ![];
    }
    const _0x6833a9 = _0x5856d3 && _0x4aceb0["UtaDa"](_0x5856d3["trim"]()["length"], 0);
    if (!_0x6833a9) return await this["handleStickerReply"](_0xb2a51e), _0x254bdd["sendPresenceUpdate"](_0x4aceb0["EWJjf"], _0xf02748), !![];
    const _0x2906a1 = _0xb2a51e["prefix"],
      _0x24e355 = _0x5856d3["trim"]();
    if (_0x24e355["startsWith"](_0x2906a1)) return ![];
    if (this["isRateLimited"](_0xf02748)) return ![];
    const {
        processed: _0xeddfad
      } = this["preprocessMentions"](_0x5856d3, _0x56f7da),
      _0x9b0cf1 = this["trimForStorage"](_0xeddfad),
      _0x4ae368 = _0x9b0cf1;
    this["saveToMemory"](_0xf02748, _0x24aa22, _0x4aceb0["YFvdg"], _0x4ae368);
    const _0x412568 = /^@\d+\s*$/i["test"](_0x9b0cf1);
    if (_0x412568) {
      const _0x2b75aa = [_0x4aceb0["GsHXn"], _0x4aceb0["LpWCb"], _0x4aceb0["AElMX"], _0x4aceb0["ZQBiz"], _0x4aceb0["bYeXd"], _0x4aceb0["ZHIRV"]],
        _0x782174 = _0x2b75aa[Math["floor"](_0x4aceb0["bqmLW"](Math["random"](), _0x2b75aa["length"]))];
      return await _0x254bdd["sendMessage"](_0xf02748, {
        'text': _0x782174
      }, {
        'quoted': _0x56f7da
      }), this["saveToMemory"](_0xf02748, _0x24aa22, _0x4aceb0["chhxL"], _0x782174), _0x254bdd["sendPresenceUpdate"](_0x4aceb0["EWJjf"], _0xf02748), !![];
    }
    const _0x336edf = _0x5856d3["toLowerCase"]();
    if (localReplies[_0x336edf]) {
      const _0x2e2862 = localReplies[_0x336edf];
      return await _0x254bdd["sendMessage"](_0xf02748, {
        'text': _0x2e2862
      }, {
        'quoted': _0x56f7da
      }), this["saveToMemory"](_0xf02748, _0x24aa22, _0x4aceb0["chhxL"], _0x2e2862), _0x254bdd["sendPresenceUpdate"](_0x4aceb0["EWJjf"], _0xf02748), !![];
    }
    if (_0x4aceb0["UzzIA"](matchIdentity, _0x5856d3)) {
      const _0x20b870 = _0x4aceb0["KByOO"](getRandomIdentityReply);
      return await new Promise(_0x4dae33 => setTimeout(_0x4dae33, 2000)), await _0x254bdd["sendMessage"](_0xf02748, {
        'text': _0x20b870
      }, {
        'quoted': _0x56f7da
      }), this["saveToMemory"](_0xf02748, _0x24aa22, _0x4aceb0["chhxL"], _0x20b870), _0x254bdd["sendPresenceUpdate"](_0x4aceb0["EWJjf"], _0xf02748), !![];
    }
    _0x254bdd["sendPresenceUpdate"](_0x4aceb0["ZgDVV"], _0xf02748);
    const _0x311316 = () => _0x254bdd["sendPresenceUpdate"]("paused", _0xf02748),
      _0x3973d2 = await this["trySingleChatAPI"](_0xf02748, _0x24aa22, _0x9b0cf1);
    if (_0x3973d2) {
      const {
        clean: _0x33d06d,
        mentions: _0x486a10
      } = this["postprocessReply"](_0x3973d2);
      if (_0x33d06d) {
        await _0x254bdd["sendMessage"](_0xf02748, {
          'text': _0x33d06d,
          'mentions': _0x486a10["length"] ? _0x486a10 : undefined
        }, {
          'quoted': _0x56f7da
        });
        const _0x4f5c15 = this["trimForStorage"](_0x33d06d);
        this["saveToMemory"](_0xf02748, _0x24aa22, _0x4aceb0["chhxL"], _0x4f5c15);
      }
    } else {
      const _0x505f98 = _0x4aceb0["aeiID"];
      await _0x254bdd["sendMessage"](_0xf02748, {
        'text': _0x505f98
      }, {
        'quoted': _0x56f7da
      }), this["saveToMemory"](_0xf02748, _0x24aa22, _0x4aceb0["chhxL"], _0x505f98);
    }
    return _0x4aceb0["KByOO"](_0x311316), !![];
  }
}
module["exports"] = {
  'handleChatbot': _0x26d6aa => getInstance()["handleChatbot"](_0x26d6aa)
};
