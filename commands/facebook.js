const axios = require("axios"),
  AXIOS_OPTS = {
    'timeout': 0x4e20,
    'headers': {
      'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      'Accept': "*/*"
    }
  },
  resolveUrl = async _0x4808c9 => {
    const _0x127d7c = {
      'HLXhP': "Mozilla/5.0"
    };
    try {
      const _0x22e21f = await axios["get"](_0x4808c9, {
        'timeout': 0x4e20,
        'maxRedirects': 0xa,
        'headers': {
          'User-Agent': _0x127d7c["HLXhP"]
        }
      });
      return _0x22e21f?.["request"]?.["res"]?.["responseUrl"] || _0x4808c9;
    } catch (_0x44f196) {
      return _0x4808c9;
    }
  },
  parseVideoUrl = _0x5520b2 => {
    const _0xc4e076 = {
      'JnAju': "1|3|4|0|2",
      'hvfKP': function (_0x5f56b5, _0x2e1469) {
        return _0x5f56b5 === _0x2e1469;
      },
      'llPsM': "string",
      'JGFuR': "http",
      'RXiKY': function (_0x52f2ca, _0x2e97ce) {
        return _0x52f2ca === _0x2e97ce;
      },
      'EYRZM': "object",
      'laVgI': function (_0x390955, _0x427111) {
        return _0x390955 > _0x427111;
      }
    };
    if (!_0x5520b2) return null;
    if (_0x5520b2["result"]) {
      const _0x5c1105 = _0xc4e076["JnAju"]["split"]('|');
      let _0x13c423 = 0;
      while (!![]) {
        switch (_0x5c1105[_0x13c423++]) {
          case '0':
            if (_0x5520b2["result"]["download"]) return _0x5520b2["result"]["download"];
            continue;
          case '1':
            if (_0x5520b2["result"]["media"]) return _0x5520b2["result"]["media"]["video_hd"] || _0x5520b2["result"]["media"]["video_sd"];
            continue;
          case '2':
            if (_0x5520b2["result"]["video"]) return _0x5520b2["result"]["video"];
            continue;
          case '3':
            if (_0xc4e076["hvfKP"](typeof _0x5520b2["result"], _0xc4e076["llPsM"]) && _0x5520b2["result"]["startsWith"](_0xc4e076["JGFuR"])) return _0x5520b2["result"];
            continue;
          case '4':
            if (_0x5520b2["result"]["url"]) return _0x5520b2["result"]["url"];
            continue;
        }
        break;
      }
    }
    if (_0x5520b2["data"]) {
      if (_0xc4e076["RXiKY"](typeof _0x5520b2["data"], _0xc4e076["llPsM"]) && _0x5520b2["data"]["startsWith"](_0xc4e076["JGFuR"])) return _0x5520b2["data"];
      if (_0xc4e076["RXiKY"](typeof _0x5520b2["data"], _0xc4e076["EYRZM"]) && !Array["isArray"](_0x5520b2["data"])) {
        if (_0x5520b2["data"]["url"]) return _0x5520b2["data"]["url"];
        if (_0x5520b2["data"]["download"]) return _0x5520b2["data"]["download"];
        if (_0x5520b2["data"]["video"]) return _0x5520b2["data"]["video"];
      }
      if (Array["isArray"](_0x5520b2["data"]) && _0xc4e076["laVgI"](_0x5520b2["data"]["length"], 0)) {
        const _0x556c3e = _0x5520b2["data"]["find"](_0x1f1c53 => _0x1f1c53["quality"] === 'HD' && _0x1f1c53["url"]),
          _0x18215d = _0x5520b2["data"]["find"](_0x4e0c0d => _0x4e0c0d["quality"] === 'SD' && _0x4e0c0d["url"]);
        return _0x556c3e?.["url"] || _0x18215d?.["url"] || _0x5520b2["data"][0]?.["url"];
      }
    }
    if (_0x5520b2["url"]) return _0x5520b2["url"];
    if (_0x5520b2["download"]) return _0x5520b2["download"];
    if (_0x5520b2["video"]) return _0xc4e076["hvfKP"](typeof _0x5520b2["video"], _0xc4e076["llPsM"]) ? _0x5520b2["video"] : _0x5520b2["video"]?.["url"];
    return null;
  },
  parseTitle = _0x1622d4 => {
    const _0x41689d = {
      'FWWPC': "Facebook Video"
    };
    return _0x1622d4?.["result"]?.["info"]?.["title"] || _0x1622d4?.["result"]?.["title"] || _0x1622d4?.["data"]?.["title"] || _0x1622d4?.["title"] || _0x41689d["FWWPC"];
  },
  fetchFromApi = async _0x32b10d => {
    const _0x115af8 = {
        'SWwch': function (_0x154d6e, _0x4d4cd9) {
          return _0x154d6e + _0x4d4cd9;
        },
        'NspWS': "https://api.hanggts.xyz/download/facebook?url=",
        'ticmY': function (_0x4e8f81, _0x454f9f) {
          return _0x4e8f81(_0x454f9f);
        },
        'WRrPL': function (_0x5a3135, _0x70c5eb) {
          return _0x5a3135(_0x70c5eb);
        },
        'PweMA': "no video url in response"
      },
      _0x1fae7b = await axios["get"](_0x115af8["SWwch"](_0x115af8["NspWS"], _0x115af8["ticmY"](encodeURIComponent, _0x32b10d)), {
        ...AXIOS_OPTS,
        'validateStatus': _0x45319e => _0x45319e >= 200 && _0x45319e < 500
      }),
      _0x421bb2 = _0x115af8["WRrPL"](parseVideoUrl, _0x1fae7b["data"]);
    if (!_0x421bb2) throw new Error(_0x115af8["PweMA"]);
    return {
      'download': _0x421bb2,
      'title': _0x115af8["WRrPL"](parseTitle, _0x1fae7b["data"])
    };
  };
