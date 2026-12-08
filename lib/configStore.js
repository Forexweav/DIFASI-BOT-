const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext"),
  defaults = require("../defaults"),
  cache = new Map();
function getBaseDir() {
  const _0x23893d = {
      'dDDHD': function (_0x53d7d6) {
        return _0x53d7d6();
      }
    },
    _0x8922e = _0x23893d["dDDHD"](get);
  return _0x8922e["baseDir"] || path["join"](__dirname, '..');
}
function getConfigPath(_0x3de13c) {
  const _0x507108 = {
    'omyRZ': "config.json"
  };
  return path["join"](_0x3de13c, _0x507108["omyRZ"]);
}
function loadConfig(_0x243367) {
  const _0x226840 = {
    'vCRsE': function (_0xc31d72, _0x56d6cd) {
      return _0xc31d72(_0x56d6cd);
    },
    'MqEqM': "utf8"
  };
  if (cache["has"](_0x243367)) return cache["get"](_0x243367);
  const _0x2592ba = _0x226840["vCRsE"](getConfigPath, _0x243367);
  let _0x6ca4c4 = {
    ...defaults
  };
  try {
    if (fs["existsSync"](_0x2592ba)) {
      const _0x1c0b0c = fs["readFileSync"](_0x2592ba, _0x226840["MqEqM"]);
      Object["assign"](_0x6ca4c4, JSON["parse"](_0x1c0b0c));
    }
  } catch (_0x44e0d3) {}
  return cache["set"](_0x243367, _0x6ca4c4), _0x6ca4c4;
}
function saveConfig(_0x3f81fb, _0x350c50) {
  const _0x1ee6a2 = {
    'PBMuZ': function (_0x42244e, _0x526f3e) {
      return _0x42244e(_0x526f3e);
    }
  };
  try {
    fs["mkdirSync"](_0x3f81fb, {
      'recursive': !![]
    }), fs["writeFileSync"](_0x1ee6a2["PBMuZ"](getConfigPath, _0x3f81fb), JSON["stringify"](_0x350c50, null, 2)), cache["set"](_0x3f81fb, _0x350c50);
  } catch (_0x3caa00) {}
}
function getConfig() {
  const _0xa5c5ba = {
      'jribl': function (_0x27ed69) {
        return _0x27ed69();
      },
      'TXXfM': function (_0x526955, _0x57f11c) {
        return _0x526955(_0x57f11c);
      }
    },
    _0x172f34 = _0xa5c5ba["jribl"](getBaseDir);
  return _0xa5c5ba["TXXfM"](loadConfig, _0x172f34);
}
function getValue(_0x823a1d) {
  const _0x2cefca = {
      'JTjOv': function (_0x5d05b4) {
        return _0x5d05b4();
      },
      'CmwET': function (_0x4feca6, _0x1a6468) {
        return _0x4feca6 !== _0x1a6468;
      }
    },
    _0x867b88 = _0x2cefca["JTjOv"](getConfig);
  return _0x2cefca["CmwET"](_0x867b88[_0x823a1d], undefined) ? _0x867b88[_0x823a1d] : defaults[_0x823a1d];
}
function setValue(_0x3f95eb, _0xef489d) {
  const _0x23126e = {
      'fTlnJ': function (_0x1b0a28) {
        return _0x1b0a28();
      },
      'rWhkh': function (_0x1e13f0, _0x360112) {
        return _0x1e13f0(_0x360112);
      },
      'sfOTE': function (_0x55dd34, _0x552133, _0x583193) {
        return _0x55dd34(_0x552133, _0x583193);
      }
    },
    _0xcfb18a = _0x23126e["fTlnJ"](getBaseDir),
    _0x126853 = _0x23126e["rWhkh"](loadConfig, _0xcfb18a);
  _0x126853[_0x3f95eb] = _0xef489d, _0x23126e["sfOTE"](saveConfig, _0xcfb18a, _0x126853);
}
module["exports"] = {
  'getConfig': getConfig,
  'getValue': getValue,
  'setValue': setValue
};
