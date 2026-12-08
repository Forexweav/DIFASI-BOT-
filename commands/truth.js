const {
  readData,
  randItem
} = require("../lib/utils");
module["exports"] = async _0x476cc9 => {
  const _0x4e0c92 = {
      'HZqBB': function (_0x15a6a7, _0x1dcaa2) {
        return _0x15a6a7(_0x1dcaa2);
      },
      'qHpMW': "truths.json",
      'nZWTz': function (_0x577379, _0x19a655) {
        return _0x577379(_0x19a655);
      },
      'HCeqn': "\u274C No truths found!"
    },
    {
      reply: _0x4f4426,
      sender: _0x5610e4
    } = _0x476cc9,
    _0x2bbc01 = _0x4e0c92["HZqBB"](readData, _0x4e0c92["qHpMW"]);
  if (!_0x2bbc01["length"]) return _0x4e0c92["nZWTz"](_0x4f4426, _0x4e0c92["HCeqn"]);
  const {
    truth: _0x11e7e6
  } = _0x4e0c92["HZqBB"](randItem, _0x2bbc01);
  await _0x4e0c92["HZqBB"](_0x4f4426, "\uD83C\uDFAF *Truth or Dare \u2014 TRUTH*\n\n@" + _0x5610e4["split"]('@')[0] + ", answer honestly:\n\n\u2753 _" + _0x11e7e6 + '_');
};
