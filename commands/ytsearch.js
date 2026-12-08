let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
module["exports"] = async _0x5d69eb => {
  const _0x4064ce = {
      'PrHhY': function (_0x136bdf, _0x568d4d) {
        return _0x136bdf + _0x568d4d;
      },
      'fIvXI': function (_0x334e3c, _0x387960) {
        return _0x334e3c + _0x387960;
      },
      'bkJdf': function (_0x2b6882, _0x15aa5e) {
        return _0x2b6882 + _0x15aa5e;
      },
      'uLWAn': function (_0x42e967, _0x507834) {
        return _0x42e967 + _0x507834;
      },
      'sqrjm': function (_0xaf7999, _0x4ec882) {
        return _0xaf7999 + _0x4ec882;
      },
      'NlhaN': function (_0x4f9d6f, _0x460f17) {
        return _0x4f9d6f(_0x460f17);
      },
      'eIOAd': function (_0x11e09c, _0x33cbf0) {
        return _0x11e09c + _0x33cbf0;
      },
      'zKgyB': function (_0x47c8e2, _0x554e5d) {
        return _0x47c8e2 + _0x554e5d;
      },
      'YbfbQ': function (_0x12c8f1, _0x46226e) {
        return _0x12c8f1(_0x46226e);
      },
      'HBTIX': function (_0x58db7a, _0xb0bfa0, _0x550547) {
        return _0x58db7a(_0xb0bfa0, _0x550547);
      },
      'uFDad': function (_0xf268f9, _0x13bc51) {
        return _0xf268f9(_0x13bc51);
      },
      'NYyRJ': "VANGUARD-MD/1.0",
      'JifuL': "[YTS API ERROR]",
      'vfBTz': function (_0x3023aa, _0x4571f1) {
        return _0x3023aa(_0x4571f1);
      },
      'GAYju': "[YTS FALLBACK ERROR]",
      'SCiAC': function (_0x11b646, _0x5b604d) {
        return _0x11b646(_0x5b604d);
      },
      'MvtkM': "\u274C No results found on YouTube. API might be down, try again later."
    },
    {
      reply: _0x1c5e55,
      args: _0x45fdcb
    } = _0x5d69eb,
    _0x470ebf = _0x45fdcb["join"]('\x20')["trim"]();
  if (!_0x470ebf) return _0x4064ce["NlhaN"](_0x1c5e55, _0x4064ce["eIOAd"](_0x4064ce["sqrjm"](_0x4064ce["sqrjm"](_0x4064ce["zKgyB"]("\uD83C\uDFA5 *YouTube Search*\n\n", "Usage: *.youtubesearch* <search term>\n\n"), "Example:\n"), "*. youtubesearch* shape of you\n"), "*. youtubesearch* latest afrobeats 2026"));
  await _0x4064ce["YbfbQ"](_0x1c5e55, "\uD83D\uDD0D Searching YouTube for: *" + _0x470ebf + "*...");
  let _0x4f3c66 = [];
  try {
    const _0x1cebbb = await _0x4064ce["HBTIX"](fetch, "https://api.nexray.eu.cc/search/youtube?q=" + _0x4064ce["uFDad"](encodeURIComponent, _0x470ebf), {
        'headers': {
          'User-Agent': _0x4064ce["NYyRJ"]
        }
      }),
      _0x5af6a2 = await _0x1cebbb["json"]();
    _0x5af6a2?.["status"] && Array["isArray"](_0x5af6a2["result"]) && _0x5af6a2["result"]["length"] && (_0x4f3c66 = _0x5af6a2["result"]["slice"](0, 6)["map"](_0x49c078 => ({
      'title': _0x49c078["title"],
      'author': {
        'name': _0x49c078["channel"] || "Unknown"
      },
      'timestamp': _0x49c078["duration"] || '—',
      'views': _0x49c078["views"] || '—',
      'url': _0x49c078["url"] || "https://www.youtube.com/watch?v=" + _0x49c078['id']
    })));
  } catch (_0x2fa855) {
    console["error"](_0x4064ce["JifuL"], _0x2fa855["message"]);
  }
  if (!_0x4f3c66["length"] && yts) try {
    const _0x274c1f = await _0x4064ce["vfBTz"](yts, _0x470ebf);
    _0x274c1f["videos"]?.["length"] && (_0x4f3c66 = _0x274c1f["videos"]["slice"](0, 6)["map"](_0x1e8263 => ({
      'title': _0x1e8263["title"],
      'author': {
        'name': _0x1e8263["author"]?.["name"] || "Unknown"
      },
      'timestamp': _0x1e8263["timestamp"] || '—',
      'views': typeof _0x1e8263["views"] === "number" ? _0x1e8263["views"]["toLocaleString"]() : _0x1e8263["views"] || '—',
      'url': _0x1e8263["url"]
    })));
  } catch (_0x149898) {
    console["error"](_0x4064ce["GAYju"], _0x149898["message"]);
  }
  if (!_0x4f3c66["length"]) return _0x4064ce["SCiAC"](_0x1c5e55, _0x4064ce["MvtkM"]);
  let _0x24fd28 = _0x4064ce["sqrjm"]("\uD83D\uDCFD\uFE0F *YouTube Search Results*\n", "\uD83D\uDD0E Query: *" + _0x470ebf + "*\n\n");
  _0x4f3c66["forEach"]((_0x10ab6e, _0x337b2e) => {
    _0x24fd28 += _0x4064ce["PrHhY"](_0x4064ce["fIvXI"](_0x4064ce["bkJdf"](_0x4064ce["uLWAn"]('*' + _0x4064ce["sqrjm"](_0x337b2e, 1) + ".* " + _0x10ab6e["title"] + '\x0a', "\uD83D\uDCFD\uFE0F *Channel:* " + _0x10ab6e["author"]["name"] + '\x0a'), "\uD83D\uDD70\uFE0F *Duration:* " + _0x10ab6e["timestamp"] + '\x0a'), "\uD83D\uDC40 *Views:* " + _0x10ab6e["views"] + '\x0a'), "\uD83D\uDD17 *Link:* " + _0x10ab6e["url"] + '\x0a\x0a');
  }), _0x24fd28 += _0x4064ce["sqrjm"]("_Powered by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_\n", "Use prefix video + link to dl \uD83D\uDD25"), await _0x4064ce["YbfbQ"](_0x1c5e55, _0x24fd28);
};
