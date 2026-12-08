const axios = require("axios");
module["exports"] = async _0x422642 => {
  const _0x129b8e = {
      'CHWHI': function (_0x303167, _0x46a38c) {
        return _0x303167(_0x46a38c);
      },
      'AzJbQ': function (_0x216699, _0x25764b) {
        return _0x216699 + _0x25764b;
      },
      'acYRb': function (_0x321977, _0x2eb213) {
        return _0x321977 + _0x2eb213;
      },
      'BzRHa': function (_0x438a37, _0x1276d8) {
        return _0x438a37 + _0x1276d8;
      },
      'ZcmAW': function (_0x205c4a, _0x4ae61a) {
        return _0x205c4a + _0x4ae61a;
      },
      'yjJQv': function (_0x4f6951, _0x2adeb0) {
        return _0x4f6951 + _0x2adeb0;
      },
      'XJpto': "\uD83C\uDFB5 SPOTIFY\n\n",
      'mRnsE': "Usage: ",
      'BTtlC': " <song/artist>\n",
      'Mezeq': "Example: ",
      'BwQZC': " con calma",
      'MmrbJ': "\uD83D\uDD0D Searching Spotify...",
      'GUdBg': function (_0x132724, _0x556240) {
        return _0x132724 + _0x556240;
      },
      'UaXuv': "https://okatsu-rolezapiiz.vercel.app/search/spotify?q=",
      'wMJTJ': function (_0x599aa9, _0x4fcd73) {
        return _0x599aa9(_0x4fcd73);
      },
      'zWpVr': "Mozilla/5.0",
      'yzfsP': "No result from API",
      'ypoVd': function (_0x14e2c9, _0xba2524) {
        return _0x14e2c9(_0xba2524);
      },
      'GOpBF': function (_0xb98f0d, _0x45b667) {
        return _0xb98f0d + _0x45b667;
      },
      'PvqrA': "\u274C Failed to search Spotify!\n",
      'ElqPG': "Try again later",
      'bZJzK': function (_0x4b3ec0, _0x46bdf4) {
        return _0x4b3ec0(_0x46bdf4);
      },
      'SBwsd': "\u274C No downloadable audio found for: ",
      'UGdrp': "Unknown Title",
      'hTzuS': function (_0x1e7ba4, _0x315e56) {
        return _0x1e7ba4 + _0x315e56;
      },
      'IErrp': "\uD83C\uDFB5 ",
      'XQcTi': function (_0x1dd9ba, _0x4474df) {
        return _0x1dd9ba + _0x4474df;
      },
      'QQWWV': "\uD83C\uDFA4 ",
      'loFUq': function (_0x34cfb7, _0x2e6eaa) {
        return _0x34cfb7 + _0x2e6eaa;
      },
      'mFjdN': "\u23F1\uFE0F ",
      'OmdEe': function (_0x5403a1, _0x2285e9) {
        return _0x5403a1 + _0x2285e9;
      },
      'bGDYg': "\uD83D\uDD17 ",
      'ncqDO': "audio/mpeg",
      'AGCNv': function (_0xe1d982, _0x2dfd0f) {
        return _0xe1d982 + _0x2dfd0f;
      },
      'ABdUD': ".mp3",
      'yKehl': function (_0x240375, _0x5bb7f3) {
        return _0x240375(_0x5bb7f3);
      },
      'ZoYpq': "\u274C Failed to send audio!\n"
    },
    {
      reply: _0x8e198b,
      sock: _0x5c5b21,
      jid: _0x466430,
      args: _0x39f1d8,
      msg: _0x39d6bd,
      command: _0x2616e0,
      prefix: _0x2f2583
    } = _0x422642,
    _0x174ffd = _0x39f1d8["join"]('\x20')["trim"]();
  if (!_0x174ffd) return _0x129b8e["CHWHI"](_0x8e198b, _0x129b8e["AzJbQ"](_0x129b8e["acYRb"](_0x129b8e["BzRHa"](_0x129b8e["AzJbQ"](_0x129b8e["BzRHa"](_0x129b8e["ZcmAW"](_0x129b8e["ZcmAW"](_0x129b8e["yjJQv"](_0x129b8e["XJpto"], _0x129b8e["mRnsE"]), _0x2f2583), _0x2616e0), _0x129b8e["BTtlC"]), _0x129b8e["Mezeq"]), _0x2f2583), _0x2616e0), _0x129b8e["BwQZC"]));
  await _0x129b8e["CHWHI"](_0x8e198b, _0x129b8e["MmrbJ"]);
  let _0x21745f;
  try {
    const {
      data: _0x41f4c7
    } = await axios["get"](_0x129b8e["GUdBg"](_0x129b8e["UaXuv"], _0x129b8e["wMJTJ"](encodeURIComponent, _0x174ffd)), {
      'timeout': 0x4e20,
      'headers': {
        'user-agent': _0x129b8e["zWpVr"]
      }
    });
    if (!_0x41f4c7?.["status"] || !_0x41f4c7?.["result"]) throw new Error(_0x129b8e["yzfsP"]);
    _0x21745f = _0x41f4c7["result"];
  } catch (_0x4af06e) {
    return _0x129b8e["ypoVd"](_0x8e198b, _0x129b8e["GOpBF"](_0x129b8e["PvqrA"], _0x4af06e["message"] || _0x129b8e["ElqPG"]));
  }
  if (!_0x21745f["audio"]) return _0x129b8e["bZJzK"](_0x8e198b, _0x129b8e["BzRHa"](_0x129b8e["SBwsd"], _0x174ffd));
  const _0xa96641 = _0x21745f["title"] || _0x21745f["name"] || _0x129b8e["UGdrp"],
    _0x4e0ed6 = _0x21745f["artist"] || '',
    _0x3d4286 = _0x21745f["duration"] || '',
    _0x2d96c6 = _0x21745f["url"] || '',
    _0x2e6462 = _0x129b8e["ZcmAW"](_0x129b8e["GOpBF"](_0x129b8e["hTzuS"](_0x129b8e["ZcmAW"](_0x129b8e["GUdBg"](_0x129b8e["IErrp"], _0xa96641), '\x0a'), _0x4e0ed6 ? _0x129b8e["GOpBF"](_0x129b8e["XQcTi"](_0x129b8e["QQWWV"], _0x4e0ed6), '\x0a') : ''), _0x3d4286 ? _0x129b8e["loFUq"](_0x129b8e["acYRb"](_0x129b8e["mFjdN"], _0x3d4286), '\x0a') : ''), _0x2d96c6 ? _0x129b8e["BzRHa"](_0x129b8e["OmdEe"](_0x129b8e["bGDYg"], _0x2d96c6), '\x0a') : '');
  try {
    _0x21745f["thumbnails"] ? await _0x5c5b21["sendMessage"](_0x466430, {
      'image': {
        'url': _0x21745f["thumbnails"]
      },
      'caption': _0x2e6462
    }, {
      'quoted': _0x39d6bd
    }) : await _0x129b8e["wMJTJ"](_0x8e198b, _0x2e6462);
  } catch (_0x5984a1) {
    await _0x129b8e["CHWHI"](_0x8e198b, _0x2e6462);
  }
  try {
    await _0x5c5b21["sendMessage"](_0x466430, {
      'audio': {
        'url': _0x21745f["audio"]
      },
      'mimetype': _0x129b8e["ncqDO"],
      'fileName': _0x129b8e["AGCNv"](_0xa96641["replace"](/[\/:*?"<>|]/g, ''), _0x129b8e["ABdUD"])
    }, {
      'quoted': _0x39d6bd
    });
  } catch (_0x8144dd) {
    await _0x129b8e["yKehl"](_0x8e198b, _0x129b8e["OmdEe"](_0x129b8e["ZoYpq"], _0x8144dd["message"]));
  }
};
