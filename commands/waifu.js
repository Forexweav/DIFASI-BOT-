const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x17fb18 => {
  const _0x68efec = {
      'fdHLD': "https://api.princetechn.com/api/anime/waifu?apikey=prince",
      'wcVqM': "temp",
      'KPMGw': function (_0x5f0796, _0x2c7ad7) {
        return _0x5f0796(_0x2c7ad7);
      },
      'BTWEw': "\u23F3 *Fetching waifu content...*",
      'KGmML': "Mozilla/5.0",
      'UoAuP': "API returned an empty result.",
      'TmvOR': "arraybuffer",
      'NzxDb': "\u2728 *waifu Anime Art*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'shthN': "waifu command error:",
      'oqwcf': function (_0x29074c, _0xfbe398) {
        return _0x29074c === _0xfbe398;
      },
      'GCJFR': "ECONNABORTED",
      'Yzfll': "\u274C Connection timed out. Try again."
    },
    {
      reply: _0x278439,
      sock: _0x1d5ac2,
      jid: _0xfdd078,
      msg: _0x3dd1aa
    } = _0x17fb18,
    _0x188e21 = _0x68efec["fdHLD"],
    _0x30f30c = path["join"](__dirname, '..', _0x68efec["wcVqM"]);
  if (!fs["existsSync"](_0x30f30c)) fs["mkdirSync"](_0x30f30c, {
    'recursive': !![]
  });
  await _0x68efec["KPMGw"](_0x278439, _0x68efec["BTWEw"]);
  try {
    const _0x307dee = await axios["get"](_0x188e21, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x68efec["KGmML"]
        }
      }),
      _0x44b473 = _0x307dee["data"]?.["result"];
    if (!_0x44b473) throw new Error(_0x68efec["UoAuP"]);
    const _0xff113f = await axios["get"](_0x44b473, {
        'responseType': _0x68efec["TmvOR"],
        'timeout': 0x4e20
      }),
      _0x554131 = Buffer["from"](_0xff113f["data"]),
      _0x18022c = "konachan_" + Date["now"]() + ".jpg",
      _0xa26ff3 = path["join"](_0x30f30c, _0x18022c);
    fs["writeFileSync"](_0xa26ff3, _0x554131), await _0x1d5ac2["sendMessage"](_0xfdd078, {
      'image': fs["readFileSync"](_0xa26ff3),
      'caption': _0x68efec["NzxDb"]
    }, {
      'quoted': _0x3dd1aa
    });
    if (fs["existsSync"](_0xa26ff3)) fs["unlinkSync"](_0xa26ff3);
  } catch (_0x504b6c) {
    console["error"](_0x68efec["shthN"], _0x504b6c);
    if (_0x68efec["oqwcf"](_0x504b6c["code"], _0x68efec["GCJFR"])) return _0x68efec["KPMGw"](_0x278439, _0x68efec["Yzfll"]);
    await _0x68efec["KPMGw"](_0x278439, "\u274C *Failed to fetch art:* " + _0x504b6c["message"]);
  }
};
