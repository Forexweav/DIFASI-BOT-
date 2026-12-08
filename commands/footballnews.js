'use strict';

const axios = require("axios"),
  API_URL = "https://api.princetechn.com/api/football/news?apikey=prince",
  TIMEOUT = 15000;
module["exports"] = async _0x440185 => {
  const _0x21c805 = {
      'DdmqH': "No summary available.",
      'WqhYc': function (_0x4e1211, _0x47cdd9) {
        return _0x4e1211 > _0x47cdd9;
      },
      'YqLgy': function (_0x117afe, _0x17e436) {
        return _0x117afe + _0x17e436;
      },
      'DIbJS': "...",
      'UMufF': function (_0x4b24e9, _0x4c6d6b) {
        return _0x4b24e9(_0x4c6d6b);
      },
      'dxfjW': "en-GB",
      'Mzuql': "2-digit",
      'ezKXx': "short",
      'PhluW': "numeric",
      'hCWPu': function (_0xc83a4, _0x356212) {
        return _0xc83a4 === _0x356212;
      },
      'Yqqkb': "none",
      'uyrIm': function (_0x359b72, _0x60e33a) {
        return _0x359b72 === _0x60e33a;
      },
      'PvTfa': function (_0xdbf0ed, _0x2967bd) {
        return _0xdbf0ed == _0x2967bd;
      },
      'lYOsX': "No news articles returned from the API.",
      'FUMBv': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'bipps': function (_0x44d4b9, _0x3a9f03) {
        return _0x44d4b9(_0x3a9f03);
      },
      'NxpeP': function (_0x4b3e6d, _0x20dff9, _0x53702a) {
        return _0x4b3e6d(_0x20dff9, _0x53702a);
      },
      'NWPUz': function (_0x118dad, _0x1e5926, _0x1712c4) {
        return _0x118dad(_0x1e5926, _0x1712c4);
      },
      'ynfbU': "[FOOTBALL_NEWS]",
      'qjxuI': function (_0xec589b, _0x562f7a) {
        return _0xec589b(_0x562f7a);
      },
      'mlnaa': function (_0xd33c52, _0x3889f9) {
        return _0xd33c52(_0x3889f9);
      },
      'ItBuw': function (_0x1bf995, _0x263f2d) {
        return _0x1bf995 + _0x263f2d;
      }
    },
    {
      sock: _0x5e4cc9,
      msg: _0x2d5bdc,
      jid: _0x2a344a,
      reply: _0x361e84,
      react: _0x384e03,
      prefix: _0x432b09,
      command: _0x3d056c
    } = _0x440185,
    _0x4a10bf = _0x21c805["hCWPu"](_0x432b09, _0x21c805["Yqqkb"]) || _0x21c805["uyrIm"](_0x432b09, '') || _0x21c805["PvTfa"](_0x432b09, null) ? '' : _0x432b09,
    _0x2ef39f = '' + _0x4a10bf + _0x3d056c;
  await _0x21c805["UMufF"](_0x384e03, '⏳');
  try {
    const {
        data: _0x12b3ad
      } = await axios["get"](API_URL, {
        'timeout': TIMEOUT
      }),
      _0x1af39a = _0x12b3ad?.["result"]?.["data"]?.["items"];
    if (!_0x1af39a || _0x21c805["hCWPu"](_0x1af39a["length"], 0)) throw new Error(_0x21c805["lYOsX"]);
    const _0x53a7a8 = _0x1af39a["slice"](0, 5);
    let _0x27772c = "\u26BD *LATEST FOOTBALL NEWS*\n\n";
    return _0x53a7a8["forEach"]((_0x3c7d07, _0x525e46) => {
      let _0x25f1d0 = _0x3c7d07["summary"] || _0x21c805["DdmqH"];
      _0x21c805["WqhYc"](_0x25f1d0["length"], 120) && (_0x25f1d0 = _0x21c805["YqLgy"](_0x25f1d0["substring"](0, 117), _0x21c805["DIbJS"]));
      const _0x3799c0 = new Date(_0x21c805["UMufF"](parseInt, _0x3c7d07["createdAt"]))["toLocaleDateString"](_0x21c805["dxfjW"], {
          'day': _0x21c805["Mzuql"],
          'month': _0x21c805["ezKXx"],
          'year': _0x21c805["PhluW"]
        }),
        _0x335f54 = _0x3c7d07["stat"]?.["viewCount"] || 0;
      _0x27772c += '*' + _0x21c805["YqLgy"](_0x525e46, 1) + '.\x20' + _0x3c7d07["title"] + '*\x0a', _0x27772c += "\uD83D\uDCDD _" + _0x25f1d0 + '_\x0a', _0x27772c += "\uD83D\uDC41\uFE0F " + _0x335f54 + " views  |  \uD83D\uDCC5 " + _0x3799c0 + '\x0a\x0a';
    }), _0x27772c += "> _Powered by " + (_0x440185["config"]?.["botName"] || _0x21c805["FUMBv"]) + '_', await _0x21c805["bipps"](_0x384e03, '✅'), _0x21c805["NxpeP"](setTimeout, () => {
      _0x5e4cc9["sendMessage"](_0x2a344a, {
        'react': {
          'text': '',
          'key': _0x2d5bdc["key"]
        }
      })["catch"](() => {});
    }, 3000), _0x21c805["NWPUz"](_0x361e84, _0x27772c, {
      'quoted': _0x2d5bdc
    });
  } catch (_0x2653b1) {
    return console["error"](_0x21c805["ynfbU"], _0x2653b1["message"]), await _0x21c805["qjxuI"](_0x384e03, '❌'), _0x21c805["mlnaa"](_0x361e84, _0x21c805["ItBuw"]("\u274C Failed to fetch football news.\n\n", '_' + _0x2653b1["message"] + '_'));
  }
};
