const axios = require("axios");
module["exports"] = async _0x4b4a63 => {
  const _0x5c8d1f = {
      'ItXWU': "https://github.com/Forexweav/DIFASI-BOT-/archive/refs/heads/main.zip",
      'aYpwJ': function (_0x374a6b, _0x2b97d0) {
        return _0x374a6b(_0x2b97d0);
      },
      'vkZqP': "*\uD83D\uDCE6 Delivering Package..*",
      'mogPl': "arraybuffer",
      'OnUOe': "VanguardBot/2.0",
      'ARYVs': function (_0x118c10, _0x2e193d) {
        return _0x118c10 * _0x2e193d;
      },
      'PLhLW': function (_0x22e917, _0x5a34ef) {
        return _0x22e917 / _0x5a34ef;
      },
      'klWiR': "application/zip",
      'cUzjx': "File cmd error:",
      'Bhynm': function (_0x3da755, _0x1d96bb) {
        return _0x3da755(_0x1d96bb);
      },
      'TvNVC': function (_0x5417d0, _0x6ce251) {
        return _0x5417d0 + _0x6ce251;
      },
      'FnUkN': function (_0x200647, _0x566c2a) {
        return _0x200647 + _0x566c2a;
      },
      'SbhOa': function (_0x26a366, _0x3ec09c) {
        return _0x26a366 + _0x3ec09c;
      },
      'ddqGz': function (_0x4ec809, _0x28931e) {
        return _0x4ec809 + _0x28931e;
      }
    },
    {
      sock: _0x37bd7c,
      msg: _0x24afd0,
      jid: _0x4beaaa,
      reply: _0x3fe5e3
    } = _0x4b4a63,
    _0x51854f = _0x5c8d1f["ItXWU"];
  try {
    await _0x5c8d1f["aYpwJ"](_0x3fe5e3, _0x5c8d1f["vkZqP"]);
    const {
        data: _0x31b4f9,
        headers: _0x4ed1bf
      } = await axios["get"](_0x51854f, {
        'responseType': _0x5c8d1f["mogPl"],
        'headers': {
          'User-Agent': _0x5c8d1f["OnUOe"]
        },
        'timeout': 0xea60,
        'maxContentLength': _0x5c8d1f["ARYVs"](_0x5c8d1f["ARYVs"](100, 1024), 1024)
      }),
      _0x2a415d = Buffer["from"](_0x31b4f9),
      _0x496b23 = _0x5c8d1f["PLhLW"](_0x5c8d1f["PLhLW"](_0x2a415d["length"], 1024), 1024)["toFixed"](2);
    await _0x37bd7c["sendMessage"](_0x4beaaa, {
      'document': _0x2a415d,
      'mimetype': _0x5c8d1f["klWiR"],
      'fileName': "vanguardmd-main.zip",
      'caption': "*\uD83E\uDD16 \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 LATEST*\n\n*Size:* " + _0x496b23 + " MB\n*Source:* github.com/YOUR_NAME/vanguardmd\n\n> _Latest commit build_"
    }, {
      'quoted': _0x24afd0
    });
  } catch (_0x7c8416) {
    console["error"](_0x5c8d1f["cUzjx"], _0x7c8416["message"]), await _0x5c8d1f["Bhynm"](_0x3fe5e3, _0x5c8d1f["TvNVC"](_0x5c8d1f["FnUkN"](_0x5c8d1f["SbhOa"](_0x5c8d1f["FnUkN"](_0x5c8d1f["TvNVC"](_0x5c8d1f["TvNVC"](_0x5c8d1f["ddqGz"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDCE6 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 FILE*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 _Direct download failed (file too large for WhatsApp)_\n"), "\u2503 _Get it here:_\n"), "\u2503 \uD83D\uDD17 " + _0x51854f + '\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"));
  }
};
