const fs = require('fs'),
  path = require("path"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  {
    get
  } = require("./configContext"),
  COMMANDS_DIR = path["join"](__dirname, '..', "commands");
function getBaseDir() {
  const _0x442a15 = {
      'qYtuo': function (_0x3ca716) {
        return _0x3ca716();
      }
    },
    _0x2cae46 = _0x442a15["qYtuo"](get);
  return _0x2cae46["baseDir"] || path["join"](__dirname, '..');
}
function getStickerDir() {
  const _0x156259 = {
    'nsYLx': function (_0x5085a4) {
      return _0x5085a4();
    },
    'NPkfd': "src",
    'FiIIK': "stickers"
  };
  return path["join"](_0x156259["nsYLx"](getBaseDir), _0x156259["NPkfd"], _0x156259["FiIIK"]);
}
function getDbFile() {
  const _0x208fa7 = {
    'ifCTU': function (_0x434dde) {
      return _0x434dde();
    },
    'cfvZk': "stickers.json"
  };
  return path["join"](_0x208fa7["ifCTU"](getStickerDir), _0x208fa7["cfvZk"]);
}
function ensureStickerDir() {
  const _0x48179c = {
      'CSCdW': function (_0x45d312) {
        return _0x45d312();
      }
    },
    _0x44d2bf = _0x48179c["CSCdW"](getStickerDir);
  return fs["mkdirSync"](_0x44d2bf, {
    'recursive': !![]
  }), _0x44d2bf;
}
const loadMappings = () => {
    const _0x57c5f6 = {
      'RrgLS': function (_0x1ebc79) {
        return _0x1ebc79();
      },
      'xRmSd': "utf8"
    };
    try {
      const _0x23ae09 = _0x57c5f6["RrgLS"](getDbFile);
      if (!fs["existsSync"](_0x23ae09)) return {};
      return JSON["parse"](fs["readFileSync"](_0x23ae09, _0x57c5f6["xRmSd"]));
    } catch (_0x496db6) {
      return {};
    }
  },
  saveMappings = _0x40f620 => {
    const _0x547127 = {
      'MZkee': function (_0x364192) {
        return _0x364192();
      },
      'bMUvL': function (_0x1c1689) {
        return _0x1c1689();
      }
    };
    _0x547127["MZkee"](ensureStickerDir), fs["writeFileSync"](_0x547127["bMUvL"](getDbFile), JSON["stringify"](_0x40f620, null, 2));
  },
  getStickerSha = _0x508a61 => {
    const _0x59d2fb = {
        'cToGd': "base64",
        'hlwbc': function (_0x1522d7, _0xfcace9) {
          return _0x1522d7(_0xfcace9);
        }
      },
      _0x269d37 = _0x508a61?.["message"]?.["stickerMessage"] || _0x508a61?.["stickerMessage"];
    if (!_0x269d37?.["fileSha256"]) return null;
    const _0x3baf8f = _0x269d37["fileSha256"];
    if (Buffer["isBuffer"](_0x3baf8f)) return _0x3baf8f["toString"](_0x59d2fb["cToGd"]);
    return _0x59d2fb["hlwbc"](String, _0x3baf8f);
  },
  commandExists = _0x1b6eb2 => {
    const _0xc2680a = {
      'EZvTi': function (_0x11a40c, _0x8db48d) {
        return _0x11a40c + _0x8db48d;
      },
      'fKpZp': ".js"
    };
    return fs["existsSync"](path["join"](COMMANDS_DIR, _0xc2680a["EZvTi"](_0x1b6eb2, _0xc2680a["fKpZp"])));
  },
  registerSticker = async (_0x5278fb, _0xc7b1c7, _0x1ca5fa) => {
    const _0x2335d6 = {
        'MmgUD': function (_0x32b02d) {
          return _0x32b02d();
        },
        'tqZuR': function (_0x3ec806, _0xd67c23) {
          return _0x3ec806(_0xd67c23);
        },
        'XDGiX': "Could not read sticker SHA. Is it a valid sticker?",
        'NiyGw': function (_0x4c3c9b, _0x192e3b, _0x48180e, _0x243678) {
          return _0x4c3c9b(_0x192e3b, _0x48180e, _0x243678);
        },
        'ZWpzp': "buffer",
        'UZkJr': "Failed to download sticker.",
        'TRLxv': function (_0x28cdc5, _0x2f487b) {
          return _0x28cdc5 + _0x2f487b;
        },
        'VfpLl': ".webp",
        'dNQjK': function (_0x340df7, _0x290f8c) {
          return _0x340df7(_0x290f8c);
        }
      },
      _0x4c1e18 = _0x2335d6["MmgUD"](loadMappings);
    if (!_0x2335d6["tqZuR"](commandExists, _0x1ca5fa)) return {
      'error': "Command *" + _0x1ca5fa + "* does not exist."
    };
    if (_0x4c1e18[_0x1ca5fa]) return {
      'error': "Command *" + _0x1ca5fa + "* is already mapped to another sticker."
    };
    const _0x36b5e0 = _0x2335d6["tqZuR"](getStickerSha, _0xc7b1c7);
    if (!_0x36b5e0) return {
      'error': _0x2335d6["XDGiX"]
    };
    const _0x695f61 = Object["entries"](_0x4c1e18)["find"](([_0x18d6bc, _0x3b16ce]) => _0x3b16ce["sha"] === _0x36b5e0);
    if (_0x695f61) return {
      'error': "This sticker is already mapped to *" + _0x695f61[0] + '*.'
    };
    let _0x53099d;
    try {
      _0x53099d = await _0x2335d6["NiyGw"](downloadMediaMessage, _0xc7b1c7, _0x2335d6["ZWpzp"], {});
    } catch (_0x45f711) {
      return {
        'error': _0x2335d6["UZkJr"]
      };
    }
    _0x2335d6["MmgUD"](ensureStickerDir);
    const _0x5ed545 = _0x2335d6["TRLxv"](_0x36b5e0, _0x2335d6["VfpLl"]);
    return fs["writeFileSync"](path["join"](_0x2335d6["MmgUD"](getStickerDir), _0x5ed545), _0x53099d), _0x4c1e18[_0x1ca5fa] = {
      'sha': _0x36b5e0,
      'file': _0x5ed545
    }, _0x2335d6["dNQjK"](saveMappings, _0x4c1e18), {
      'success': !![],
      'command': _0x1ca5fa
    };
  },
  removeMapping = _0xec2253 => {
    const _0x545a3d = {
        'GxZsu': function (_0x4717df) {
          return _0x4717df();
        },
        'UHPwQ': function (_0x4b8de1) {
          return _0x4b8de1();
        },
        'WEbHT': function (_0x46669e, _0x2c7a0e) {
          return _0x46669e(_0x2c7a0e);
        },
        'qgiMj': function (_0xc2818e, _0x535b1c) {
          return _0xc2818e === _0x535b1c;
        }
      },
      _0x40bdda = _0x545a3d["GxZsu"](loadMappings);
    if (_0x40bdda[_0xec2253]) {
      const _0xea9f16 = _0x40bdda[_0xec2253];
      delete _0x40bdda[_0xec2253];
      try {
        fs["unlinkSync"](path["join"](_0x545a3d["UHPwQ"](getStickerDir), _0xea9f16["file"]));
      } catch (_0x47f657) {}
      return _0x545a3d["WEbHT"](saveMappings, _0x40bdda), !![];
    }
    for (const [_0x1a9ecc, _0x1a485f] of Object["entries"](_0x40bdda)) {
      if (_0x545a3d["qgiMj"](_0x1a485f["sha"], _0xec2253)) {
        delete _0x40bdda[_0x1a9ecc];
        try {
          fs["unlinkSync"](path["join"](_0x545a3d["UHPwQ"](getStickerDir), _0x1a485f["file"]));
        } catch (_0x52a5fc) {}
        return _0x545a3d["WEbHT"](saveMappings, _0x40bdda), !![];
      }
    }
    return ![];
  },
  listMappings = () => {
    const _0x3f93df = {
        'tWKah': function (_0x4869d4) {
          return _0x4869d4();
        }
      },
      _0x13b33c = _0x3f93df["tWKah"](loadMappings);
    return Object["entries"](_0x13b33c)["map"](([_0x58f978, _0x5dc7c2]) => ({
      'command': _0x58f978,
      ..._0x5dc7c2
    }));
  },
  findCommandBySha = _0x458cd3 => {
    const _0x3e81a5 = {
        'JhVRq': function (_0x2cf69e) {
          return _0x2cf69e();
        },
        'cGzVO': function (_0x3d315a, _0x4ba962) {
          return _0x3d315a === _0x4ba962;
        }
      },
      _0x109007 = _0x3e81a5["JhVRq"](loadMappings);
    for (const [_0x277059, _0x52d983] of Object["entries"](_0x109007)) {
      if (_0x3e81a5["cGzVO"](_0x52d983["sha"], _0x458cd3)) return _0x277059;
    }
    return null;
  };
module["exports"] = {
  'getStickerSha': getStickerSha,
  'registerSticker': registerSticker,
  'removeMapping': removeMapping,
  'listMappings': listMappings,
  'findCommandBySha': findCommandBySha,
  'commandExists': commandExists
};
