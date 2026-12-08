const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x281ad0 => {
  const _0x3a7076 = {
      'gRcPE': "https://api.princetechn.com/api/anime/milf?apikey=prince",
      'KRBhe': "temp",
      'fqKpP': function (_0x49db72, _0x360429) {
        return _0x49db72(_0x360429);
      },
      'OqWsG': "\u23F3 *Fetching milf content...*",
      'ZgCvL': "Mozilla/5.0",
      'uQHLA': "API returned an empty result.",
      'BTlJf': "arraybuffer",
      'OkjxB': "\u2728 *Milf Anime Art*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'UsQKL': "megumin command error:",
      'HSLpv': function (_0x57d6dc, _0x122522) {
        return _0x57d6dc === _0x122522;
      },
      'fUmqA': "ECONNABORTED",
      'uwHqu': "\u274C Connection timed out. Try again.",
      'Ujpbp': function (_0xb9397d, _0x47cf4d) {
        return _0xb9397d(_0x47cf4d);
      }
    },
    {
      reply: _0xc6a5d1,
      sock: _0x2f9b07,
      jid: _0x41365c,
      msg: _0x3760d3
    } = _0x281ad0,
    _0x97fab2 = _0x3a7076["gRcPE"],
    _0x47125c = path["join"](__dirname, '..', _0x3a7076["KRBhe"]);
  if (!fs["existsSync"](_0x47125c)) fs["mkdirSync"](_0x47125c, {
    'recursive': !![]
  });
  await _0x3a7076["fqKpP"](_0xc6a5d1, _0x3a7076["OqWsG"]);
  try {
    const _0x5a8f80 = await axios["get"](_0x97fab2, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x3a7076["ZgCvL"]
        }
      }),
      _0x4fdbd9 = _0x5a8f80["data"]?.["result"];
    if (!_0x4fdbd9) throw new Error(_0x3a7076["uQHLA"]);
    const _0x2e4295 = await axios["get"](_0x4fdbd9, {
        'responseType': _0x3a7076["BTlJf"],
        'timeout': 0x4e20
      }),
      _0x49c5d5 = Buffer["from"](_0x2e4295["data"]),
      _0x24e8ed = "konachan_" + Date["now"]() + ".jpg",
      _0x438c83 = path["join"](_0x47125c, _0x24e8ed);
    fs["writeFileSync"](_0x438c83, _0x49c5d5), await _0x2f9b07["sendMessage"](_0x41365c, {
      'image': fs["readFileSync"](_0x438c83),
      'caption': _0x3a7076["OkjxB"]
    }, {
      'quoted': _0x3760d3
    });
    if (fs["existsSync"](_0x438c83)) fs["unlinkSync"](_0x438c83);
  } catch (_0x10b61a) {
    console["error"](_0x3a7076["UsQKL"], _0x10b61a);
    if (_0x3a7076["HSLpv"](_0x10b61a["code"], _0x3a7076["fUmqA"])) return _0x3a7076["fqKpP"](_0xc6a5d1, _0x3a7076["uwHqu"]);
    await _0x3a7076["Ujpbp"](_0xc6a5d1, "\u274C *Failed to fetch art:* " + _0x10b61a["message"]);
  }
};
