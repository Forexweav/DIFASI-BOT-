const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x1639c5 => {
  const _0x1fea91 = {
      'lRkos': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'FXwYi': function (_0x2c1dd3, _0x43c0b8) {
        return _0x2c1dd3(_0x43c0b8);
      },
      'XPBWL': function (_0x512829, _0x5115d2) {
        return _0x512829(_0x5115d2);
      },
      'wshPc': "/randompoem",
      'iViNs': function (_0x2be164, _0x9b4c47) {
        return _0x2be164 + _0x9b4c47;
      },
      'gkEgp': function (_0x2146ca, _0x483fc5) {
        return _0x2146ca + _0x483fc5;
      },
      'GLOgh': function (_0x26a784, _0x1836d9) {
        return _0x26a784 > _0x1836d9;
      },
      'bMpPI': "utf8",
      'WFPki': "poem.txt",
      'RLmSJ': "text/plain",
      'CLyWp': function (_0x18edab, _0xdccfdb) {
        return _0x18edab(_0xdccfdb);
      },
      'bLlfl': function (_0x2a22b6, _0x551333) {
        return _0x2a22b6(_0x551333);
      },
      'SsTfV': function (_0x35e3cd, _0x3ab359) {
        return _0x35e3cd(_0x3ab359);
      }
    },
    {
      reply: _0x5b91f4,
      react: _0x1f83ce,
      sock: _0x2244b1,
      msg: _0x199d23,
      jid: _0x4cd3a2
    } = _0x1639c5,
    _0x30fc90 = config["botName"] || defaults["botName"] || _0x1fea91["lRkos"];
  await _0x1fea91["FXwYi"](_0x1f83ce, '📜');
  try {
    const _0x8688a9 = await _0x1fea91["XPBWL"](fetchEduData, _0x1fea91["wshPc"]),
      _0x37bbbd = _0x1fea91["iViNs"](_0x1fea91["gkEgp"](_0x1fea91["gkEgp"]("\uD83D\uDCD6 *" + _0x8688a9["title"] + '*\x0a', "\u270D\uFE0F " + _0x8688a9["author"] + '\x0a\x0a'), _0x8688a9["lines"]["join"]('\x0a')), "\n\n> _Powered by " + _0x30fc90 + '_');
    if (_0x1fea91["GLOgh"](_0x37bbbd["length"], 3500)) {
      const _0x40991c = Buffer["from"](_0x37bbbd, _0x1fea91["bMpPI"]);
      await _0x2244b1["sendMessage"](_0x4cd3a2, {
        'document': _0x40991c,
        'fileName': _0x1fea91["WFPki"],
        'mimetype': _0x1fea91["RLmSJ"],
        'caption': "\uD83D\uDCD6 " + _0x8688a9["title"] + " by " + _0x8688a9["author"]
      }, {
        'quoted': _0x199d23
      });
    } else await _0x1fea91["CLyWp"](_0x5b91f4, _0x37bbbd);
    await _0x1fea91["XPBWL"](_0x1f83ce, '✅');
  } catch (_0x5926e2) {
    await _0x1fea91["bLlfl"](_0x1f83ce, '❌'), await _0x1fea91["SsTfV"](_0x5b91f4, '❌\x20' + _0x5926e2["message"]);
  }
};
