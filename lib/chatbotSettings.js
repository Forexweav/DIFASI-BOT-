const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext");
function getBaseDir() {
  const _0x9475da = {
      'XkxJi': function (_0x3c2f38) {
        return _0x3c2f38();
      }
    },
    _0x5735d0 = _0x9475da["XkxJi"](get);
  return _0x5735d0["baseDir"] || path["join"](__dirname, '..');
}
function getSettingsPath() {
  const _0x17b5c8 = {
    'ExbuV': function (_0x17b426) {
      return _0x17b426();
    },
    'RGaWH': "src",
    'TvLxp': "customChats.json"
  };
  return path["join"](_0x17b5c8["ExbuV"](getBaseDir), _0x17b5c8["RGaWH"], _0x17b5c8["TvLxp"]);
}
function ensureDir(_0x230ec7) {
  const _0x4990ae = path["dirname"](_0x230ec7);
  if (!fs["existsSync"](_0x4990ae)) fs["mkdirSync"](_0x4990ae, {
    'recursive': !![]
  });
}
function loadCustomChats() {
  const _0x1e23d7 = {
    'UAzjl': function (_0x5786a3) {
      return _0x5786a3();
    },
    'sVXny': "utf8"
  };
  try {
    const _0x3c5f4f = _0x1e23d7["UAzjl"](getSettingsPath);
    if (!fs["existsSync"](_0x3c5f4f)) return [];
    return JSON["parse"](fs["readFileSync"](_0x3c5f4f, _0x1e23d7["sVXny"]));
  } catch (_0x12b32a) {
    return [];
  }
}
function addCustomChat(_0x359315) {
  const _0x284b5c = {
      'UhYHf': function (_0x1121e4) {
        return _0x1121e4();
      },
      'tKpmK': function (_0x4c02d5, _0x16d88d) {
        return _0x4c02d5(_0x16d88d);
      },
      'DKAZW': function (_0x3d2c94) {
        return _0x3d2c94();
      }
    },
    _0x3f9ff5 = _0x284b5c["UhYHf"](getSettingsPath);
  _0x284b5c["tKpmK"](ensureDir, _0x3f9ff5);
  const _0x132589 = _0x284b5c["DKAZW"](loadCustomChats);
  if (!_0x132589["includes"](_0x359315)) return _0x132589["push"](_0x359315), fs["writeFileSync"](_0x3f9ff5, JSON["stringify"](_0x132589, null, 2)), !![];
  return ![];
}
function removeCustomChat(_0x594ffa) {
  const _0x1dd30f = {
      'IqDRp': function (_0x52de93) {
        return _0x52de93();
      },
      'UmhqP': function (_0x2e6253, _0x584355) {
        return _0x2e6253 !== _0x584355;
      }
    },
    _0x124933 = _0x1dd30f["IqDRp"](getSettingsPath),
    _0x2b6aff = _0x1dd30f["IqDRp"](loadCustomChats),
    _0xa85c2c = _0x2b6aff["indexOf"](_0x594ffa);
  if (_0x1dd30f["UmhqP"](_0xa85c2c, -1)) return _0x2b6aff["splice"](_0xa85c2c, 1), fs["writeFileSync"](_0x124933, JSON["stringify"](_0x2b6aff, null, 2)), !![];
  return ![];
}
function clearCustomChats() {
  const _0x56097a = {
      'cayfJ': function (_0x16a13c) {
        return _0x16a13c();
      },
      'GLAJA': function (_0x5d7690, _0x477945) {
        return _0x5d7690(_0x477945);
      }
    },
    _0x438162 = _0x56097a["cayfJ"](getSettingsPath);
  _0x56097a["GLAJA"](ensureDir, _0x438162), fs["writeFileSync"](_0x438162, JSON["stringify"]([], null, 2));
}
module["exports"] = {
  'loadCustomChats': loadCustomChats,
  'addCustomChat': addCustomChat,
  'removeCustomChat': removeCustomChat,
  'clearCustomChats': clearCustomChats
};
