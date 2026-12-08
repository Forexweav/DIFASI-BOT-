const axios = require("axios"),
  config = require("../config"),
  defaults = require("../defaults"),
  TIKTOK_REGEX = /https?:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^\s]+/i,
  API_TIMEOUT = 20000,
  HEADERS = {
    'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    'Accept': "application/json, text/plain, */*"
  },
  PROVIDERS = [{
    'name': "EliteProTech",
    async 'getInfo'(_0x46269d, _0x57ab2b) {
      const _0x21e6f3 = {
          'xWGAh': function (_0x379c7c, _0x3f3643) {
            return _0x379c7c(_0x3f3643);
          },
          'BZhmM': "TikTok Video",
          'Pfxnd': "Unknown",
          'jsvFB': "Original Sound",
          'iqATk': "EliteProTech failed"
        },
        {
          data: _0x2089d1
        } = await axios["get"]("https://eliteprotech-apis.zone.id/download/tiktok?url=" + _0x21e6f3["xWGAh"](encodeURIComponent, _0x46269d), {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x57ab2b
        });
      if (_0x2089d1 && _0x2089d1["success"] && _0x2089d1["video"]) return {
        'videoUrl': _0x2089d1["video"],
        'title': _0x2089d1["title"] || _0x21e6f3["BZhmM"],
        'author': _0x2089d1["author"]?.["nickname"] || _0x2089d1["author"]?.["username"] || _0x21e6f3["Pfxnd"],
        'cover': _0x2089d1["cover"],
        'region': _0x2089d1["region"] || _0x21e6f3["Pfxnd"],
        'duration': _0x2089d1["duration"] ? _0x2089d1["duration"] + 's' : _0x21e6f3["Pfxnd"],
        'music': _0x21e6f3["jsvFB"],
        'stats': {
          'views': _0x2089d1["stats"]?.["play"] || '0',
          'likes': _0x2089d1["stats"]?.["like"] || '0',
          'comments': _0x2089d1["stats"]?.["comment"] || '0',
          'shares': _0x2089d1["stats"]?.["share"] || '0'
        }
      };
      throw new Error(_0x21e6f3["iqATk"]);
    }
  }, {
    'name': "NexRay",
    async 'getInfo'(_0x48e70f, _0x5c132f) {
      const _0xefa78f = {
          'AGild': function (_0x32a05c, _0x1fe2fc) {
            return _0x32a05c(_0x1fe2fc);
          },
          'pvspI': function (_0x37358f, _0x4db368) {
            return _0x37358f === _0x4db368;
          },
          'XtATx': "TikTok Video",
          'GdIaY': "Unknown",
          'JlJgl': "Original Sound",
          'nyJLw': "NexRay failed"
        },
        {
          data: _0x551f69
        } = await axios["get"]("https://api.nexray.eu.cc/downloader/tiktok?url=" + _0xefa78f["AGild"](encodeURIComponent, _0x48e70f), {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x5c132f
        });
      if (_0x551f69 && _0xefa78f["pvspI"](_0x551f69["status"], !![]) && _0x551f69["result"] && _0x551f69["result"]["data"]) return {
        'videoUrl': _0x551f69["result"]["data"],
        'title': _0x551f69["result"]["title"] || _0xefa78f["XtATx"],
        'author': _0x551f69["result"]["author"]?.["nickname"] || _0x551f69["result"]["author"]?.["fullname"] || _0xefa78f["GdIaY"],
        'cover': _0x551f69["result"]["cover"],
        'region': _0x551f69["result"]["region"] || _0xefa78f["GdIaY"],
        'duration': _0x551f69["result"]["duration"] || _0xefa78f["GdIaY"],
        'music': _0x551f69["result"]["music_info"]?.["title"] || _0xefa78f["JlJgl"],
        'stats': {
          'views': _0x551f69["result"]["stats"]?.["views"] || '0',
          'likes': _0x551f69["result"]["stats"]?.["likes"] || '0',
          'comments': _0x551f69["result"]["stats"]?.["comment"] || '0',
          'shares': _0x551f69["result"]["stats"]?.["share"] || '0'
        }
      };
      throw new Error(_0xefa78f["nyJLw"]);
    }
  }];
