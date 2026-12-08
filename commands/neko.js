const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x594666 => {
  const _0x3ac7e6 = {
      'GmvfJ': "https://api.princetechn.com/api/anime/neko?apikey=prince",
      'ttjRx': "temp",
      'cuuAQ': function (_0x474e63, _0x1890cc) {
        return _0x474e63(_0x1890cc);
      },
      'RyqJa': "\u23F3 *Fetching neko content...*",
      'HGwvH': "Mozilla/5.0",
      'gHpMA': "API returned an empty result.",
      'PhKmn': "arraybuffer",
      'EKMNx': "\u2728 *Neko Anime Art*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'ehSxu': "neko command error:",
      'qRCRm': function (_0x5c48ce, _0x4c1b09) {
        return _0x5c48ce === _0x4c1b09;
      },
      'YLzeS': "ECONNABORTED",
      'TQLww': function (_0x12e1a4, _0x4aa5b0) {
        return _0x12e1a4(_0x4aa5b0);
      },
      'fVyOI': "\u274C Connection timed out. Try again."
    },
    {
      reply: _0xad63ea,
      sock: _0x51ac26,
      jid: _0x21fe0e,
      msg: _0x4faa04
    } = _0x594666,
    _0x3445cd = _0x3ac7e6["GmvfJ"],
    _0x3f3461 = path["join"](__dirname, '..', _0x3ac7e6["ttjRx"]);
  if (!fs["existsSync"](_0x3f3461)) fs["mkdirSync"](_0x3f3461, {
    'recursive': !![]
  });
  await _0x3ac7e6["cuuAQ"](_0xad63ea, _0x3ac7e6["RyqJa"]);
  try {
    const _0x2a4960 = await axios["get"](_0x3445cd, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x3ac7e6["HGwvH"]
        }
      }),
      _0x15c4ee = _0x2a4960["data"]?.["result"];
    if (!_0x15c4ee) throw new Error(_0x3ac7e6["gHpMA"]);
    const _0x3ead23 = await axios["get"](_0x15c4ee, {
        'responseType': _0x3ac7e6["PhKmn"],
        'timeout': 0x4e20
      }),
      _0x3c4122 = Buffer["from"](_0x3ead23["data"]),
      _0x397a5e = "konachan_" + Date["now"]() + ".jpg",
      _0x313868 = path["join"](_0x3f3461, _0x397a5e);
    fs["writeFileSync"](_0x313868, _0x3c4122), await _0x51ac26["sendMessage"](_0x21fe0e, {
      'image': fs["readFileSync"](_0x313868),
      'caption': _0x3ac7e6["EKMNx"]
    }, {
      'quoted': _0x4faa04
    });
    if (fs["existsSync"](_0x313868)) fs["unlinkSync"](_0x313868);
  } catch (_0x528c18) {
    console["error"](_0x3ac7e6["ehSxu"], _0x528c18);
    if (_0x3ac7e6["qRCRm"](_0x528c18["code"], _0x3ac7e6["YLzeS"])) return _0x3ac7e6["TQLww"](_0xad63ea, _0x3ac7e6["fVyOI"]);
    await _0x3ac7e6["TQLww"](_0xad63ea, "\u274C *Failed to fetch art:* " + _0x528c18["message"]);
  }
};
