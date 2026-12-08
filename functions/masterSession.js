const fs = require('fs'),
  path = require("path"),
  readline = require("readline"),
  pino = require("pino"),
  NodeCache = require("node-cache"),
  chalk = require("chalk"),
  {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore,
    delay,
    Browsers
  } = require("@whiskeysockets/baileys"),
  {
    applyMegaId
  } = require("../lib/megaId"),
  logger = require("../lib/logger"),
  defaults = require("../defaults"),
  {
    createConfig
  } = require("./configFactory"),
  {
    run: runConfigContext
  } = require("../lib/configContext"),
  {
    buildAllStores
  } = require("./baileysStore"),
  tokenStore = require("./tokenStore"),
  activeSockets = require("./activeSockets"),
  {
    sendInteractive
  } = require("../lib/interactiveControl"),
  SESSION_DIR = path["join"](__dirname, '..', "session"),
  SESSIONS_DIR = path["join"](__dirname, '..', "sessions"),
  CONFIG_FILE = path["join"](__dirname, '..', "data", "config.json"),
  STARTUP_IMAGE = path["join"](__dirname, '..', "assets", "backup", "botimage.jpg"),
  BOT_CHANNEL = "https://whatsapp.com/channel/0029Vb6RoNb0bIdgZPwcst2Y",
  BOT_GROUP = "https://chat.whatsapp.com/IsVD8tBoIsH4es4nq8moNv?mode=hq2tcli",
  GROUP_INVITE = "IsVD8tBoIsH4es4nq8moNv",
  PAIR_SITE = (process["env"]["PAIR_SITE_URL"] || "https://vanguardmdpair.onrender.com")["replace"](/\/$/, '');
if (!fs["existsSync"](SESSION_DIR)) fs["mkdirSync"](SESSION_DIR, {
  'recursive': !![]
});
if (!fs["existsSync"](SESSIONS_DIR)) fs["mkdirSync"](SESSIONS_DIR, {
  'recursive': !![]
});
const hasTTY = Boolean(process["stdin"]["isTTY"] && process["stdout"]["isTTY"]),
  rl = hasTTY ? readline["createInterface"]({
    'input': process["stdin"],
    'output': process["stdout"]
  }) : null,
  question = _0x5c4bab => {
    if (!rl || rl["closed"]) return Promise["resolve"]('');
    return new Promise(_0x5c45f9 => rl["question"](_0x5c4bab, _0x5c45f9));
  },
  cleanPhone = _0x1546f2 => String(_0x1546f2 || '')["replace"](/[^0-9]/g, '')["trim"]();
function isCredsComplete(_0x1349b5) {
  const _0x561ce9 = {
    'momzf': function (_0x40cf0e, _0x144758) {
      return _0x40cf0e(_0x144758);
    },
    'BAZGw': function (_0x20d476, _0x307781) {
      return _0x20d476 === _0x307781;
    }
  };
  return _0x561ce9["momzf"](Boolean, _0x1349b5 && _0x1349b5['me'] && _0x1349b5['me']['id'] && _0x561ce9["BAZGw"](_0x1349b5["registered"], !![]));
}
function isCredsUsable(_0x2aa236) {
  const _0x4cf308 = {
    'luhbH': function (_0x3a5be6, _0x52816b) {
      return _0x3a5be6(_0x52816b);
    }
  };
  return _0x4cf308["luhbH"](Boolean, _0x2aa236 && _0x2aa236['me'] && _0x2aa236['me']['id']);
}
async function readAndHealCreds(_0xb4abc0, {
  maxWaitMs = 15000
} = {}) {
  const _0x58d07b = {
      'dowLv': function (_0x11c1e5, _0x1d1470) {
        return _0x11c1e5 < _0x1d1470;
      },
      'feIzr': function (_0x5f48be, _0x509771) {
        return _0x5f48be - _0x509771;
      },
      'scOgB': "utf8",
      'LAGOG': function (_0x2c783e, _0x13d013) {
        return _0x2c783e(_0x13d013);
      },
      'DzwaQ': function (_0x3fa13b, _0x14c29b) {
        return _0x3fa13b(_0x14c29b);
      },
      'iGTlW': function (_0x6189e7, _0x3462e2) {
        return _0x6189e7 > _0x3462e2;
      },
      'vSchP': function (_0x554596, _0x46fae4) {
        return _0x554596 - _0x46fae4;
      }
    },
    _0x80a306 = Date["now"]();
  let _0x4ce811 = null;
  while (_0x58d07b["dowLv"](_0x58d07b["feIzr"](Date["now"](), _0x80a306), maxWaitMs)) {
    if (fs["existsSync"](_0xb4abc0)) try {
      _0x4ce811 = JSON["parse"](fs["readFileSync"](_0xb4abc0, _0x58d07b["scOgB"]));
    } catch (_0x38501e) {
      _0x4ce811 = null;
    }
    if (_0x58d07b["LAGOG"](isCredsComplete, _0x4ce811)) return _0x4ce811;
    if (_0x58d07b["DzwaQ"](isCredsUsable, _0x4ce811) && _0x58d07b["iGTlW"](_0x58d07b["vSchP"](Date["now"](), _0x80a306), 4000)) {
      _0x4ce811["registered"] = !![];
      try {
        fs["writeFileSync"](_0xb4abc0, JSON["stringify"](_0x4ce811, null, 2));
      } catch (_0x1975c7) {}
      return _0x4ce811;
    }
    await _0x58d07b["DzwaQ"](delay, 400);
  }
  if (_0x58d07b["LAGOG"](isCredsUsable, _0x4ce811)) {
    _0x4ce811["registered"] = !![];
    try {
      fs["writeFileSync"](_0xb4abc0, JSON["stringify"](_0x4ce811, null, 2));
    } catch (_0x2d0b4c) {}
    return _0x4ce811;
  }
  return null;
}
const hasExistingSession = () => {
    const _0x33669e = {
      'RAFNu': "creds.json",
      'HkRVH': function (_0x580a07, _0x828e7a) {
        return _0x580a07 >= _0x828e7a;
      }
    };
    try {
      const _0x4b2780 = fs["readdirSync"](SESSION_DIR);
      if (!_0x4b2780["includes"](_0x33669e["RAFNu"])) return ![];
      const _0x1cc278 = _0x4b2780["filter"](_0x4a87ad => _0x4a87ad["startsWith"]("app-state-sync-key-") || _0x4a87ad["startsWith"]("app-state-sync-version-") || _0x4a87ad["startsWith"]("sender-key-") || _0x4a87ad["startsWith"]("session-") || _0x4a87ad["startsWith"]("pre-key-"));
      return _0x33669e["HkRVH"](_0x1cc278["length"], 2);
    } catch {
      return ![];
    }
  },
  loadSessionFromId = async _0xcedc7c => {
    const _0x2ffc31 = {
      'KMjQo': "VANGUARD-MD;;;",
      'VKhLV': "Invalid format",
      'TGxJO': function (_0x34e943, _0x27acc5) {
        return _0x34e943 < _0x27acc5;
      },
      'vWBnR': "Session data too short",
      'qTDEW': "base64",
      'VdWor': "utf8",
      'OeNzh': "Invalid creds.json structure",
      'OyVbn': "creds.json"
    };
    if (!_0xcedc7c["startsWith"](_0x2ffc31["KMjQo"])) throw new Error(_0x2ffc31["VKhLV"]);
    const _0x595221 = _0xcedc7c["replace"](_0x2ffc31["KMjQo"], '');
    if (!_0x595221 || _0x2ffc31["TGxJO"](_0x595221["length"], 100)) throw new Error(_0x2ffc31["vWBnR"]);
    const _0x120da3 = Buffer["from"](_0x595221, _0x2ffc31["qTDEW"]),
      _0x323c8c = JSON["parse"](_0x120da3["toString"](_0x2ffc31["VdWor"]));
    if (!_0x323c8c || !_0x323c8c['me'] || !_0x323c8c['me']['id']) throw new Error(_0x2ffc31["OeNzh"]);
    fs["rmSync"](SESSION_DIR, {
      'recursive': !![],
      'force': !![]
    }), fs["mkdirSync"](SESSION_DIR, {
      'recursive': !![]
    }), fs["writeFileSync"](path["join"](SESSION_DIR, _0x2ffc31["OyVbn"]), _0x120da3);
  },
  getEnvPhone = () => cleanPhone(process["env"]["PHONE_NUMBER"] || process["env"]["PHONE"] || ''),
  resolvePhone = async (_0xefe717 = '') => {
    const _0x14467f = {
        'vOSng': function (_0x9244c0, _0x5d06dd) {
          return _0x9244c0(_0x5d06dd);
        },
        'plngy': function (_0x14de68) {
          return _0x14de68();
        },
        'MJPMp': "\n  Enter WhatsApp number with country code",
        'vaDdc': "  Example: YOUR_WHATSAPP_NUMBER\n",
        'LoApf': function (_0x192252, _0x1a67ed) {
          return _0x192252(_0x1a67ed);
        },
        'jgadT': "  \u27A4 Number: ",
        'sCdIJ': function (_0x46633e, _0x361ae1) {
          return _0x46633e(_0x361ae1);
        },
        'MzeDr': function (_0x80a6af, _0x2a46d4) {
          return _0x80a6af < _0x2a46d4;
        },
        'FnvtP': "Invalid number",
        'rmcqz': "No PHONE_NUMBER configured"
      },
      _0xc95861 = _0x14467f["vOSng"](cleanPhone, _0xefe717);
    if (_0xc95861) return _0xc95861;
    const _0x4e7c22 = _0x14467f["plngy"](getEnvPhone);
    if (_0x4e7c22) return _0x4e7c22;
    if (rl && !rl["closed"]) {
      console["log"](chalk["white"](_0x14467f["MJPMp"])), console["log"](chalk["gray"](_0x14467f["vaDdc"]));
      const _0x286959 = await _0x14467f["LoApf"](question, chalk["green"](_0x14467f["jgadT"])),
        _0x422d4e = _0x14467f["sCdIJ"](cleanPhone, _0x286959);
      if (!_0x422d4e || _0x14467f["MzeDr"](_0x422d4e["length"], 7)) return console["error"](_0x14467f["FnvtP"]), null;
      return _0x422d4e;
    }
    return console["error"](_0x14467f["rmcqz"]), null;
  };
