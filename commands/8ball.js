const {
    randItem
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults"),
  responses = [{
    'text': "It is certain! \uD83C\uDFAF",
    'type': '✅'
  }, {
    'text': "Without a doubt! \uD83D\uDCAF",
    'type': '✅'
  }, {
    'text': "Yes, definitely! \uD83D\uDD25",
    'type': '✅'
  }, {
    'text': "You may rely on it! \uD83D\uDC4D",
    'type': '✅'
  }, {
    'text': "As I see it, yes! \uD83D\uDC41\uFE0F",
    'type': '✅'
  }, {
    'text': "Most likely! \uD83D\uDE0A",
    'type': '✅'
  }, {
    'text': "Outlook good! \uD83C\uDF1F",
    'type': '✅'
  }, {
    'text': "Signs point to yes! \u27A1\uFE0F",
    'type': '✅'
  }, {
    'text': "Reply hazy, try again! \uD83C\uDF2B\uFE0F",
    'type': '⚠️'
  }, {
    'text': "Ask again later... \u23F3",
    'type': '⚠️'
  }, {
    'text': "Better not tell you now! \uD83E\uDD2B",
    'type': '⚠️'
  }, {
    'text': "Cannot predict now! \uD83D\uDD2E",
    'type': '⚠️'
  }, {
    'text': "Concentrate and ask again! \uD83E\uDDD8",
    'type': '⚠️'
  }, {
    'text': "Don't count on it! \u274C",
    'type': '❌'
  }, {
    'text': "My reply is no! \uD83D\uDEAB",
    'type': '❌'
  }, {
    'text': "My sources say no! \uD83D\uDCC9",
    'type': '❌'
  }, {
    'text': "Outlook not so good! \uD83D\uDE2C",
    'type': '❌'
  }, {
    'text': "Very doubtful! \uD83E\uDD14",
    'type': '❌'
  }];
module["exports"] = async _0xac68da => {
  const _0x334924 = {
      'glVcZ': function (_0x34fb07, _0x24192b) {
        return _0x34fb07(_0x24192b);
      },
      'ECwPk': "\u274C Ask me a question!\n_Example: .8ball Will I be rich?_",
      'jqVHP': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'zkhoc': function (_0x589eeb, _0x3a6fda) {
        return _0x589eeb(_0x3a6fda);
      },
      'LbrSD': function (_0x1013e3, _0x40c556) {
        return _0x1013e3 + _0x40c556;
      },
      'iYyBA': function (_0x51e27f, _0x2f8797) {
        return _0x51e27f + _0x2f8797;
      },
      'wHpEm': function (_0x4009e9, _0xfa4e72) {
        return _0x4009e9 + _0xfa4e72;
      },
      'IIUrv': function (_0x36c2d5, _0x40ca0b) {
        return _0x36c2d5 + _0x40ca0b;
      },
      'XfjKe': function (_0xe431e5, _0x5cf8ad) {
        return _0xe431e5 + _0x5cf8ad;
      },
      'BVZeR': function (_0x5238a9, _0x1b05f2) {
        return _0x5238a9 + _0x1b05f2;
      },
      'GmSVD': "\uD83C\uDFB1 *MAGIC 8 BALL*\n",
      'CtZaW': "\u2753 *Question:*\n",
      'MOnFE': " *Answer:*\n"
    },
    {
      reply: _0x2dcb49,
      args: _0x1c867c
    } = _0xac68da;
  if (!_0x1c867c["length"]) return _0x334924["glVcZ"](_0x2dcb49, _0x334924["ECwPk"]);
  const _0x36e915 = config["botName"] || defaults["botName"] || _0x334924["jqVHP"],
    _0x3394d5 = _0x1c867c["join"]('\x20'),
    _0x31cea5 = _0x334924["zkhoc"](randItem, responses);
  await _0x334924["glVcZ"](_0x2dcb49, _0x334924["LbrSD"](_0x334924["LbrSD"](_0x334924["iYyBA"](_0x334924["wHpEm"](_0x334924["IIUrv"](_0x334924["XfjKe"](_0x334924["XfjKe"](_0x334924["LbrSD"](_0x334924["IIUrv"](_0x334924["BVZeR"](_0x334924["BVZeR"](_0x334924["GmSVD"], _0x334924["CtZaW"]), '_'), _0x3394d5), '_\x0a'), ''), _0x31cea5["type"]), _0x334924["MOnFE"]), ''), _0x31cea5["text"]), '\x0a'), '\x0a'));
};
