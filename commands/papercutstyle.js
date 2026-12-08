const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x17e58b => {
  const _0x440484 = {
      'paXag': function (_0x20255e, _0x51eb71) {
        return _0x20255e(_0x51eb71);
      },
      'pLtpB': "\u274C Please provide text!\n\nExample: .papercutstyle \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'DJcJW': function (_0x3b1dc6, _0x3b3651) {
        return _0x3b1dc6 > _0x3b3651;
      },
      'HppJG': "\u274C Text too long! Maximum 60 characters.",
      'khBUB': function (_0x2e601c, _0x3544f3, _0x43816c, _0x4796a6) {
        return _0x2e601c(_0x3544f3, _0x43816c, _0x4796a6);
      },
      'XaHBT': "papercutstyle"
    },
    {
      args: _0x4ad3a8,
      reply: _0x1ca2bc
    } = _0x17e58b,
    _0x1ab266 = _0x4ad3a8["join"]('\x20')["trim"]();
  if (!_0x1ab266) return _0x440484["paXag"](_0x1ca2bc, _0x440484["pLtpB"]);
  if (_0x440484["DJcJW"](_0x1ab266["length"], 60)) return _0x440484["paXag"](_0x1ca2bc, _0x440484["HppJG"]);
  await _0x440484["khBUB"](ephoto, _0x17e58b, _0x440484["XaHBT"], _0x1ab266);
};
