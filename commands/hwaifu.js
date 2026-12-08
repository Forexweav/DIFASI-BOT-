const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x3d8815 => {
  const _0x224b46 = {
      'IunxX': "https://api.princetechn.com/api/anime/hwaifu?apikey=prince",
      'gqoTm': "temp",
      'HNtsm': function (_0x167b9f, _0x32cdba) {
        return _0x167b9f(_0x32cdba);
      },
      'vQbfU': "\u23F3 *Fetching hwaifu content...*",
      'AnwAA': "Mozilla/5.0",
      'hrrAO': function (_0x48e0ee, _0x358ef8) {
        return _0x48e0ee !== _0x358ef8;
      },
      'kWKLA': "string",
      'gWvZt': "API returned an invalid image URL.",
      'lrEtF': "arraybuffer",
      'KTkXx': "image/*",
      'nuVVX': "\uD83D\uDD25 *Hwaifu Content Generated*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'eWCnz': "Hwaifu command error:",
      'RWFSg': function (_0x2ccdfd, _0x349e0f) {
        return _0x2ccdfd === _0x349e0f;
      },
      'MTMfb': "\u274C Source image not found. The API might be updating.",
      'xgldO': "ECONNABORTED",
      'UkDyN': function (_0x2a328f, _0x8466fe) {
        return _0x2a328f(_0x8466fe);
      },
      'gAcEg': "\u274C Connection timed out. The server is taking too long."
    },
    {
      reply: _0x5916da,
      sock: _0x42682a,
      jid: _0x38a004,
      msg: _0x2d181c
    } = _0x3d8815,
    _0x483a4d = _0x224b46["IunxX"],
    _0x1e5313 = path["join"](__dirname, '..', _0x224b46["gqoTm"]);
  if (!fs["existsSync"](_0x1e5313)) fs["mkdirSync"](_0x1e5313, {
    'recursive': !![]
  });
  await _0x224b46["HNtsm"](_0x5916da, _0x224b46["vQbfU"]);
  try {
    const _0x3221d4 = await axios["get"](_0x483a4d, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x224b46["AnwAA"]
        }
      }),
      _0x26f95d = _0x3221d4["data"]?.["result"];
    if (!_0x26f95d || _0x224b46["hrrAO"](typeof _0x26f95d, _0x224b46["kWKLA"])) throw new Error(_0x224b46["gWvZt"]);
    const _0x964e89 = await axios["get"](_0x26f95d, {
        'responseType': _0x224b46["lrEtF"],
        'timeout': 0x4e20,
        'headers': {
          'Accept': _0x224b46["KTkXx"]
        }
      }),
      _0x2b78d0 = Buffer["from"](_0x964e89["data"]);
    await _0x42682a["sendMessage"](_0x38a004, {
      'image': _0x2b78d0,
      'caption': _0x224b46["nuVVX"]
    }, {
      'quoted': _0x2d181c
    });
  } catch (_0x552fcb) {
    console["error"](_0x224b46["eWCnz"], _0x552fcb);
    if (_0x224b46["RWFSg"](_0x552fcb["response"]?.["status"], 404)) return _0x224b46["HNtsm"](_0x5916da, _0x224b46["MTMfb"]);
    if (_0x224b46["RWFSg"](_0x552fcb["code"], _0x224b46["xgldO"])) return _0x224b46["UkDyN"](_0x5916da, _0x224b46["gAcEg"]);
    await _0x224b46["HNtsm"](_0x5916da, "\u274C *Failed to fetch:* " + _0x552fcb["message"]);
  }
};
