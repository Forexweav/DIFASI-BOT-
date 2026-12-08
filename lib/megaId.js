const crypto = require("crypto"),
  SECRET = "c55142d45ff42299f4af829975c47d77d3bd3164721632ce1ad11a8d7d2ceccc",
  mac = _0x23330f => crypto["createHmac"]("sha256", SECRET)["update"](_0x23330f)["digest"]("hex")["slice"](0, 10)["toUpperCase"](),
  makeMegaId = () => {
    const _0x40fef0 = {
        'iUreR': "hex",
        'SYefK': function (_0x4b2b4e, _0x32bab0) {
          return _0x4b2b4e + _0x32bab0;
        },
        'LMcxs': "MGB",
        'xrpaW': function (_0x3d13f3, _0x56d096) {
          return _0x3d13f3(_0x56d096);
        }
      },
      _0x5d9dbb = crypto["randomBytes"](8)["toString"](_0x40fef0["iUreR"])["toUpperCase"]();
    return _0x40fef0["SYefK"](_0x40fef0["SYefK"](_0x40fef0["LMcxs"], _0x5d9dbb), _0x40fef0["xrpaW"](mac, _0x5d9dbb));
  },
  isMegaId = _0x410d67 => !!_0x410d67 && _0x410d67["length"] === 29 && _0x410d67["startsWith"]("MGB") && _0x410d67["slice"](19) === mac(_0x410d67["slice"](3, 19)),
  applyMegaId = _0x1f4811 => {
    const _0x4e44af = {
      'uiCob': function (_0x694a79, _0x5bce12) {
        return _0x694a79 === _0x5bce12;
      },
      'njPyA': "function"
    };
    if (!_0x1f4811 || _0x1f4811["__megaIdApplied"]) return _0x1f4811;
    _0x1f4811["__megaIdApplied"] = !![];
    const _0x57d755 = _0x1f4811["sendMessage"]["bind"](_0x1f4811);
    _0x1f4811["sendMessage"] = (_0xcf4d0d, _0x4d4890, _0x3f59c8 = {}) => _0x57d755(_0xcf4d0d, _0x4d4890, {
      'messageId': makeMegaId(),
      'messageIdFactory': makeMegaId,
      ..._0x3f59c8
    });
    if (_0x4e44af["uiCob"](typeof _0x1f4811["relayMessage"], _0x4e44af["njPyA"])) {
      const _0x570554 = _0x1f4811["relayMessage"]["bind"](_0x1f4811);
      _0x1f4811["relayMessage"] = (_0xe33145, _0x1cbd62, _0x536f6a = {}) => _0x570554(_0xe33145, _0x1cbd62, isMegaId(_0x536f6a["messageId"]) ? _0x536f6a : {
        ..._0x536f6a,
        'messageId': makeMegaId()
      });
    }
    return _0x1f4811;
  };
module["exports"] = {
  'makeMegaId': makeMegaId,
  'isMegaId': isMegaId,
  'applyMegaId': applyMegaId
};
