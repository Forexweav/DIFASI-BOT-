const axios = require("axios"),
  fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext"),
  REPO_OWNER = "ojoco",
  REPO_NAME = "memes",
  MEMES_FOLDER = "memes";
function getBaseDir() {
  const _0x5523d8 = {
      'NKzhR': function (_0x5be293) {
        return _0x5be293();
      }
    },
    _0x2a722b = _0x5523d8["NKzhR"](get);
  return _0x2a722b["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x139df5 => {
  const _0x3af022 = {
      'KDWbR': function (_0xa39ae7, _0x1e3733) {
        return _0xa39ae7(_0x1e3733);
      },
      'mppte': "\u23F3 Loading memes please wait ..",
      'fwRFC': function (_0x48da2d) {
        return _0x48da2d();
      },
      'QtovO': "memesdata.json",
      'Ohodv': function (_0x4d131d, _0x3bf17a) {
        return _0x4d131d === _0x3bf17a;
      },
      'jGGZG': "\u274C No memes found.",
      'PaDpL': "utf8",
      'rcbaT': function (_0x11194a, _0x43fdfc) {
        return _0x11194a < _0x43fdfc;
      },
      'ECPZu': function (_0x41a53a, _0x8dc24f) {
        return _0x41a53a < _0x8dc24f;
      },
      'TXxkv': "Memes Delivered Successfully \u2705",
      'tSBub': "Memes error:",
      'GjlNK': function (_0x283e94, _0x736b04) {
        return _0x283e94(_0x736b04);
      },
      'RqzCK': "\u274C Failed to load memes. Please try again later."
    },
    {
      reply: _0x39939d,
      sock: _0x327387,
      msg: _0x57f41f
    } = _0x139df5;
  await _0x3af022["KDWbR"](_0x39939d, _0x3af022["mppte"]);
  const _0x1998bd = _0x3af022["fwRFC"](getBaseDir),
    _0x4b8606 = path["join"](_0x1998bd, _0x3af022["QtovO"]);
  try {
    fs["mkdirSync"](_0x1998bd, {
      'recursive': !![]
    });
  } catch (_0x3d3dbf) {}
  !fs["existsSync"](_0x4b8606) && fs["writeFileSync"](_0x4b8606, JSON["stringify"]([]));
  try {
    const _0x2d0ad6 = "https://api.github.com/repos/ojoco/memes/contents/memes",
      {
        data: _0x784c48
      } = await axios["get"](_0x2d0ad6, {
        'timeout': 0x1f40
      }),
      _0x59d502 = _0x784c48["filter"](_0x345ab0 => _0x345ab0["type"] === "file" && /\.(jpg|jpeg|png|gif|webp)$/i["test"](_0x345ab0["name"]));
    if (_0x3af022["Ohodv"](_0x59d502["length"], 0)) return _0x3af022["KDWbR"](_0x39939d, _0x3af022["jGGZG"]);
    let _0x2caa0c = [];
    try {
      _0x2caa0c = JSON["parse"](fs["readFileSync"](_0x4b8606, _0x3af022["PaDpL"]));
    } catch (_0x47cfa9) {}
    let _0x405fcb = _0x59d502["filter"](_0x39dfb1 => !_0x2caa0c["includes"](_0x39dfb1["name"]));
    _0x3af022["rcbaT"](_0x405fcb["length"], 10) && (_0x2caa0c = [], _0x405fcb = _0x59d502);
    const _0x9f6afb = [],
      _0x34ee8a = [..._0x405fcb]["sort"](() => 0.5 - Math["random"]());
    for (let _0x141cec = 0; _0x3af022["rcbaT"](_0x141cec, 10) && _0x3af022["ECPZu"](_0x141cec, _0x34ee8a["length"]); _0x141cec++) {
      _0x9f6afb["push"](_0x34ee8a[_0x141cec]);
    }
    for (const _0x1457c0 of _0x9f6afb) {
      const _0x28dde7 = "https://raw.githubusercontent.com/ojoco/memes/main/memes/" + _0x1457c0["name"];
      await _0x327387["sendMessage"](_0x57f41f["key"]["remoteJid"], {
        'image': {
          'url': _0x28dde7
        }
      });
    }
    const _0x3c42e0 = _0x9f6afb["map"](_0x3eaa71 => _0x3eaa71["name"]);
    _0x2caa0c = [...new Set([..._0x2caa0c, ..._0x3c42e0])], fs["writeFileSync"](_0x4b8606, JSON["stringify"](_0x2caa0c, null, 2)), await _0x3af022["KDWbR"](_0x39939d, _0x3af022["TXxkv"]);
  } catch (_0x4efe78) {
    console["error"](_0x3af022["tSBub"], _0x4efe78), await _0x3af022["GjlNK"](_0x39939d, _0x3af022["RqzCK"]);
  }
};
