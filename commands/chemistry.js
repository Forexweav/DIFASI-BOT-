const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x19fb70 => {
  const _0x12e290 = {
      'zEVAm': function (_0x3c0433, _0x172533) {
        return _0x3c0433(_0x172533);
      },
      'mEvIy': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'sLeyP': function (_0x27f2a8, _0xf2989) {
        return _0x27f2a8(_0xf2989);
      },
      'CUgGE': function (_0x32ea15, _0x2c1bcc, _0x43134e) {
        return _0x32ea15(_0x2c1bcc, _0x43134e);
      },
      'NAktX': "/chemistry",
      'YGUnQ': function (_0x5b0e26, _0x156f8d) {
        return _0x5b0e26 + _0x156f8d;
      },
      'UGGid': function (_0x5a76ed, _0x99cf97) {
        return _0x5a76ed > _0x99cf97;
      },
      'PdImJ': "utf8",
      'yhsPG': "chemistry_answer.txt",
      'CxxhC': "text/plain",
      'uWHKx': "\uD83D\uDCC4 Chemistry Answer",
      'rLdul': function (_0x39037a, _0x18a442) {
        return _0x39037a(_0x18a442);
      },
      'AsuoG': function (_0x3b878b, _0x192ad4) {
        return _0x3b878b(_0x192ad4);
      }
    },
    {
      args: _0x1f7e0d,
      reply: _0x570c4e,
      react: _0x4b1660,
      sock: _0x54fd7e,
      msg: _0x8b5af4,
      jid: _0x4d3800,
      prefix: _0x44a93d
    } = _0x19fb70,
    _0x39dc06 = _0x1f7e0d["join"]('\x20')["trim"]();
  if (!_0x39dc06) return _0x12e290["zEVAm"](_0x570c4e, "\u274C Usage: " + _0x44a93d + "chemistry <question>\nExample: " + _0x44a93d + "chemistry what is the mass number of sodium");
  const _0x1b7d63 = config["botName"] || defaults["botName"] || _0x12e290["mEvIy"];
  await _0x12e290["sLeyP"](_0x4b1660, '🧪');
  try {
    const _0x5d81a0 = await _0x12e290["CUgGE"](fetchEduData, _0x12e290["NAktX"], _0x39dc06);
    let _0x5dfa50 = _0x12e290["YGUnQ"](_0x5d81a0["replace"](/\*\*/g, '*'), "\n> _Powered by " + _0x1b7d63 + '_');
    if (_0x12e290["UGGid"](_0x5dfa50["length"], 3500)) {
      const _0x3c9529 = Buffer["from"](_0x5dfa50, _0x12e290["PdImJ"]);
      await _0x54fd7e["sendMessage"](_0x4d3800, {
        'document': _0x3c9529,
        'fileName': _0x12e290["yhsPG"],
        'mimetype': _0x12e290["CxxhC"],
        'caption': _0x12e290["uWHKx"]
      }, {
        'quoted': _0x8b5af4
      });
    } else await _0x12e290["zEVAm"](_0x570c4e, _0x5dfa50);
    await _0x12e290["rLdul"](_0x4b1660, '✅');
  } catch (_0x45f430) {
    await _0x12e290["AsuoG"](_0x4b1660, '❌'), await _0x12e290["sLeyP"](_0x570c4e, '❌\x20' + _0x45f430["message"]);
  }
};
