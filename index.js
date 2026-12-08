require('./bootstrap-state')();
(() => {
  const _0x117874 = {
      'uQdCA': function (_0x17e404, _0x17f751) {
        return _0x17e404(_0x17f751);
      },
      'BLGMi': "child_process",
      'NZtFD': function (_0x328a69, _0x2ccec4) {
        return _0x328a69(_0x2ccec4);
      },
      'bZynB': function (_0x5aa73f, _0x314245) {
        return _0x5aa73f(_0x314245);
      },
      'ulAMo': "path",
      'NmOrV': "node_modules",
      'eJcKa': "@whiskeysockets",
      'Ztbwt': "baileys",
      'HxFUO': "\x1B[36m[\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16]\x1B[0m Dependencies not found. Installing...",
      'psSOM': function (_0x1bb0bd, _0x5eb20a, _0x2b40ea) {
        return _0x1bb0bd(_0x5eb20a, _0x2b40ea);
      },
      'vKTxu': "npm install --legacy-peer-deps",
      'EaCIZ': "inherit",
      'jdiqp': "\x1B[32m[\u2705 DONE]\x1B[0m Starting bot...\n",
      'HqAbS': "\x1B[31m[\u274C ERROR]\x1B[0m npm install failed"
    },
    {
      execSync: _0x3edc3b
    } = _0x117874["uQdCA"](require, _0x117874["BLGMi"]),
    _0xde5cf = _0x117874["NZtFD"](require, 'fs'),
    _0x53f4ba = _0x117874["bZynB"](require, _0x117874["ulAMo"]),
    _0x20f6f3 = _0x53f4ba["join"](__dirname, _0x117874["NmOrV"], _0x117874["eJcKa"], _0x117874["Ztbwt"]);
  if (!_0xde5cf["existsSync"](_0x20f6f3)) {
    console["log"](_0x117874["HxFUO"]);
    try {
      _0x117874["psSOM"](_0x3edc3b, _0x117874["vKTxu"], {
        'stdio': _0x117874["EaCIZ"],
        'cwd': __dirname
      }), console["log"](_0x117874["jdiqp"]);
    } catch (_0x4cbd02) {
      console["error"](_0x117874["HqAbS"]), process["exit"](1);
    }
  }
})();
try {
  require("dotenv")["config"]();
} catch (_0x487c0f) {}
require("./lib/noisesilencer");
const path = require("path"),
  fs = require('fs'),
  logger = require("./lib/logger"),
  myTmp = path["join"](__dirname, "tmp");
if (!fs["existsSync"](myTmp)) fs["mkdirSync"](myTmp, {
  'recursive': !![]
});
process["env"]["TMPDIR"] = myTmp, process["env"]["TEMP"] = myTmp, process["env"]["TMP"] = myTmp, setInterval(() => {
  const _0x1cec54 = {
      'KxpII': function (_0x311df5, _0x288120) {
        return _0x311df5 > _0x288120;
      },
      'kYbgW': function (_0x4e87b2, _0x239934) {
        return _0x4e87b2 - _0x239934;
      },
      'nyeBB': function (_0x24f2a6, _0x28ed42) {
        return _0x24f2a6 * _0x28ed42;
      },
      'mVFEx': function (_0x20b4a1, _0x40d725) {
        return _0x20b4a1 * _0x40d725;
      }
    },
    _0x3c1dd9 = process["env"]["TMPDIR"];
  fs["readdirSync"](_0x3c1dd9)["forEach"](_0x1ac993 => {
    const _0x1f6c02 = path["join"](_0x3c1dd9, _0x1ac993),
      _0x265380 = fs["statSync"](_0x1f6c02);
    if (_0x1cec54["KxpII"](_0x1cec54["kYbgW"](Date["now"](), _0x265380["mtimeMs"]), _0x1cec54["nyeBB"](_0x1cec54["mVFEx"](10, 60), 1000))) try {
      fs["unlinkSync"](_0x1f6c02);
    } catch (_0x335291) {}
  });
}, 7200000);
const ffmpeg = require("fluent-ffmpeg");
ffmpeg["setFfmpegPath"]("/usr/bin/ffmpeg"), ffmpeg["setFfprobePath"]("/usr/bin/ffprobe"), process["env"]["NEWSLETTER_ID"] = process.env["NEWSLETTER_ID"] || "", process["env"]["NEWSLETTER_NAME"] = "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16", process["env"]["NEWSLETTER_ACCESSIBILITY_TEXT"] = "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16";
const originalLog = console["log"],
  originalError = console["error"],
  originalWarn = console["warn"],
  isCryptoDump = _0x544b41 => {
    const _0x29ca9f = {
        'TneTS': "chainKey",
        'QuKdA': "ephemeralKeyPair",
        'zcDWM': "registrationId",
        'YwIxu': "rootKey",
        'NZfwg': "baseKey",
        'UmxQL': "currentRatchet",
        'ZcTiM': "<Buffer",
        'uoayU': "pubKey",
        'dCSUt': "privKey"
      },
      _0x463632 = _0x544b41["map"](_0x2772db => typeof _0x2772db === "string" ? _0x2772db : JSON["stringify"](_0x2772db))["join"]('\x20');
    return _0x463632["includes"](_0x29ca9f["TneTS"]) || _0x463632["includes"](_0x29ca9f["QuKdA"]) || _0x463632["includes"](_0x29ca9f["zcDWM"]) || _0x463632["includes"](_0x29ca9f["YwIxu"]) || _0x463632["includes"](_0x29ca9f["NZfwg"]) || _0x463632["includes"](_0x29ca9f["UmxQL"]) || _0x463632["includes"](_0x29ca9f["ZcTiM"]) || _0x463632["includes"](_0x29ca9f["uoayU"]) && _0x463632["includes"](_0x29ca9f["dCSUt"]);
  };
