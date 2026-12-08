const axios = require("axios"),
  GEMINI_API_KEY = "" + "" + (process.env["GEMINI_API_KEY"] || "") + "",
  GEMINI_URL = "" + "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + (process.env["GEMINI_API_KEY"] || "") + "";
module["exports"] = async _0x399680 => {
  const _0x4c3793 = {
      'gMXZR': function (_0x406a7a, _0x2ebf51) {
        return _0x406a7a(_0x2ebf51);
      },
      'tcgVp': function (_0x38b5c5, _0x38681f) {
        return _0x38b5c5 + _0x38681f;
      },
      'MXGJe': "\uD83C\uDF1F *Gemini*\n",
      'ivVpN': "_Usage: .gemini <your question>_\n",
      'xXbVh': "_Example: .gemini explain quantum physics_\n",
      'GwDSu': function (_0x783531, _0x580003) {
        return _0x783531 + _0x580003;
      },
      'aHvKk': function (_0x4acade, _0x2e3e3b) {
        return _0x4acade + _0x2e3e3b;
      },
      'uOPaR': "\uD83C\uDF1F Gemini Started\n",
      'WOdUg': "Status: Thinking \uD83E\uDDE0\n",
      'DipTI': "application/json",
      'uwcFM': "No response from Gemini \uD83D\uDE2D",
      'KYyVZ': function (_0x487c31, _0x59d0bc) {
        return _0x487c31 + _0x59d0bc;
      },
      'iEzTx': function (_0x10a51a, _0x616a02) {
        return _0x10a51a + _0x616a02;
      },
      'hrnQw': function (_0x5ecb35, _0x579dce) {
        return _0x5ecb35 + _0x579dce;
      },
      'xIrKa': "\u2753 *Query:* ",
      'ETXqL': "_Powered by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 \uD83D\uDD25_",
      'QGYOk': "[Gemini Error]",
      'SEAgP': function (_0x3cc237, _0x1a6743) {
        return _0x3cc237 + _0x1a6743;
      },
      'gJOvM': function (_0x486810, _0x1eb824) {
        return _0x486810 + _0x1eb824;
      },
      'tAFwJ': "\u274C Gemini Error\n",
      'JKtKc': "Something went wrong"
    },
    {
      sock: _0x2cb8b2,
      msg: _0x11cbf1,
      jid: _0x2ef90f,
      reply: _0x4e0e52,
      args: _0x2b3886
    } = _0x399680,
    _0x32ce7e = _0x2b3886["join"]('\x20')["trim"]();
  if (!_0x32ce7e) return _0x4c3793["gMXZR"](_0x4e0e52, _0x4c3793["tcgVp"](_0x4c3793["tcgVp"](_0x4c3793["tcgVp"](_0x4c3793["MXGJe"], _0x4c3793["ivVpN"]), _0x4c3793["xXbVh"]), ''));
  let _0x5b2769 = await _0x2cb8b2["sendMessage"](_0x2ef90f, {
    'text': _0x4c3793["tcgVp"](_0x4c3793["GwDSu"](_0x4c3793["aHvKk"]('\x0a', _0x4c3793["uOPaR"]), _0x4c3793["WOdUg"]), '')
  }, {
    'quoted': _0x11cbf1
  });
  try {
    const {
        data: _0x25b616
      } = await axios["post"](GEMINI_URL, {
        'contents': [{
          'parts': [{
            'text': _0x32ce7e
          }]
        }]
      }, {
        'headers': {
          'Content-Type': _0x4c3793["DipTI"]
        },
        'timeout': 0x3a98
      }),
      _0x241baf = _0x25b616["candidates"]?.[0]?.["content"]?.["parts"]?.[0]?.["text"] || _0x4c3793["uwcFM"];
    await _0x2cb8b2["sendMessage"](_0x2ef90f, {
      'text': _0x4c3793["KYyVZ"](_0x4c3793["tcgVp"](_0x4c3793["aHvKk"](_0x4c3793["aHvKk"](_0x4c3793["aHvKk"](_0x4c3793["GwDSu"](_0x4c3793["iEzTx"](_0x4c3793["hrnQw"]('\x0a', _0x4c3793["MXGJe"]), _0x4c3793["xIrKa"]), _0x32ce7e), '\x0a'), ''), _0x241baf["split"]('\x0a')["join"]('\x0a')), '\x0a'), _0x4c3793["ETXqL"]),
      'edit': _0x5b2769["key"]
    });
  } catch (_0xb824a1) {
    console["error"](_0x4c3793["QGYOk"], _0xb824a1["message"] || _0xb824a1), await _0x2cb8b2["sendMessage"](_0x2ef90f, {
      'text': _0x4c3793["SEAgP"](_0x4c3793["gJOvM"](_0x4c3793["gJOvM"](_0x4c3793["hrnQw"](_0x4c3793["hrnQw"]('\x0a', _0x4c3793["tAFwJ"]), ''), _0xb824a1["message"] || _0x4c3793["JKtKc"]), '\x0a'), ''),
      'edit': _0x5b2769["key"]
    });
  }
};
