const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x22848d => {
  const _0x1bd067 = {
      'mcGdE': function (_0x4f38b8, _0x1d4c98) {
        return _0x4f38b8(_0x1d4c98);
      },
      'sPmUg': "\u274C Please provide text!\n\nExample: .multicoloredneon \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'uZWtN': function (_0x2fc95d, _0x1b581e) {
        return _0x2fc95d > _0x1b581e;
      },
      'EcXjr': "\u274C Text too long! Maximum 60 characters.",
      'vUYHJ': function (_0x18df72, _0x16dfbc, _0x17e0af, _0x20e52a) {
        return _0x18df72(_0x16dfbc, _0x17e0af, _0x20e52a);
      },
      'IAxpQ': "multicoloredneon"
    },
    {
      args: _0x10f8ea,
      reply: _0x754955
    } = _0x22848d,
    _0x1e9755 = _0x10f8ea["join"]('\x20')["trim"]();
  if (!_0x1e9755) return _0x1bd067["mcGdE"](_0x754955, _0x1bd067["sPmUg"]);
  if (_0x1bd067["uZWtN"](_0x1e9755["length"], 60)) return _0x1bd067["mcGdE"](_0x754955, _0x1bd067["EcXjr"]);
  await _0x1bd067["vUYHJ"](ephoto, _0x22848d, _0x1bd067["IAxpQ"], _0x1e9755);
};
