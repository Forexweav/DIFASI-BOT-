let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
module["exports"] = async _0x178885 => {
  const _0x13386f = {
      'pWuKU': function (_0x4a896f, _0x584ede) {
        return _0x4a896f + _0x584ede;
      },
      'tSvIT': function (_0x5d270f, _0x39d7fe) {
        return _0x5d270f + _0x39d7fe;
      },
      'rairP': function (_0x2c42cb, _0x170f86) {
        return _0x2c42cb + _0x170f86;
      },
      'XYxuv': function (_0x454f08, _0x253eee) {
        return _0x454f08 + _0x253eee;
      },
      'IWgjZ': function (_0x556280, _0x19f86e) {
        return _0x556280(_0x19f86e);
      },
      'BfckE': function (_0xf8e794, _0xfeaf5c) {
        return _0xf8e794 + _0xfeaf5c;
      },
      'yZDDn': function (_0x401f67, _0x561d6e) {
        return _0x401f67 + _0x561d6e;
      },
      'oiMWj': function (_0x4db22a, _0x1e4452) {
        return _0x4db22a + _0x1e4452;
      },
      'GpHRf': function (_0x2ed78d, _0x53036d, _0x1bff79) {
        return _0x2ed78d(_0x53036d, _0x1bff79);
      },
      'Anrby': function (_0x440f47, _0x23aa96) {
        return _0x440f47(_0x23aa96);
      },
      'VTRXS': "VANGUARD-MD/1.0",
      'fPPZr': "[YTS API ERROR]",
      'VlDAB': function (_0x59421e, _0xbd7ae7) {
        return _0x59421e(_0xbd7ae7);
      },
      'AFtSm': "[YTS FALLBACK ERROR]",
      'iYAby': "\u274C No results found on YouTube. API might be down, try again later.",
      'HWTqH': function (_0x4f4b5e, _0x427cad) {
        return _0x4f4b5e + _0x427cad;
      }
    },
    {
      reply: _0xf87909,
      args: _0x2ed61c
    } = _0x178885,
    _0x697f47 = _0x2ed61c["join"]('\x20')["trim"]();
  if (!_0x697f47) return _0x13386f["IWgjZ"](_0xf87909, _0x13386f["BfckE"](_0x13386f["yZDDn"](_0x13386f["rairP"](_0x13386f["oiMWj"]("\uD83C\uDFA5 *YouTube Search*\n\n", "Usage: *.yts* <search term>\n\n"), "Example:\n"), "*.yts* shape of you\n"), "*.yts* latest afrobeats 2026"));
  await _0x13386f["IWgjZ"](_0xf87909, "\uD83D\uDD0D Searching YouTube for: *" + _0x697f47 + "*...");
  let _0x3bf528 = [];
  try {
    const _0x1bd6ab = await _0x13386f["GpHRf"](fetch, "https://api.nexray.eu.cc/search/youtube?q=" + _0x13386f["Anrby"](encodeURIComponent, _0x697f47), {
        'headers': {
          'User-Agent': _0x13386f["VTRXS"]
        }
      }),
      _0x1ca1de = await _0x1bd6ab["json"]();
    _0x1ca1de?.["status"] && Array["isArray"](_0x1ca1de["result"]) && _0x1ca1de["result"]["length"] && (_0x3bf528 = _0x1ca1de["result"]["slice"](0, 6)["map"](_0x52bd57 => ({
      'title': _0x52bd57["title"],
      'author': {
        'name': _0x52bd57["channel"] || "Unknown"
      },
      'timestamp': _0x52bd57["duration"] || '—',
      'views': _0x52bd57["views"] || '—',
      'url': _0x52bd57["url"] || "https://www.youtube.com/watch?v=" + _0x52bd57['id']
    })));
  } catch (_0x1390f1) {
    console["error"](_0x13386f["fPPZr"], _0x1390f1["message"]);
  }
  if (!_0x3bf528["length"] && yts) try {
    const _0x590b89 = await _0x13386f["VlDAB"](yts, _0x697f47);
    _0x590b89["videos"]?.["length"] && (_0x3bf528 = _0x590b89["videos"]["slice"](0, 6)["map"](_0x18cd98 => ({
      'title': _0x18cd98["title"],
      'author': {
        'name': _0x18cd98["author"]?.["name"] || "Unknown"
      },
      'timestamp': _0x18cd98["timestamp"] || '—',
      'views': typeof _0x18cd98["views"] === "number" ? _0x18cd98["views"]["toLocaleString"]() : _0x18cd98["views"] || '—',
      'url': _0x18cd98["url"]
    })));
  } catch (_0x449041) {
    console["error"](_0x13386f["AFtSm"], _0x449041["message"]);
  }
  if (!_0x3bf528["length"]) return _0x13386f["Anrby"](_0xf87909, _0x13386f["iYAby"]);
  let _0x57aa09 = _0x13386f["yZDDn"]("\uD83D\uDCFD\uFE0F *YouTube Search Results*\n", "\uD83D\uDD0E Query: *" + _0x697f47 + "*\n\n");
  _0x3bf528["forEach"]((_0x41e2dd, _0x22648d) => {
    _0x57aa09 += _0x13386f["pWuKU"](_0x13386f["tSvIT"](_0x13386f["rairP"](_0x13386f["tSvIT"]('*' + _0x13386f["XYxuv"](_0x22648d, 1) + ".* " + _0x41e2dd["title"] + '\x0a', "\uD83D\uDCFD\uFE0F *Channel:* " + _0x41e2dd["author"]["name"] + '\x0a'), "\uD83D\uDD70\uFE0F *Duration:* " + _0x41e2dd["timestamp"] + '\x0a'), "\uD83D\uDC40 *Views:* " + _0x41e2dd["views"] + '\x0a'), "\uD83D\uDD17 *Link:* " + _0x41e2dd["url"] + '\x0a\x0a');
  }), _0x57aa09 += _0x13386f["HWTqH"]("_Powered by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_\n", "Use prefix video + link to dl \uD83D\uDD25"), await _0x13386f["VlDAB"](_0xf87909, _0x57aa09);
};
