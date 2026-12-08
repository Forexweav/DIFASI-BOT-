module["exports"] = async _0x4af498 => {
  const _0x154bfe = {
      'FxawM': function (_0x7c351e, _0xf87b2b) {
        return _0x7c351e(_0xf87b2b);
      },
      'abIKf': "\u274C Command Restricted To Master bot only.",
      'wRIfD': "\u274C Commnad Restricted To Master owner only.",
      'BaaXx': "\u274C Usage: .disconnect <botID>",
      'eJdim': "\u274C Error : BotID not found.",
      'cjFKE': function (_0x14a99b, _0x35efc1) {
        return _0x14a99b(_0x35efc1);
      }
    },
    {
      reply: _0x69625b,
      args: _0x530aec,
      isMaster: _0x520f46,
      isOwner: _0x4907c4,
      manager: _0x3d4d3f
    } = _0x4af498;
  if (!_0x520f46) return _0x154bfe["FxawM"](_0x69625b, _0x154bfe["abIKf"]);
  if (!_0x4907c4) return _0x154bfe["FxawM"](_0x69625b, _0x154bfe["wRIfD"]);
  const _0x32774a = _0x530aec[0]?.["trim"]();
  if (!_0x32774a) return _0x154bfe["FxawM"](_0x69625b, _0x154bfe["BaaXx"]);
  const _0xcfe94f = await _0x3d4d3f["logoutBot"](_0x32774a);
  if (!_0xcfe94f) return _0x154bfe["FxawM"](_0x69625b, _0x154bfe["eJdim"]);
  return _0x154bfe["cjFKE"](_0x69625b, "\u2705 Success : " + _0x32774a + " disconnected & logged out.");
};
