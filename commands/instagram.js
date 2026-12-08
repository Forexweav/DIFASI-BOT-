const {
  igdl
} = require("ruhend-scraper");
module["exports"] = async _0x446545 => {
  const _0x2745ac = {
      'BVYFX': function (_0x523e2c, _0x326d21) {
        return _0x523e2c(_0x326d21);
      },
      'uGaoW': "\u274C Please send an Instagram link!\nExample: .instagram https://instagram.com/reel/...",
      'gySLT': function (_0x350465, _0x2f7a3e) {
        return _0x350465(_0x2f7a3e);
      },
      'dWHHX': "\u274C Invalid Instagram link!\nPlease send a valid post, reel, or story link.",
      'vPejE': function (_0x2bd78a, _0x31d145) {
        return _0x2bd78a(_0x31d145);
      },
      'DDggO': function (_0x590e10, _0x3a7633) {
        return _0x590e10 === _0x3a7633;
      },
      'pJrdq': "\u274C No media found! The post might be private or deleted.",
      'CnoxC': function (_0xbed1b0, _0x57e456) {
        return _0xbed1b0 === _0x57e456;
      },
      'usIpR': "\u274C Could not extract any media from this link.",
      'WBoUo': function (_0x597bcd, _0x27ec36) {
        return _0x597bcd < _0x27ec36;
      },
      'MZIol': "video",
      'ZGZTo': "/reel/",
      'qYxew': "/tv/",
      'qzAgk': "video/mp4",
      'gHcgm': "_POWERED BY \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_",
      'hfVaE': "Failed to send media:",
      'NdbUe': function (_0x13f32c, _0x1911e8) {
        return _0x13f32c < _0x1911e8;
      },
      'PNINK': function (_0x3f2ca6, _0x59d028) {
        return _0x3f2ca6 - _0x59d028;
      },
      'Qivrv': "Instagram command error:",
      'HpgTY': function (_0x505a62, _0x4bc3db) {
        return _0x505a62(_0x4bc3db);
      },
      'ItVxC': "\u274C Failed to download from Instagram. Please try again later."
    },
    {
      sock: _0x582c1c,
      jid: _0x1deef1,
      msg: _0x1a70d0,
      args: _0x68513,
      reply: _0x3d6b23
    } = _0x446545,
    _0xd07659 = _0x68513["join"]('\x20')["trim"]();
  if (!_0xd07659) return _0x2745ac["BVYFX"](_0x3d6b23, _0x2745ac["uGaoW"]);
  const _0x21cf31 = /https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/.+/i;
  if (!_0x21cf31["test"](_0xd07659)) return _0x2745ac["gySLT"](_0x3d6b23, _0x2745ac["dWHHX"]);
  await _0x582c1c["sendMessage"](_0x1deef1, {
    'react': {
      'text': '🔄',
      'key': _0x1a70d0["key"]
    }
  });
  try {
    const _0x53f918 = await _0x2745ac["vPejE"](igdl, _0xd07659);
    if (!_0x53f918 || !_0x53f918["data"] || _0x2745ac["DDggO"](_0x53f918["data"]["length"], 0)) return await _0x582c1c["sendMessage"](_0x1deef1, {
      'react': {
        'text': '❌',
        'key': _0x1a70d0["key"]
      }
    }), _0x2745ac["vPejE"](_0x3d6b23, _0x2745ac["pJrdq"]);
    const _0x5b879f = new Set(),
      _0x38113e = _0x53f918["data"]["filter"](_0x30670a => {
        if (!_0x30670a["url"] || _0x5b879f["has"](_0x30670a["url"])) return ![];
        return _0x5b879f["add"](_0x30670a["url"]), !![];
      });
    if (_0x2745ac["CnoxC"](_0x38113e["length"], 0)) return await _0x582c1c["sendMessage"](_0x1deef1, {
      'react': {
        'text': '❌',
        'key': _0x1a70d0["key"]
      }
    }), _0x2745ac["vPejE"](_0x3d6b23, _0x2745ac["usIpR"]);
    for (let _0x3fcd93 = 0; _0x2745ac["WBoUo"](_0x3fcd93, _0x38113e["length"]); _0x3fcd93++) {
      const _0x3f7fbe = _0x38113e[_0x3fcd93],
        _0x53470e = /\.(mp4|mov|webm|avi|mkv)$/i["test"](_0x3f7fbe["url"]) || _0x2745ac["CnoxC"](_0x3f7fbe["type"], _0x2745ac["MZIol"]) || _0xd07659["includes"](_0x2745ac["ZGZTo"]) || _0xd07659["includes"](_0x2745ac["qYxew"]);
      try {
        _0x53470e ? await _0x582c1c["sendMessage"](_0x1deef1, {
          'video': {
            'url': _0x3f7fbe["url"]
          },
          'mimetype': _0x2745ac["qzAgk"],
          'caption': _0x2745ac["gHcgm"]
        }, {
          'quoted': _0x1a70d0
        }) : await _0x582c1c["sendMessage"](_0x1deef1, {
          'image': {
            'url': _0x3f7fbe["url"]
          },
          'caption': _0x2745ac["gHcgm"]
        }, {
          'quoted': _0x1a70d0
        });
      } catch (_0x5c66d7) {
        console["error"](_0x2745ac["hfVaE"], _0x5c66d7);
      }
      _0x2745ac["NdbUe"](_0x3fcd93, _0x2745ac["PNINK"](_0x38113e["length"], 1)) && (await new Promise(_0x4b6d57 => setTimeout(_0x4b6d57, 1200)));
    }
    await _0x582c1c["sendMessage"](_0x1deef1, {
      'react': {
        'text': '✅',
        'key': _0x1a70d0["key"]
      }
    });
  } catch (_0x281697) {
    console["error"](_0x2745ac["Qivrv"], _0x281697), await _0x582c1c["sendMessage"](_0x1deef1, {
      'react': {
        'text': '❌',
        'key': _0x1a70d0["key"]
      }
    }), await _0x2745ac["HpgTY"](_0x3d6b23, _0x2745ac["ItVxC"]);
  }
};
