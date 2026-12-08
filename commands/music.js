'use strict';

const axios = require("axios"),
  yts = require("yt-search"),
  config = require("../config"),
  defaults = require("../defaults"),
  API_TIMEOUT = 20000,
  HEADERS = {
    'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    'Accept': "application/json, text/plain, */*"
  },
  getYtId = _0x1f09e6 => (_0x1f09e6["match"](/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/) || [])[1],
  PROVIDERS = [{
    'name': "NexRay",
    async 'getInfo'(_0x2f1419, _0x4c4a4f) {
      const _0x383d31 = {
          'nhbxD': function (_0x33a475, _0x310a1b) {
            return _0x33a475(_0x310a1b);
          },
          'KCYAt': function (_0x2a23f1, _0x121e82) {
            return _0x2a23f1 === _0x121e82;
          },
          'jeldk': "fail"
        },
        _0x52c868 = "https://api.nexray.eu.cc/downloader/ytmp3?url=" + _0x383d31["nhbxD"](encodeURIComponent, _0x2f1419),
        {
          data: _0x17e6b1
        } = await axios["get"](_0x52c868, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x4c4a4f
        }),
        _0x5e3f19 = _0x17e6b1 && _0x17e6b1["result"];
      if (_0x17e6b1 && _0x383d31["KCYAt"](_0x17e6b1["status"], !![]) && _0x5e3f19 && _0x5e3f19["url"]) return {
        'url': _0x5e3f19["url"]["trim"](),
        'title': _0x5e3f19["title"],
        'duration': _0x5e3f19["duration"],
        'thumbnail': undefined
      };
      throw new Error(_0x383d31["jeldk"]);
    }
  }, {
    'name': "PrinceTech",
    async 'getInfo'(_0x438e3d, _0xcb54e7) {
      const _0x5cf47b = {
          'YUgYO': function (_0x140915, _0x129d6d) {
            return _0x140915(_0x129d6d);
          },
          'BiaxK': "fail"
        },
        _0x49d04a = "https://api.princetechn.com/api/download/ytmp3?apikey=prince&url=" + _0x5cf47b["YUgYO"](encodeURIComponent, _0x438e3d),
        {
          data: _0x3ac88a
        } = await axios["get"](_0x49d04a, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0xcb54e7
        }),
        _0x6fa530 = _0x3ac88a && _0x3ac88a["result"];
      if (_0x3ac88a && _0x3ac88a["success"] && _0x6fa530 && _0x6fa530["downloadUrl"]) return {
        'url': _0x6fa530["downloadUrl"]["trim"](),
        'title': _0x6fa530["title"],
        'duration': _0x6fa530["duration"],
        'thumbnail': _0x6fa530["thumbnail"]
      };
      throw new Error(_0x5cf47b["BiaxK"]);
    }
  }, {
    'name': "WolfVarex",
    async 'getInfo'(_0x45b931, _0x1fdaa4) {
      const _0x529df6 = {
          'gfBPE': function (_0x139ceb, _0x294b74) {
            return _0x139ceb(_0x294b74);
          },
          'NwJsH': "fail"
        },
        _0x2eb4ea = "https://apix.wolvarex.com/api/music/ytmp3-download?url=" + _0x529df6["gfBPE"](encodeURIComponent, _0x45b931) + "&provider=ytmp3&key=wxa_f_2a17b79830",
        {
          data: _0x967dbd
        } = await axios["get"](_0x2eb4ea, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x1fdaa4
        }),
        _0x1bd8ec = _0x967dbd && (_0x967dbd["directURL"] || _0x967dbd["downloadURL"]);
      if (_0x967dbd && _0x967dbd["success"] && _0x1bd8ec) return {
        'url': _0x1bd8ec["trim"](),
        'title': _0x967dbd["title"],
        'duration': undefined,
        'thumbnail': undefined
      };
      throw new Error(_0x529df6["NwJsH"]);
    }
  }, {
    'name': "EliteProTech",
    async 'getInfo'(_0x4ee694, _0x49dd30) {
      const _0x3b1fe0 = {
          'LuZHL': function (_0x2c12af, _0x4b811d) {
            return _0x2c12af(_0x4b811d);
          },
          'BtOCE': function (_0x15158c, _0x3b405c) {
            return _0x15158c === _0x3b405c;
          },
          'CXhlS': "fail"
        },
        _0x47973e = "https://eliteprotech-apis.zone.id/download/ytmp3?url=" + _0x3b1fe0["LuZHL"](encodeURIComponent, _0x4ee694),
        {
          data: _0xe01e0f
        } = await axios["get"](_0x47973e, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x49dd30
        }),
        _0x5a2103 = _0xe01e0f && _0xe01e0f["download"];
      if (_0xe01e0f && _0x3b1fe0["BtOCE"](_0xe01e0f["status"], !![]) && _0x5a2103 && _0x5a2103["downloadUrl"]) return {
        'url': _0x5a2103["downloadUrl"]["trim"](),
        'title': _0x5a2103["title"],
        'duration': _0x5a2103["duration"],
        'thumbnail': _0x5a2103["thumbnail"]
      };
      throw new Error(_0x3b1fe0["CXhlS"]);
    }
  }];
