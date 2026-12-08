const {
  getGroupSettings
} = require("../lib/utils");
module["exports"] = async _0xe9acc7 => {
  const _0x4669e4 = {
      'JewNn': function (_0x2eca1d, _0x12e1a5) {
        return _0x2eca1d(_0x12e1a5);
      },
      'XUBql': "\u274C Command restricted to groups only",
      'mRdyd': function (_0x3d0cf9, _0x56ad2e) {
        return _0x3d0cf9(_0x56ad2e);
      },
      'KMFJp': "\u274C There are No bad words set",
      'rzYxt': function (_0x5b01d2, _0x34edb0) {
        return _0x5b01d2 + _0x34edb0;
      },
      'HujbQ': "\u2705 Bad words (",
      'cTjCM': "):\n"
    },
    {
      reply: _0x4a78f1,
      jid: _0x3c8451,
      fromGroup: _0x548860
    } = _0xe9acc7;
  if (!_0x548860) return _0x4669e4["JewNn"](_0x4a78f1, _0x4669e4["XUBql"]);
  const _0x1c61f7 = _0x4669e4["JewNn"](getGroupSettings, _0x3c8451),
    _0x26f3f8 = _0x1c61f7["customBadWords"] || [];
  if (!_0x26f3f8["length"]) return _0x4669e4["mRdyd"](_0x4a78f1, _0x4669e4["KMFJp"]);
  await _0x4669e4["JewNn"](_0x4a78f1, _0x4669e4["rzYxt"](_0x4669e4["rzYxt"](_0x4669e4["rzYxt"](_0x4669e4["HujbQ"], _0x26f3f8["length"]), _0x4669e4["cTjCM"]), _0x26f3f8["map"]((_0x11f0a5, _0x1f9b25) => _0x1f9b25 + 1 + '.\x20' + _0x11f0a5)["join"]('\x0a')));
};
