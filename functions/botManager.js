const fs = require('fs'),
  path = require("path"),
  chokidar = require("chokidar"),
  pino = require("pino"),
  NodeCache = require("node-cache"),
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
  STARTUP_IMAGE = path["join"](__dirname, '..', "assets", "backup", "botimage.jpg"),
  BOT_CHANNEL = "https://whatsapp.com/channel/0029Vb6RoNb0bIdgZPwcst2Y",
  BOT_GROUP = "https://chat.whatsapp.com/IsVD8tBoIsH4es4nq8moNv?mode=hq2tcli",
  GROUP_INVITE = "IsVD8tBoIsH4es4nq8moNv",
  PAIR_SITE = (process["env"]["PAIR_SITE_URL"] || "https://vanguardmdpair.onrender.com")["replace"](/\/$/, '');
async function fetchPairSiteSession(_0x4c1cf1, _0x3a2eac) {
  const _0x5e749b = {
      'IqcNQ': function (_0x1f468a, _0x5bd097) {
        return _0x1f468a + _0x5bd097;
      },
      'IqRQB': "Pair site offline: ",
      'eYtCU': function (_0x78e57, _0x12d930) {
        return _0x78e57(_0x12d930);
      },
      'ZZYDZ': function (_0x1216e6, _0x9cfcc6) {
        return _0x1216e6 < _0x9cfcc6;
      },
      'vlchB': "Invalid phone number",
      'vUjzA': function (_0x175263, _0x6306de, _0x4a27c1) {
        return _0x175263(_0x6306de, _0x4a27c1);
      },
      'YRmGm': "POST",
      'oeGzr': "application/json",
      'BNEkO': function (_0x689adf, _0x3b7e55) {
        return _0x689adf + _0x3b7e55;
      },
      'ffHGs': "Pair site refused session: ",
      'inHDq': "Unknown",
      'OdJjn': function (_0x2651fd, _0x5655e3) {
        return _0x2651fd < _0x5655e3;
      },
      'haSyG': function (_0x3cc991, _0xb750fb) {
        return _0x3cc991 - _0xb750fb;
      },
      'TgLbQ': function (_0x5bae8f, _0x5ce20d) {
        return _0x5bae8f(_0x5ce20d);
      },
      'oryuu': function (_0x2b9f3d, _0x5f4959) {
        return _0x2b9f3d(_0x5f4959);
      },
      'RxysN': function (_0x84dfed, _0x38d50a) {
        return _0x84dfed === _0x38d50a;
      },
      'OusjH': "already_paired",
      'tprUU': function (_0x44992d, _0x2cf26b) {
        return _0x44992d(_0x2cf26b);
      },
      'yybzN': "base64",
      'XtEjT': "utf8",
      'fJJVz': "Creds missing me.id",
      'nwkID': "Session not found",
      'qqrOM': "Pair site session lost",
      'BnMyO': function (_0x44a9cd, _0x4c396c) {
        return _0x44a9cd(_0x4c396c);
      },
      'SnmxL': "Pair site timeout"
    },
    _0xc169a2 = _0x5e749b["eYtCU"](String, _0x4c1cf1)["replace"](/[^0-9]/g, '');
  if (_0x5e749b["ZZYDZ"](_0xc169a2["length"], 9)) throw new Error(_0x5e749b["vlchB"]);
  const _0x25db75 = await _0x5e749b["vUjzA"](fetch, PAIR_SITE + "/generate-max", {
    'method': _0x5e749b["YRmGm"],
    'headers': {
      'Content-Type': _0x5e749b["oeGzr"]
    },
    'body': JSON["stringify"]({
      'phone': _0xc169a2
    })
  })["then"](_0x524481 => _0x524481["json"]())["catch"](_0x26e588 => {
    throw new Error(_0x5e749b["IqcNQ"](_0x5e749b["IqRQB"], _0x26e588["message"]));
  });
  if (!_0x25db75["success"] || !_0x25db75["sessionId"]) throw new Error(_0x5e749b["BNEkO"](_0x5e749b["ffHGs"], _0x25db75["error"] || _0x5e749b["inHDq"]));
  const _0xca62ed = _0x25db75["sessionId"],
    _0x1578dd = Date["now"]();
  let _0x48bfb1 = ![];
  while (_0x5e749b["OdJjn"](_0x5e749b["haSyG"](Date["now"](), _0x1578dd), 180000)) {
    if (!_0x48bfb1) {
      const _0x7c5158 = await _0x5e749b["TgLbQ"](fetch, PAIR_SITE + "/getcode/" + _0xca62ed)["then"](_0x3a5c89 => _0x3a5c89["json"]())["catch"](() => ({}));
      if (_0x7c5158["code"]) {
        _0x48bfb1 = !![];
        if (_0x3a2eac) _0x5e749b["oryuu"](_0x3a2eac, _0x7c5158["code"]);
      } else _0x5e749b["RxysN"](_0x7c5158["status"], _0x5e749b["OusjH"]) && (_0x48bfb1 = !![]);
    }
    const _0x22a09b = await _0x5e749b["tprUU"](fetch, PAIR_SITE + "/getcreds/" + _0xca62ed)["then"](_0x241a3c => _0x241a3c["json"]())["catch"](() => ({}));
    if (_0x22a09b["success"] && _0x22a09b["creds"]) {
      const _0x5eb0bb = Buffer["from"](_0x22a09b["creds"], _0x5e749b["yybzN"]),
        _0x5bddf = JSON["parse"](_0x5eb0bb["toString"](_0x5e749b["XtEjT"]));
      if (!_0x5bddf?.['me']?.['id']) throw new Error(_0x5e749b["fJJVz"]);
      return _0x5eb0bb;
    }
    if (_0x5e749b["RxysN"](_0x22a09b["error"], _0x5e749b["nwkID"])) throw new Error(_0x5e749b["qqrOM"]);
    await _0x5e749b["BnMyO"](delay, 2500);
  }
  throw new Error(_0x5e749b["SnmxL"]);
}
class BotManager {
  constructor({
    commands: _0x449853
  }) {
    const _0x4390df = {
        'vnSHO': "4|0|1|5|6|2|3",
        'gBKma': "sessions"
      },
      _0x12d101 = _0x4390df["vnSHO"]["split"]('|');
    let _0x134142 = 0;
    while (!![]) {
      switch (_0x12d101[_0x134142++]) {
        case '0':
          this["sessionsDir"] = path["join"](__dirname, '..', _0x4390df["gBKma"]);
          continue;
        case '1':
          if (!fs["existsSync"](this["sessionsDir"])) fs["mkdirSync"](this["sessionsDir"], {
            'recursive': !![]
          });
          continue;
        case '2':
          this["keepAlive"] = null;
          continue;
        case '3':
          this["_starting"] = new Set();
          continue;
        case '4':
          this["commands"] = _0x449853;
          continue;
        case '5':
          this["bots"] = new Map();
          continue;
        case '6':
          this["watcher"] = null;
          continue;
      }
      break;
    }
  }
  ["startKeepAlive"]() {
    const _0x353d67 = {
      'NvaPJ': function (_0x415cd4, _0x30d9f1, _0x461fcc) {
        return _0x415cd4(_0x30d9f1, _0x461fcc);
      }
    };
    if (this["keepAlive"]) return;
    this["keepAlive"] = _0x353d67["NvaPJ"](setInterval, () => {}, 1000);
  }
  ["stopKeepAlive"]() {
    const _0x20a0d0 = {
      'fpikW': function (_0x23cc8e, _0x3f75ef) {
        return _0x23cc8e(_0x3f75ef);
      }
    };
    this["keepAlive"] && (_0x20a0d0["fpikW"](clearInterval, this["keepAlive"]), this["keepAlive"] = null);
  }
  ["getModeFilePath"]() {
    const _0x5a9043 = {
      'WWzyo': "session",
      'iSZib': "multisesmode.json"
    };
    return path["join"](__dirname, '..', _0x5a9043["WWzyo"], _0x5a9043["iSZib"]);
  }
  ["getMode"]() {
    const _0x49c654 = {
      'yUpCH': "utf8",
      'rrIJg': function (_0x48fa62, _0x4e13c2) {
        return _0x48fa62 === _0x4e13c2;
      },
      'PlvNb': "open",
      'lmCSL': "self"
    };
    try {
      const _0x5e280c = fs["readFileSync"](this["getModeFilePath"](), _0x49c654["yUpCH"]),
        _0x582f32 = JSON["parse"](_0x5e280c);
      return _0x49c654["rrIJg"](_0x582f32["mode"], _0x49c654["PlvNb"]) ? _0x49c654["PlvNb"] : _0x49c654["lmCSL"];
    } catch {
      return _0x49c654["lmCSL"];
    }
  }
  ["setMode"](_0x2a1d02) {
    const _0x344035 = this["getModeFilePath"]();
    return fs["mkdirSync"](path["dirname"](_0x344035), {
      'recursive': !![]
    }), fs["writeFileSync"](_0x344035, JSON["stringify"]({
      'mode': _0x2a1d02
    })), !![];
  }
  async ["loadExistingBots"]() {
    const _0x45ea6c = {
      'ANkqF': "creds.json"
    };
    if (!fs["existsSync"](this["sessionsDir"])) return;
    const _0x46c352 = fs["readdirSync"](this["sessionsDir"], {
      'withFileTypes': !![]
    })["filter"](_0x5e7d2d => _0x5e7d2d["isDirectory"]());
    for (const _0xe654a of _0x46c352) {
      const _0x286f89 = _0xe654a["name"],
        _0x4b03ce = path["join"](this["sessionsDir"], _0x286f89),
        _0x1130f6 = path["join"](_0x4b03ce, _0x45ea6c["ANkqF"]);
      if (fs["existsSync"](_0x1130f6)) {
        if (this["bots"]["has"](_0x286f89)) continue;
        await this["_startBot"](_0x286f89, _0x4b03ce, _0x1130f6);
      }
    }
  }
  ["startWatcher"]() {
    const _0x593ab8 = {
      'nOtDS': function (_0xb1c532, _0x262c27) {
        return _0xb1c532 === _0x262c27;
      },
      'nWKKb': "creds.json",
      'VxmsH': function (_0xf02b38, _0x5a7908) {
        return _0xf02b38 === _0x5a7908;
      },
      'qfMIX': "addDir",
      'AxAdO': "unlinkDir",
      'MDOhI': "add",
      'ZGoQe': "unlink"
    };
    this["watcher"] = chokidar["watch"](this["sessionsDir"], {
      'ignored': /(^|[\/\\])\../,
      'persistent': !![],
      'depth': 0x2,
      'ignoreInitial': !![],
      'awaitWriteFinish': {
        'stabilityThreshold': 0x7d0,
        'pollInterval': 0x64
      }
    }), this["watcher"]['on'](_0x593ab8["qfMIX"], _0x29fc9a => this["_onDirAdded"](_0x29fc9a))['on'](_0x593ab8["AxAdO"], _0x25fa28 => this["_onDirRemoved"](_0x25fa28))['on'](_0x593ab8["MDOhI"], _0x374592 => {
      if (_0x593ab8["nOtDS"](path["basename"](_0x374592), _0x593ab8["nWKKb"])) this["_onCredsAdded"](_0x374592);
    })['on'](_0x593ab8["ZGoQe"], _0x1c2c73 => {
      if (_0x593ab8["VxmsH"](path["basename"](_0x1c2c73), _0x593ab8["nWKKb"])) this["_onCredsRemoved"](_0x1c2c73);
    });
  }
  async ["_onDirAdded"](_0x3f234c) {
    const _0x28da90 = {
        'VmhRF': function (_0x8d07e, _0x8dac5) {
          return _0x8d07e === _0x8dac5;
        },
        'gSNpC': "creds.json"
      },
      _0x2cb9b3 = path["basename"](_0x3f234c);
    if (_0x28da90["VmhRF"](_0x3f234c, this["sessionsDir"]) || this["bots"]["has"](_0x2cb9b3)) return;
    const _0x342da9 = path["join"](_0x3f234c, _0x28da90["gSNpC"]);
    if (fs["existsSync"](_0x342da9)) await this["_startBot"](_0x2cb9b3, _0x3f234c, _0x342da9);
  }
  async ["_onDirRemoved"](_0x46ef28) {
    const _0x2b5b0c = path["basename"](_0x46ef28);
    if (this["bots"]["has"](_0x2b5b0c)) await this["stopBot"](_0x2b5b0c);
  }
  async ["_onCredsAdded"](_0x2e527c) {
    const _0x4074b1 = {
        'RXmpV': function (_0x233827, _0x4c6fce) {
          return _0x233827(_0x4c6fce);
        }
      },
      _0x177291 = path["dirname"](_0x2e527c),
      _0x58fe68 = path["basename"](_0x177291);
    await _0x4074b1["RXmpV"](delay, 500), await this["_startBot"](_0x58fe68, _0x177291, _0x2e527c);
  }
  async ["_onCredsRemoved"](_0x375d55) {
    const _0x55778c = path["basename"](path["dirname"](_0x375d55));
    if (this["bots"]["has"](_0x55778c)) await this["stopBot"](_0x55778c);
  }
  ["createSession"](_0x209061, _0x114fe2) {
    const _0x59d2a6 = {
        'XYoVD': "Bot already exists",
        'XJfaI': "creds.json"
      },
      _0x98f5e9 = path["join"](this["sessionsDir"], _0x209061);
    if (fs["existsSync"](_0x98f5e9)) throw new Error(_0x59d2a6["XYoVD"]);
    return fs["mkdirSync"](_0x98f5e9, {
      'recursive': !![]
    }), fs["writeFileSync"](path["join"](_0x98f5e9, _0x59d2a6["XJfaI"]), JSON["stringify"](_0x114fe2, null, 2)), {
      'name': _0x209061,
      'dir': _0x98f5e9
    };
  }
  async ["pairViaSite"](_0x5ac410, _0x759c93, _0x2fc308) {
    const _0x5e1eb4 = {
        'esoEF': function (_0x1efa36, _0x358e86, _0x4dbd16) {
          return _0x1efa36(_0x358e86, _0x4dbd16);
        },
        'SmkmC': "creds.json"
      },
      _0x5cb88c = await _0x5e1eb4["esoEF"](fetchPairSiteSession, _0x759c93, _0x2fc308),
      _0xfc6f3e = path["join"](this["sessionsDir"], _0x5ac410);
    return fs["mkdirSync"](_0xfc6f3e, {
      'recursive': !![]
    }), fs["writeFileSync"](path["join"](_0xfc6f3e, _0x5e1eb4["SmkmC"]), _0x5cb88c), !![];
  }
  ["listBots"]() {
    return Array["from"](this["bots"]["keys"]());
  }
  ["getBotByOwner"](_0x3d5577) {
    const _0x3fdedf = {
      'BuufV': function (_0xa0ac04, _0x4ebf04) {
        return _0xa0ac04 === _0x4ebf04;
      }
    };
    for (const [_0x135e68, _0x4068ca] of this["bots"]) {
      if (_0x3fdedf["BuufV"](_0x4068ca["config"]["ownerNumber"], _0x3d5577)) return {
        'botId': _0x135e68,
        ..._0x4068ca
      };
    }
    return null;
  }
  async ["startExistingBot"](_0x248f08) {
    const _0x36158e = {
        'CmaMF': "creds.json",
        'yCGZi': "Session not found"
      },
      _0x21d5e0 = path["join"](this["sessionsDir"], _0x248f08),
      _0x155f40 = path["join"](_0x21d5e0, _0x36158e["CmaMF"]);
    if (!fs["existsSync"](_0x155f40)) throw new Error(_0x36158e["yCGZi"]);
    await this["_startBot"](_0x248f08, _0x21d5e0, _0x155f40);
  }
  async ["stopBot"](_0x3d3359) {
    const _0x46b532 = {
        'FguVK': function (_0x21b48c, _0x52c079) {
          return _0x21b48c === _0x52c079;
        },
        'KVcfH': "function"
      },
      _0x291e93 = this["bots"]["get"](_0x3d3359);
    this["bots"]["delete"](_0x3d3359), activeSockets["unregister"](_0x3d3359);
    if (!_0x291e93) return;
    try {
      if (_0x291e93["sock"] && _0x46b532["FguVK"](typeof _0x291e93["sock"]["end"], _0x46b532["KVcfH"])) await _0x291e93["sock"]["end"]();
    } catch (_0x14fcc9) {}
  }
  async ["logoutBot"](_0x25ef60) {
    const _0x273098 = this["bots"]["get"](_0x25ef60);
    if (!_0x273098) return ![];
    try {
      await _0x273098["sock"]["logout"]();
    } catch (_0xe3c5aa) {}
    await this["stopBot"](_0x25ef60);
    const _0x1c1b6a = path["join"](this["sessionsDir"], _0x25ef60);
    if (fs["existsSync"](_0x1c1b6a)) fs["rmSync"](_0x1c1b6a, {
      'recursive': !![],
      'force': !![]
    });
    return !![];
  }
  async ["logoutAllBots"]() {
    for (const _0x2d0218 of this["listBots"]()) await this["logoutBot"](_0x2d0218);
    return !![];
  }
  async ["deleteBot"](_0xb62a6d) {
    const _0x744a89 = this["bots"]["get"](_0xb62a6d);
    if (_0x744a89) await this["stopBot"](_0xb62a6d);
    const _0x5e037f = path["join"](this["sessionsDir"], _0xb62a6d);
    if (fs["existsSync"](_0x5e037f)) fs["rmSync"](_0x5e037f, {
      'recursive': !![],
      'force': !![]
    });
    return !![];
  }
  async ["deleteAllBots"]() {
    const _0x2f4d13 = fs["readdirSync"](this["sessionsDir"], {
      'withFileTypes': !![]
    })["filter"](_0x15fbe2 => _0x15fbe2["isDirectory"]())["map"](_0x118cfa => _0x118cfa["name"]);
    for (const _0x54c585 of _0x2f4d13) await this["deleteBot"](_0x54c585);
    return !![];
  }
  async ["getBotStorageUsage"](_0x1e4ea5) {
    const _0x2452ca = {
        'rNuLe': function (_0x108985, _0x1dec46) {
          return _0x108985(_0x1dec46);
        },
        'wmNME': function (_0x59b657, _0xc2962c) {
          return _0x59b657 / _0xc2962c;
        }
      },
      _0x46dba2 = _0x1e4ea5 ? path["join"](this["sessionsDir"], _0x1e4ea5) : this["sessionsDir"];
    if (!fs["existsSync"](_0x46dba2)) return null;
    let _0x3a805b = {
      'bytes': 0x0,
      'files': 0x0
    };
    const _0x214dbe = _0x4cdd02 => {
      for (const _0x305db6 of fs["readdirSync"](_0x4cdd02, {
        'withFileTypes': !![]
      })) {
        const _0x8eeb52 = path["join"](_0x4cdd02, _0x305db6["name"]);
        if (_0x305db6["isDirectory"]()) _0x2452ca["rNuLe"](_0x214dbe, _0x8eeb52);else _0x305db6["isFile"]() && (_0x3a805b["bytes"] += fs["statSync"](_0x8eeb52)["size"], _0x3a805b["files"]++);
      }
    };
    return _0x2452ca["rNuLe"](_0x214dbe, _0x46dba2), {
      'bytes': _0x3a805b["bytes"],
      'files': _0x3a805b["files"],
      'mb': _0x2452ca["wmNME"](_0x2452ca["wmNME"](_0x3a805b["bytes"], 1024), 1024)["toFixed"](2)
    };
  }
  async ["offloadBotMedia"](_0x3f4932) {
    const _0x1ad027 = {
        'iYBZD': "src",
        'lxfql': function (_0x116636, _0x2aa7c8) {
          return _0x116636 === _0x2aa7c8;
        },
        'FZRGs': "contacts.json",
        'IfMwi': "contacts.db"
      },
      _0x10c5ae = path["join"](this["sessionsDir"], _0x3f4932);
    if (!fs["existsSync"](_0x10c5ae)) return null;
    const _0xe46815 = path["join"](_0x10c5ae, _0x1ad027["iYBZD"]);
    if (!fs["existsSync"](_0xe46815)) return 0;
    let _0x43eaef = 0;
    for (const _0x3d812d of fs["readdirSync"](_0xe46815, {
      'withFileTypes': !![]
    })) {
      if (_0x1ad027["lxfql"](_0x3d812d["name"], _0x1ad027["FZRGs"]) || _0x1ad027["lxfql"](_0x3d812d["name"], _0x1ad027["IfMwi"])) continue;
      const _0x29f18c = path["join"](_0xe46815, _0x3d812d["name"]);
      _0x3d812d["isDirectory"]() ? (fs["rmSync"](_0x29f18c, {
        'recursive': !![],
        'force': !![]
      }), _0x43eaef++) : (fs["unlinkSync"](_0x29f18c), _0x43eaef++);
    }
    return _0x43eaef;
  }
  async ["autoJoinCommunity"](_0x56d0eb, _0x1e104d) {
    const _0x5c9bd0 = {
        'IaNrW': ".joined",
        'RDsTl': function (_0x1e4286, _0x4af5bb) {
          return _0x1e4286(_0x4af5bb);
        },
        'tRnFs': function (_0x110583, _0x1173fc) {
          return _0x110583(_0x1173fc);
        }
      },
      _0x645277 = path["join"](_0x1e104d, _0x5c9bd0["IaNrW"]);
    if (fs["existsSync"](_0x645277)) return;
    await _0x5c9bd0["RDsTl"](delay, 8000);
    try {
      const _0x454f35 = await _0x56d0eb["getNewsletterInfo"](BOT_CHANNEL);
      if (_0x454f35?.['id']) await _0x56d0eb["newsletterFollow"](_0x454f35['id']);
    } catch (_0x41bb94) {}
    await _0x5c9bd0["tRnFs"](delay, 3000);
    try {
      await _0x56d0eb["groupAcceptInvite"](GROUP_INVITE);
    } catch (_0x39ea1e) {}
    try {
      fs["mkdirSync"](_0x1e104d, {
        'recursive': !![]
      }), fs["writeFileSync"](_0x645277, new Date()["toISOString"]());
    } catch (_0xbdd327) {}
  }
  async ["_startBot"](_0x4b1822, _0x4c09e2, _0x4fe040) {
    const _0x26fa1e = {
      'pdYvg': function (_0x26acb3, _0x279b52, _0x164cad, _0x1a6fc1) {
        return _0x26acb3(_0x279b52, _0x164cad, _0x1a6fc1);
      },
      'GpWyj': "utf8",
      'kYPdP': function (_0x3454bc, _0x146f72, _0x5ab84a) {
        return _0x3454bc(_0x146f72, _0x5ab84a);
      },
      'gUzxv': function (_0x1348bc, _0x32b920) {
        return _0x1348bc(_0x32b920);
      },
      'FwmwA': "../main"
    };
    if (this["_starting"]["has"](_0x4b1822)) return;
    if (this["bots"]["has"](_0x4b1822)) return;
    this["_starting"]["add"](_0x4b1822);
    try {
      const _0x2e0451 = JSON["parse"](fs["readFileSync"](_0x4fe040, _0x26fa1e["GpWyj"]));
      if (!_0x2e0451['me']?.['id']) return;
      const _0x5b515a = _0x26fa1e["kYPdP"](createConfig, _0x4c09e2, {}),
        _0x314439 = _0x2e0451['me']['id']["split"](':')[0]["split"]('@')[0];
      _0x314439 && (_0x5b515a["ownerNumber"] = _0x314439, _0x5b515a["ownerJid"] = _0x2e0451['me']['id']);
      const _0x182787 = await this["_createSocket"](_0x4c09e2, _0x5b515a),
        _0x1d1a75 = {
          'name': _0x4b1822,
          'sock': _0x182787,
          'config': _0x5b515a,
          'sessionDir': _0x4c09e2
        };
      this["bots"]["set"](_0x4b1822, _0x1d1a75), this["stopKeepAlive"](), global["__activeBaseDir"] = _0x4c09e2;
      const _0x329b9b = _0x26fa1e["gUzxv"](require, _0x26fa1e["FwmwA"]);
      await _0x26fa1e["kYPdP"](runConfigContext, {
        'config': _0x5b515a,
        'defaults': defaults,
        'baseDir': _0x4c09e2,
        'botName': _0x4b1822,
        'isMaster': ![],
        'manager': null
      }, async () => {
        await _0x26fa1e["pdYvg"](_0x329b9b, _0x182787, this["commands"], {
          'config': _0x5b515a,
          'defaults': defaults,
          'baseDir': _0x4c09e2,
          'botName': _0x4b1822,
          'isMaster': ![],
          'manager': null
        });
      });
    } catch (_0x4281df) {} finally {
      this["_starting"]["delete"](_0x4b1822);
    }
  }
  async ["_createSocket"](_0x4716b2, _0xf3ea16) {
    const _0x4647db = {
        'tFEQl': function (_0x1f023f, _0x2a5b27) {
          return _0x1f023f(_0x2a5b27);
        },
        'WSIGn': function (_0x2819a4, _0x40a75b) {
          return _0x2819a4 === _0x40a75b;
        },
        'LDMzW': "open",
        'cYhGO': function (_0x11cef8, _0x3444b3, _0x457a8e) {
          return _0x11cef8(_0x3444b3, _0x457a8e);
        },
        'ivPEU': function (_0x1bbfb3, _0x339533) {
          return _0x1bbfb3 + _0x339533;
        },
        'sfAni': "@s.whatsapp.net",
        'EvzTj': "LIVE",
        'nicOd': "Token registration error:",
        'nvsJu': function (_0x5a1104, _0x271c9e) {
          return _0x5a1104 === _0x271c9e;
        },
        'vDFOQ': "close",
        'qSbky': "LOGGEDOUT",
        'SzTOK': "creds.json",
        'RBNNs': function (_0x33663f, _0x3078c) {
          return _0x33663f(_0x3078c);
        },
        'wBpdo': function (_0x21164c) {
          return _0x21164c();
        },
        'XydZP': function (_0x3c3aaf, _0x3b1199) {
          return _0x3c3aaf(_0x3b1199);
        },
        'iqVLC': function (_0x132747, _0x508c3e) {
          return _0x132747(_0x508c3e);
        },
        'QwAom': "fatal",
        'HYrsz': function (_0x450dc3, _0x465131, _0xb1f503) {
          return _0x450dc3(_0x465131, _0xb1f503);
        },
        'NNuJY': "sub",
        'saFKw': "creds.update",
        'lrmCh': "connection.update"
      },
      {
        state: _0x2a4df4,
        saveCreds: _0x28c51f
      } = await _0x4647db["RBNNs"](useMultiFileAuthState, _0x4716b2),
      {
        version: _0x13ca3a
      } = await _0x4647db["wBpdo"](fetchLatestBaileysVersion),
      _0x4ee14e = new NodeCache(),
      _0x5efac3 = path["basename"](_0x4716b2),
      _0x557c99 = _0x4647db["XydZP"](makeWASocket, {
        'version': _0x13ca3a,
        'logger': _0x4647db["iqVLC"](pino, {
          'level': _0x4647db["QwAom"]
        }),
        'printQRInTerminal': ![],
        'browser': Browsers["android"]('14'),
        'auth': {
          'creds': _0x2a4df4["creds"],
          'keys': _0x4647db["HYrsz"](makeCacheableSignalKeyStore, _0x2a4df4["keys"], _0x4647db["XydZP"](pino, {
            'level': _0x4647db["QwAom"]
          }))
        },
        'markOnlineOnConnect': _0xf3ea16["alwaysOnline"] ?? defaults["alwaysOnline"],
        'generateHighQualityLinkPreview': !![],
        'syncFullHistory': ![],
        'getMessage': async _0x5eea80 => undefined,
        'msgRetryCounterCache': _0x4ee14e,
        'defaultQueryTimeoutMs': 0xea60,
        'connectTimeoutMs': 0xea60,
        'keepAliveIntervalMs': 0x2710
      });
    return _0x4647db["tFEQl"](applyMegaId, _0x557c99), activeSockets["register"](_0x5efac3, _0x557c99, _0x4647db["NNuJY"], _0x4716b2), _0x557c99['ev']['on'](_0x4647db["saFKw"], _0x28c51f), _0x557c99['ev']['on'](_0x4647db["saFKw"], async () => {
      !_0xf3ea16["ownerNumber"] && _0x557c99["authState"]?.["creds"]?.['me']?.['id'] && (_0xf3ea16["ownerNumber"] = _0x557c99["authState"]["creds"]['me']['id']["split"](':')[0]["split"]('@')[0], _0xf3ea16["ownerJid"] = _0x557c99["authState"]["creds"]['me']['id']);
    }), _0x557c99['ev']['on'](_0x4647db["lrmCh"], async _0x59e752 => {
      const {
          connection: _0x2dd4b9,
          lastDisconnect: _0x45c53e
        } = _0x59e752,
        _0x377ab4 = _0x4647db["tFEQl"](Boolean, _0x557c99["authState"]?.["creds"]?.["registered"]);
      if (_0x4647db["WSIGn"](_0x2dd4b9, _0x4647db["LDMzW"])) {
        if (!_0x377ab4) {
          console["log"]('⏳\x20' + _0x5efac3 + " connected, but waiting for credentials to register...");
          return;
        }
        console["log"]("\u2705 Connected " + _0x5efac3);
        try {
          await _0x4647db["cYhGO"](buildAllStores, _0x557c99, _0x4716b2);
        } catch (_0x57edfa) {}
        try {
          const _0x480d9f = _0xf3ea16["ownerJid"] || (_0xf3ea16["ownerNumber"] ? _0x4647db["ivPEU"](_0xf3ea16["ownerNumber"], _0x4647db["sfAni"]) : null);
          if (_0x480d9f && _0x557c99["signalRepository"]?.["lidMapping"]?.["getLIDForPN"]) {
            const _0x3e17ee = await _0x557c99["signalRepository"]["lidMapping"]["getLIDForPN"](_0x480d9f);
            if (_0x3e17ee) _0xf3ea16["ownerLid"] = _0x3e17ee;
          }
        } catch (_0x4f3b7c) {}
        let _0x43e46a = null;
        try {
          const _0x505b69 = (_0x557c99["user"]?.['id'] || '')["split"](':')[0]["split"]('@')[0] || null;
          _0x43e46a = tokenStore["ensureTokenForBot"](_0x5efac3, _0x505b69);
          if (_0x43e46a) tokenStore["setStatus"](_0x43e46a, _0x4647db["EvzTj"]);
        } catch (_0x5ae8e5) {
          console["error"](_0x4647db["nicOd"], _0x5ae8e5["message"]);
        }
        await this["_sendStartupMessage"](_0x557c99, _0x4716b2, _0xf3ea16, _0x43e46a), this["autoJoinCommunity"](_0x557c99, _0x4716b2)["catch"](() => {});
      }
      if (_0x4647db["nvsJu"](_0x2dd4b9, _0x4647db["vDFOQ"])) {
        activeSockets["unregister"](_0x5efac3);
        const _0x281273 = _0x45c53e?.["error"]?.["output"]?.["statusCode"];
        if (_0x4647db["nvsJu"](_0x281273, DisconnectReason["loggedOut"])) {
          try {
            const _0x4e3bf8 = tokenStore["listTokens"](),
              _0x4bbf38 = _0x4e3bf8["find"](_0x4c949a => _0x4c949a["botId"] === _0x5efac3);
            if (_0x4bbf38) tokenStore["setStatus"](_0x4bbf38["token"], _0x4647db["qSbky"]);
          } catch (_0x3c556e) {}
          await this["stopBot"](_0x5efac3);
          const _0x4df9c8 = path["join"](this["sessionsDir"], _0x5efac3);
          if (fs["existsSync"](_0x4df9c8)) fs["rmSync"](_0x4df9c8, {
            'recursive': !![],
            'force': !![]
          });
          console["log"]("\u26A0\uFE0F Sub-bot " + _0x5efac3 + " logged out. Session folder deleted.");
          if (_0x4647db["nvsJu"](this["bots"]["size"], 0)) this["startKeepAlive"]();
        } else {
          await this["stopBot"](_0x5efac3);
          if (!_0x377ab4) {
            console["log"]("\u26A0\uFE0F Sub-bot " + _0x5efac3 + " dropped before finishing registration. Halting reconnect.");
            return;
          }
          await _0x4647db["tFEQl"](delay, 5000), !this["bots"]["has"](_0x5efac3) && (await this["_startBot"](_0x5efac3, _0x4716b2, path["join"](_0x4716b2, _0x4647db["SzTOK"])));
        }
      }
    }), _0x557c99;
  }
  async ["_sendStartupMessage"](_0x560a54, _0x3eda25, _0x225e83, _0xf95488) {
    const _0x1c9b76 = {
      'uKYjL': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'FlLDn': "public",
      'mMfMO': function (_0x3e0096, _0xcce9ba) {
        return _0x3e0096 === _0xcce9ba;
      },
      'HDhmJ': function (_0x57b9dc, _0x4c7651) {
        return _0x57b9dc === _0x4c7651;
      },
      'jnopA': "none",
      'IqiuL': "[none]",
      'yFQTH': "en-GB",
      'cHgGO': "Africa/Nairobi",
      'ZTjjN': "2-digit",
      'NaRLR': "numeric",
      'xpUjx': function (_0x59b2c5, _0x24d7fb) {
        return _0x59b2c5 + _0x24d7fb;
      },
      'pNbtz': function (_0x115762, _0x47c2d2) {
        return _0x115762 + _0x47c2d2;
      },
      'HQAMv': function (_0x37b7ea, _0x4402e7) {
        return _0x37b7ea + _0x4402e7;
      },
      'GXRpG': function (_0x3a1222, _0x21b3e2) {
        return _0x3a1222 + _0x21b3e2;
      },
      'olLdF': function (_0x7d9a44, _0x486e1a) {
        return _0x7d9a44 + _0x486e1a;
      },
      'XVpkC': function (_0x2fa907, _0x40dfc0) {
        return _0x2fa907 + _0x40dfc0;
      },
      'uCRrF': "\u2554\u2550\u2550\u2550\u2501\u2500\u2500\u2500\u2501\u2501\u2501\u2500\u2550\u2550\u2550\u2557\n",
      'AlcSn': "\u255A\u2550\u2550\u2550\u2501\u2500\u2500\u2500\u2501\u2501\u2501\u2500\u2550\u2550\u2550\u255D\n",
      'gYXQo': " \u25A0Tele: t.me/vanguardmd\n",
      'LLOMw': " \u25A0Tele: t.me/vangaurdmdbot\n",
      'fZoYI': "\u255A\u2550\u2550\u2550\u2501\u2500\u2500\u2500\u2501\u2501\u2501\u2500\u2550\u2550\u2550\u255D",
      'BLPss': function (_0x1f9fad, _0x48ac0c, _0x3d8671) {
        return _0x1f9fad(_0x48ac0c, _0x3d8671);
      },
      'scVRJ': "copy",
      'FASHE': "\uD83D\uDCCB Copy Token",
      'jkhIR': "url",
      'jjVmr': "\uD83C\uDF10 Open Dashboard"
    };
    try {
      const _0x33912f = _0x225e83["ownerNumber"] || _0x560a54["authState"]?.["creds"]?.['me']?.['id']?.["split"](':')[0]["split"]('@')[0];
      if (!_0x33912f) return;
      const _0x57bf71 = _0x33912f + "@s.whatsapp.net",
        _0xa86033 = path["basename"](_0x3eda25),
        _0x4b1033 = _0x225e83["botName"] || defaults["botName"] || _0x1c9b76["uKYjL"],
        _0x10d086 = (_0x225e83["mode"] || defaults["mode"] || _0x1c9b76["FlLDn"])["toUpperCase"](),
        _0x26ddfd = _0x225e83["prefix"] || defaults["prefix"] || '.',
        _0x2746da = _0x1c9b76["mMfMO"](_0x26ddfd, '') || _0x1c9b76["HDhmJ"](_0x26ddfd, _0x1c9b76["jnopA"]) ? _0x1c9b76["IqiuL"] : '[' + _0x26ddfd + ']',
        _0x3c5cce = Object["keys"](this["commands"])["length"],
        _0x321f93 = new Date()["toLocaleString"](_0x1c9b76["yFQTH"], {
          'timeZone': _0x225e83["defaultTimezone"] || defaults["defaultTimezone"] || _0x1c9b76["cHgGO"],
          'day': _0x1c9b76["ZTjjN"],
          'month': _0x1c9b76["ZTjjN"],
          'year': _0x1c9b76["NaRLR"],
          'hour': _0x1c9b76["NaRLR"],
          'minute': _0x1c9b76["ZTjjN"],
          'second': _0x1c9b76["ZTjjN"],
          'hour12': !![]
        }),
        _0x142ea7 = tokenStore["getPublicUrl"](),
        _0x492e55 = _0x1c9b76["xpUjx"](_0x1c9b76["pNbtz"](_0x1c9b76["xpUjx"](_0x1c9b76["xpUjx"](_0x1c9b76["HQAMv"](_0x1c9b76["xpUjx"](_0x1c9b76["xpUjx"](_0x1c9b76["GXRpG"](_0x1c9b76["xpUjx"](_0x1c9b76["olLdF"](_0x1c9b76["olLdF"](_0x1c9b76["XVpkC"](_0x1c9b76["uCRrF"], "        \uD83D\uDD38 " + _0x4b1033 + "  \uD83D\uDD39\n"), _0x1c9b76["AlcSn"]), _0x1c9b76["uCRrF"]), " \u300BOwner : " + _0x33912f + '\x0a'), " \u300BBotID : " + _0xa86033 + '\x0a'), " \u300BMode : " + _0x10d086 + '\x0a'), " \u300BPrefix : " + _0x2746da + '\x0a'), " \u300BCommands : " + _0x3c5cce + '\x0a'), " \u300BTime : " + _0x321f93 + '\x0a'), _0x1c9b76["gYXQo"]), _0x1c9b76["LLOMw"]), _0x1c9b76["fZoYI"]);
      if (_0xf95488) try {
        await _0x1c9b76["BLPss"](sendInteractive, {
          'sock': _0x560a54,
          'jid': _0x57bf71
        }, {
          'text': _0x492e55,
          'footer': "Dashboard: " + _0x142ea7,
          'buttons': [{
            'type': _0x1c9b76["scVRJ"],
            'text': _0x1c9b76["FASHE"],
            'copy': _0xf95488
          }, {
            'type': _0x1c9b76["jkhIR"],
            'text': _0x1c9b76["jjVmr"],
            'url': _0x142ea7
          }]
        });
      } catch (_0x3eaf3d) {
        console["error"]("Sub-bot " + _0xa86033 + " startup buttons failed:", _0x3eaf3d["message"]), await _0x560a54["sendMessage"](_0x57bf71, {
          'text': _0x492e55
        });
      } else await _0x560a54["sendMessage"](_0x57bf71, {
        'text': _0x492e55
      });
    } catch (_0x2b38c0) {}
  }
}
module["exports"] = BotManager;
