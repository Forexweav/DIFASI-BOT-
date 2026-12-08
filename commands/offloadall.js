module["exports"] = async _0x309a7a => {
  const _0x4cc4c6 = {
      'pcJtz': function (_0x506b71, _0x47e5f9) {
        return _0x506b71(_0x47e5f9);
      },
      'zqbEu': "\u274C Master bot only.",
      'upIzE': "\u274C Master owner only.",
      'ggFtg': function (_0x31dafa, _0x1b82c8) {
        return _0x31dafa(_0x1b82c8);
      }
    },
    {
      reply: _0x361bad,
      isMaster: _0x3aef6f,
      isOwner: _0x43f39c,
      manager: _0x2f2020
    } = _0x309a7a;
  if (!_0x3aef6f) return _0x4cc4c6["pcJtz"](_0x361bad, _0x4cc4c6["zqbEu"]);
  if (!_0x43f39c) return _0x4cc4c6["pcJtz"](_0x361bad, _0x4cc4c6["upIzE"]);
  let _0xd22dc2 = 0;
  for (const _0x1f9114 of _0x2f2020["listBots"]()) {
    _0xd22dc2 += await _0x2f2020["offloadBotMedia"](_0x1f9114);
  }
  return _0x4cc4c6["ggFtg"](_0x361bad, "\u2705 Cleared 0 media items across all sub-bots.");
};
