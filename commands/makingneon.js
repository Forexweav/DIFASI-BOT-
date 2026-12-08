const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x2a73a5 => {
  const _0x54b204 = {
      'hSauR': function (_0x369c36, _0x49cd98) {
        return _0x369c36(_0x49cd98);
      },
      'TYJHR': "\u274C Please provide text!\n\nExample: .makingneon \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'smuta': function (_0x3434d2, _0x1aa775) {
        return _0x3434d2 > _0x1aa775;
      },
      'NBqtj': "\u274C Text too long! Maximum 60 characters.",
      'Zelvw': function (_0x17a398, _0x326a62, _0x10dbe3, _0x5de928) {
        return _0x17a398(_0x326a62, _0x10dbe3, _0x5de928);
      },
      'tUQCc': "makingneon"
    },
    {
      args: _0x1a14c7,
      reply: _0x3e441e
    } = _0x2a73a5,
    _0x591c43 = _0x1a14c7["join"]('\x20')["trim"]();
  if (!_0x591c43) return _0x54b204["hSauR"](_0x3e441e, _0x54b204["TYJHR"]);
  if (_0x54b204["smuta"](_0x591c43["length"], 60)) return _0x54b204["hSauR"](_0x3e441e, _0x54b204["NBqtj"]);
  await _0x54b204["Zelvw"](ephoto, _0x2a73a5, _0x54b204["tUQCc"], _0x591c43);
};
