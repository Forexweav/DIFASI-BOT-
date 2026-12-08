const axios = require("axios"),
  PAIR_SITE = "https://vanguardmdpair.onrender.com",
  POLL_INTERVAL = 3000,
  POLL_TIMEOUT = 120000,
  FAQ_URL = "https://faq.whatsapp.com/1317564962315842/?helpref=uf_share";
module["exports"] = async _0x5794b4 => {
  const _0x5b7c6c = {
      'lpJJh': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'RPrrw': function (_0x4fcefe, _0x44ae99) {
        return _0x4fcefe < _0x44ae99;
      },
      'BkSLu': function (_0x243911, _0x15b4e7) {
        return _0x243911(_0x15b4e7);
      },
      'cNbkE': "Failed to start pairing session",
      'JxvRQ': function (_0xceb25, _0x2210ad) {
        return _0xceb25 - _0x2210ad;
      },
      'uHrkj': "Timed out waiting for pairing code",
      'OnnaY': function (_0x370982, _0x116f70) {
        return _0x370982 + _0x116f70;
      },
      'TugcX': function (_0x3b2868, _0x15ab07) {
        return _0x3b2868 + _0x15ab07;
      },
      'OUJuR': function (_0x3e6fa3, _0x18030e) {
        return _0x3e6fa3 + _0x18030e;
      },
      'spJwj': "\uD83D\uDCCB Copy Code",
      'qbrpI': "\u2753 WhatsApp FAQ",
      'KOCaL': "pair error:",
      'ylHCo': "Pairing failed. Please try again."
    },
    {
      sock: _0x5aed08,
      msg: _0x206f67,
      jid: _0x251b1a,
      args: _0x40f9fb,
      prefix: _0x216b46,
      reply: _0x353088,
      botName: _0x3f85e8,
      config: _0xaacc12
    } = _0x5794b4,
    _0x2b9b52 = _0x3f85e8 || _0xaacc12 && _0xaacc12["botName"] || _0x5b7c6c["lpJJh"],
    _0xa5c4c4 = (_0x40f9fb[0] || '')["replace"](/[^0-9]/g, '');
  if (!_0xa5c4c4 || _0x5b7c6c["RPrrw"](_0xa5c4c4["length"], 9)) return _0x5b7c6c["BkSLu"](_0x353088, "\u274C Please provide a phone number to pair, e.g. `" + _0x216b46 + "pair 254712345678`");
  const _0x2295b3 = await _0x5aed08["sendMessage"](_0x251b1a, {
      'text': "\u23F3 Requesting pair code for +" + _0xa5c4c4 + "..."
    }, {
      'quoted': _0x206f67
    }),
    _0x5ae6ac = _0x2295b3["key"];
  try {
    const {
      data: _0x54222d
    } = await axios["post"]("https://vanguardmdpair.onrender.com/generate", {
      'phone': _0xa5c4c4
    }, {
      'timeout': 0x2710
    });
    if (!_0x54222d["success"]) throw new Error(_0x5b7c6c["cNbkE"]);
    const _0x390013 = _0x54222d["sessionId"];
    let _0x28ff5e = null;
    const _0x178cb7 = Date["now"]();
    while (!_0x28ff5e && _0x5b7c6c["RPrrw"](_0x5b7c6c["JxvRQ"](Date["now"](), _0x178cb7), POLL_TIMEOUT)) {
      await new Promise(_0x229136 => setTimeout(_0x229136, POLL_INTERVAL));
      try {
        const {
          data: _0x329d6a
        } = await axios["get"]("https://vanguardmdpair.onrender.com/getcode/" + _0x390013, {
          'timeout': 0x1f40
        });
        if (_0x329d6a?.["code"]) {
          _0x28ff5e = _0x329d6a["code"];
          break;
        }
      } catch (_0x2ad6f0) {}
    }
    if (!_0x28ff5e) throw new Error(_0x5b7c6c["uHrkj"]);
    await _0x5aed08["sendMessage"](_0x251b1a, {
      'text': _0x5b7c6c["OnnaY"](_0x5b7c6c["TugcX"](_0x5b7c6c["OUJuR"](_0x5b7c6c["TugcX"](_0x5b7c6c["OUJuR"](_0x5b7c6c["OnnaY"]("\uD83D\uDD11 Pair Code For +" + _0xa5c4c4 + " = " + _0x28ff5e + '\x0a\x0a', "\uD83D\uDCF2 How To Link\n"), "1. Open WhatsApp Settings\n"), "2. Tap Linked Devices\n"), "3. Tap \"Link with phone number\"\n"), "4. Enter the pairing code\n"), "\u26A0\uFE0F Code expires soon."),
      'footer': _0x2b9b52 + " | Pairing",
      'nativeFlow': [{
        'text': _0x5b7c6c["spJwj"],
        'copy': _0x28ff5e
      }, {
        'text': _0x5b7c6c["qbrpI"],
        'url': FAQ_URL,
        'useWebview': !![]
      }]
    }, {
      'quoted': _0x206f67
    });
    try {
      await _0x5aed08["sendMessage"](_0x251b1a, {
        'text': '',
        'edit': _0x5ae6ac
      });
    } catch (_0x548dd4) {}
  } catch (_0x2d77aa) {
    console["error"](_0x5b7c6c["KOCaL"], _0x2d77aa["message"]);
    try {
      await _0x5aed08["sendMessage"](_0x251b1a, {
        'text': '❌\x20' + (_0x2d77aa["message"] || _0x5b7c6c["ylHCo"]),
        'edit': _0x5ae6ac
      });
    } catch (_0xca2c6) {}
  }
};
