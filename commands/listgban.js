const {
    getGBanList
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x20bcbe => {
  const _0x2abb3f = {
      'OVHia': function (_0x359124, _0x5c3403) {
        return _0x359124 && _0x5c3403;
      },
      'IGgoL': function (_0x53ff8c, _0x12872a) {
        return _0x53ff8c(_0x12872a);
      },
      'RgPsR': "\u274C *owner and sudo!*",
      'AVUCV': function (_0x2fba4b) {
        return _0x2fba4b();
      },
      'mqgmZ': function (_0x2ada05, _0xcdc3ba) {
        return _0x2ada05(_0xcdc3ba);
      },
      'zqJuE': function (_0x459cb2, _0x364504) {
        return _0x459cb2 + _0x364504;
      },
      'JIbxU': "\uD83D\uDD28 *GROUP BAN LIST*\n",
      'YmoJM': "\u2705 No users group banned\n",
      'shtUv': function (_0x273444, _0x1c4fc1) {
        return _0x273444 + _0x1c4fc1;
      },
      'OoLzJ': function (_0x42fdc3, _0x4b43ca) {
        return _0x42fdc3 + _0x4b43ca;
      },
      'mDcKd': function (_0x1682f9, _0x5d0c37) {
        return _0x1682f9 + _0x5d0c37;
      },
      'ePKyQ': function (_0x1257fd, _0x343232) {
        return _0x1257fd + _0x343232;
      },
      'UwrPN': "\uD83D\uDD28 *GROUP BANS (",
      'XGRBU': ")*\n"
    },
    {
      reply: _0x3a3b07,
      isOwner: _0x34708c,
      isSudo: _0x181a92
    } = _0x20bcbe;
  if (_0x2abb3f["OVHia"](!_0x34708c, !_0x181a92)) return _0x2abb3f["IGgoL"](_0x3a3b07, _0x2abb3f["RgPsR"]);
  const _0x4601a9 = _0x2abb3f["AVUCV"](getGBanList)["filter"](_0x107c1d => _0x107c1d !== DEV);
  if (!_0x4601a9["length"]) return _0x2abb3f["mqgmZ"](_0x3a3b07, _0x2abb3f["zqJuE"](_0x2abb3f["zqJuE"](_0x2abb3f["JIbxU"], _0x2abb3f["YmoJM"]), ''));
  const _0xe46319 = _0x4601a9["map"]((_0x2e0ba1, _0xd245a8) => '' + (_0xd245a8 + 1) + ". +" + _0x2e0ba1)["join"]('\x0a');
  await _0x2abb3f["IGgoL"](_0x3a3b07, _0x2abb3f["shtUv"](_0x2abb3f["OoLzJ"](_0x2abb3f["OoLzJ"](_0x2abb3f["mDcKd"](_0x2abb3f["ePKyQ"](_0x2abb3f["UwrPN"], _0x4601a9["length"]), _0x2abb3f["XGRBU"]), _0xe46319), '\x0a'), ''));
};
