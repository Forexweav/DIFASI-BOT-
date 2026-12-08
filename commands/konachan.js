const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x5eb755 => {
  const _0x27c2e6 = {
      'kDUPQ': "https://api.princetechn.com/api/anime/konachan?apikey=prince",
      'kqiBF': "temp",
      'lsQaz': function (_0x245851, _0x404f3b) {
        return _0x245851(_0x404f3b);
      },
      'ocfef': "\u23F3 *Fetching Konachan content...*",
      'UFUar': "Mozilla/5.0",
      'aWrRs': "API returned an empty result.",
      'KqItM': "arraybuffer",
      'NUylF': "\u2728 *Konachan Anime Art*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'zxByF': "Konachan command error:",
      'uJLwn': function (_0x1181c6, _0x1bef29) {
        return _0x1181c6 === _0x1bef29;
      },
      'CmUPZ': "ECONNABORTED",
      'Mueme': "\u274C Connection timed out. Try again.",
      'yPUWu': function (_0x3dd2ad, _0x191603) {
        return _0x3dd2ad(_0x191603);
      }
    },
    {
      reply: _0x1224f4,
      sock: _0xc6b51e,
      jid: _0x27106f,
      msg: _0x3f2d9f
    } = _0x5eb755,
    _0x16a7c9 = _0x27c2e6["kDUPQ"],
    _0x50e380 = path["join"](__dirname, '..', _0x27c2e6["kqiBF"]);
  if (!fs["existsSync"](_0x50e380)) fs["mkdirSync"](_0x50e380, {
    'recursive': !![]
  });
  await _0x27c2e6["lsQaz"](_0x1224f4, _0x27c2e6["ocfef"]);
  try {
    const _0x4c302e = await axios["get"](_0x16a7c9, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x27c2e6["UFUar"]
        }
      }),
      _0x4b7d1c = _0x4c302e["data"]?.["result"];
    if (!_0x4b7d1c) throw new Error(_0x27c2e6["aWrRs"]);
    const _0x34d0c8 = await axios["get"](_0x4b7d1c, {
        'responseType': _0x27c2e6["KqItM"],
        'timeout': 0x4e20
      }),
      _0xfaa911 = Buffer["from"](_0x34d0c8["data"]),
      _0x385445 = "konachan_" + Date["now"]() + ".jpg",
      _0x3810a5 = path["join"](_0x50e380, _0x385445);
    fs["writeFileSync"](_0x3810a5, _0xfaa911), await _0xc6b51e["sendMessage"](_0x27106f, {
      'image': fs["readFileSync"](_0x3810a5),
      'caption': _0x27c2e6["NUylF"]
    }, {
      'quoted': _0x3f2d9f
    });
    if (fs["existsSync"](_0x3810a5)) fs["unlinkSync"](_0x3810a5);
  } catch (_0x1cf4fb) {
    console["error"](_0x27c2e6["zxByF"], _0x1cf4fb);
    if (_0x27c2e6["uJLwn"](_0x1cf4fb["code"], _0x27c2e6["CmUPZ"])) return _0x27c2e6["lsQaz"](_0x1224f4, _0x27c2e6["Mueme"]);
    await _0x27c2e6["yPUWu"](_0x1224f4, "\u274C *Failed to fetch art:* " + _0x1cf4fb["message"]);
  }
};