async function fetchPairSiteSession(_0x4eb9a2, _0x57bd0b) {
  const _0x4da803 = {
      'Vxclr': function (_0x415e97, _0x3dd8a2) {
        return _0x415e97 + _0x3dd8a2;
      },
      'lpvgd': "Pair site offline: ",
      'YTAZr': function (_0x55558f, _0x2882e7) {
        return _0x55558f(_0x2882e7);
      },
      'OuKpc': function (_0x2b8cf0, _0x2fd84c) {
        return _0x2b8cf0 < _0x2fd84c;
      },
      'SmMlW': "Invalid phone number",
      'msEeY': function (_0x1e307e, _0x33358d, _0xe58230) {
        return _0x1e307e(_0x33358d, _0xe58230);
      },
      'IJwpE': "POST",
      'qtaBF': "application/json",
      'CEgjU': "Pair site refused session: ",
      'crJbH': "Unknown",
      'xIVnn': function (_0x4054a1, _0x20675d) {
        return _0x4054a1 - _0x20675d;
      },
      'dqWnf': function (_0xfcdc24, _0x280394) {
        return _0xfcdc24(_0x280394);
      },
      'VgEZC': function (_0x54cd3b, _0x4d5335) {
        return _0x54cd3b === _0x4d5335;
      },
      'doZrI': "already_paired",
      'IbpTj': "base64",
      'kJRTL': "utf8",
      'zmOOj': "Creds missing me.id",
      'zxMAz': function (_0x13e617, _0x2d38a4) {
        return _0x13e617 === _0x2d38a4;
      },
      'MvLuj': "Session not found",
      'IUPlC': "Pair site session lost",
      'edKaR': "Pair site timeout"
    },
    _0xecefa3 = _0x4da803["YTAZr"](String, _0x4eb9a2)["replace"](/[^0-9]/g, '');
  if (_0x4da803["OuKpc"](_0xecefa3["length"], 9)) throw new Error(_0x4da803["SmMlW"]);
  const _0xe8db20 = await _0x4da803["msEeY"](fetch, PAIR_SITE + "/generate-max", {
    'method': _0x4da803["IJwpE"],
    'headers': {
      'Content-Type': _0x4da803["qtaBF"]
    },
    'body': JSON["stringify"]({
      'phone': _0xecefa3
    })
  })["then"](_0x37d068 => _0x37d068["json"]())["catch"](_0x302762 => {
    throw new Error(_0x4da803["Vxclr"](_0x4da803["lpvgd"], _0x302762["message"]));
  });
  if (!_0xe8db20["success"] || !_0xe8db20["sessionId"]) throw new Error(_0x4da803["Vxclr"](_0x4da803["CEgjU"], _0xe8db20["error"] || _0x4da803["crJbH"]));
  const _0x2b566a = _0xe8db20["sessionId"],
    _0x239dc7 = Date["now"]();
  let _0x178d46 = ![];
  while (_0x4da803["OuKpc"](_0x4da803["xIVnn"](Date["now"](), _0x239dc7), 180000)) {
    if (!_0x178d46) {
      const _0x5ef462 = await _0x4da803["YTAZr"](fetch, PAIR_SITE + "/getcode/" + _0x2b566a)["then"](_0x2755ec => _0x2755ec["json"]())["catch"](() => ({}));
      if (_0x5ef462["code"]) {
        _0x178d46 = !![];
        if (_0x57bd0b) _0x4da803["dqWnf"](_0x57bd0b, _0x5ef462["code"]);
      } else _0x4da803["VgEZC"](_0x5ef462["status"], _0x4da803["doZrI"]) && (_0x178d46 = !![]);
    }
    const _0x3f6a49 = await _0x4da803["dqWnf"](fetch, PAIR_SITE + "/getcreds/" + _0x2b566a)["then"](_0x39bccf => _0x39bccf["json"]())["catch"](() => ({}));
    if (_0x3f6a49["success"] && _0x3f6a49["creds"]) {
      const _0x474776 = Buffer["from"](_0x3f6a49["creds"], _0x4da803["IbpTj"]),
        _0x520ba4 = JSON["parse"](_0x474776["toString"](_0x4da803["kJRTL"]));
      if (!_0x520ba4?.['me']?.['id']) throw new Error(_0x4da803["zmOOj"]);
      return _0x474776;
    }
    if (_0x4da803["zxMAz"](_0x3f6a49["error"], _0x4da803["MvLuj"])) throw new Error(_0x4da803["IUPlC"]);
    await _0x4da803["YTAZr"](delay, 2500);
  }
  throw new Error(_0x4da803["edKaR"]);
}
const autoJoinCommunity = async (_0x167714, _0x559b8b) => {
  const _0x23b34d = {
      'qQSlU': ".joined",
      'SQzpy': function (_0x36e282, _0x97a65) {
        return _0x36e282(_0x97a65);
      }
    },
    _0x276a6c = path["join"](_0x559b8b, _0x23b34d["qQSlU"]);
  if (fs["existsSync"](_0x276a6c)) return;
  await _0x23b34d["SQzpy"](delay, 8000);
  try {
    const _0x4bbd9f = await _0x167714["getNewsletterInfo"](BOT_CHANNEL);
    if (_0x4bbd9f?.['id']) await _0x167714["newsletterFollow"](_0x4bbd9f['id']);
  } catch (_0x3e9913) {}
  await _0x23b34d["SQzpy"](delay, 3000);
  try {
    await _0x167714["groupAcceptInvite"](GROUP_INVITE);
  } catch (_0x37856a) {}
  try {
    fs["mkdirSync"](_0x559b8b, {
      'recursive': !![]
    }), fs["writeFileSync"](_0x276a6c, new Date()["toISOString"]());
  } catch (_0xc73f55) {}
};
let masterKeepAlive = null,
  currentMasterSock = null,
  replacingSession = ![];
