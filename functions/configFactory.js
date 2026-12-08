const fs = require('fs'),
  path = require("path"),
  defaults = require("../defaults");
function deepMerge(..._0x547224) {
  const _0x5b861e = {
      'WnDGt': function (_0x186553, _0x406a79) {
        return _0x186553 === _0x406a79;
      },
      'ZNtiB': "object",
      'pNfEK': function (_0x538ed2, _0x172b67) {
        return _0x538ed2 !== _0x172b67;
      },
      'WPkMh': function (_0x311eb8, _0x8d8d33, _0x4fe2c2) {
        return _0x311eb8(_0x8d8d33, _0x4fe2c2);
      }
    },
    _0xc4311f = {};
  for (const _0x5f16ae of _0x547224) {
    for (const _0x24f558 in _0x5f16ae) {
      if (Array["isArray"](_0x5f16ae[_0x24f558])) _0xc4311f[_0x24f558] = [..._0x5f16ae[_0x24f558]];else {
        if (_0x5b861e["WnDGt"](typeof _0x5f16ae[_0x24f558], _0x5b861e["ZNtiB"]) && _0x5b861e["pNfEK"](_0x5f16ae[_0x24f558], null)) _0xc4311f[_0x24f558] = _0x5b861e["WPkMh"](deepMerge, _0xc4311f[_0x24f558] || {}, _0x5f16ae[_0x24f558]);else _0xc4311f[_0x24f558] = _0x5f16ae[_0x24f558];
      }
    }
  }
  return _0xc4311f;
}
function createConfig(_0x58593b, _0x5e9021 = {}) {
  const _0x2d2c1b = {
      'eurUC': "utf8",
      'fUcyi': "\u26A0\uFE0F Failed to load config from",
      'Iwwst': function (_0x5a0b1e, _0x358485, _0xc6f7f2, _0x55d2a6) {
        return _0x5a0b1e(_0x358485, _0xc6f7f2, _0x55d2a6);
      },
      'qUbcY': "\u26A0\uFE0F Failed to save config to",
      'goaBF': function (_0x3648b6, _0x33f4aa) {
        return _0x3648b6(_0x33f4aa);
      },
      'GmsqF': "config.json",
      'fitLZ': function (_0x33ee14) {
        return _0x33ee14();
      },
      'uYQho': "\uD83D\uDCC4 Created config:",
      'DmrnG': "\u26A0\uFE0F Failed to create config:"
    },
    _0x33df96 = path["join"](_0x58593b, _0x2d2c1b["GmsqF"]);
  if (!fs["existsSync"](_0x58593b)) fs["mkdirSync"](_0x58593b, {
    'recursive': !![]
  });
  const _0x159058 = () => {
      let _0x559dc5 = {};
      try {
        if (fs["existsSync"](_0x33df96)) _0x559dc5 = JSON["parse"](fs["readFileSync"](_0x33df96, _0x2d2c1b["eurUC"]));
      } catch (_0x678957) {
        console["error"](_0x2d2c1b["fUcyi"], _0x33df96, _0x678957["message"]);
      }
      return _0x2d2c1b["Iwwst"](deepMerge, defaults, _0x5e9021, _0x559dc5);
    },
    _0x1f9bf6 = _0x29ff41 => {
      try {
        fs["writeFileSync"](_0x33df96, JSON["stringify"](_0x29ff41, null, 2));
      } catch (_0x48fe94) {
        console["error"](_0x2d2c1b["qUbcY"], _0x33df96, _0x48fe94["message"]);
      }
    },
    _0x108a56 = _0x2d2c1b["fitLZ"](_0x159058);
  if (!fs["existsSync"](_0x33df96)) try {
    fs["writeFileSync"](_0x33df96, JSON["stringify"](_0x108a56, null, 2)), console["log"](_0x2d2c1b["uYQho"], _0x33df96);
  } catch (_0x4c5e57) {
    console["error"](_0x2d2c1b["DmrnG"], _0x4c5e57["message"]);
  }
  const _0x2fafb6 = new Proxy(_0x108a56, {
    'set'(_0x55bb15, _0x455e7e, _0x4f1838) {
      return _0x55bb15[_0x455e7e] = _0x4f1838, _0x2d2c1b["goaBF"](_0x1f9bf6, _0x55bb15), !![];
    }
  });
  return _0x2fafb6;
}
module["exports"] = {
  'createConfig': createConfig
};
