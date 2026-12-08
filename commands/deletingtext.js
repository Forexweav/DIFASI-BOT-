const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x2b19b5 => {
  const _0x23c621 = {
      'HSSik': function (_0x3ea204, _0x176716) {
        return _0x3ea204(_0x176716);
      },
      'qFCAI': "\u274C Please provide text!\n\nExample: .deletingtext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'EecqR': function (_0x5c3f56, _0x33bff2) {
        return _0x5c3f56 > _0x33bff2;
      },
      'xnLJr': function (_0x49c405, _0x4310b3) {
        return _0x49c405(_0x4310b3);
      },
      'pVZfi': "\u274C Text too long! Maximum 60 characters.",
      'fllxF': function (_0x291b1a, _0xa9bcc5, _0x3f3b78, _0xccb3b5) {
        return _0x291b1a(_0xa9bcc5, _0x3f3b78, _0xccb3b5);
      },
      'OkqFv': "deletingtext"
    },
    {
      args: _0x4a043b,
      reply: _0x2b650b
    } = _0x2b19b5,
    _0x1780d5 = _0x4a043b["join"]('\x20')["trim"]();
  if (!_0x1780d5) return _0x23c621["HSSik"](_0x2b650b, _0x23c621["qFCAI"]);
  if (_0x23c621["EecqR"](_0x1780d5["length"], 60)) return _0x23c621["xnLJr"](_0x2b650b, _0x23c621["pVZfi"]);
  await _0x23c621["fllxF"](ephoto, _0x2b19b5, _0x23c621["OkqFv"], _0x1780d5);
};
