const axios = require("axios"),
  PAIR_SITE = "https://vanguardmdpair.onrender.com",
  POLL_INTERVAL = 4000,
  POLL_TIMEOUT = 180000,
  FAQ_URL = "https://faq.whatsapp.com/1317564962315842/?helpref=uf_share";
module["exports"] = async _0x57b4df => {
  const _0x2775cb = {
      'JIPeF': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'PCQYA': function (_0x2369f4, _0x2c5f9c) {
        return _0x2369f4 < _0x2c5f9c;
      },
      'KTrQy': function (_0x564518, _0x555729) {
        return _0x564518(_0x555729);
      },
      'YhJDj': "Failed to start MAX session",
      'SqPnB': "Cannot reach pairing site.",
      'vyAAw': function (_0x205458, _0x523e22) {
        return _0x205458 < _0x523e22;
      },
      'xOtiL': function (_0x5bc062, _0x6b8aa5) {
        return _0x5bc062 - _0x6b8aa5;
      },
      'jupCW': function (_0x793c12, _0x28d913) {
        return _0x793c12 === _0x28d913;
      },
      'tqmxT': "already_paired",
      'RmqyC': function (_0x42db0d, _0x319476) {
        return _0x42db0d + _0x319476;
      },
      'hLopE': function (_0x152bf1, _0x985e64) {
        return _0x152bf1 + _0x985e64;
      },
      'GOEJL': function (_0x5b6dc1, _0x36dc21) {
        return _0x5b6dc1 + _0x36dc21;
      },
      'WlkfA': function (_0x249fb0, _0x56f797) {
        return _0x249fb0 + _0x56f797;
      },
      'quEMg': function (_0x47e5db, _0x170949) {
        return _0x47e5db + _0x170949;
      },
      'hKopE': function (_0x2741b1, _0xb42cf7) {
        return _0x2741b1 + _0xb42cf7;
      },
      'LWItA': "\uD83D\uDCCB Copy Code",
      'LJQJK': "\u2753 WhatsApp FAQ",
      'CyYJJ': "\u23F3 Waiting for you to complete pairing on your phone...",
      'LMDwZ': function (_0x570453, _0x977a43) {
        return _0x570453 < _0x977a43;
      },
      'KoNcZ': "base64",
      'zRiKN': "\u274C Credentials not received within time limit.",
      'ajlAN': "application/json",
      'PFfvQ': "creds.json",
      'XgrVW': "\u2705 Paired successfully, Keep Secure \uD83D\uDD10"
    },
    {
      sock: _0x1fb768,
      msg: _0x1af256,
      jid: _0x78e1b8,
      args: _0x595be8,
      prefix: _0x39478d,
      reply: _0x114ad9,
      botName: _0x3c61ad,
      config: _0x28bc67
    } = _0x57b4df,
    _0x2a1f8d = _0x3c61ad || _0x28bc67 && _0x28bc67["botName"] || _0x2775cb["JIPeF"],
    _0x1a2c22 = (_0x595be8[0] || '')["replace"](/[^0-9]/g, '');
  if (!_0x1a2c22 || _0x2775cb["PCQYA"](_0x1a2c22["length"], 9)) return _0x2775cb["KTrQy"](_0x114ad9, "\u274C Please provide a phone number, e.g. `" + _0x39478d + "pair2 254712345678`");
  const _0x383870 = await _0x1fb768["sendMessage"](_0x78e1b8, {
      'text': "\u23F3 pair2: requesting code for +" + _0x1a2c22 + "..."
    }, {
      'quoted': _0x1af256
    }),
    _0x2562e6 = _0x383870["key"];
  let _0x43e5a2;
  try {
    const {
      data: _0x5d795f
    } = await axios["post"]("https://vanguardmdpair.onrender.com/generate-max", {
      'phone': _0x1a2c22
    }, {
      'timeout': 0x2710
    });
    if (!_0x5d795f["success"]) throw new Error(_0x2775cb["YhJDj"]);
    _0x43e5a2 = _0x5d795f["sessionId"];
  } catch (_0x3ab5c3) {
    await _0x1fb768["sendMessage"](_0x78e1b8, {
      'text': '❌\x20' + (_0x3ab5c3["message"] || _0x2775cb["SqPnB"]),
      'edit': _0x2562e6
    });
    return;
  }
  let _0xc3267e = null;
  const _0x1a3799 = Date["now"]();
  while (!_0xc3267e && _0x2775cb["vyAAw"](_0x2775cb["xOtiL"](Date["now"](), _0x1a3799), POLL_TIMEOUT)) {
    await new Promise(_0x476f1e => setTimeout(_0x476f1e, POLL_INTERVAL));
    try {
      const {
        data: _0x368180
      } = await axios["get"]("https://vanguardmdpair.onrender.com/getcode/" + _0x43e5a2, {
        'timeout': 0x1f40
      });
      if (_0x368180?.["code"]) {
        _0xc3267e = _0x368180["code"];
        break;
      }
      if (_0x2775cb["jupCW"](_0x368180?.["status"], _0x2775cb["tqmxT"])) break;
    } catch (_0x117c99) {}
  }
  if (_0xc3267e) {
    await _0x1fb768["sendMessage"](_0x78e1b8, {
      'text': _0x2775cb["RmqyC"](_0x2775cb["hLopE"](_0x2775cb["GOEJL"](_0x2775cb["WlkfA"](_0x2775cb["quEMg"](_0x2775cb["hKopE"]("\u2705 Pair Code For +" + _0x1a2c22 + " = " + _0xc3267e + '\x0a\x0a', "\uD83D\uDCF2 How To Link\n"), "1. Open WhatsApp Settings\n"), "2. Tap Linked Devices\n"), "3. Tap \"Link with phone number\"\n"), "4. Enter the pairing code\n"), "\u26A0\uFE0F Code expires soon."),
      'footer': _0x2a1f8d + " | Pairing",
      'nativeFlow': [{
        'text': _0x2775cb["LWItA"],
        'copy': _0xc3267e
      }, {
        'text': _0x2775cb["LJQJK"],
        'url': FAQ_URL,
        'useWebview': !![]
      }]
    }, {
      'quoted': _0x1af256
    });
    try {
      await _0x1fb768["sendMessage"](_0x78e1b8, {
        'text': '',
        'edit': _0x2562e6
      });
    } catch (_0x2813fe) {}
  } else await _0x1fb768["sendMessage"](_0x78e1b8, {
    'text': _0x2775cb["CyYJJ"],
    'edit': _0x2562e6
  });
  let _0x223cdf = null;
  const _0xc76f45 = Date["now"]();
  while (!_0x223cdf && _0x2775cb["LMDwZ"](_0x2775cb["xOtiL"](Date["now"](), _0xc76f45), POLL_TIMEOUT)) {
    await new Promise(_0x460e5c => setTimeout(_0x460e5c, POLL_INTERVAL));
    try {
      const {
        data: _0x436251
      } = await axios["get"]("https://vanguardmdpair.onrender.com/getcreds/" + _0x43e5a2, {
        'timeout': 0x1f40
      });
      if (_0x436251?.["success"] && _0x436251["creds"]) {
        _0x223cdf = Buffer["from"](_0x436251["creds"], _0x2775cb["KoNcZ"]);
        break;
      }
    } catch (_0x1ca331) {}
  }
  if (!_0x223cdf) {
    await _0x1fb768["sendMessage"](_0x78e1b8, {
      'text': _0x2775cb["zRiKN"]
    });
    return;
  }
  await _0x1fb768["sendMessage"](_0x78e1b8, {
    'document': _0x223cdf,
    'mimetype': _0x2775cb["ajlAN"],
    'fileName': _0x2775cb["PFfvQ"],
    'caption': _0x2775cb["XgrVW"]
  });
};
