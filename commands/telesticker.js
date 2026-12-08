const fs = require('fs'),
  path = require("path"),
  https = require("https"),
  crypto = require("crypto"),
  {
    exec
  } = require("child_process"),
  {
    tmpdir
  } = require('os'),
  webp = require("node-webpmux"),
  config = require("../config"),
  defaults = require("../defaults"),
  TOKEN_URL = "https://files.catbox.moe/38gdgf.json",
  delay = _0x512961 => new Promise(_0xf17aec => setTimeout(_0xf17aec, _0x512961)),
  fetchJson = _0x1b6569 => {
    const _0x40abad = {
      'Xjuxe': function (_0x53e2f6, _0x144237) {
        return _0x53e2f6(_0x144237);
      },
      'avhiG': "data",
      'EKavb': "end",
      'GDypr': "node",
      'HdIxv': "error"
    };
    return new Promise((_0x341a51, _0x19f64a) => {
      const _0xb4a405 = {
        'EjifB': function (_0x32e9c2, _0x1e1414) {
          return _0x40abad["Xjuxe"](_0x32e9c2, _0x1e1414);
        },
        'lAKwG': function (_0x49b178, _0x424a6e) {
          return _0x40abad["Xjuxe"](_0x49b178, _0x424a6e);
        },
        'gcwWQ': _0x40abad["avhiG"],
        'AHmwv': _0x40abad["EKavb"]
      };
      https["get"](_0x1b6569, {
        'headers': {
          'User-Agent': _0x40abad["GDypr"]
        }
      }, _0x1f8752 => {
        let _0x138e96 = '';
        _0x1f8752['on'](_0xb4a405["gcwWQ"], _0x599fa7 => {
          _0x138e96 += _0x599fa7;
        }), _0x1f8752['on'](_0xb4a405["AHmwv"], () => {
          try {
            _0xb4a405["EjifB"](_0x341a51, JSON["parse"](_0x138e96));
          } catch (_0x1cc304) {
            _0xb4a405["lAKwG"](_0x19f64a, _0x1cc304);
          }
        });
      })['on'](_0x40abad["HdIxv"], _0x19f64a);
    });
  },
  fetchBuffer = _0x4ac996 => {
    const _0x37dc54 = {
      'SxTXu': "data",
      'pGecE': "end",
      'KEskJ': "node",
      'rZayA': "error"
    };
    return new Promise((_0x104670, _0x521d0f) => {
      const _0x1778cc = {
        'hiwjC': _0x37dc54["SxTXu"],
        'VRdIZ': _0x37dc54["pGecE"]
      };
      https["get"](_0x4ac996, {
        'headers': {
          'User-Agent': _0x37dc54["KEskJ"]
        }
      }, _0x5d0e61 => {
        const _0x143b82 = [];
        _0x5d0e61['on'](_0x1778cc["hiwjC"], _0x31fa81 => _0x143b82["push"](_0x31fa81)), _0x5d0e61['on'](_0x1778cc["VRdIZ"], () => _0x104670(Buffer["concat"](_0x143b82)));
      })['on'](_0x37dc54["rZayA"], _0x521d0f);
    });
  },
  toWebp = (_0x20b22b, _0x1fee29, _0x345e0c) => {
    const _0x3d9252 = {
      'BPrBe': function (_0x5ed347, _0x56a013) {
        return _0x5ed347(_0x56a013);
      },
      'cWBuL': function (_0x116436) {
        return _0x116436();
      },
      'fzNmN': "scale=512:512:force_original_aspect_ratio=decrease,fps=15,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000",
      'bWGjB': "scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000",
      'vkTnS': function (_0x412f83, _0x275e58) {
        return _0x412f83 + _0x275e58;
      },
      'iokLx': function (_0x7e2fe3, _0x7f1b91) {
        return _0x7e2fe3 + _0x7f1b91;
      },
      'Hcyhb': function (_0x1ad51b, _0x220c6f) {
        return _0x1ad51b + _0x220c6f;
      },
      'ONjtU': function (_0x577a7d, _0x59b025) {
        return _0x577a7d + _0x59b025;
      },
      'fjSvQ': "ffmpeg -y -i \"",
      'Szhnk': "\" -vf \"",
      'EcbSW': "\" -c:v libwebp -preset default -loop 0 -vsync 0 -pix_fmt yuva420p -quality 75 -compression_level 6 \"",
      'YKQdB': function (_0x5a60ba, _0x673593, _0x1e14f2) {
        return _0x5a60ba(_0x673593, _0x1e14f2);
      }
    };
    return new Promise((_0xd7bbf1, _0x40f1f7) => {
      const _0x3cdef0 = _0x345e0c ? _0x3d9252["fzNmN"] : _0x3d9252["bWGjB"],
        _0x1ec331 = _0x3d9252["vkTnS"](_0x3d9252["iokLx"](_0x3d9252["vkTnS"](_0x3d9252["Hcyhb"](_0x3d9252["vkTnS"](_0x3d9252["ONjtU"](_0x3d9252["fjSvQ"], _0x20b22b), _0x3d9252["Szhnk"]), _0x3cdef0), _0x3d9252["EcbSW"]), _0x1fee29), '\x22');
      _0x3d9252["YKQdB"](exec, _0x1ec331, _0x1d2b49 => {
        if (_0x1d2b49) _0x3d9252["BPrBe"](_0x40f1f7, _0x1d2b49);else _0x3d9252["cWBuL"](_0xd7bbf1);
      });
    });
  },
  injectExif = async (_0x334aec, _0x5af506, _0x48de91, _0x916431) => {
    const _0x2bf21a = {
        'jPVOY': function (_0x52ae79) {
          return _0x52ae79();
        },
        'nqGfn': function (_0x239a80, _0x135412) {
          return _0x239a80 + _0x135412;
        },
        'SksmH': "hex",
        'CFsyO': ".webp",
        'fLiaQ': function (_0x10d260) {
          return _0x10d260();
        },
        'PQnLs': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
        'GGzws': "Admin",
        'VzZOQ': function (_0x3eec78, _0x3de96f) {
          return _0x3eec78 || _0x3de96f;
        },
        'BfDro': "utf-8"
      },
      _0x5270e6 = path["join"](_0x2bf21a["jPVOY"](tmpdir), _0x2bf21a["nqGfn"](crypto["randomBytes"](6)["toString"](_0x2bf21a["SksmH"]), _0x2bf21a["CFsyO"])),
      _0x201300 = path["join"](_0x2bf21a["fLiaQ"](tmpdir), _0x2bf21a["nqGfn"](crypto["randomBytes"](6)["toString"](_0x2bf21a["SksmH"]), _0x2bf21a["CFsyO"]));
    fs["writeFileSync"](_0x5270e6, _0x334aec);
    const _0x9419d3 = new webp["Image"](),
      _0x27d618 = {
        'sticker-pack-id': crypto["randomBytes"](32)["toString"](_0x2bf21a["SksmH"]),
        'sticker-pack-name': _0x48de91 || config["packname"] || defaults["packname"] || _0x2bf21a["PQnLs"],
        'sticker-pack-publisher': _0x916431 || config["author"] || defaults["author"] || _0x2bf21a["GGzws"],
        'emojis': [_0x2bf21a["VzZOQ"](_0x5af506, '🤖')]
      },
      _0x24032d = Buffer["from"]([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      _0x5a6433 = Buffer["from"](JSON["stringify"](_0x27d618), _0x2bf21a["BfDro"]),
      _0x4dee3b = Buffer["concat"]([_0x24032d, _0x5a6433]);
    _0x4dee3b["writeUIntLE"](_0x5a6433["length"], 14, 4), await _0x9419d3["load"](_0x5270e6), _0x9419d3["exif"] = _0x4dee3b, await _0x9419d3["save"](_0x201300);
    const _0x1935e1 = fs["readFileSync"](_0x201300);
    try {
      fs["unlinkSync"](_0x5270e6);
    } catch (_0x2a1bbf) {}
    try {
      fs["unlinkSync"](_0x201300);
    } catch (_0x1ed24f) {}
    return _0x1935e1;
  };
module["exports"] = async _0x5f4a15 => {
  const _0xe2b8b0 = {
    'NVJcU': function (_0x416bec, _0x86d874) {
      return _0x416bec(_0x86d874);
    },
    'weZnp': function (_0x325ae6, _0x107e7b) {
      return _0x325ae6 + _0x107e7b;
    },
    'spIDi': "\uD83D\uDCCC Usage: .telesticker <sticker pack URL>\n",
    'uziiX': "Example: .telesticker https://t.me/addstickers/PackName",
    'ngwxB': function (_0x2351ac, _0x3ec42a) {
      return _0x2351ac(_0x3ec42a);
    },
    'RjRwE': "\u274C Invalid URL! Must be a Telegram sticker URL.\nExample: https://t.me/addstickers/PackName",
    'WvbvK': "https://t.me/addstickers/",
    'enaoe': "No token in JSON",
    'gpbbc': "\u274C Failed to fetch bot token. Please try again later.",
    'sEeOi': function (_0x1f5405, _0x34a439) {
      return _0x1f5405 + _0x34a439;
    },
    'BOoLb': function (_0x44963d, _0x431f14) {
      return _0x44963d + _0x431f14;
    },
    'JMlat': "https://api.telegram.org/bot",
    'VrLsV': "/getStickerSet?name=",
    'mLvpU': function (_0x30a5b4, _0x210901) {
      return _0x30a5b4(_0x210901);
    },
    'kfvLY': "Pack not found",
    'bLyhM': "\u274C Could not fetch sticker pack.\nCheck the URL and make sure the pack is public.",
    'TZLmW': function (_0x20e0d0, _0x44cabd) {
      return _0x20e0d0 + _0x44cabd;
    },
    'WpYdF': "\uD83D\uDCE6 ",
    'YQtRg': " \u2014 ",
    'WwyHQ': " stickers found. Sending...",
    'ZfgBI': "tmp",
    'GJeEU': function (_0x22afb5, _0x14d33d) {
      return _0x22afb5 < _0x14d33d;
    },
    'Iyhib': function (_0x56dfea, _0x2b88fb) {
      return _0x56dfea + _0x2b88fb;
    },
    'zRWJT': function (_0x25af75, _0x581f42) {
      return _0x25af75 + _0x581f42;
    },
    'jZBbP': "/getFile?file_id=",
    'SOnym': function (_0x44d4c5, _0x5e362f) {
      return _0x44d4c5 + _0x5e362f;
    },
    'IZGvC': "https://api.telegram.org/file/bot",
    'zooWu': function (_0x157679, _0x5e407c) {
      return _0x157679(_0x5e407c);
    },
    'IRVBO': "hex",
    'ifcgo': function (_0x239c9e, _0x4d50db) {
      return _0x239c9e + _0x4d50db;
    },
    'AeSZy': "tg_in_",
    'PeVjR': "tg_out_",
    'eAnwU': ".webp",
    'DpArc': function (_0x4537b7, _0x221d95, _0x521249, _0x3c2a95) {
      return _0x4537b7(_0x221d95, _0x521249, _0x3c2a95);
    },
    'VwiFE': function (_0x22fca0, _0x459aff, _0x1b2fb0, _0x2d0338, _0x551cc8) {
      return _0x22fca0(_0x459aff, _0x1b2fb0, _0x2d0338, _0x551cc8);
    },
    'jzsFJ': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
    'QwrNI': function (_0x2e976f, _0xcde7a) {
      return _0x2e976f(_0xcde7a);
    },
    'bEnVq': function (_0x236b86, _0x411211) {
      return _0x236b86(_0x411211);
    },
    'Bdwwu': function (_0x3f19a8, _0x410ceb) {
      return _0x3f19a8 + _0x410ceb;
    },
    'hPiwH': function (_0x5275b8, _0x161efb) {
      return _0x5275b8 + _0x161efb;
    },
    'XeSrL': "\u2705 Done! Sent ",
    'KXcyr': " stickers.",
    'gwOWb': function (_0x503e61, _0x3b7f4b) {
      return _0x503e61 + _0x3b7f4b;
    },
    'gpYTZ': "\u274C Error: "
  };
  try {
    const {
      reply: _0xc7504e,
      args: _0xa4f651,
      sock: _0x3e16a6,
      jid: _0x5705fa
    } = _0x5f4a15;
    if (!_0xa4f651[0]) return _0xe2b8b0["NVJcU"](_0xc7504e, _0xe2b8b0["weZnp"](_0xe2b8b0["spIDi"], _0xe2b8b0["uziiX"]));
    const _0x583ce1 = _0xa4f651[0]["trim"]();
    if (!_0x583ce1["match"](/https:\/\/t\.me\/addstickers\//i)) return _0xe2b8b0["ngwxB"](_0xc7504e, _0xe2b8b0["RjRwE"]);
    const _0x29f8bf = _0x583ce1["replace"](_0xe2b8b0["WvbvK"], '')["split"]('/')[0]["trim"]();
    let _0x5f438f;
    try {
      const _0x5173a2 = await _0xe2b8b0["ngwxB"](fetchJson, TOKEN_URL);
      if (!_0x5173a2["token"]) throw new Error(_0xe2b8b0["enaoe"]);
      _0x5f438f = _0x5173a2["token"];
    } catch (_0x596a26) {
      return _0xe2b8b0["NVJcU"](_0xc7504e, _0xe2b8b0["gpbbc"]);
    }
    let _0x5d5e63;
    try {
      const _0x22eeeb = await _0xe2b8b0["NVJcU"](fetchJson, _0xe2b8b0["weZnp"](_0xe2b8b0["sEeOi"](_0xe2b8b0["BOoLb"](_0xe2b8b0["JMlat"], _0x5f438f), _0xe2b8b0["VrLsV"]), _0xe2b8b0["mLvpU"](encodeURIComponent, _0x29f8bf)));
      if (!_0x22eeeb['ok'] || !_0x22eeeb["result"]) throw new Error(_0xe2b8b0["kfvLY"]);
      _0x5d5e63 = _0x22eeeb["result"];
    } catch (_0x49fbc5) {
      return _0xe2b8b0["mLvpU"](_0xc7504e, _0xe2b8b0["bLyhM"]);
    }
    const _0xdf027f = _0x5d5e63["stickers"];
    await _0xe2b8b0["mLvpU"](_0xc7504e, _0xe2b8b0["TZLmW"](_0xe2b8b0["TZLmW"](_0xe2b8b0["weZnp"](_0xe2b8b0["TZLmW"](_0xe2b8b0["WpYdF"], _0x5d5e63["title"] || _0x29f8bf), _0xe2b8b0["YQtRg"]), _0xdf027f["length"]), _0xe2b8b0["WwyHQ"]));
    const _0x1beabf = path["join"](process["cwd"](), _0xe2b8b0["ZfgBI"]);
    if (!fs["existsSync"](_0x1beabf)) fs["mkdirSync"](_0x1beabf, {
      'recursive': !![]
    });
    let _0x31e4c4 = 0;
    for (let _0x4157ce = 0; _0xe2b8b0["GJeEU"](_0x4157ce, _0xdf027f["length"]); _0x4157ce++) {
      const _0x583718 = _0xdf027f[_0x4157ce];
      try {
        const _0x2df0dd = await _0xe2b8b0["ngwxB"](fetchJson, _0xe2b8b0["Iyhib"](_0xe2b8b0["TZLmW"](_0xe2b8b0["zRWJT"](_0xe2b8b0["JMlat"], _0x5f438f), _0xe2b8b0["jZBbP"]), _0x583718["file_id"]));
        if (!_0x2df0dd['ok'] || !_0x2df0dd["result"] || !_0x2df0dd["result"]["file_path"]) continue;
        const _0x2dcf32 = _0xe2b8b0["SOnym"](_0xe2b8b0["SOnym"](_0xe2b8b0["Iyhib"](_0xe2b8b0["IZGvC"], _0x5f438f), '/'), _0x2df0dd["result"]["file_path"]),
          _0x36cfe7 = await _0xe2b8b0["zooWu"](fetchBuffer, _0x2dcf32),
          _0x330c17 = _0x583718["is_animated"] || _0x583718["is_video"],
          _0x3e6f2e = crypto["randomBytes"](6)["toString"](_0xe2b8b0["IRVBO"]),
          _0x9ed7ad = path["join"](_0x1beabf, _0xe2b8b0["ifcgo"](_0xe2b8b0["AeSZy"], _0x3e6f2e)),
          _0x2b6f74 = path["join"](_0x1beabf, _0xe2b8b0["BOoLb"](_0xe2b8b0["zRWJT"](_0xe2b8b0["PeVjR"], _0x3e6f2e), _0xe2b8b0["eAnwU"]));
        fs["writeFileSync"](_0x9ed7ad, _0x36cfe7), await _0xe2b8b0["DpArc"](toWebp, _0x9ed7ad, _0x2b6f74, _0x330c17);
        const _0x12062d = fs["readFileSync"](_0x2b6f74),
          _0x4c977b = await _0xe2b8b0["VwiFE"](injectExif, _0x12062d, _0x583718["emoji"] || '🤖', _0x5d5e63["title"] || _0x29f8bf, _0xe2b8b0["jzsFJ"]);
        await _0x3e16a6["sendMessage"](_0x5705fa, {
          'sticker': _0x4c977b
        }), _0x31e4c4++;
        try {
          fs["unlinkSync"](_0x9ed7ad);
        } catch (_0x20a8f9) {}
        try {
          fs["unlinkSync"](_0x2b6f74);
        } catch (_0x35a204) {}
        await _0xe2b8b0["QwrNI"](delay, 800);
      } catch (_0x5cab70) {
        continue;
      }
    }
    await _0xe2b8b0["bEnVq"](_0xc7504e, _0xe2b8b0["Bdwwu"](_0xe2b8b0["zRWJT"](_0xe2b8b0["zRWJT"](_0xe2b8b0["hPiwH"](_0xe2b8b0["XeSrL"], _0x31e4c4), '/'), _0xdf027f["length"]), _0xe2b8b0["KXcyr"]));
  } catch (_0xefb72e) {
    await _0x5f4a15["reply"](_0xe2b8b0["gwOWb"](_0xe2b8b0["gpYTZ"], _0xefb72e["message"]));
  }
};
