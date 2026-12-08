module["exports"] = async _0x58e736 => {
  const _0x18f8e1 = {
      'bVfZc': function (_0x366058, _0xf42c07) {
        return _0x366058(_0xf42c07);
      },
      'LjHkW': "\u274CCommand Restricted To Master bot only.",
      'SvLnY': function (_0x2260ee, _0x411bff) {
        return _0x2260ee(_0x411bff);
      },
      'xUQgH': "\u274C Command Restricted To Master owner only.",
      'PpxEH': function (_0x52e428, _0x22860d) {
        return _0x52e428(_0x22860d);
      },
      'fNPxF': "\u2705 All sub-bots Obliterated... Logged Out Successfully."
    },
    {
      reply: _0x421a37,
      isMaster: _0xf4f5c4,
      isOwner: _0x213422,
      manager: _0x2dd399
    } = _0x58e736;
  if (!_0xf4f5c4) return _0x18f8e1["bVfZc"](_0x421a37, _0x18f8e1["LjHkW"]);
  if (!_0x213422) return _0x18f8e1["SvLnY"](_0x421a37, _0x18f8e1["xUQgH"]);
  return await _0x2dd399["logoutAllBots"](), _0x18f8e1["PpxEH"](_0x421a37, _0x18f8e1["fNPxF"]);
};
