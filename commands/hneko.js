const axios = require("axios");
module["exports"] = async _0x1a5f9d => {
  const _0x462f12 = {
      'Bgwqz': "https://api.princetechn.com/api/anime/hneko?apikey=prince",
      'SKMKs': function (_0x12a862, _0x435264) {
        return _0x12a862(_0x435264);
      },
      'crqRF': "\u23F3 *Fetching hneko content...*",
      'lqMtq': "Mozilla/5.0",
      'kxjES': "API returned an empty result.",
      'XHgTC': "arraybuffer",
      'URnRo': "image/*",
      'rkRMZ': "\uD83D\uDD25 *Hneko Content Generated*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'FraOl': "Hneko command error:",
      'XVEQQ': function (_0x37dc91, _0xa327d9) {
        return _0x37dc91 === _0xa327d9;
      },
      'Nzktg': function (_0x7ff3ef, _0x1678b7) {
        return _0x7ff3ef(_0x1678b7);
      },
      'swGcE': "\u274C Content not found at the source.",
      'rvvkg': function (_0xb43345, _0x17e97f) {
        return _0xb43345 === _0x17e97f;
      },
      'kcLqb': "ECONNABORTED",
      'AXFRL': function (_0x453a9e, _0x2ffbdd) {
        return _0x453a9e(_0x2ffbdd);
      },
      'TLgDi': "\u274C Connection timed out. Try again."
    },
    {
      reply: _0x5a0e00,
      sock: _0x67a48,
      jid: _0x41d59f,
      msg: _0x927427
    } = _0x1a5f9d,
    _0x558aa4 = _0x462f12["Bgwqz"];
  await _0x462f12["SKMKs"](_0x5a0e00, _0x462f12["crqRF"]);
  try {
    const _0x24262c = await axios["get"](_0x558aa4, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x462f12["lqMtq"]
        }
      }),
      _0x33206d = _0x24262c["data"]?.["result"];
    if (!_0x33206d) throw new Error(_0x462f12["kxjES"]);
    const _0x37fb87 = await axios["get"](_0x33206d, {
        'responseType': _0x462f12["XHgTC"],
        'timeout': 0x4e20,
        'headers': {
          'Accept': _0x462f12["URnRo"]
        }
      }),
      _0x4a9a9e = Buffer["from"](_0x37fb87["data"]);
    await _0x67a48["sendMessage"](_0x41d59f, {
      'image': _0x4a9a9e,
      'caption': _0x462f12["rkRMZ"]
    }, {
      'quoted': _0x927427
    });
  } catch (_0x57a450) {
    console["error"](_0x462f12["FraOl"], _0x57a450);
    if (_0x462f12["XVEQQ"](_0x57a450["response"]?.["status"], 404)) return _0x462f12["Nzktg"](_0x5a0e00, _0x462f12["swGcE"]);
    if (_0x462f12["rvvkg"](_0x57a450["code"], _0x462f12["kcLqb"])) return _0x462f12["AXFRL"](_0x5a0e00, _0x462f12["TLgDi"]);
    await _0x462f12["SKMKs"](_0x5a0e00, "\u274C *Failed to fetch:* " + _0x57a450["message"]);
  }
};
