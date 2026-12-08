const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x5d5abe => {
  const _0x3d656b = {
      'tddTF': "https://api.princetechn.com/api/anime/megumin?apikey=prince",
      'ZQNjv': "temp",
      'wWrCO': function (_0x355619, _0x5d984f) {
        return _0x355619(_0x5d984f);
      },
      'UBJBB': "\u23F3 *Fetching megumin content...*",
      'XxYwy': "Mozilla/5.0",
      'cBAHc': "API returned an empty result.",
      'jexAb': "arraybuffer",
      'rDNHV': "\u2728 *Megumin Anime Art*\n> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_",
      'SdGbn': "megumin command error:",
      'fpmIQ': function (_0x1571b6, _0x57fbed) {
        return _0x1571b6 === _0x57fbed;
      },
      'TDYgJ': "ECONNABORTED",
      'oPnEu': "\u274C Connection timed out. Try again.",
      'ouNiS': function (_0x2ed8a9, _0x1fd172) {
        return _0x2ed8a9(_0x1fd172);
      }
    },
    {
      reply: _0x18caaf,
      sock: _0x11db60,
      jid: _0x2db510,
      msg: _0x540520
    } = _0x5d5abe,
    _0x1ae677 = _0x3d656b["tddTF"],
    _0x3a19e5 = path["join"](__dirname, '..', _0x3d656b["ZQNjv"]);
  if (!fs["existsSync"](_0x3a19e5)) fs["mkdirSync"](_0x3a19e5, {
    'recursive': !![]
  });
  await _0x3d656b["wWrCO"](_0x18caaf, _0x3d656b["UBJBB"]);
  try {
    const _0x5f58a2 = await axios["get"](_0x1ae677, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x3d656b["XxYwy"]
        }
      }),
      _0x4c5a9e = _0x5f58a2["data"]?.["result"];
    if (!_0x4c5a9e) throw new Error(_0x3d656b["cBAHc"]);
    const _0x1a680e = await axios["get"](_0x4c5a9e, {
        'responseType': _0x3d656b["jexAb"],
        'timeout': 0x4e20
      }),
      _0x3b5f99 = Buffer["from"](_0x1a680e["data"]),
      _0x55f07b = "konachan_" + Date["now"]() + ".jpg",
      _0xa65297 = path["join"](_0x3a19e5, _0x55f07b);
    fs["writeFileSync"](_0xa65297, _0x3b5f99), await _0x11db60["sendMessage"](_0x2db510, {
      'image': fs["readFileSync"](_0xa65297),
      'caption': _0x3d656b["rDNHV"]
    }, {
      'quoted': _0x540520
    });
    if (fs["existsSync"](_0xa65297)) fs["unlinkSync"](_0xa65297);
  } catch (_0x324c93) {
    console["error"](_0x3d656b["SdGbn"], _0x324c93);
    if (_0x3d656b["fpmIQ"](_0x324c93["code"], _0x3d656b["TDYgJ"])) return _0x3d656b["wWrCO"](_0x18caaf, _0x3d656b["oPnEu"]);
    await _0x3d656b["ouNiS"](_0x18caaf, "\u274C *Failed to fetch art:* " + _0x324c93["message"]);
  }
};
