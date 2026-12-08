const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x445d18 => {
  const _0x4b55fa = {
      'PYfng': function (_0x1717e7, _0x11369d) {
        return _0x1717e7(_0x11369d);
      },
      'VXnES': "\u274C Please provide text!\n\nExample: .advancedglow \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'QZxWp': function (_0x1c5db8, _0x1a4cd8) {
        return _0x1c5db8 > _0x1a4cd8;
      },
      'wHNhW': function (_0x420bd6, _0x58e402) {
        return _0x420bd6(_0x58e402);
      },
      'haWgQ': "\u274C Text too long! Maximum 60 characters.",
      'vvOLA': function (_0x5afed2, _0xa62646, _0x398be5, _0x4fcb83) {
        return _0x5afed2(_0xa62646, _0x398be5, _0x4fcb83);
      },
      'JBfbd': "advancedglow"
    },
    {
      args: _0x279292,
      reply: _0x922039
    } = _0x445d18,
    _0x4cfd3f = _0x279292["join"]('\x20')["trim"]();
  if (!_0x4cfd3f) return _0x4b55fa["PYfng"](_0x922039, _0x4b55fa["VXnES"]);
  if (_0x4b55fa["QZxWp"](_0x4cfd3f["length"], 60)) return _0x4b55fa["wHNhW"](_0x922039, _0x4b55fa["haWgQ"]);
  await _0x4b55fa["vvOLA"](ephoto, _0x445d18, _0x4b55fa["JBfbd"], _0x4cfd3f);
};
