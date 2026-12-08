const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x52689b => {
  const _0x5808e8 = {
      'WukGe': function (_0x5f73cc, _0xe75b7a) {
        return _0x5f73cc(_0xe75b7a);
      },
      'Vwsle': "\u274C Please provide text!\n\nExample: .sand \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'aApQj': function (_0x551db9, _0xe59146) {
        return _0x551db9 > _0xe59146;
      },
      'XnpeC': function (_0x1f3d45, _0x42b069) {
        return _0x1f3d45(_0x42b069);
      },
      'ecRWT': "\u274C Text too long! Maximum 60 characters.",
      'AQmzO': function (_0x143d76, _0x28d40f, _0x291a07, _0x4c72dd) {
        return _0x143d76(_0x28d40f, _0x291a07, _0x4c72dd);
      },
      'YgzOd': "sand"
    },
    {
      args: _0x2e9744,
      reply: _0xcf04b5
    } = _0x52689b,
    _0x11634e = _0x2e9744["join"]('\x20')["trim"]();
  if (!_0x11634e) return _0x5808e8["WukGe"](_0xcf04b5, _0x5808e8["Vwsle"]);
  if (_0x5808e8["aApQj"](_0x11634e["length"], 60)) return _0x5808e8["XnpeC"](_0xcf04b5, _0x5808e8["ecRWT"]);
  await _0x5808e8["AQmzO"](ephoto, _0x52689b, _0x5808e8["YgzOd"], _0x11634e);
};
