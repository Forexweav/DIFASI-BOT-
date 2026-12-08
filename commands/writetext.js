const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x97e252 => {
  const _0x18cef3 = {
      'EOwfF': function (_0x306808, _0x33618a) {
        return _0x306808(_0x33618a);
      },
      'FYwLf': "\u274C Please provide text!\n\nExample: .writetext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'DaheH': function (_0x4295bb, _0x4560a6) {
        return _0x4295bb > _0x4560a6;
      },
      'bedWf': function (_0x2df20e, _0x4547b4) {
        return _0x2df20e(_0x4547b4);
      },
      'DHhMj': "\u274C Text too long! Maximum 60 characters.",
      'qmaRv': function (_0x5e92ee, _0x4faf04, _0x5c5971, _0x344b50) {
        return _0x5e92ee(_0x4faf04, _0x5c5971, _0x344b50);
      },
      'HTtuh': "writetext"
    },
    {
      args: _0x4396b0,
      reply: _0x27c153
    } = _0x97e252,
    _0x1e7883 = _0x4396b0["join"]('\x20')["trim"]();
  if (!_0x1e7883) return _0x18cef3["EOwfF"](_0x27c153, _0x18cef3["FYwLf"]);
  if (_0x18cef3["DaheH"](_0x1e7883["length"], 60)) return _0x18cef3["bedWf"](_0x27c153, _0x18cef3["DHhMj"]);
  await _0x18cef3["qmaRv"](ephoto, _0x97e252, _0x18cef3["HTtuh"], _0x1e7883);
};
