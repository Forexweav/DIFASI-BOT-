const {
  igdl
} = require("ruhend-scraper");
module["exports"] = async _0x560444 => {
  const _0x17d44d = {
      'BuWRj': function (_0x32aa13, _0x394f9) {
        return _0x32aa13(_0x394f9);
      },
      'zzpzZ': "\u274C Please send an Instagram link!\nExample: .instagram https://instagram.com/reel/...",
      'ewuiC': function (_0x183971, _0x20ada9) {
        return _0x183971(_0x20ada9);
      },
      'BMiMV': "\u274C Invalid Instagram link!\nPlease send a valid post, reel, or story link.",
      'psYPg': function (_0x1e83ab, _0x39c9c2) {
        return _0x1e83ab === _0x39c9c2;
      },
      'OBSTe': function (_0x3c7976, _0x537bd7) {
        return _0x3c7976(_0x537bd7);
      },
      'GbpBQ': "\u274C No media found! The post might be private or deleted.",
      'oyQyb': function (_0x2aa7d6, _0x4e2cfb) {
        return _0x2aa7d6 === _0x4e2cfb;
      },
      'YVaPM': "\u274C Could not extract any media from this link.",
      'xpLJy': function (_0x58bb80, _0x4b6dcb) {
        return _0x58bb80 < _0x4b6dcb;
      },
      'XGAMy': function (_0x3ae92a, _0x1a2c8c) {
        return _0x3ae92a === _0x1a2c8c;
      },
      'wOCtd': "video",
      'htNMT': "/reel/",
      'BxnGy': "/tv/",
      'EaAZK': "video/mp4",
      'AKqvc': "_POWERED BY \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_",
      'BdClO': "Failed to send media:",
      'mnMGl': function (_0xc1db1b, _0x514c4f) {
        return _0xc1db1b - _0x514c4f;
      },
      'cXNAe': "Instagram command error:",
      'xxSqG': function (_0x4a56b4, _0x37d3ad) {
        return _0x4a56b4(_0x37d3ad);
      },
      'sfHAg': "\u274C Failed to download from Instagram. Please try again later."
    },
    {
      sock: _0x57b1ba,
      jid: _0x3e364d,
      msg: _0x1281b4,
      args: _0x457821,
      reply: _0x1289a9
    } = _0x560444,
    _0x990f9 = _0x457821["join"]('\x20')["trim"]();
  if (!_0x990f9) return _0x17d44d["BuWRj"](_0x1289a9, _0x17d44d["zzpzZ"]);
  const _0x5940b8 = /https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/.+/i;
  if (!_0x5940b8["test"](_0x990f9)) return _0x17d44d["ewuiC"](_0x1289a9, _0x17d44d["BMiMV"]);
  await _0x57b1ba["sendMessage"](_0x3e364d, {
    'react': {
      'text': '🔄',
      'key': _0x1281b4["key"]
    }
  });
  try {
    const _0x3d5df7 = await _0x17d44d["BuWRj"](igdl, _0x990f9);
    if (!_0x3d5df7 || !_0x3d5df7["data"] || _0x17d44d["psYPg"](_0x3d5df7["data"]["length"], 0)) return await _0x57b1ba["sendMessage"](_0x3e364d, {
      'react': {
        'text': '❌',
        'key': _0x1281b4["key"]
      }
    }), _0x17d44d["OBSTe"](_0x1289a9, _0x17d44d["GbpBQ"]);
    const _0x39b679 = new Set(),
      _0x525f7c = _0x3d5df7["data"]["filter"](_0x5729d9 => {
        if (!_0x5729d9["url"] || _0x39b679["has"](_0x5729d9["url"])) return ![];
        return _0x39b679["add"](_0x5729d9["url"]), !![];
      });
    if (_0x17d44d["oyQyb"](_0x525f7c["length"], 0)) return await _0x57b1ba["sendMessage"](_0x3e364d, {
      'react': {
        'text': '❌',
        'key': _0x1281b4["key"]
      }
    }), _0x17d44d["OBSTe"](_0x1289a9, _0x17d44d["YVaPM"]);
    for (let _0x330c38 = 0; _0x17d44d["xpLJy"](_0x330c38, _0x525f7c["length"]); _0x330c38++) {
      const _0x4f9cbb = _0x525f7c[_0x330c38],
        _0x18e181 = /\.(mp4|mov|webm|avi|mkv)$/i["test"](_0x4f9cbb["url"]) || _0x17d44d["XGAMy"](_0x4f9cbb["type"], _0x17d44d["wOCtd"]) || _0x990f9["includes"](_0x17d44d["htNMT"]) || _0x990f9["includes"](_0x17d44d["BxnGy"]);
      try {
        _0x18e181 ? await _0x57b1ba["sendMessage"](_0x3e364d, {
          'video': {
            'url': _0x4f9cbb["url"]
          },
          'mimetype': _0x17d44d["EaAZK"],
          'caption': _0x17d44d["AKqvc"]
        }, {
          'quoted': _0x1281b4
        }) : await _0x57b1ba["sendMessage"](_0x3e364d, {
          'image': {
            'url': _0x4f9cbb["url"]
          },
          'caption': _0x17d44d["AKqvc"]
        }, {
          'quoted': _0x1281b4
        });
      } catch (_0x1463ef) {
        console["error"](_0x17d44d["BdClO"], _0x1463ef);
      }
      _0x17d44d["xpLJy"](_0x330c38, _0x17d44d["mnMGl"](_0x525f7c["length"], 1)) && (await new Promise(_0x15cca9 => setTimeout(_0x15cca9, 1200)));
    }
    await _0x57b1ba["sendMessage"](_0x3e364d, {
      'react': {
        'text': '✅',
        'key': _0x1281b4["key"]
      }
    });
  } catch (_0x80df30) {
    console["error"](_0x17d44d["cXNAe"], _0x80df30), await _0x57b1ba["sendMessage"](_0x3e364d, {
      'react': {
        'text': '❌',
        'key': _0x1281b4["key"]
      }
    }), await _0x17d44d["xxSqG"](_0x1289a9, _0x17d44d["sfHAg"]);
  }
};
