const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x440d07 => {
  const _0x423706 = {
      'CHlMb': function (_0x81c126, _0x2c88c6) {
        return _0x81c126(_0x2c88c6);
      },
      'GjpLR': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'WuTRR': function (_0x34a35c, _0x145d17) {
        return _0x34a35c(_0x145d17);
      },
      'czOzr': function (_0x2919d6, _0x596690, _0x2ac970) {
        return _0x2919d6(_0x596690, _0x2ac970);
      },
      'BhnAk': "/maths",
      'ZegEo': function (_0x803883, _0x14a53e) {
        return _0x803883 + _0x14a53e;
      }
    },
    {
      args: _0x59392a,
      reply: _0x1da3cf,
      react: _0x2cfe9a,
      prefix: _0x15e814
    } = _0x440d07,
    _0x33ae5d = _0x59392a["join"]('\x20')["trim"]();
  if (!_0x33ae5d) return _0x423706["CHlMb"](_0x1da3cf, "\u274C Usage: " + _0x15e814 + "maths <problem>\nExample: " + _0x15e814 + "maths 1+1");
  const _0x30c593 = config["botName"] || defaults["botName"] || _0x423706["GjpLR"];
  await _0x423706["WuTRR"](_0x2cfe9a, '🧮');
  try {
    const _0x1a6466 = await _0x423706["czOzr"](fetchEduData, _0x423706["BhnAk"], _0x33ae5d);
    let _0x3acb95 = _0x423706["ZegEo"](_0x1a6466["replace"](/\*\*/g, '*'), "\n> _Powered by " + _0x30c593 + '_');
    await _0x423706["CHlMb"](_0x1da3cf, _0x3acb95), await _0x423706["WuTRR"](_0x2cfe9a, '✅');
  } catch (_0x1c6ed6) {
    await _0x423706["WuTRR"](_0x2cfe9a, '❌'), await _0x423706["WuTRR"](_0x1da3cf, '❌\x20' + _0x1c6ed6["message"]);
  }
};
