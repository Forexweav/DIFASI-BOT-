const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x5fc2c6 => {
  const _0x273f91 = {
      'FjOIh': function (_0x37511d, _0x59d10e) {
        return _0x37511d(_0x59d10e);
      },
      'veNMV': "\u274C Please provide text!\n\nExample: .galaxystyle \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'sFocH': function (_0xa40b49, _0x1dbff7) {
        return _0xa40b49 > _0x1dbff7;
      },
      'nXlGu': "\u274C Text too long! Maximum 60 characters.",
      'rTGhI': function (_0x14074a, _0xaf34f2, _0x36a091, _0x4de1a4) {
        return _0x14074a(_0xaf34f2, _0x36a091, _0x4de1a4);
      },
      'AaldQ': "galaxystyle"
    },
    {
      args: _0x454759,
      reply: _0x2f54af
    } = _0x5fc2c6,
    _0x312482 = _0x454759["join"]('\x20')["trim"]();
  if (!_0x312482) return _0x273f91["FjOIh"](_0x2f54af, _0x273f91["veNMV"]);
  if (_0x273f91["sFocH"](_0x312482["length"], 60)) return _0x273f91["FjOIh"](_0x2f54af, _0x273f91["nXlGu"]);
  await _0x273f91["rTGhI"](ephoto, _0x5fc2c6, _0x273f91["AaldQ"], _0x312482);
};
