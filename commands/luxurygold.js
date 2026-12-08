const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x56b841 => {
  const _0x1301a2 = {
      'GKScI': function (_0x4c6992, _0x302529) {
        return _0x4c6992(_0x302529);
      },
      'vGPkx': "\u274C Please provide text!\n\nExample: .luxurygold \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'NmpBV': function (_0x5f48f7, _0x1ac6eb) {
        return _0x5f48f7 > _0x1ac6eb;
      },
      'dRBOc': function (_0xde8eb4, _0x5de435) {
        return _0xde8eb4(_0x5de435);
      },
      'MjcSa': "\u274C Text too long! Maximum 60 characters.",
      'jMVwG': function (_0x59ba57, _0x46027a, _0x3eb0d3, _0x3fb375) {
        return _0x59ba57(_0x46027a, _0x3eb0d3, _0x3fb375);
      },
      'CPtus': "luxurygold"
    },
    {
      args: _0xc3a0b2,
      reply: _0x488eb6
    } = _0x56b841,
    _0x534895 = _0xc3a0b2["join"]('\x20')["trim"]();
  if (!_0x534895) return _0x1301a2["GKScI"](_0x488eb6, _0x1301a2["vGPkx"]);
  if (_0x1301a2["NmpBV"](_0x534895["length"], 60)) return _0x1301a2["dRBOc"](_0x488eb6, _0x1301a2["MjcSa"]);
  await _0x1301a2["jMVwG"](ephoto, _0x56b841, _0x1301a2["CPtus"], _0x534895);
};