function raceFirstSuccess(_0x247afa) {
  const _0x22beec = {
    'XptHb': function (_0x472cfe, _0xd1a348) {
      return _0x472cfe === _0xd1a348;
    },
    'LgvAr': function (_0xde5083, _0x2816a2) {
      return _0xde5083(_0x2816a2);
    },
    'KDYiy': "ALL_FAILED"
  };
  return new Promise((_0x25a48e, _0x2c3254) => {
    const _0x53a92c = {
      'GmOsE': function (_0x5d6dc1, _0x15134b) {
        return _0x22beec["LgvAr"](_0x5d6dc1, _0x15134b);
      }
    };
    let _0x37a8de = ![],
      _0x1e4061 = 0;
    _0x247afa["forEach"](_0x5cd51d => {
      const _0xd327b1 = {
        'yRvwC': function (_0x29409b, _0x5f40a9) {
          return _0x22beec["XptHb"](_0x29409b, _0x5f40a9);
        },
        'orFth': function (_0x11ff5e, _0x258d57) {
          return _0x22beec["LgvAr"](_0x11ff5e, _0x258d57);
        },
        'nGdUd': _0x22beec["KDYiy"]
      };
      Promise["resolve"](_0x5cd51d)["then"](_0x47f9b5 => {
        if (_0x37a8de) return;
        _0x37a8de = !![], _0x53a92c["GmOsE"](_0x25a48e, _0x47f9b5);
      })["catch"](() => {
        _0x1e4061++;
        if (!_0x37a8de && _0xd327b1["yRvwC"](_0x1e4061, _0x247afa["length"])) _0xd327b1["orFth"](_0x2c3254, new Error(_0xd327b1["nGdUd"]));
      });
    });
  });
}
async function raceProviders(_0x5e597b) {
  const _0x561c39 = {
      'IXNBO': function (_0x4289a5, _0x42f7be) {
        return _0x4289a5 !== _0x42f7be;
      },
      'bYjzz': function (_0x12a72d, _0x10e0fa) {
        return _0x12a72d(_0x10e0fa);
      },
      'lqGlK': "All music APIs failed."
    },
    _0x4f8b3d = PROVIDERS["map"](() => new AbortController()),
    _0x54de57 = PROVIDERS["map"]((_0x5dd217, _0x3ec4db) => _0x5dd217["getInfo"](_0x5e597b, _0x4f8b3d[_0x3ec4db]["signal"])["then"](_0x53e8bf => ({
      'info': _0x53e8bf,
      'provider': _0x5dd217["name"],
      'index': _0x3ec4db
    })));
  try {
    const _0x4f9489 = await _0x561c39["bYjzz"](raceFirstSuccess, _0x54de57);
    return _0x4f8b3d["forEach"]((_0x1b7413, _0x40c7a3) => {
      if (_0x561c39["IXNBO"](_0x40c7a3, _0x4f9489["index"])) _0x1b7413["abort"]();
    }), _0x4f9489;
  } catch (_0x4f0033) {
    throw new Error(_0x561c39["lqGlK"]);
  }
}
module["exports"] = async _0x2d73c9 => {
  const _0xf1a231 = {
      'IkZky': function (_0x4e20c4, _0x4cec03) {
        return _0x4e20c4 === _0x4cec03;
      },
      'jIAUe': "none",
      'Wnvaa': function (_0x1f27e4, _0x175166) {
        return _0x1f27e4 == _0x175166;
      },
      'bvAAT': function (_0x11aef4, _0x416a7b) {
        return _0x11aef4(_0x416a7b);
      },
      'ewJBG': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'GNLaY': function (_0x273b79, _0x3d1a5d) {
        return _0x273b79(_0x3d1a5d);
      },
      'JtIoW': function (_0x2a419c, _0x27badf) {
        return _0x2a419c(_0x27badf);
      },
      'FwimU': "\u274C No results found on YouTube.",
      'EOAeY': "\u274C Failed to search YouTube. Please try again later.",
      'ZEmxa': function (_0x47696a, _0x5c7d17) {
        return _0x47696a || _0x5c7d17;
      },
      'GaPfI': function (_0x1c83d4, _0x434db7) {
        return _0x1c83d4(_0x434db7);
      },
      'gRfcG': function (_0x3a0691, _0x4c21e2) {
        return _0x3a0691(_0x4c21e2);
      },
      'lqoqI': "arraybuffer",
      'BciHP': function (_0x1aa9fc, _0x1f22e5) {
        return _0x1aa9fc * _0x1f22e5;
      },
      'BSBkz': "User-Agent",
      'oBnov': function (_0x917204, _0x535444) {
        return _0x917204 === _0x535444;
      },
      'VCUjF': "Empty buffer",
      'xxRzP': "[MUSIC] Download failed:",
      'cdJDm': "\u274C Download failed: All audio sources are currently down. Please try again later.",
      'hjsPg': function (_0x59d11a, _0x119e0d) {
        return _0x59d11a || _0x119e0d;
      },
      'qYjDm': "audio/mpeg",
      'MuQLR': "[MUSIC] Audio send failed:",
      'CIlGd': "[MUSIC] Document send failed:"
    },
    {
      sock: _0x2899d6,
      msg: _0x5a1f2b,
      jid: _0xb9695f,
      args: _0x1ffa84,
      reply: _0x58e77a,
      prefix: _0x4bf59e,
      command: _0x24c29c
    } = _0x2d73c9,
    _0xbcc467 = _0xf1a231["IkZky"](_0x4bf59e, _0xf1a231["jIAUe"]) || _0xf1a231["IkZky"](_0x4bf59e, '') || _0xf1a231["Wnvaa"](_0x4bf59e, null) ? '' : _0x4bf59e,
    _0x2c8903 = '' + _0xbcc467 + _0x24c29c,
    _0x4b6f46 = _0x1ffa84["join"]('\x20')["trim"]();
  if (!_0x4b6f46) return _0xf1a231["bvAAT"](_0x58e77a, "\uD83C\uDFB5 *Usage:* `" + _0x2c8903 + " <song name or link>`\n_Search or provide a YouTube link_");
  const _0x3643dd = config["botName"] || defaults["botName"] || _0xf1a231["ewJBG"],
    _0x13cf6c = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i["test"](_0x4b6f46);
  let _0x261071,
    _0x15dd2f = '',
    _0x48b0a9 = '',
    _0x19f16a = '';
  try {
    if (_0x13cf6c) {
      _0x261071 = _0x4b6f46;
      const _0x21b1b9 = _0xf1a231["bvAAT"](getYtId, _0x261071);
      if (_0x21b1b9) _0x48b0a9 = "https://i.ytimg.com/vi/" + _0x21b1b9 + "/sddefault.jpg";
    } else {
      const _0x56b660 = await _0xf1a231["GNLaY"](yts, _0x4b6f46);
      if (!_0x56b660 || !_0x56b660["videos"]["length"]) return _0xf1a231["JtIoW"](_0x58e77a, _0xf1a231["FwimU"]);
      const _0x360e8d = _0x56b660["videos"][0];
      _0x261071 = _0x360e8d["url"], _0x15dd2f = _0x360e8d["title"], _0x48b0a9 = _0x360e8d["thumbnail"], _0x19f16a = _0x360e8d["author"]["name"];
    }
  } catch (_0x308af8) {
    return _0xf1a231["GNLaY"](_0x58e77a, _0xf1a231["EOAeY"]);
  }
  try {
    _0x48b0a9 ? await _0x2899d6["sendMessage"](_0xb9695f, {
      'image': {
        'url': _0x48b0a9
      },
      'caption': "\uD83C\uDFB5 *" + _0xf1a231["ZEmxa"](_0x15dd2f, _0x4b6f46) + "*\n\u23F3 _Please wait, fetching audio..._"
    }, {
      'quoted': _0x5a1f2b
    }) : await _0xf1a231["GaPfI"](_0x58e77a, "\uD83C\uDFB5 *" + _0x4b6f46 + "*\n\u23F3 _Please wait, fetching audio..._");
  } catch (_0x1aaab1) {
    await _0xf1a231["gRfcG"](_0x58e77a, "\u23F3 _Please wait..._");
  }
  let _0x12c227, _0x187b47;
  try {
    const _0x2737e8 = await _0xf1a231["JtIoW"](raceProviders, _0x261071);
    if (_0x2737e8["info"]["title"]) _0x187b47 = _0x2737e8["info"]["title"];
    if (_0x2737e8["info"]["thumbnail"] && !_0x48b0a9) _0x48b0a9 = _0x2737e8["info"]["thumbnail"];
    const _0x2b0247 = await axios["get"](_0x2737e8["info"]["url"], {
      'responseType': _0xf1a231["lqoqI"],
      'timeout': 0x7530,
      'maxContentLength': _0xf1a231["BciHP"](_0xf1a231["BciHP"](100, 1024), 1024),
      'headers': {
        'User-Agent': HEADERS[_0xf1a231["BSBkz"]]
      }
    });
    _0x12c227 = Buffer["from"](_0x2b0247["data"]);
    if (!_0x12c227 || _0xf1a231["oBnov"](_0x12c227["length"], 0)) throw new Error(_0xf1a231["VCUjF"]);
  } catch (_0xbf607) {
    return console["error"](_0xf1a231["xxRzP"], _0xbf607["message"]), _0xf1a231["gRfcG"](_0x58e77a, _0xf1a231["cdJDm"]);
  }
  const _0x1788f5 = _0xf1a231["hjsPg"](_0x187b47, _0x15dd2f) || _0x4b6f46,
    _0x4c30ff = _0x1788f5["replace"](/[^\w\s-]/g, '')["trim"](),
    _0x203ebe = "\uD83C\uDFB5 *" + _0x1788f5 + '*' + (_0x19f16a ? "\n\uD83D\uDC64 *Artist:* " : '') + "\n\n> _Powered by " + _0x3643dd + "_ \uD83D\uDD25";
  try {
    await _0x2899d6["sendMessage"](_0xb9695f, {
      'audio': _0x12c227,
      'mimetype': _0xf1a231["qYjDm"],
      'fileName': _0x4c30ff + ".mp3",
      'ptt': ![]
    }, {
      'quoted': _0x5a1f2b
    });
  } catch (_0x5927c2) {
    console["error"](_0xf1a231["MuQLR"], _0x5927c2["message"]);
  }
  try {
    await _0x2899d6["sendMessage"](_0xb9695f, {
      'document': _0x12c227,
      'mimetype': _0xf1a231["qYjDm"],
      'fileName': _0x4c30ff + ".mp3",
      'caption': _0x203ebe
    }, {
      'quoted': _0x5a1f2b
    });
  } catch (_0x2403f0) {
    console["error"](_0xf1a231["CIlGd"], _0x2403f0["message"]);
  }
};
