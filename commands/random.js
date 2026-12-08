const axios = require("axios"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x20385a => {
  const _0x3d54e7 = {
      'jGAxD': "https://api.princetechn.com/api/anime/random?apikey=prince",
      'cLDoH': "temp",
      'dsPgg': function (_0x404ae8, _0x1ce04e) {
        return _0x404ae8(_0x1ce04e);
      },
      'QVvhf': "\uD83D\uDD0D *Scanning database for random anime...*",
      'aLNTh': "Mozilla/5.0",
      'itpTd': "Could not find any anime data.",
      'KgIqX': "Unknown Anime",
      'EdjIy': function (_0x2bf5cc, _0x5ed692) {
        return _0x2bf5cc > _0x5ed692;
      },
      'XuFpS': function (_0x36b4c7, _0x405ce6) {
        return _0x36b4c7 + _0x405ce6;
      },
      'XUtjN': "...",
      'kCPao': "arraybuffer",
      'XZfvl': "Thumbnail download failed:",
      'xvHQV': "Random anime command error:",
      'CqmHr': function (_0x5f4e4d, _0x4466aa) {
        return _0x5f4e4d(_0x4466aa);
      }
    },
    {
      reply: _0x4936e1,
      sock: _0x3b8fa6,
      jid: _0x5a299b,
      msg: _0x4f7857
    } = _0x20385a,
    _0x475955 = _0x3d54e7["jGAxD"],
    _0x37d84f = path["join"](__dirname, '..', _0x3d54e7["cLDoH"]);
  if (!fs["existsSync"](_0x37d84f)) fs["mkdirSync"](_0x37d84f, {
    'recursive': !![]
  });
  await _0x3d54e7["dsPgg"](_0x4936e1, _0x3d54e7["QVvhf"]);
  try {
    const _0x410b4 = await axios["get"](_0x475955, {
        'timeout': 0x3a98,
        'headers': {
          'User-Agent': _0x3d54e7["aLNTh"]
        }
      }),
      _0xab1726 = _0x410b4["data"]?.["result"];
    if (!_0xab1726) throw new Error(_0x3d54e7["itpTd"]);
    let _0x13f19e = "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    _0x13f19e += "\u2503 \uD83D\uDCFA *" + (_0xab1726["title"] || _0x3d54e7["KgIqX"]) + '*\x0a', _0x13f19e += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    if (_0xab1726["episodes"]) _0x13f19e += "\u2503 \uD83C\uDF9E\uFE0F *Episodes:* " + _0xab1726["episodes"] + '\x0a';
    if (_0xab1726["status"]) _0x13f19e += "\u2503 \uD83D\uDCCA *Status:* " + _0xab1726["status"] + '\x0a';
    if (_0xab1726["link"]) _0x13f19e += "\u2503 \uD83D\uDD17 *Link:* " + _0xab1726["link"] + '\x0a';
    _0x13f19e += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    if (_0xab1726["synopsis"]) {
      const _0x34be67 = _0x3d54e7["EdjIy"](_0xab1726["synopsis"]["length"], 400) ? _0x3d54e7["XuFpS"](_0xab1726["synopsis"]["substring"](0, 397), _0x3d54e7["XUtjN"]) : _0xab1726["synopsis"];
      _0x13f19e += "\uD83D\uDCDD *Synopsis:*\n_" + _0x34be67 + '_\x0a', _0x13f19e += "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n";
    }
    _0x13f19e += "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Discovery_";
    if (_0xab1726["thumbnail"]) try {
      const _0x5ee7b5 = await axios["get"](_0xab1726["thumbnail"], {
          'responseType': _0x3d54e7["kCPao"],
          'timeout': 0x3a98
        }),
        _0x1e3164 = Buffer["from"](_0x5ee7b5["data"]),
        _0x2494c5 = path["join"](_0x37d84f, "random_" + Date["now"]() + ".jpg");
      fs["writeFileSync"](_0x2494c5, _0x1e3164), await _0x3b8fa6["sendMessage"](_0x5a299b, {
        'image': fs["readFileSync"](_0x2494c5),
        'caption': _0x13f19e
      }, {
        'quoted': _0x4f7857
      });
      if (fs["existsSync"](_0x2494c5)) fs["unlinkSync"](_0x2494c5);
      return;
    } catch (_0x13b871) {
      console["error"](_0x3d54e7["XZfvl"], _0x13b871["message"]);
    }
    await _0x3d54e7["dsPgg"](_0x4936e1, _0x13f19e);
  } catch (_0x2e418a) {
    console["error"](_0x3d54e7["xvHQV"], _0x2e418a), await _0x3d54e7["CqmHr"](_0x4936e1, "\u274C *Database Error:* " + _0x2e418a["message"]);
  }
};
