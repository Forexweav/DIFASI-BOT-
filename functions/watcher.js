const chokidar = require("chokidar"),
  path = require("path"),
  fs = require('fs'),
  crypto = require("crypto"),
  {
    exec
  } = require("child_process"),
  ROOT = path["join"](__dirname, '..'),
  LOCK_FILE = path["join"](ROOT, ".reloading"),
  PKG_FILE = path["join"](ROOT, "package.json"),
  CACHE_DIR = path["join"](ROOT, ".npm"),
  CACHE_FILE = path["join"](CACHE_DIR, ".packagecache"),
  IS_DEV = fs["existsSync"](path["join"](ROOT, "developer.js"));
let isInstalling = ![];
function getHash(_0x1c7694) {
  const _0x419208 = {
    'qdXGy': "sha256",
    'Jdewh': "hex"
  };
  try {
    const _0x9d224b = fs["readFileSync"](_0x1c7694);
    return crypto["createHash"](_0x419208["qdXGy"])["update"](_0x9d224b)["digest"](_0x419208["Jdewh"]);
  } catch {
    return null;
  }
}
function runNpmInstall(_0x2daf8c) {
  const _0x3fb9f6 = {
    'oPTjg': "4|2|3|1|0",
    'sskTt': function (_0x274df0) {
      return _0x274df0();
    },
    'zPZXw': function (_0x1999e6, _0x3c4a83) {
      return _0x1999e6(_0x3c4a83);
    },
    'ScRvL': "\u274C [Watcher] npm install failed! Keeping old bot running.",
    'fvTmB': "\u2705 [Watcher] npm install complete.",
    'huaSe': "\uD83D\uDCE6 [Watcher] package.json changed. Running npm install...",
    'eeIZD': function (_0xabfb81, _0x511193, _0x355fa4, _0x3338b8) {
      return _0xabfb81(_0x511193, _0x355fa4, _0x3338b8);
    },
    'rHEIt': "npm install"
  };
  if (isInstalling) return;
  isInstalling = !![], console["log"](_0x3fb9f6["huaSe"]), _0x3fb9f6["eeIZD"](exec, _0x3fb9f6["rHEIt"], {
    'cwd': ROOT,
    'timeout': 0x2bf20
  }, (_0x1f8b8d, _0x2db7f0, _0x7bf505) => {
    const _0x5b2a2f = _0x3fb9f6["oPTjg"]["split"]('|');
    let _0x1fd61e = 0;
    while (!![]) {
      switch (_0x5b2a2f[_0x1fd61e++]) {
        case '0':
          if (_0x2daf8c) _0x3fb9f6["sskTt"](_0x2daf8c);
          continue;
        case '1':
          try {
            fs["mkdirSync"](CACHE_DIR, {
              'recursive': !![]
            }), fs["writeFileSync"](CACHE_FILE, _0x3fb9f6["zPZXw"](getHash, PKG_FILE));
          } catch (_0x48e937) {}
          continue;
        case '2':
          if (_0x1f8b8d) {
            console["error"](_0x3fb9f6["ScRvL"]), console["error"](_0x7bf505 || _0x1f8b8d["message"]);
            return;
          }
          continue;
        case '3':
          console["log"](_0x3fb9f6["fvTmB"]);
          continue;
        case '4':
          isInstalling = ![];
          continue;
      }
      break;
    }
  });
}
function triggerReload() {
  const _0x4842cf = {
    'xNcmd': "\n\uD83D\uDD04 Hot reload triggered. Exiting to let Guardian restart..."
  };
  if (!IS_DEV) return;
  console["log"](_0x4842cf["xNcmd"]);
  try {
    fs["writeFileSync"](LOCK_FILE, '1');
  } catch (_0x279fc1) {}
  process["exit"](0);
}
function setupWatcher() {
  const _0x5394e5 = {
    'QnLCU': function (_0x31e55b) {
      return _0x31e55b();
    },
    'oAZZW': "\n\uD83D\uDCDD [Watcher] package.json modified!",
    'OMTQI': function (_0x26f56a, _0x17b1f5) {
      return _0x26f56a(_0x17b1f5);
    },
    'ePQvu': "utf8",
    'Vvvlc': function (_0x595c0b, _0x2fec77) {
      return _0x595c0b !== _0x2fec77;
    },
    'HHxOy': function (_0x45844c) {
      return _0x45844c();
    },
    'YETVX': "change",
    'VcefA': "\uD83D\uDEE1\uFE0F Guardian Watcher active (package.json monitor). Use .reload to restart manually."
  };
  if (!IS_DEV) return;
  const _0x1fa754 = _0x5394e5["OMTQI"](getHash, PKG_FILE);
  let _0x1f670f = null;
  try {
    _0x1f670f = fs["readFileSync"](CACHE_FILE, _0x5394e5["ePQvu"])["trim"]();
  } catch (_0x591697) {}
  _0x1fa754 && _0x5394e5["Vvvlc"](_0x1fa754, _0x1f670f) && _0x5394e5["HHxOy"](runNpmInstall);
  const _0x5cda71 = chokidar["watch"]([PKG_FILE], {
    'persistent': !![],
    'ignoreInitial': !![],
    'awaitWriteFinish': {
      'stabilityThreshold': 0x7d0,
      'pollInterval': 0x64
    }
  });
  _0x5cda71['on'](_0x5394e5["YETVX"], () => {
    console["log"](_0x5394e5["oAZZW"]), _0x5394e5["OMTQI"](runNpmInstall, () => {
      _0x5394e5["QnLCU"](triggerReload);
    });
  }), console["log"](_0x5394e5["VcefA"]);
}
module["exports"] = {
  'setupWatcher': setupWatcher,
  'triggerReload': triggerReload
};