module["exports"] = async _0x6fb436 => {
  const _0x25d7bb = {
      'WVwmG': function (_0x4c636c, _0x2e11d9) {
        return _0x4c636c(_0x2e11d9);
      },
      'teiZI': "../config",
      'VVrjf': "../defaults",
      'KxJfr': function (_0x35d502, _0x5a2adc) {
        return _0x35d502(_0x5a2adc);
      },
      'WORfg': function (_0x334ec9, _0xd15ce9) {
        return _0x334ec9 + _0xd15ce9;
      },
      'hvgfQ': function (_0x14d413, _0x513925) {
        return _0x14d413 + _0x513925;
      },
      'ejYgW': "\uD83D\uDCD8 *FACEBOOK DOWNLOADER*\n",
      'psWnR': "_Usage: .facebook <facebook link>_\n",
      'BWEfI': "facebook.com",
      'ZddVY': function (_0x324b85, _0x284f3c) {
        return _0x324b85(_0x284f3c);
      },
      'UaBsj': "\u274C That is not a Facebook link!",
      'BxbOQ': "\u23F3 *Downloading Facebook video...*",
      'thwfX': function (_0x25248a, _0x490ad1) {
        return _0x25248a(_0x490ad1);
      },
      'DXjaK': "\u274C Failed to get video URL. The video may be private or unavailable.",
      'pcNVU': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'mmKSR': function (_0x1d78b7, _0x5553ba) {
        return _0x1d78b7 + _0x5553ba;
      },
      'sWfFR': function (_0xb916ed, _0x3618e5) {
        return _0xb916ed + _0x3618e5;
      },
      'jiKwU': "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n",
      'fUYbv': "> _Powered by ",
      'EDGJf': "_ \uD83D\uDD25",
      'ACggY': "video/mp4",
      'cgVGf': "arraybuffer",
      'QkJxb': "Mozilla/5.0",
      'fSeJt': "https://www.facebook.com/",
      'TOTBh': function (_0x47afee, _0x582656) {
        return _0x47afee + _0x582656;
      },
      'PEVce': "\u274C Failed to send video: "
    },
    {
      sock: _0x553dd1,
      msg: _0x4362a9,
      jid: _0x4e9c4c,
      args: _0x1401f8,
      reply: _0x51a99b
    } = _0x6fb436,
    _0x38ed78 = _0x25d7bb["WVwmG"](require, _0x25d7bb["teiZI"]),
    _0x5e1c0e = _0x25d7bb["WVwmG"](require, _0x25d7bb["VVrjf"]),
    _0x17b86b = _0x1401f8["join"]('\x20')["trim"]();
  if (!_0x17b86b) return _0x25d7bb["KxJfr"](_0x51a99b, _0x25d7bb["WORfg"](_0x25d7bb["hvgfQ"](_0x25d7bb["ejYgW"], _0x25d7bb["psWnR"]), ''));
  if (!_0x17b86b["includes"](_0x25d7bb["BWEfI"])) return _0x25d7bb["ZddVY"](_0x51a99b, _0x25d7bb["UaBsj"]);
  await _0x25d7bb["ZddVY"](_0x51a99b, _0x25d7bb["BxbOQ"]);
  let _0x14565a;
  try {
    const _0x5319dc = await _0x25d7bb["ZddVY"](resolveUrl, _0x17b86b);
    try {
      _0x14565a = await _0x25d7bb["KxJfr"](fetchFromApi, _0x5319dc);
    } catch (_0x48cd0a) {
      _0x14565a = await _0x25d7bb["KxJfr"](fetchFromApi, _0x17b86b);
    }
  } catch (_0x4f1c4a) {
    return _0x25d7bb["thwfX"](_0x51a99b, _0x25d7bb["DXjaK"]);
  }
  const _0x2b4d5d = _0x38ed78["botName"] || _0x5e1c0e["botName"] || _0x25d7bb["pcNVU"],
    _0x209d78 = _0x25d7bb["hvgfQ"](_0x25d7bb["mmKSR"](_0x25d7bb["mmKSR"](_0x25d7bb["WORfg"](_0x25d7bb["mmKSR"](_0x25d7bb["sWfFR"]('*', _0x14565a["title"]), '*\x0a'), _0x25d7bb["jiKwU"]), _0x25d7bb["fUYbv"]), _0x2b4d5d), _0x25d7bb["EDGJf"]);
  try {
    await _0x553dd1["sendMessage"](_0x4e9c4c, {
      'video': {
        'url': _0x14565a["download"]
      },
      'mimetype': _0x25d7bb["ACggY"],
      'caption': _0x209d78
    }, {
      'quoted': _0x4362a9
    });
  } catch (_0x4b1f9b) {
    try {
      const {
        data: _0x3dadf8
      } = await axios["get"](_0x14565a["download"], {
        'responseType': _0x25d7bb["cgVGf"],
        'timeout': 0xea60,
        'headers': {
          'User-Agent': _0x25d7bb["QkJxb"],
          'Referer': _0x25d7bb["fSeJt"]
        }
      });
      await _0x553dd1["sendMessage"](_0x4e9c4c, {
        'video': Buffer["from"](_0x3dadf8),
        'mimetype': _0x25d7bb["ACggY"],
        'caption': _0x209d78
      }, {
        'quoted': _0x4362a9
      });
    } catch (_0x4f1cee) {
      await _0x25d7bb["KxJfr"](_0x51a99b, _0x25d7bb["TOTBh"](_0x25d7bb["PEVce"], _0x4f1cee["message"]));
    }
  }
};
