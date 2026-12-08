const ephoto = require("../lib/ephotoFactory");
module["exports"] = async _0x58c37b => {
  const _0x547476 = {
      'YRGmq': function (_0x5a65ef, _0x1d4fb2) {
        return _0x5a65ef(_0x1d4fb2);
      },
      'Rnrcg': "\u274C Please provide text!\n\nExample: .flagtext \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'AaLRs': function (_0x2a98c9, _0x375bf6) {
        return _0x2a98c9 > _0x375bf6;
      },
      'GtsBV': function (_0x1aa6cc, _0x4dbaf2) {
        return _0x1aa6cc(_0x4dbaf2);
      },
      'miIVF': "\u274C Text too long! Maximum 60 characters.",
      'sbQsd': function (_0x328d54, _0x3a22b5, _0xbf486b, _0x5c32e2) {
        return _0x328d54(_0x3a22b5, _0xbf486b, _0x5c32e2);
      },
      'MIBYr': "flagtext"
    },
    {
      args: _0x437dc3,
      reply: _0x25e3f6
    } = _0x58c37b,
    _0x2fc795 = _0x437dc3["join"]('\x20')["trim"]();
  if (!_0x2fc795) return _0x547476["YRGmq"](_0x25e3f6, _0x547476["Rnrcg"]);
  if (_0x547476["AaLRs"](_0x2fc795["length"], 60)) return _0x547476["GtsBV"](_0x25e3f6, _0x547476["miIVF"]);
  await _0x547476["sbQsd"](ephoto, _0x58c37b, _0x547476["MIBYr"], _0x2fc795);
};