console["log"] = (..._0x13179d) => {
  const _0x3341e4 = {
    'mDQQQ': function (_0x2ab6e7, _0x2689ec) {
      return _0x2ab6e7(_0x2689ec);
    }
  };
  if (_0x3341e4["mDQQQ"](isCryptoDump, _0x13179d)) return;
  originalLog["apply"](console, _0x13179d);
}, console["error"] = (..._0x396f13) => {
  const _0x2eace5 = {
    'xAwNY': function (_0x18d039, _0x2d6068) {
      return _0x18d039(_0x2d6068);
    }
  };
  if (_0x2eace5["xAwNY"](isCryptoDump, _0x396f13)) return;
  originalError["apply"](console, _0x396f13);
}, console["warn"] = (..._0x3389a2) => {
  const _0x239df1 = {
    'VBGwH': function (_0x37e298, _0x34f9c9) {
      return _0x37e298(_0x34f9c9);
    }
  };
  if (_0x239df1["VBGwH"](isCryptoDump, _0x3389a2)) return;
  originalWarn["apply"](console, _0x3389a2);
};
const commandsPath = path["join"](__dirname, "commands");
if (!fs["existsSync"](commandsPath)) throw new Error("Commands folder not found: " + commandsPath);
const commands = {},
  commandFiles = fs["readdirSync"](commandsPath)["filter"](_0x2e3bed => _0x2e3bed["endsWith"](".js"));
for (const file of commandFiles) {
  const fullPath = path["join"](commandsPath, file);
  try {
    const plugin = require(fullPath);
    commands[path["basename"](file, ".js")] = plugin, logger["info"]("Loaded: " + path["basename"](file, ".js"));
  } catch (_0x2dccda) {
    logger["error"]("SKIP: Failed to load " + file), logger["error"]("Path: " + fullPath), logger["error"](_0x2dccda["stack"]);
  }
}
const watcherPath = path["join"](__dirname, "functions", "watcher.js");
if (fs["existsSync"](watcherPath)) {
  const {
    setupWatcher
  } = require(watcherPath);
  setupWatcher();
} else console["log"]("\u2705 Please Wait ...");
const BotManager = require("./functions/botManager"),
  {
    startMasterSession
  } = require("./functions/masterSession"),
  {
    startDashboardServer
  } = require("./functions/dashboardServer");
async function launch() {
  const _0x4712d9 = {
      'ztVoU': function (_0x7d1720, _0x1021b3) {
        return _0x7d1720(_0x1021b3);
      },
      'gnJBK': "Dashboard server failed to start:",
      'nUded': function (_0x43da2a, _0x29861e, _0x4314c7) {
        return _0x43da2a(_0x29861e, _0x4314c7);
      },
      'ltJTn': "\u2705 Connected master"
    },
    _0x275829 = new BotManager({
      'commands': commands
    });
  try {
    _0x4712d9["ztVoU"](startDashboardServer, {
      'manager': _0x275829
    });
  } catch (_0x5943f2) {
    console["error"](_0x4712d9["gnJBK"], _0x5943f2["message"]);
  }
  const _0x41adef = await _0x4712d9["nUded"](startMasterSession, commands, _0x275829);
  if (_0x41adef) console["log"](_0x4712d9["ltJTn"]);
  await _0x275829["loadExistingBots"](), _0x275829["startWatcher"]();
}
process['on']("uncaughtException", _0x4c0f2e => {
  const _0x3340b8 = {
    'ouRBp': function (_0x271df7, _0x253478) {
      return _0x271df7 === _0x253478;
    },
    'vdBbE': "UND_ERR_SOCKET",
    'gdtKf': "terminated",
    'TJmPS': "other side closed"
  };
  if (_0x3340b8["ouRBp"](_0x4c0f2e?.["code"], _0x3340b8["vdBbE"])) return;
  if (_0x3340b8["ouRBp"](_0x4c0f2e?.["message"], _0x3340b8["gdtKf"])) return;
  if (_0x4c0f2e?.["message"]?.["includes"](_0x3340b8["TJmPS"])) return;
  console["error"](_0x4c0f2e);
}), process['on']("unhandledRejection", _0x428e31 => {
  const _0x280ba3 = {
    'uhHDJ': function (_0x21e3ba, _0xd1bd37) {
      return _0x21e3ba === _0xd1bd37;
    },
    'KUpxq': "UND_ERR_SOCKET",
    'yWiUG': "terminated"
  };
  if (_0x280ba3["uhHDJ"](_0x428e31?.["code"], _0x280ba3["KUpxq"])) return;
  if (_0x280ba3["uhHDJ"](_0x428e31?.["message"], _0x280ba3["yWiUG"])) return;
  console["error"](_0x428e31);
}), launch()["catch"](_0x2946dd => {
  const _0x1485ae = {
    'WxKgY': "Fatal error during launch:"
  };
  console["error"](_0x1485ae["WxKgY"], _0x2946dd), process["exit"](1);
});
