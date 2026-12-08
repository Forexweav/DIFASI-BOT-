const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x93db53 => {
  const _0x1c376e = {
      'GKsgp': function (_0x48f887, _0x33782a) {
        return _0x48f887(_0x33782a);
      },
      'bIIrr': "\u274C Please provide text!\n\nExample: .royaltext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'ZUyvZ': function (_0x6e0041, _0x30b428) {
        return _0x6e0041 > _0x30b428;
      },
      'MDLsn': function (_0x56e4db, _0x3680a9) {
        return _0x56e4db(_0x3680a9);
      },
      'WgwSK': "\u274C Text too long! Maximum 60 characters.",
      'PEpET': function (_0x103404, _0x504545, _0x3c53e8, _0x318017) {
        return _0x103404(_0x504545, _0x3c53e8, _0x318017);
      },
      'eWzQU': "royaltext"
    },
    {
      args: _0x4100a0,
      reply: _0x2ac9ca
    } = _0x93db53,
    _0x31d716 = _0x4100a0["join"]('\x20')["trim"]();
  if (!_0x31d716) return _0x1c376e["GKsgp"](_0x2ac9ca, _0x1c376e["bIIrr"]);
  if (_0x1c376e["ZUyvZ"](_0x31d716["length"], 60)) return _0x1c376e["MDLsn"](_0x2ac9ca, _0x1c376e["WgwSK"]);
  await _0x1c376e["PEpET"](ephoto, _0x93db53, _0x1c376e["eWzQU"], _0x31d716);
};
