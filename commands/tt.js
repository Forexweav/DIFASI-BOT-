const axios = require("axios"),
  config = require("../config"),
  defaults = require("../defaults"),
  TIKTOK_REGEX = /https?:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^\s]+/i;
module["exports"] = async _0x4dacd0 => {
  const _0x4b45df = {
      'ySprQ': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'vZdKp': function (_0x174a1e, _0x2b52c) {
        return _0x174a1e + _0x2b52c;
      },
      'TBrau': "https://discardapi.onrender.com/api/dl/tiktok?apikey=guru&url=",
      'QUPdj': function (_0x5ea1f8, _0x3195b1) {
        return _0x5ea1f8(_0x3195b1);
      },
      'XHvCb': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      'RFvox': "Invalid API response",
      'CjNPQ': "No downloadable video found",
      'xfElC': function (_0x406838, _0xaa0715) {
        return _0x406838 + _0xaa0715;
      },
      'aDqXD': function (_0x1ceca7, _0x48124c) {
        return _0x1ceca7 + _0x48124c;
      },
      'eqxSl': function (_0x32293e, _0x33669d) {
        return _0x32293e + _0x33669d;
      },
      'zautm': function (_0x2ee78d, _0x3feb48) {
        return _0x2ee78d + _0x3feb48;
      },
      'bNPpG': function (_0x1c561d, _0x48c0d4) {
        return _0x1c561d + _0x48c0d4;
      },
      'jPBeJ': function (_0x57e243, _0x532da2) {
        return _0x57e243 + _0x532da2;
      },
      'XKAUL': function (_0x10b1e5, _0x2ad507) {
        return _0x10b1e5 + _0x2ad507;
      },
      'bohIZ': function (_0x34834c, _0x577c5e) {
        return _0x34834c + _0x577c5e;
      },
      'PZkKA': function (_0x3abc29, _0x5e7208) {
        return _0x3abc29 + _0x5e7208;
      },
      'gvrPb': function (_0x982fc4, _0x638be9) {
        return _0x982fc4 + _0x638be9;
      },
      'hvUxw': function (_0x1eacca, _0x58ca26) {
        return _0x1eacca + _0x58ca26;
      },
      'opokt': function (_0x43870e, _0x58f0d2) {
        return _0x43870e + _0x58f0d2;
      },
      'ywSVX': function (_0x2f5af8, _0x5214e7) {
        return _0x2f5af8 + _0x5214e7;
      },
      'qxqFz': function (_0x364b86, _0x323346) {
        return _0x364b86 + _0x323346;
      },
      'gtzBY': function (_0x2b19ef, _0x54012e) {
        return _0x2b19ef + _0x54012e;
      },
      'WZvZQ': function (_0x6f2e69, _0x3b39df) {
        return _0x6f2e69 + _0x3b39df;
      },
      'VVJvB': function (_0x54fc83, _0x145c12) {
        return _0x54fc83 + _0x145c12;
      },
      'ELBEk': function (_0x5eff7e, _0x1ece9a) {
        return _0x5eff7e + _0x1ece9a;
      },
      'hdQbo': function (_0x469af8, _0x524a8a) {
        return _0x469af8 + _0x524a8a;
      },
      'yZbvJ': function (_0x5aa887, _0x3d57b5) {
        return _0x5aa887 + _0x3d57b5;
      },
      'dzXPs': function (_0x378907, _0x3c21cc) {
        return _0x378907 + _0x3c21cc;
      },
      'esWDN': function (_0x2ed954, _0x8864a3) {
        return _0x2ed954 + _0x8864a3;
      },
      'HfMfy': "\uD83D\uDC64 *User:* ",
      'maCnc': "Unknown",
      'sNPOp': "\uD83C\uDD94 *Username:* ",
      'nzzGt': "\uD83C\uDF0D *Region:* ",
      'aXzPC': "\u23F1\uFE0F *Duration:* ",
      'EHJkp': "\u2764\uFE0F *Likes:* ",
      'nYUpL': "\uD83D\uDCAC *Comments:* ",
      'PztOI': "\uD83D\uDD01 *Shares:* ",
      'TgHdD': "\uD83D\uDC40 *Views:* ",
      'EDDmE': "\uD83C\uDFA7 *Sound:* ",
      'PlHJd': "\uD83D\uDCC5 *Posted:* ",
      'tYHpp': "\uD83D\uDCDD *Caption:*\n",
      'XtLyO': "No caption",
      'HtVes': "\u2728 *Quality:* ",
      'rLQrz': "HD No Watermark",
      'xDlIi': "No Watermark",
      'XKBxj': "> _Powered by ",
      'hxmSb': "_ \uD83D\uDD25",
      'ETRhz': "video/mp4",
      'kdwcy': function (_0x367032, _0x24842d) {
        return _0x367032 === _0x24842d;
      },
      'NDOCB': "ECONNABORTED",
      'aFxSU': "\u23F1\uFE0F Request timed out. Please try again later.",
      'yIrCK': function (_0x33d4db, _0x4fffea) {
        return _0x33d4db + _0x4fffea;
      },
      'jAcQV': function (_0x250873, _0x37d522) {
        return _0x250873 + _0x37d522;
      },
      'tLWlK': "\u274C Failed to download TikTok video.\n_"
    },
    {
      sock: _0x4513a8,
      msg: _0x73f108,
      jid: _0x249525,
      args: _0x253b3e,
      reply: _0x3ca19e,
      command: _0x3e8a48
    } = _0x4dacd0,
    _0x503b1e = _0x253b3e["join"]('\x20')["trim"]();
  if (!_0x503b1e) {
    await _0x4513a8["sendMessage"](_0x249525, {
      'react': {
        'text': '⬇️',
        'key': _0x73f108["key"]
      }
    });
    return;
  }
  if (!TIKTOK_REGEX["test"](_0x503b1e)) {
    await _0x4513a8["sendMessage"](_0x249525, {
      'react': {
        'text': '⬇️',
        'key': _0x73f108["key"]
      }
    });
    return;
  }
  await _0x4513a8["sendMessage"](_0x249525, {
    'react': {
      'text': '⬇️',
      'key': _0x73f108["key"]
    }
  });
  const _0x40860e = config["botName"] || defaults["botName"] || _0x4b45df["ySprQ"];
  try {
    const {
      data: _0x58d800
    } = await axios["get"](_0x4b45df["vZdKp"](_0x4b45df["TBrau"], _0x4b45df["QUPdj"](encodeURIComponent, _0x503b1e)), {
      'timeout': 0xafc8,
      'headers': {
        'User-Agent': _0x4b45df["XHvCb"]
      }
    });
    if (!_0x58d800?.["status"] || !_0x58d800?.["result"]) throw new Error(_0x4b45df["RFvox"]);
    const _0x373ad5 = _0x58d800["result"],
      _0x1d4c15 = _0x373ad5["data"]?.["find"](_0x58e670 => _0x58e670["type"] === "nowatermark_hd"),
      _0x37b216 = _0x373ad5["data"]?.["find"](_0x6d67e0 => _0x6d67e0["type"] === "nowatermark"),
      _0x3875dc = _0x1d4c15?.["url"] || _0x37b216?.["url"];
    if (!_0x3875dc) throw new Error(_0x4b45df["CjNPQ"]);
    const _0x37deea = _0x4b45df["xfElC"](_0x4b45df["aDqXD"](_0x4b45df["aDqXD"](_0x4b45df["aDqXD"](_0x4b45df["vZdKp"](_0x4b45df["aDqXD"](_0x4b45df["eqxSl"](_0x4b45df["zautm"](_0x4b45df["bNPpG"](_0x4b45df["xfElC"](_0x4b45df["bNPpG"](_0x4b45df["jPBeJ"](_0x4b45df["xfElC"](_0x4b45df["eqxSl"](_0x4b45df["XKAUL"](_0x4b45df["bohIZ"](_0x4b45df["PZkKA"](_0x4b45df["gvrPb"](_0x4b45df["gvrPb"](_0x4b45df["hvUxw"](_0x4b45df["opokt"](_0x4b45df["XKAUL"](_0x4b45df["ywSVX"](_0x4b45df["qxqFz"](_0x4b45df["gtzBY"](_0x4b45df["bohIZ"](_0x4b45df["gvrPb"](_0x4b45df["aDqXD"](_0x4b45df["WZvZQ"](_0x4b45df["eqxSl"](_0x4b45df["xfElC"](_0x4b45df["PZkKA"](_0x4b45df["VVJvB"](_0x4b45df["ELBEk"](_0x4b45df["hdQbo"](_0x4b45df["yZbvJ"](_0x4b45df["dzXPs"](_0x4b45df["dzXPs"](_0x4b45df["esWDN"]("\uD83C\uDFB5 *" + _0x3e8a48["toUpperCase"]() + "*\n\n", _0x4b45df["HfMfy"]), _0x373ad5["author"]?.["nickname"] || _0x4b45df["maCnc"]), '\x0a'), _0x4b45df["sNPOp"]), _0x373ad5["author"]?.["fullname"] || _0x4b45df["maCnc"]), '\x0a'), _0x4b45df["nzzGt"]), _0x373ad5["region"] || _0x4b45df["maCnc"]), '\x0a'), _0x4b45df["aXzPC"]), _0x373ad5["duration"] || _0x4b45df["maCnc"]), '\x0a\x0a'), _0x4b45df["EHJkp"]), _0x373ad5["stats"]?.["likes"] || '0'), '\x0a'), _0x4b45df["nYUpL"]), _0x373ad5["stats"]?.["comment"] || '0'), '\x0a'), _0x4b45df["PztOI"]), _0x373ad5["stats"]?.["share"] || '0'), '\x0a'), _0x4b45df["TgHdD"]), _0x373ad5["stats"]?.["views"] || '0'), '\x0a\x0a'), _0x4b45df["EDDmE"]), _0x373ad5["music_info"]?.["title"] || _0x4b45df["maCnc"]), '\x0a'), _0x4b45df["PlHJd"]), _0x373ad5["taken_at"] || _0x4b45df["maCnc"]), '\x0a\x0a'), _0x4b45df["tYHpp"]), _0x373ad5["title"] || _0x4b45df["XtLyO"]), '\x0a\x0a'), _0x4b45df["HtVes"]), _0x1d4c15 ? _0x4b45df["rLQrz"] : _0x4b45df["xDlIi"]), '\x0a\x0a'), _0x4b45df["XKBxj"]), _0x40860e), _0x4b45df["hxmSb"]);
    await _0x4513a8["sendMessage"](_0x249525, {
      'video': {
        'url': _0x3875dc
      },
      'mimetype': _0x4b45df["ETRhz"],
      'caption': _0x37deea
    }, {
      'quoted': _0x73f108
    });
  } catch (_0x388f17) {
    const _0x4094fb = _0x4b45df["kdwcy"](_0x388f17["code"], _0x4b45df["NDOCB"]) ? _0x4b45df["aFxSU"] : _0x4b45df["yIrCK"](_0x4b45df["jAcQV"](_0x4b45df["tLWlK"], _0x388f17["message"]), '_');
    await _0x4b45df["QUPdj"](_0x3ca19e, _0x4094fb);
  }
};
