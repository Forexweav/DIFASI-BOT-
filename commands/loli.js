const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x5573ce => {
  const _0xf8c8b7 = {
      'fFNsM': "https://api.princetechn.com/api/anime/loli?apikey=prince",
      'TQQnr': "temp",
      'Dcavh': function (_0x2c296b, _0x2ff24b) {
        return _0x2c296b(_0x2ff24b);
      },
      'ZlYgS': "\u23F3 *Fetching loli content...*",
      'AoYVT': "Mozilla/5.0",
      'RvLbW': "API returned an empty result.",
      'cGpce': "arraybuffer",
      'StNEB': "\u2728 *Loli Anime Art*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'lZEmo': "Loli command error:",
      'HIHch': function (_0xff409c, _0x1d7949) {
        return _0xff409c === _0x1d7949;
      },
      'MGQFl': "ECONNABORTED",
      'IPAdw': "\u274C Connection timed out. Try again."
    },
    {
      reply: _0x47f515,
      sock: _0x2da17e,
      jid: _0x468744,
      msg: _0x1e1127
    } = _0x5573ce,
    _0x1c3ef8 = _0xf8c8b7["fFNsM"],
    _0x4de063 = path["join"](__dirname, '..', _0xf8c8b7["TQQnr"]);
  if (!fs["existsSync"](_0x4de063)) fs["mkdirSync"](_0x4de063, {
    'recursive': !![]
  });
  await _0xf8c8b7["Dcavh"](_0x47f515, _0xf8c8b7["ZlYgS"]);
  try {
    const _0x527c61 = await axios["get"](_0x1c3ef8, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0xf8c8b7["AoYVT"]
        }
      }),
      _0x30c142 = _0x527c61["data"]?.["result"];
    if (!_0x30c142) throw new Error(_0xf8c8b7["RvLbW"]);
    const _0x4f4752 = await axios["get"](_0x30c142, {
        'responseType': _0xf8c8b7["cGpce"],
        'timeout': 0x4e20
      }),
      _0x2f0bf6 = Buffer["from"](_0x4f4752["data"]),
      _0x1ddf4f = "konachan_" + Date["now"]() + ".jpg",
      _0x327231 = path["join"](_0x4de063, _0x1ddf4f);
    fs["writeFileSync"](_0x327231, _0x2f0bf6), await _0x2da17e["sendMessage"](_0x468744, {
      'image': fs["readFileSync"](_0x327231),
      'caption': _0xf8c8b7["StNEB"]
    }, {
      'quoted': _0x1e1127
    });
    if (fs["existsSync"](_0x327231)) fs["unlinkSync"](_0x327231);
  } catch (_0x77102) {
    console["error"](_0xf8c8b7["lZEmo"], _0x77102);
    if (_0xf8c8b7["HIHch"](_0x77102["code"], _0xf8c8b7["MGQFl"])) return _0xf8c8b7["Dcavh"](_0x47f515, _0xf8c8b7["IPAdw"]);
    await _0xf8c8b7["Dcavh"](_0x47f515, "\u274C *Failed to fetch art:* " + _0x77102["message"]);
  }
};
