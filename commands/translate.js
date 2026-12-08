const axios = require("axios");
module["exports"] = async _0x11487f => {
  const _0xb0774c = {
      'LIOfr': function (_0x1951e4, _0x50a871) {
        return _0x1951e4 < _0x50a871;
      },
      'WdWIB': function (_0x3bdbd3, _0x44ca30) {
        return _0x3bdbd3(_0x44ca30);
      },
      'ZmzvE': function (_0x1f080a, _0x3e2350) {
        return _0x1f080a + _0x3e2350;
      },
      'YQZFh': function (_0x1abbe2, _0xfa8401) {
        return _0x1abbe2 + _0xfa8401;
      },
      'OTgxO': function (_0x568f36, _0x5413b4) {
        return _0x568f36 + _0x5413b4;
      },
      'DSDlx': function (_0x27f9be, _0x8f187a) {
        return _0x27f9be + _0x8f187a;
      },
      'WHmQb': function (_0x3af39b, _0x12b11f) {
        return _0x3af39b || _0x12b11f;
      },
      'kaSPK': function (_0x561786, _0x1b3cb0) {
        return _0x561786(_0x1b3cb0);
      },
      'aSOBK': "\u274C *Error:* Provide text and a valid language code (e.g., en, fr, es).",
      'cadCz': "\u23F3 *Translating...*",
      'xqwRC': function (_0x62a309, _0x364f8e) {
        return _0x62a309(_0x364f8e);
      },
      'nURcm': function (_0x340865, _0x191841) {
        return _0x340865(_0x191841);
      },
      'udDSh': "All translation engines failed.",
      'bDlvR': function (_0x3fc2f7, _0x29de32) {
        return _0x3fc2f7 + _0x29de32;
      },
      'zCiYv': function (_0x2180f1, _0x20ad40) {
        return _0x2180f1 + _0x20ad40;
      },
      'GyFwg': "Translation error:"
    },
    {
      reply: _0x35a693,
      args: _0x3ca864,
      quoted: _0x12df98,
      prefix: _0x270874,
      command: _0x4e5380
    } = _0x11487f;
  let _0x58073c = '',
    _0x4fac2d = '';
  if (_0x12df98) _0x58073c = _0x12df98["message"]?.["conversation"] || _0x12df98["message"]?.["extendedTextMessage"]?.["text"] || _0x12df98["message"]?.["imageMessage"]?.["caption"] || '', _0x4fac2d = _0x3ca864[0]?.["toLowerCase"]();else {
    if (_0xb0774c["LIOfr"](_0x3ca864["length"], 2)) return _0xb0774c["WdWIB"](_0x35a693, _0xb0774c["ZmzvE"](_0xb0774c["YQZFh"](_0xb0774c["YQZFh"](_0xb0774c["OTgxO"](_0xb0774c["DSDlx"](_0xb0774c["YQZFh"](_0xb0774c["OTgxO"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83C\uDF10 *VANGUARD TRANSLATOR*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "*Usage:*\n"), "1. Reply to text: `" + _0x270874 + _0x4e5380 + " <lang>`\n"), "2. Direct text: `" + _0x270874 + _0x4e5380 + " <text> <lang>`\n\n"), "*Example:* `" + _0x270874 + _0x4e5380 + " hello es`\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"));
    _0x4fac2d = _0x3ca864["pop"]()["toLowerCase"](), _0x58073c = _0x3ca864["join"]('\x20');
  }
  if (_0xb0774c["WHmQb"](!_0x58073c, !_0x4fac2d)) return _0xb0774c["kaSPK"](_0x35a693, _0xb0774c["aSOBK"]);
  await _0xb0774c["kaSPK"](_0x35a693, _0xb0774c["cadCz"]);
  let _0x18c299 = null;
  try {
    const _0x41380e = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=&dt=t&q=" + _0xb0774c["xqwRC"](encodeURIComponent, _0x58073c),
      _0x1cef00 = await axios["get"](_0x41380e);
    _0x1cef00["data"]?.[0]?.[0]?.[0] && (_0x18c299 = _0x1cef00["data"][0][0][0]);
    if (!_0x18c299) {
      const _0x471439 = "https://api.mymemory.translated.net/get?q=" + _0xb0774c["nURcm"](encodeURIComponent, _0x58073c) + "&langpair=auto|" + _0x4fac2d,
        _0x512306 = await axios["get"](_0x471439);
      _0x512306["data"]?.["responseData"]?.["translatedText"] && (_0x18c299 = _0x512306["data"]["responseData"]["translatedText"]);
    }
    if (!_0x18c299) {
      const _0x5926c7 = "https://api.dreaded.site/api/translate?text=" + _0xb0774c["xqwRC"](encodeURIComponent, _0x58073c) + "&lang=" + _0x4fac2d,
        _0x1d2d60 = await axios["get"](_0x5926c7);
      _0x1d2d60["data"]?.["translated"] && (_0x18c299 = _0x1d2d60["data"]["translated"]);
    }
    if (!_0x18c299) throw new Error(_0xb0774c["udDSh"]);
    const _0x30fdcc = _0xb0774c["bDlvR"](_0xb0774c["OTgxO"](_0xb0774c["DSDlx"](_0xb0774c["zCiYv"](_0xb0774c["bDlvR"](_0xb0774c["zCiYv"](_0xb0774c["OTgxO"](_0xb0774c["YQZFh"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83C\uDF10 *VANGUARD TRANSLATION*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 \uD83C\uDFAF *To:* " + _0x4fac2d["toUpperCase"]() + '\x0a'), '┃\x0a'), "\u2503 \uD83D\uDCDD *Result:*\n"), '┃\x20' + _0x18c299 + '\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "> _Powered by Vanguard Multi-Engine_");
    await _0xb0774c["nURcm"](_0x35a693, _0x30fdcc);
  } catch (_0x2f8fbf) {
    console["error"](_0xb0774c["GyFwg"], _0x2f8fbf), await _0xb0774c["kaSPK"](_0x35a693, "\u274C *Translation Failed:* " + _0x2f8fbf["message"]);
  }
};
