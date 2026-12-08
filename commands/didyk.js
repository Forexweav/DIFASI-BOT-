const axios = require("axios"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x49876f => {
  const _0x16ad96 = {
      'fNpfE': "https://uselessfacts.jsph.pl/random.json?language=en",
      'lJRor': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'HAhpR': function (_0x4d7040, _0x183478) {
        return _0x4d7040 + _0x183478;
      },
      'IAgdZ': function (_0x465454, _0xef4410) {
        return _0x465454 + _0xef4410;
      },
      'TBmTZ': function (_0x491c2b, _0x1cb369) {
        return _0x491c2b + _0x1cb369;
      },
      'qEkso': function (_0x31d050, _0x2186c8) {
        return _0x31d050 + _0x2186c8;
      },
      'tGYqo': function (_0xc49f99, _0xc157c0) {
        return _0xc49f99 + _0xc157c0;
      },
      'fbmGb': "\uD83E\uDDE0 *DID YOU KNOW?*\n",
      'gPYon': "> _",
      'nBUgn': function (_0x413c93, _0x58a35d) {
        return _0x413c93(_0x58a35d);
      },
      'ihjHO': "\u274C Could not fetch a fact right now. Try again!"
    },
    {
      sock: _0x4e345c,
      msg: _0x41c6fe,
      jid: _0x30ce79,
      reply: _0x46d62d
    } = _0x49876f;
  try {
    const {
        data: _0x3a7c82
      } = await axios["get"](_0x16ad96["fNpfE"], {
        'timeout': 0x2710
      }),
      _0x3f84a1 = config["botName"] || defaults["botName"] || _0x16ad96["lJRor"];
    await _0x4e345c["sendMessage"](_0x30ce79, {
      'text': _0x16ad96["HAhpR"](_0x16ad96["IAgdZ"](_0x16ad96["TBmTZ"](_0x16ad96["HAhpR"](_0x16ad96["qEkso"](_0x16ad96["tGYqo"](_0x16ad96["fbmGb"], ''), _0x3a7c82["text"]), '\x0a'), _0x16ad96["gPYon"]), _0x3f84a1), '_')
    }, {
      'quoted': _0x41c6fe
    });
  } catch (_0x2b7748) {
    await _0x16ad96["nBUgn"](_0x46d62d, _0x16ad96["ihjHO"]);
  }
};