function beginReplace() {
  replacingSession = !![];
}
function endReplace() {
  replacingSession = ![];
}
function startKeepAlive() {
  const _0x4bec49 = {
    'QnexQ': function (_0x74cf1b, _0x1b3f87, _0x18a2f3) {
      return _0x74cf1b(_0x1b3f87, _0x18a2f3);
    }
  };
  if (masterKeepAlive) return;
  masterKeepAlive = _0x4bec49["QnexQ"](setInterval, () => {}, 1000);
}
function stopKeepAlive() {
  const _0x284499 = {
    'pnLAl': function (_0xe321ea, _0x51e6d1) {
      return _0xe321ea(_0x51e6d1);
    }
  };
  masterKeepAlive && (_0x284499["pnLAl"](clearInterval, masterKeepAlive), masterKeepAlive = null);
}
async function startVanguard(_0xda8b96 = null, _0x28c9b7, _0x1f7abd, _0x52693d = null) {
  const _0x36ae15 = {
    'hFbcR': function (_0x56d1e1, _0x1f636e) {
      return _0x56d1e1 + _0x1f636e;
    },
    'aXHBs': "  \uD83D\uDD11  PAIRING CODE: ",
    'MrIbQ': "\n  \uD83D\uDC49 WhatsApp \u2192 Linked Devices \u2192 Link with phone number\n",
    'wOKCR': function (_0x3be1b4, _0x5c082e, _0x48e5e6, _0x58a3bc) {
      return _0x3be1b4(_0x5c082e, _0x48e5e6, _0x58a3bc);
    },
    'PrePD': "master",
    'NFEuw': function (_0x4cb79a, _0x1fa193) {
      return _0x4cb79a === _0x1fa193;
    },
    'nLGXK': "open",
    'tNqIP': "\u2705 Socket connected",
    'qJxfa': "creds.json",
    'FlAYz': function (_0x4218c6, _0x487ae7, _0x72b94e) {
      return _0x4218c6(_0x487ae7, _0x72b94e);
    },
    'whrms': "\u274C Creds never became usable. Please retry pairing.",
    'KMxwv': function (_0x4595dc) {
      return _0x4595dc();
    },
    'iyWmv': "\u2705 Connected master",
    'dvPPZ': function (_0x8ff27c, _0x2c758f, _0x3b949f) {
      return _0x8ff27c(_0x2c758f, _0x3b949f);
    },
    'lopIp': function (_0x523728, _0x17d7a0) {
      return _0x523728 + _0x17d7a0;
    },
    'ephjX': "@s.whatsapp.net",
    'qEoeB': function (_0x4e2ef2, _0x245846) {
      return _0x4e2ef2(_0x245846);
    },
    'DSxgA': "../lib/utils",
    'OHmGP': function (_0x291b45, _0xfdae97) {
      return _0x291b45 + _0xfdae97;
    },
    'QAodW': "LIVE",
    'aXtBl': "Master token registration error:",
    'mVTQm': function (_0x1dc6d1, _0x270c80) {
      return _0x1dc6d1 + _0x270c80;
    },
    'dHHfO': "Not set",
    'bBBoL': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
    'NwLiO': "public",
    'tSbAG': "none",
    'dWsVV': "[none]",
    'coLcc': "en-GB",
    'IfFCz': "Africa/Nairobi",
    'EVcBz': "2-digit",
    'BaEzG': "numeric",
    'szjsk': function (_0x403ffc, _0x1ddb7d) {
      return _0x403ffc + _0x1ddb7d;
    },
    'anRPh': function (_0x57cba5, _0x28c729) {
      return _0x57cba5 + _0x28c729;
    },
    'zlcIS': function (_0xb0e64c, _0x1af4d0) {
      return _0xb0e64c + _0x1af4d0;
    },
    'LXBcq': function (_0x5d6bcd, _0x4baf71) {
      return _0x5d6bcd + _0x4baf71;
    },
    'JbFbo': function (_0x186d33, _0x2eaa75) {
      return _0x186d33 + _0x2eaa75;
    },
    'TDkhS': "\u2554\u2550\u2550\u2550\u2501\u2500\u2500\u2500\u2501\u2501\u2501\u2500\u2550\u2550\u2550\u2557\n",
    'ZykBy': "\u255A\u2550\u2550\u2550\u2501\u2500\u2500\u2500\u2501\u2501\u2501\u2500\u2550\u2550\u2550\u255D\n",
    'PmozA': " \u25A0Tele: t.me/vanguardmd\n",
    'OaVfg': " \u25A0Tele: t.me/vangaurdmdbot\n",
    'zpQOz': "\u255A\u2550\u2550\u2550\u2501\u2500\u2500\u2500\u2501\u2501\u2501\u2500\u2550\u2550\u2550\u255D",
    'AFENE': function (_0x192153, _0x1deeb9, _0x2f68ac) {
      return _0x192153(_0x1deeb9, _0x2f68ac);
    },
    'mgsah': "copy",
    'VmeCI': "\uD83D\uDCCB Copy Token",
    'bAjWf': "url",
    'cpuym': "\uD83C\uDF10 Open Dashboard",
    'eeKpJ': "Master startup buttons failed:",
    'QCIWd': function (_0x1a760f, _0x5b6838) {
      return _0x1a760f(_0x5b6838);
    },
    'UAdbe': "../lib/messageStore",
    'pvFVC': function (_0x49435d) {
      return _0x49435d();
    },
    'jmBYI': "../commands/autobio",
    'VtGkF': function (_0x21c9ae, _0x5ab4c3, _0x2bfc40) {
      return _0x21c9ae(_0x5ab4c3, _0x2bfc40);
    },
    'tmnsO': "../lib/followChannel",
    'yMOIJ': "../main",
    'KfCkt': "close",
    'CoKzf': "\uD83D\uDD01 Master: replace in progress, skipping reconnect",
    'aiJYc': "LOGGEDOUT",
    'KpNyz': "\u26A0\uFE0F Master Bot Logged Out Please Re-Authenticate \u26A0\uFE0F",
    'ymbmG': function (_0x52aa82, _0x5dbcc1) {
      return _0x52aa82 > _0x5dbcc1;
    },
    'cBWCQ': "function",
    'aAsuz': "\uD83D\uDD04 Disconnected. Reconnecting...",
    'CTWxi': function (_0x266409, _0x2676bf, _0x3bb30f, _0x3d7235, _0x5e9ee8) {
      return _0x266409(_0x2676bf, _0x3bb30f, _0x3d7235, _0x5e9ee8);
    },
    'UeSch': function (_0x156203, _0x26d370) {
      return _0x156203 < _0x26d370;
    },
    'WDYED': function (_0x175908, _0x1628d2) {
      return _0x175908(_0x1628d2);
    },
    'tNFEZ': function (_0x449e54, _0x37a2fb, _0x233497, _0x286f95, _0xaf4bc6) {
      return _0x449e54(_0x37a2fb, _0x233497, _0x286f95, _0xaf4bc6);
    },
    'UlSIB': "\n\u274C Max pairing retries reached. WhatsApp rejected the connection.",
    'QjRCi': "   This usually happens if the session folder is stale.",
    'dGTtp': "   Please delete the \"session\" folder and restart the bot.\n",
    'AqUpA': "../lib/anticallhelper",
    'dxUaA': "\u26A0\uFE0F Cannot pair master: no valid phone number available.",
    'maWfT': "\n\uD83D\uDD12 Requesting For Pair Code ...",
    'dBbYs': function (_0x3a8fa6, _0x1c221c) {
      return _0x3a8fa6(_0x1c221c);
    },
    'bNLWY': "fatal",
    'bGvVg': function (_0x5a3472, _0x86ce36) {
      return _0x5a3472(_0x86ce36);
    },
    'csBPp': function (_0x233b27, _0x2ea9ca) {
      return _0x233b27(_0x2ea9ca);
    },
    'vaURu': "creds.update",
    'BHERI': "connection.update",
    'TaYhD': "call",
    'mrusg': "\u274C Start error:",
    'IVPZv': function (_0x497db6, _0x52cd28, _0x487177, _0x41451f, _0x854b02) {
      return _0x497db6(_0x52cd28, _0x487177, _0x41451f, _0x854b02);
    }
  };
  try {
    if (currentMasterSock) {
      try {
        currentMasterSock["end"]();
      } catch (_0x482e50) {}
      currentMasterSock = null;
    }
    let {
      state: _0x17db21,
      saveCreds: _0x2ecbbe
    } = await _0x36ae15["WDYED"](useMultiFileAuthState, SESSION_DIR);
    const _0x26790b = _0x17db21["creds"]?.['me']?.['id'] ? _0x17db21["creds"]['me']['id']["split"](':')[0]["split"]('@')[0] : null;
    _0x26790b && (_0x28c9b7["ownerNumber"] = _0x26790b, _0x28c9b7["ownerJid"] = _0x17db21["creds"]['me']['id']);
    if (!_0x17db21["creds"]["registered"]) {
      const _0x32639a = await _0x36ae15["QCIWd"](resolvePhone, _0xda8b96);
      if (!_0x32639a) return console["error"](_0x36ae15["dxUaA"]), null;
      console["log"](chalk["cyan"](_0x36ae15["maWfT"]));
      const _0x5189e0 = await _0x36ae15["VtGkF"](fetchPairSiteSession, _0x32639a, _0x1c8fc1 => {
        console["log"](_0x36ae15["hFbcR"](_0x36ae15["hFbcR"](chalk["bgBlack"]["yellow"]["bold"](_0x36ae15["aXHBs"]), '\x20'), chalk["bgBlack"]["green"]["bold"](_0x1c8fc1))), console["log"](chalk["yellow"](_0x36ae15["MrIbQ"]));
      });
      fs["writeFileSync"](path["join"](SESSION_DIR, _0x36ae15["qJxfa"]), _0x5189e0);
      const _0x38acd6 = await _0x36ae15["WDYED"](useMultiFileAuthState, SESSION_DIR);
      _0x17db21 = _0x38acd6["state"], _0x2ecbbe = _0x38acd6["saveCreds"];
    }
    const {
        version: _0x240ccc
      } = await _0x36ae15["pvFVC"](fetchLatestBaileysVersion),
      _0x124d67 = new NodeCache(),
      _0x521f0b = _0x36ae15["dBbYs"](makeWASocket, {
        'version': _0x240ccc,
        'logger': _0x36ae15["QCIWd"](pino, {
          'level': _0x36ae15["bNLWY"]
        }),
        'printQRInTerminal': ![],
        'browser': Browsers["android"]('14'),
        'auth': {
          'creds': _0x17db21["creds"],
          'keys': _0x36ae15["AFENE"](makeCacheableSignalKeyStore, _0x17db21["keys"], _0x36ae15["bGvVg"](pino, {
            'level': _0x36ae15["bNLWY"]
          }))
        },
        'markOnlineOnConnect': ![],
        'generateHighQualityLinkPreview': !![],
        'syncFullHistory': ![],
        'getMessage': async _0x20c34e => undefined,
        'msgRetryCounterCache': _0x124d67,
        'defaultQueryTimeoutMs': 0xea60,
        'connectTimeoutMs': 0xea60,
        'keepAliveIntervalMs': 0x2710
      });
    _0x36ae15["csBPp"](applyMegaId, _0x521f0b), currentMasterSock = _0x521f0b, activeSockets["register"](_0x36ae15["PrePD"], _0x521f0b, _0x36ae15["PrePD"], SESSION_DIR);
    const _0x7947b = {
      'paired': ![],
      'reconnectAttempts': 0x0,
      'maxReconnects': 0x5
    };
    return _0x521f0b['ev']['on'](_0x36ae15["vaURu"], _0x2ecbbe), _0x521f0b['ev']['on'](_0x36ae15["BHERI"], async _0x4a98da => {
      const {
        connection: _0x4f654d,
        lastDisconnect: _0x2b503e
      } = _0x4a98da;
      if (_0x36ae15["NFEuw"](_0x4f654d, _0x36ae15["nLGXK"])) {
        _0x7947b["paired"] = !![], console["log"](chalk["green"](_0x36ae15["tNqIP"]));
        const _0x573980 = path["join"](SESSION_DIR, _0x36ae15["qJxfa"]),
          _0x61831e = await _0x36ae15["FlAYz"](readAndHealCreds, _0x573980, {
            'maxWaitMs': 0x4e20
          });
        if (!_0x61831e) {
          console["error"](chalk["red"](_0x36ae15["whrms"]));
          return;
        }
        !_0x28c9b7["ownerNumber"] && _0x61831e['me']?.['id'] && (_0x28c9b7["ownerNumber"] = _0x61831e['me']['id']["split"](':')[0]["split"]('@')[0], _0x28c9b7["ownerJid"] = _0x61831e['me']['id']);
        if (rl && !rl["closed"]) rl["close"]();
        _0x36ae15["KMxwv"](stopKeepAlive), console["log"](chalk["green"](_0x36ae15["iyWmv"]));
        try {
          await _0x36ae15["dvPPZ"](buildAllStores, _0x521f0b, SESSION_DIR);
        } catch (_0x4c2875) {}
        try {
          const _0x473ca7 = _0x28c9b7["ownerJid"] || (_0x28c9b7["ownerNumber"] ? _0x36ae15["lopIp"](_0x28c9b7["ownerNumber"], _0x36ae15["ephjX"]) : null);
          if (_0x473ca7 && _0x521f0b["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
            const _0x2756c5 = await _0x521f0b["signalRepository"]["lidMapping"]["getLIDForPN"](_0x473ca7);
            if (_0x2756c5) _0x28c9b7["ownerLid"] = _0x2756c5;
          }
        } catch (_0x5d092f) {}
        try {
          const {
              updateGroupCache: _0x5ae081,
              sleep: _0x598369
            } = _0x36ae15["qEoeB"](require, _0x36ae15["DSxgA"]),
            _0x442494 = await _0x521f0b["groupFetchAllParticipating"]();
          for (const [_0x53d914, _0x19a942] of Object["entries"](_0x442494)) {
            try {
              const _0x3bcae8 = _0x521f0b["user"]?.['id'] || '',
                _0x46ca3c = _0x3bcae8["split"](':')[0]["split"]('@')[0],
                _0x54fcce = _0x36ae15["OHmGP"](_0x46ca3c, _0x36ae15["ephjX"]),
                _0x40e3f9 = _0x19a942["participants"]?.["some"](_0x5b406b => (_0x5b406b['id'] === _0x54fcce || _0x5b406b['id']["split"](':')[0]["split"]('@')[0] === _0x46ca3c) && (_0x5b406b["admin"] === "admin" || _0x5b406b["admin"] === "superadmin"));
              if (_0x40e3f9) _0x36ae15["FlAYz"](_0x5ae081, _0x53d914, _0x19a942);
            } catch (_0x85f583) {}
            await _0x36ae15["qEoeB"](_0x598369, 1000);
          }
        } catch (_0x1cf723) {}
        let _0x59e806 = null;
        try {
          const _0x25f755 = (_0x521f0b["user"]?.['id'] || '')["split"](':')[0]["split"]('@')[0] || null;
          _0x59e806 = tokenStore["ensureTokenForBot"](_0x36ae15["PrePD"], _0x25f755);
          if (_0x59e806) tokenStore["setStatus"](_0x59e806, _0x36ae15["QAodW"]);
        } catch (_0x12be8b) {
          console["error"](_0x36ae15["aXtBl"], _0x12be8b["message"]);
        }
        await _0x36ae15["qEoeB"](delay, 1000);
        try {
          const _0x41bd2b = _0x36ae15["mVTQm"](_0x28c9b7["ownerNumber"] || defaults["ownerNumber"], _0x36ae15["ephjX"]),
            _0x2f8132 = _0x28c9b7["ownerNumber"] || defaults["ownerNumber"] || _0x36ae15["dHHfO"],
            _0x5240c7 = _0x28c9b7["botName"] || defaults["botName"] || _0x36ae15["bBBoL"],
            _0x170030 = (_0x28c9b7["mode"] || defaults["mode"] || _0x36ae15["NwLiO"])["toUpperCase"](),
            _0x1d1da0 = _0x28c9b7["prefix"] || defaults["prefix"] || '.',
            _0x63f9a0 = _0x36ae15["NFEuw"](_0x1d1da0, '') || _0x36ae15["NFEuw"](_0x1d1da0, _0x36ae15["tSbAG"]) ? _0x36ae15["dWsVV"] : '[' + _0x1d1da0 + ']',
            _0x559df5 = Object["keys"](_0x1f7abd)["length"],
            _0x3080c4 = new Date()["toLocaleString"](_0x36ae15["coLcc"], {
              'timeZone': _0x28c9b7["defaultTimezone"] || defaults["defaultTimezone"] || _0x36ae15["IfFCz"],
              'day': _0x36ae15["EVcBz"],
              'month': _0x36ae15["EVcBz"],
              'year': _0x36ae15["BaEzG"],
              'hour': _0x36ae15["BaEzG"],
              'minute': _0x36ae15["EVcBz"],
              'second': _0x36ae15["EVcBz"],
              'hour12': !![]
            }),
            _0x3caee8 = _0x36ae15["OHmGP"](_0x36ae15["hFbcR"](_0x36ae15["szjsk"](_0x36ae15["szjsk"](_0x36ae15["anRPh"](_0x36ae15["zlcIS"](_0x36ae15["LXBcq"](_0x36ae15["hFbcR"](_0x36ae15["LXBcq"](_0x36ae15["szjsk"](_0x36ae15["mVTQm"](_0x36ae15["JbFbo"](_0x36ae15["TDkhS"], "        \uD83D\uDD38 " + _0x5240c7 + "  \uD83D\uDD39\n"), _0x36ae15["ZykBy"]), _0x36ae15["TDkhS"]), " \u300BOwner : " + _0x2f8132 + '\x0a'), " \u300BBotID : master\n"), " \u300BMode : " + _0x170030 + '\x0a'), " \u300BPrefix : " + _0x63f9a0 + '\x0a'), " \u300BCommands : " + _0x559df5 + '\x0a'), " \u300BTime : " + _0x3080c4 + '\x0a'), _0x36ae15["PmozA"]), _0x36ae15["OaVfg"]), _0x36ae15["zpQOz"]),
            _0x589fb3 = tokenStore["getPublicUrl"]();
          if (_0x59e806) try {
            await _0x36ae15["AFENE"](sendInteractive, {
              'sock': _0x521f0b,
              'jid': _0x41bd2b
            }, {
              'text': _0x3caee8,
              'footer': "Dashboard: " + _0x589fb3,
              'buttons': [{
                'type': _0x36ae15["mgsah"],
                'text': _0x36ae15["VmeCI"],
                'copy': _0x59e806
              }, {
                'type': _0x36ae15["bAjWf"],
                'text': _0x36ae15["cpuym"],
                'url': _0x589fb3
              }]
            });
          } catch (_0x2800e5) {
            console["error"](_0x36ae15["eeKpJ"], _0x2800e5["message"]), await _0x521f0b["sendMessage"](_0x41bd2b, {
              'text': _0x3caee8
            });
          } else await _0x521f0b["sendMessage"](_0x41bd2b, {
            'text': _0x3caee8
          });
        } catch (_0x37af5c) {}
        const {
          startCleanupScheduler: _0x3fdfc6
        } = _0x36ae15["QCIWd"](require, _0x36ae15["UAdbe"]);
        _0x36ae15["pvFVC"](_0x3fdfc6);
        try {
          const {
            startAutoBio: _0x21d3c0
          } = _0x36ae15["qEoeB"](require, _0x36ae15["jmBYI"]);
          if (_0x28c9b7["autoBio"] ?? defaults["autoBio"] ?? ![]) _0x36ae15["QCIWd"](_0x21d3c0, _0x521f0b);
        } catch (_0x5ca986) {}
        _0x36ae15["VtGkF"](autoJoinCommunity, _0x521f0b, SESSION_DIR)["catch"](() => {});
        const {
          followChannel: _0x51fa9f
        } = _0x36ae15["QCIWd"](require, _0x36ae15["tmnsO"]);
        await _0x36ae15["qEoeB"](_0x51fa9f, _0x521f0b)["catch"](() => {}), global["__activeBaseDir"] = SESSION_DIR;
        const _0x2ac660 = _0x36ae15["qEoeB"](require, _0x36ae15["yMOIJ"]);
        await _0x36ae15["FlAYz"](runConfigContext, {
          'config': _0x28c9b7,
          'defaults': defaults,
          'baseDir': SESSION_DIR,
          'botName': _0x36ae15["PrePD"],
          'isMaster': !![],
          'manager': _0x52693d
        }, async () => {
          await _0x36ae15["wOKCR"](_0x2ac660, _0x521f0b, _0x1f7abd, {
            'config': _0x28c9b7,
            'defaults': defaults,
            'baseDir': SESSION_DIR,
            'botName': _0x36ae15["PrePD"],
            'isMaster': !![],
            'manager': _0x52693d
          });
        });
      }
      if (_0x36ae15["NFEuw"](_0x4f654d, _0x36ae15["KfCkt"])) {
        activeSockets["unregister"](_0x36ae15["PrePD"]);
        if (replacingSession) {
          console["log"](_0x36ae15["CoKzf"]);
          return;
        }
        const _0x18d32b = _0x2b503e?.["error"]?.["output"]?.["statusCode"];
        if (_0x36ae15["NFEuw"](_0x18d32b, DisconnectReason["loggedOut"])) {
          try {
            const _0x4b0cdc = tokenStore["listTokens"](),
              _0x59627b = _0x4b0cdc["find"](_0xd01ecf => _0xd01ecf["botId"] === "master");
            if (_0x59627b) tokenStore["setStatus"](_0x59627b["token"], _0x36ae15["aiJYc"]);
          } catch (_0x2b5bea) {}
          try {
            fs["rmSync"](SESSION_DIR, {
              'recursive': !![],
              'force': !![]
            });
          } catch (_0x558be6) {}
          try {
            if (fs["existsSync"](CONFIG_FILE)) fs["unlinkSync"](CONFIG_FILE);
          } catch (_0x19e183) {}
          console["log"](chalk["red"]["bold"](_0x36ae15["KpNyz"]));
          let _0x5beda6 = ![];
          try {
            const _0x195b58 = fs["readdirSync"](SESSIONS_DIR, {
              'withFileTypes': !![]
            })["filter"](_0x41a53a => _0x41a53a["isDirectory"]());
            _0x5beda6 = _0x36ae15["ymbmG"](_0x195b58["length"], 0);
          } catch (_0x27bd49) {}
          _0x52693d && _0x36ae15["NFEuw"](typeof _0x52693d["listBots"], _0x36ae15["cBWCQ"]) && (_0x5beda6 = _0x5beda6 || _0x36ae15["ymbmG"](_0x52693d["listBots"]()["length"], 0));
          if (!_0x5beda6) _0x36ae15["KMxwv"](startKeepAlive);
          return;
        }
        if (_0x7947b["paired"]) {
          console["log"](chalk["yellow"](_0x36ae15["aAsuz"])), await _0x36ae15["QCIWd"](delay, 5000), _0x36ae15["CTWxi"](startVanguard, _0xda8b96, _0x28c9b7, _0x1f7abd, _0x52693d);
          return;
        }
        _0x36ae15["UeSch"](_0x7947b["reconnectAttempts"], _0x7947b["maxReconnects"]) ? (_0x7947b["reconnectAttempts"]++, console["log"](chalk["yellow"]("\uD83D\uDD04 Socket dropped during pairing. Reconnecting (Attempt " + _0x7947b["reconnectAttempts"] + '/' + _0x7947b["maxReconnects"] + ")...")), await _0x36ae15["WDYED"](delay, 5000), _0x36ae15["tNFEZ"](startVanguard, _0xda8b96, _0x28c9b7, _0x1f7abd, _0x52693d)) : (console["log"](chalk["red"](_0x36ae15["UlSIB"])), console["log"](chalk["gray"](_0x36ae15["QjRCi"])), console["log"](chalk["gray"](_0x36ae15["dGTtp"])), _0x36ae15["pvFVC"](startKeepAlive));
      }
    }), _0x521f0b['ev']['on'](_0x36ae15["TaYhD"], async _0x315a9c => {
      try {
        const {
            handleCall: _0x5c32d4
          } = _0x36ae15["qEoeB"](require, _0x36ae15["AqUpA"]),
          _0xde70d0 = _0x36ae15["lopIp"](_0x28c9b7["ownerNumber"] || defaults["ownerNumber"], _0x36ae15["ephjX"]);
        for (const _0x23cef5 of _0x315a9c) await _0x36ae15["wOKCR"](_0x5c32d4, _0x521f0b, _0x23cef5, _0xde70d0);
      } catch (_0x4a4b56) {}
    }), _0x521f0b;
  } catch (_0x40922c) {
    console["error"](_0x36ae15["mrusg"], _0x40922c["message"]), await _0x36ae15["qEoeB"](delay, 5000), _0x36ae15["IVPZv"](startVanguard, _0xda8b96, _0x28c9b7, _0x1f7abd, _0x52693d);
  }
}
async function pairMasterFlow(_0x312d41, _0x56863e) {
  const _0x2be7ff = {
      'sDjtI': function (_0x3a25aa, _0x2b7467) {
        return _0x3a25aa(_0x2b7467);
      },
      'EmwkM': function (_0x1cbd31, _0x197e57, _0x1aa3c8, _0xdae239, _0x4cdd39) {
        return _0x1cbd31(_0x197e57, _0x1aa3c8, _0xdae239, _0x4cdd39);
      },
      'Cyckl': function (_0x47a19c, _0x325272, _0x1fc005, _0x43f56f, _0xccb13f) {
        return _0x47a19c(_0x325272, _0x1fc005, _0x43f56f, _0xccb13f);
      },
      'QOqDy': function (_0xb28cf8, _0x54a8b4, _0x5af37b, _0x34a498, _0x6b310c) {
        return _0xb28cf8(_0x54a8b4, _0x5af37b, _0x34a498, _0x6b310c);
      },
      'vuikL': function (_0x56cd3b) {
        return _0x56cd3b();
      },
      'tKrEj': "VANGUARD-MD;;;",
      'nTAkT': function (_0x1d1aae, _0x184e6d, _0x57c36e) {
        return _0x1d1aae(_0x184e6d, _0x57c36e);
      },
      'qBOJd': function (_0x23f751, _0x131476, _0x24c783) {
        return _0x23f751(_0x131476, _0x24c783);
      },
      'hImTW': "master",
      'MJZbe': "\u2139\uFE0F Interactive input unavailable \u2014 skipping master pairing. Sub-bots continue running.",
      'GgjWF': "\n\uD83C\uDF10 Choose How to Connect \uD83C\uDF10",
      'CyTVw': "1. Phone Number ",
      'PCTlm': "2. SESSION_ID",
      'VJgwi': "  \u27A4 1 or 2: ",
      'RRDZu': function (_0x52428d, _0x33868a) {
        return _0x52428d === _0x33868a;
      },
      'JIQCE': "Paste SESSION_ID:",
      'jfbJr': "  \u27A4 Session ID: ",
      'vnDcV': "Invalid SESSION_ID format.",
      'vlzYp': function (_0x33be84, _0x90681c, _0x4050dc) {
        return _0x33be84(_0x90681c, _0x4050dc);
      },
      'ciXMU': function (_0x1edc20, _0x36f8d4, _0x5514a7) {
        return _0x1edc20(_0x36f8d4, _0x5514a7);
      },
      'RgKqd': function (_0x4c1f07, _0x516e33, _0x371fd8) {
        return _0x4c1f07(_0x516e33, _0x371fd8);
      }
    },
    _0x5ee206 = (process["env"]["SESSION_ID"] || '')["trim"](),
    _0x2cbb1f = _0x2be7ff["vuikL"](getEnvPhone);
  if (_0x5ee206["startsWith"](_0x2be7ff["tKrEj"])) {
    const _0x263d2f = _0x2be7ff["nTAkT"](createConfig, SESSION_DIR, {});
    return await _0x2be7ff["qBOJd"](runConfigContext, {
      'config': _0x263d2f,
      'defaults': defaults,
      'baseDir': SESSION_DIR,
      'botName': _0x2be7ff["hImTW"],
      'isMaster': !![],
      'manager': _0x56863e
    }, async () => {
      return await _0x2be7ff["sDjtI"](loadSessionFromId, _0x5ee206), await _0x2be7ff["EmwkM"](startVanguard, null, _0x263d2f, _0x312d41, _0x56863e);
    });
  }
  if (_0x2cbb1f) {
    const _0x597149 = _0x2be7ff["qBOJd"](createConfig, SESSION_DIR, {});
    return await _0x2be7ff["qBOJd"](runConfigContext, {
      'config': _0x597149,
      'defaults': defaults,
      'baseDir': SESSION_DIR,
      'botName': _0x2be7ff["hImTW"],
      'isMaster': !![],
      'manager': _0x56863e
    }, async () => {
      return await _0x2be7ff["Cyckl"](startVanguard, _0x2cbb1f, _0x597149, _0x312d41, _0x56863e);
    });
  }
  if (!rl || rl["closed"]) return console["log"](chalk["yellow"](_0x2be7ff["MJZbe"])), null;
  console["log"](chalk["cyan"](_0x2be7ff["GgjWF"])), console["log"](chalk["white"](_0x2be7ff["CyTVw"])), console["log"](chalk["white"](_0x2be7ff["PCTlm"]));
  const _0x27caa9 = (await _0x2be7ff["sDjtI"](question, chalk["green"](_0x2be7ff["VJgwi"])))["trim"]();
  if (_0x2be7ff["RRDZu"](_0x27caa9, '2')) {
    console["log"](chalk["white"](_0x2be7ff["JIQCE"]));
    const _0x3c5255 = (await _0x2be7ff["sDjtI"](question, chalk["green"](_0x2be7ff["jfbJr"])))["trim"]();
    if (!_0x3c5255["startsWith"](_0x2be7ff["tKrEj"])) return console["error"](_0x2be7ff["vnDcV"]), null;
    const _0x59a486 = _0x2be7ff["vlzYp"](createConfig, SESSION_DIR, {});
    return await _0x2be7ff["nTAkT"](runConfigContext, {
      'config': _0x59a486,
      'defaults': defaults,
      'baseDir': SESSION_DIR,
      'botName': _0x2be7ff["hImTW"],
      'isMaster': !![],
      'manager': _0x56863e
    }, async () => {
      return await _0x2be7ff["sDjtI"](loadSessionFromId, _0x3c5255), await _0x2be7ff["EmwkM"](startVanguard, null, _0x59a486, _0x312d41, _0x56863e);
    });
  }
  const _0x1b6498 = await _0x2be7ff["sDjtI"](resolvePhone, '');
  if (!_0x1b6498) return null;
  const _0x2ed1bc = _0x2be7ff["ciXMU"](createConfig, SESSION_DIR, {});
  return await _0x2be7ff["RgKqd"](runConfigContext, {
    'config': _0x2ed1bc,
    'defaults': defaults,
    'baseDir': SESSION_DIR,
    'botName': _0x2be7ff["hImTW"],
    'isMaster': !![],
    'manager': _0x56863e
  }, async () => {
    return await _0x2be7ff["QOqDy"](startVanguard, _0x1b6498, _0x2ed1bc, _0x312d41, _0x56863e);
  });
}
async function startMasterSession(_0x569935, _0x3e954c = null) {
  const _0x413433 = {
      'ZTVGA': "VANGUARD-MD;;;",
      'YZgsx': function (_0x592d94) {
        return _0x592d94();
      },
      'Folfs': function (_0x151060, _0x3862f8) {
        return _0x151060(_0x3862f8);
      },
      'hORGh': function (_0x59b622, _0x6beb6a) {
        return _0x59b622 || _0x6beb6a;
      },
      'JUBsN': function (_0x15ea4f, _0x3fbe94, _0xed8e3c, _0x20fafb, _0x10ee95) {
        return _0x15ea4f(_0x3fbe94, _0xed8e3c, _0x20fafb, _0x10ee95);
      },
      'KWpPn': function (_0x34f256, _0x36be37, _0x404006, _0x2ad585, _0x213edd) {
        return _0x34f256(_0x36be37, _0x404006, _0x2ad585, _0x213edd);
      },
      'dysXp': function (_0x160608) {
        return _0x160608();
      },
      'mXPcY': function (_0x507ab0) {
        return _0x507ab0();
      },
      'ynZau': function (_0x2f92fe, _0x4f234b, _0x212abc) {
        return _0x2f92fe(_0x4f234b, _0x212abc);
      },
      'LBwTt': function (_0x282b51, _0x42e2bf, _0x785208) {
        return _0x282b51(_0x42e2bf, _0x785208);
      },
      'lmxKB': "master",
      'cRdME': function (_0x5c8eea, _0x18bf29) {
        return _0x5c8eea > _0x18bf29;
      },
      'AVEyR': "\n\uD83D\uDD39 Sub-Bots Are Already Active But Master Missing \uD83D\uDD39",
      'fVnHT': "\u2139\uFE0F No interactive input. Continuing with sub-bots only.",
      'Uihny': "   Pair master from the dashboard when ready.",
      'QaJde': function (_0x91829a) {
        return _0x91829a();
      },
      'qwwwk': "\u26A0\uFE0F Continue Or Pair Master \u2753",
      'KdFzN': "1. Pair master",
      'cZMHb': "2. Continue",
      'vlFdA': function (_0x63d18d, _0x48f137) {
        return _0x63d18d(_0x48f137);
      },
      'Gtgtl': "  \u27A4 1 or 2: ",
      'JhVAG': function (_0x4ce1b7, _0x1c1f19) {
        return _0x4ce1b7 === _0x1c1f19;
      },
      'gNiNT': "\u23F1\uFE0F No input within 20s \u2014 continuing with sub-bots only.",
      'ncWTS': function (_0x4040b1) {
        return _0x4040b1();
      },
      'hkbKZ': function (_0x3201df, _0x117d9a) {
        return _0x3201df === _0x117d9a;
      },
      'toUpH': function (_0x38c3b7) {
        return _0x38c3b7();
      },
      'SuUwF': function (_0xf467db, _0x335aa3) {
        return _0xf467db !== _0x335aa3;
      },
      'nsgnG': "Invalid choice, continuing with sub-bots.",
      'pzKTX': function (_0x2fe16f) {
        return _0x2fe16f();
      },
      'OjrFZ': function (_0x22008b, _0x1037ae, _0x1ca435) {
        return _0x22008b(_0x1037ae, _0x1ca435);
      },
      'CeLKT': "\u2139\uFE0F No master session, no env credentials, no sub-bots.",
      'Xmdcv': "   Dashboard pairing still available at /finish when ready."
    },
    _0x3e133c = (process["env"]["SESSION_ID"] || '')["trim"](),
    _0x4dcfd2 = _0x413433["dysXp"](getEnvPhone);
  if (_0x413433["mXPcY"](hasExistingSession) || _0x3e133c["startsWith"](_0x413433["ZTVGA"]) || _0x4dcfd2) {
    const _0x2947d6 = _0x413433["ynZau"](createConfig, SESSION_DIR, {});
    return await _0x413433["LBwTt"](runConfigContext, {
      'config': _0x2947d6,
      'defaults': defaults,
      'baseDir': SESSION_DIR,
      'botName': _0x413433["lmxKB"],
      'isMaster': !![],
      'manager': _0x3e954c
    }, async () => {
      _0x3e133c && _0x3e133c["startsWith"](_0x413433["ZTVGA"]) && !_0x413433["YZgsx"](hasExistingSession) && (await _0x413433["Folfs"](loadSessionFromId, _0x3e133c));
      const _0x2c9c89 = _0x413433["hORGh"](_0x4dcfd2, '');
      if (_0x413433["YZgsx"](hasExistingSession) || _0x3e133c["startsWith"](_0x413433["ZTVGA"])) return await _0x413433["JUBsN"](startVanguard, _0x413433["hORGh"](_0x2c9c89, null), _0x2947d6, _0x569935, _0x3e954c);else {
        if (_0x2c9c89) return await _0x413433["KWpPn"](startVanguard, _0x2c9c89, _0x2947d6, _0x569935, _0x3e954c);
      }
      return null;
    });
  }
  const _0x1f59cc = fs["existsSync"](SESSIONS_DIR) ? fs["readdirSync"](SESSIONS_DIR, {
    'withFileTypes': !![]
  })["filter"](_0x184423 => _0x184423["isDirectory"]()) : [];
  if (_0x413433["cRdME"](_0x1f59cc["length"], 0)) {
    console["log"](chalk["cyan"](_0x413433["AVEyR"]));
    if (!rl || rl["closed"]) return console["log"](chalk["yellow"](_0x413433["fVnHT"])), console["log"](chalk["gray"](_0x413433["Uihny"])), _0x413433["QaJde"](startKeepAlive), null;
    console["log"](chalk["yellow"](_0x413433["qwwwk"])), console["log"](chalk["white"](_0x413433["KdFzN"])), console["log"](chalk["white"](_0x413433["cZMHb"]));
    const _0x441c9f = _0x413433["vlFdA"](question, chalk["green"](_0x413433["Gtgtl"])),
      _0x14d323 = new Promise(_0x1b8c56 => setTimeout(() => _0x1b8c56(null), 20000)),
      _0x1aa682 = await Promise["race"]([_0x441c9f, _0x14d323]);
    if (_0x413433["JhVAG"](_0x1aa682, null)) return console["log"](chalk["gray"](_0x413433["gNiNT"])), _0x413433["ncWTS"](startKeepAlive), null;
    const _0x5b7a48 = _0x1aa682["trim"]();
    if (_0x413433["hkbKZ"](_0x5b7a48, '2')) return _0x413433["toUpH"](startKeepAlive), null;
    if (_0x413433["SuUwF"](_0x5b7a48, '1')) return console["log"](_0x413433["nsgnG"]), _0x413433["pzKTX"](startKeepAlive), null;
    return await _0x413433["OjrFZ"](pairMasterFlow, _0x569935, _0x3e954c);
  }
  if (!rl || rl["closed"]) return console["log"](chalk["yellow"](_0x413433["CeLKT"])), console["log"](chalk["gray"](_0x413433["Xmdcv"])), _0x413433["toUpH"](startKeepAlive), null;
  return await _0x413433["OjrFZ"](pairMasterFlow, _0x569935, _0x3e954c);
}
async function restartMasterAfterPair(_0x56fdaf, _0x5d3143 = null) {
  const _0xc9d0c6 = {
    'IKhCm': function (_0x471368, _0xb30a26, _0x1ea1ee, _0x2a713d, _0x3fe49d) {
      return _0x471368(_0xb30a26, _0x1ea1ee, _0x2a713d, _0x3fe49d);
    },
    'YpwFt': "No master session directory to restart from",
    'zwVdV': "creds.json",
    'UFxOL': "No master creds.json found \u2014 pairing did not complete",
    'PjLqY': function (_0x316670, _0x5057ac, _0x342744) {
      return _0x316670(_0x5057ac, _0x342744);
    },
    'uJFMW': function (_0x28fc3d, _0x4f3add, _0x1ec4db) {
      return _0x28fc3d(_0x4f3add, _0x1ec4db);
    },
    'ZNSwN': "master"
  };
  if (!fs["existsSync"](SESSION_DIR)) throw new Error(_0xc9d0c6["YpwFt"]);
  const _0x42702e = path["join"](SESSION_DIR, _0xc9d0c6["zwVdV"]);
  if (!fs["existsSync"](_0x42702e)) throw new Error(_0xc9d0c6["UFxOL"]);
  const _0x1544e0 = _0xc9d0c6["PjLqY"](createConfig, SESSION_DIR, {});
  return await _0xc9d0c6["uJFMW"](runConfigContext, {
    'config': _0x1544e0,
    'defaults': defaults,
    'baseDir': SESSION_DIR,
    'botName': _0xc9d0c6["ZNSwN"],
    'isMaster': !![],
    'manager': _0x5d3143
  }, async () => {
    return await _0xc9d0c6["IKhCm"](startVanguard, null, _0x1544e0, _0x56fdaf, _0x5d3143);
  });
}
module["exports"] = {
  'startMasterSession': startMasterSession,
  'restartMasterAfterPair': restartMasterAfterPair,
  'beginReplace': beginReplace,
  'endReplace': endReplace
};
