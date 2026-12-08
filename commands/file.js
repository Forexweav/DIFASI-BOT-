const axios = require("axios");
module["exports"] = async _0x33014c => {
  const _0x3e089a = {
      'iTsyu': "https://github.com/Forexweav/DIFASI-BOT-/archive/refs/heads/main.zip",
      'GWszs': function (_0x50d01b, _0x598a0e) {
        return _0x50d01b(_0x598a0e);
      },
      'nOxHe': "*\uD83D\uDCE6 Delivering Package..*",
      'bqimV': "arraybuffer",
      'FqCOp': "VanguardBot/2.0",
      'tbZrY': function (_0x4b3909, _0x3bac1e) {
        return _0x4b3909 * _0x3bac1e;
      },
      'YQCzm': function (_0xb84344, _0x5c810d) {
        return _0xb84344 / _0x5c810d;
      },
      'aExkg': function (_0x7ab38, _0x35b157) {
        return _0x7ab38 / _0x35b157;
      },
      'lilhA': "application/zip",
      'LECvh': "File cmd error:",
      'HiPyy': function (_0x4d6ce2, _0x1552ac) {
        return _0x4d6ce2(_0x1552ac);
      },
      'oFxZW': function (_0x2ff8ae, _0x48add7) {
        return _0x2ff8ae + _0x48add7;
      },
      'ekOZM': function (_0x42d344, _0x5b5763) {
        return _0x42d344 + _0x5b5763;
      },
      'CIxJk': function (_0x18e2a7, _0x32fac6) {
        return _0x18e2a7 + _0x32fac6;
      },
      'VhMnd': function (_0x5bb5e1, _0x426989) {
        return _0x5bb5e1 + _0x426989;
      },
      'qrGag': function (_0x4e7416, _0x4fa585) {
        return _0x4e7416 + _0x4fa585;
      }
    },
    {
      sock: _0x3a10b6,
      msg: _0x29e268,
      jid: _0x107aa2,
      reply: _0x5b4161
    } = _0x33014c,
    _0x3ed71d = _0x3e089a["iTsyu"];
  try {
    await _0x3e089a["GWszs"](_0x5b4161, _0x3e089a["nOxHe"]);
    const {
        data: _0x3ff9df,
        headers: _0x414d00
      } = await axios["get"](_0x3ed71d, {
        'responseType': _0x3e089a["bqimV"],
        'headers': {
          'User-Agent': _0x3e089a["FqCOp"]
        },
        'timeout': 0xea60,
        'maxContentLength': _0x3e089a["tbZrY"](_0x3e089a["tbZrY"](100, 1024), 1024)
      }),
      _0x34f8aa = Buffer["from"](_0x3ff9df),
      _0x79075f = _0x3e089a["YQCzm"](_0x3e089a["aExkg"](_0x34f8aa["length"], 1024), 1024)["toFixed"](2);
    await _0x3a10b6["sendMessage"](_0x107aa2, {
      'document': _0x34f8aa,
      'mimetype': _0x3e089a["lilhA"],
      'fileName': "vanguardmd-main.zip",
      'caption': "*\uD83E\uDD16 \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 LATEST*\n\n*Size:* " + _0x79075f + " MB\n*Source:* github.com/YOUR_NAME/vanguardmd\n\n> _Latest commit build_"
    }, {
      'quoted': _0x29e268
    });
  } catch (_0x19b08e) {
    console["error"](_0x3e089a["LECvh"], _0x19b08e["message"]), await _0x3e089a["HiPyy"](_0x5b4161, _0x3e089a["oFxZW"](_0x3e089a["ekOZM"](_0x3e089a["CIxJk"](_0x3e089a["VhMnd"](_0x3e089a["CIxJk"](_0x3e089a["VhMnd"](_0x3e089a["qrGag"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDCE6 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 FILE*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 _Direct download failed (file too large for WhatsApp)_\n"), "\u2503 _Get it here:_\n"), "\u2503 \uD83D\uDD17 " + _0x3ed71d + '\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"));
  }
};