function raceFirstSuccess(_0x34188d) {
  const _0x3a0f4e = {
    'XwHSj': function (_0x5aa17f, _0x3ec75d) {
      return _0x5aa17f(_0x3ec75d);
    },
    'qvbOv': function (_0x5ef054, _0x2dbebc) {
      return _0x5ef054 === _0x2dbebc;
    },
    'HGXaE': "ALL_FAILED"
  };
  return new Promise((_0x2641af, _0x22985b) => {
    const _0x506ec6 = {
      'jUZml': function (_0x6fc245, _0x51cdd2) {
        return _0x3a0f4e["qvbOv"](_0x6fc245, _0x51cdd2);
      },
      'lBHQb': function (_0x28297d, _0xda8325) {
        return _0x3a0f4e["XwHSj"](_0x28297d, _0xda8325);
      },
      'ILvVN': _0x3a0f4e["HGXaE"]
    };
    let _0x1a8cb9 = ![],
      _0x17b664 = 0;
    _0x34188d["forEach"](_0x55ca4 => {
      const _0x2b0312 = {
        'Sljmy': function (_0x385c27, _0x16066c) {
          return _0x3a0f4e["XwHSj"](_0x385c27, _0x16066c);
        }
      };
      Promise["resolve"](_0x55ca4)["then"](_0x68475b => {
        !_0x1a8cb9 && (_0x1a8cb9 = !![], _0x2b0312["Sljmy"](_0x2641af, _0x68475b));
      })["catch"](() => {
        _0x17b664++;
        if (!_0x1a8cb9 && _0x506ec6["jUZml"](_0x17b664, _0x34188d["length"])) _0x506ec6["lBHQb"](_0x22985b, new Error(_0x506ec6["ILvVN"]));
      });
    });
  });
}
async function raceProviders(_0x300058) {
  const _0x213e0a = {
      'TFmTk': function (_0x3423a6, _0x155f0e) {
        return _0x3423a6 !== _0x155f0e;
      },
      'KGPJy': function (_0x130dd6, _0x2747dd) {
        return _0x130dd6(_0x2747dd);
      },
      'jHOVs': "All TikTok APIs failed."
    },
    _0x2d9bb6 = PROVIDERS["map"](() => new AbortController()),
    _0x1f7ed6 = PROVIDERS["map"]((_0x2fcec8, _0x2738cd) => _0x2fcec8["getInfo"](_0x300058, _0x2d9bb6[_0x2738cd]["signal"])["then"](_0x3f9b17 => ({
      'info': _0x3f9b17,
      'index': _0x2738cd
    })));
  try {
    const _0x417cc2 = await _0x213e0a["KGPJy"](raceFirstSuccess, _0x1f7ed6);
    return _0x2d9bb6["forEach"]((_0x552286, _0x3b2993) => {
      if (_0x213e0a["TFmTk"](_0x3b2993, _0x417cc2["index"])) _0x552286["abort"]();
    }), _0x417cc2["info"];
  } catch (_0x159f00) {
    throw new Error(_0x213e0a["jHOVs"]);
  }
}
module["exports"] = async _0x32d3e9 => {
  const _0x1d1328 = {
      'cArIc': function (_0x40ca5c, _0x3cb2f1) {
        return _0x40ca5c === _0x3cb2f1;
      },
      'epPyk': "none",
      'jCmnJ': function (_0x231a95, _0x5d27f8) {
        return _0x231a95 === _0x5d27f8;
      },
      'abuLs': function (_0x114b83, _0x476e4b) {
        return _0x114b83(_0x476e4b);
      },
      'bMHQK': function (_0x16e518, _0x111d63) {
        return _0x16e518(_0x111d63);
      },
      'oOWpQ': "\u274C That doesn't look like a valid TikTok URL.",
      'xsyyU': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'VPnBN': function (_0x5b6c50, _0x1e0da1) {
        return _0x5b6c50(_0x1e0da1);
      },
      'ZulnD': function (_0x3f3b53, _0x329ba2) {
        return _0x3f3b53 + _0x329ba2;
      },
      'xbhwn': function (_0x3095d9, _0x30d49b) {
        return _0x3095d9 + _0x30d49b;
      },
      'FoSBl': function (_0x49bd75, _0x2f92d4) {
        return _0x49bd75 + _0x2f92d4;
      },
      'SkudF': function (_0x51557c, _0x712993) {
        return _0x51557c + _0x712993;
      },
      'IkhZD': function (_0xe63dc0, _0x294a0e) {
        return _0xe63dc0 + _0x294a0e;
      },
      'TnFiL': function (_0x4a2b35, _0x5d038d) {
        return _0x4a2b35 + _0x5d038d;
      },
      'svyZU': function (_0x9791f9, _0x344fbe) {
        return _0x9791f9 + _0x344fbe;
      },
      'WEwAs': function (_0xa692ea, _0x14e36d) {
        return _0xa692ea + _0x14e36d;
      },
      'bygVg': function (_0x11c7d7, _0x1487a6) {
        return _0x11c7d7 + _0x1487a6;
      },
      'UkmpL': function (_0x3fcf9c, _0x15a59e) {
        return _0x3fcf9c + _0x15a59e;
      },
      'kecVz': function (_0x9c32e2, _0x57038f) {
        return _0x9c32e2 + _0x57038f;
      },
      'nKotv': function (_0x3535a2, _0x42a721) {
        return _0x3535a2 + _0x42a721;
      },
      'wFqYj': "\uD83D\uDC64 *Nickname:* ",
      'bumBI': "\uD83C\uDF0D *Region:* ",
      'cbFiX': "\u23F1\uFE0F *Duration:* ",
      'mUYKo': "\u2764\uFE0F *Likes:* ",
      'DHpTF': "\uD83D\uDCAC *Comments:* ",
      'qotpD': "\uD83D\uDD01 *Shares:* ",
      'uvofa': "\uD83D\uDC40 *Views:* ",
      'tNquZ': "\uD83C\uDFA7 *Sound:* ",
      'OnPAR': "\uD83D\uDCDD *Caption:*\n",
      'HeNND': "> _Powered by ",
      'Zerzc': "_ \uD83D\uDD25",
      'jwydL': "video/mp4",
      'otDDg': "[TIKTOK ERROR]",
      'suVez': function (_0x3ae695, _0xfd0457) {
        return _0x3ae695(_0xfd0457);
      },
      'NgNvJ': "\u274C Failed to download TikTok video. All APIs are currently down."
    },
    {
      sock: _0x148003,
      msg: _0x13c396,
      jid: _0x22a39d,
      args: _0x2a3958,
      reply: _0xba2881,
      command: _0x5e5be3,
      prefix: _0x4212c5
    } = _0x32d3e9,
    _0x2fac32 = _0x1d1328["cArIc"](_0x4212c5, _0x1d1328["epPyk"]) || _0x1d1328["jCmnJ"](_0x4212c5, '') ? '' : _0x4212c5,
    _0x2bfc4d = _0x2a3958["join"]('\x20')["trim"]();
  if (!_0x2bfc4d) return _0x1d1328["abuLs"](_0xba2881, "\uD83C\uDFB5 *TikTok Downloader*\n\nUsage: `" + _0x2fac32 + _0x5e5be3 + " <tiktok_url>`\nExample:\n`" + _0x2fac32 + _0x5e5be3 + " https://vt.tiktok.com/ZSVdvDuGn/`");
  if (!TIKTOK_REGEX["test"](_0x2bfc4d)) return _0x1d1328["bMHQK"](_0xba2881, _0x1d1328["oOWpQ"]);
  const _0x2a9c57 = config["botName"] || defaults["botName"] || _0x1d1328["xsyyU"];
  try {
    const _0x5a579d = await _0x1d1328["VPnBN"](raceProviders, _0x2bfc4d),
      _0xf5fe2f = _0x1d1328["ZulnD"](_0x1d1328["xbhwn"](_0x1d1328["ZulnD"](_0x1d1328["FoSBl"](_0x1d1328["SkudF"](_0x1d1328["xbhwn"](_0x1d1328["xbhwn"](_0x1d1328["IkhZD"](_0x1d1328["IkhZD"](_0x1d1328["ZulnD"](_0x1d1328["ZulnD"](_0x1d1328["TnFiL"](_0x1d1328["IkhZD"](_0x1d1328["SkudF"](_0x1d1328["xbhwn"](_0x1d1328["SkudF"](_0x1d1328["TnFiL"](_0x1d1328["svyZU"](_0x1d1328["xbhwn"](_0x1d1328["xbhwn"](_0x1d1328["ZulnD"](_0x1d1328["WEwAs"](_0x1d1328["bygVg"](_0x1d1328["FoSBl"](_0x1d1328["svyZU"](_0x1d1328["UkmpL"](_0x1d1328["bygVg"](_0x1d1328["kecVz"](_0x1d1328["nKotv"](_0x1d1328["TnFiL"]("\uD83C\uDFB5 *TikTok Video*\n\n", _0x1d1328["wFqYj"]), _0x5a579d["author"]), '\x0a'), _0x1d1328["bumBI"]), _0x5a579d["region"]), '\x0a'), _0x1d1328["cbFiX"]), _0x5a579d["duration"]), '\x0a\x0a'), _0x1d1328["mUYKo"]), _0x5a579d["stats"]["likes"]), '\x0a'), _0x1d1328["DHpTF"]), _0x5a579d["stats"]["comments"]), '\x0a'), _0x1d1328["qotpD"]), _0x5a579d["stats"]["shares"]), '\x0a'), _0x1d1328["uvofa"]), _0x5a579d["stats"]["views"]), '\x0a\x0a'), _0x1d1328["tNquZ"]), _0x5a579d["music"]), '\x0a\x0a'), _0x1d1328["OnPAR"]), _0x5a579d["title"]), '\x0a\x0a'), _0x1d1328["HeNND"]), _0x2a9c57), _0x1d1328["Zerzc"]);
    await _0x148003["sendMessage"](_0x22a39d, {
      'video': {
        'url': _0x5a579d["videoUrl"]
      },
      'mimetype': _0x1d1328["jwydL"],
      'caption': _0xf5fe2f
    }, {
      'quoted': _0x13c396
    });
  } catch (_0x487c1b) {
    console["error"](_0x1d1328["otDDg"], _0x487c1b["message"]), await _0x1d1328["suVez"](_0xba2881, _0x1d1328["NgNvJ"]);
  }
};
