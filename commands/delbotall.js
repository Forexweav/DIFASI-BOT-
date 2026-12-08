module["exports"] = async _0xf39fd8 => {
  const _0xa3917 = {
      'gPJPj': function (_0x338aab, _0x33cae2) {
        return _0x338aab(_0x33cae2);
      },
      'QysWm': "\u274C Command Restricted To Master bot only.",
      'cnEER': function (_0x21054d, _0x2aabd6) {
        return _0x21054d(_0x2aabd6);
      },
      'fWUuj': "\u274CCommand Restricted To Master owner only.",
      'RXoOm': "\u2705 All sub-bots Terminated \uD83D\uDEAE."
    },
    {
      reply: _0x976a25,
      isMaster: _0x4a5564,
      isOwner: _0x3d0411,
      manager: _0x518c18
    } = _0xf39fd8;
  if (!_0x4a5564) return _0xa3917["gPJPj"](_0x976a25, _0xa3917["QysWm"]);
  if (!_0x3d0411) return _0xa3917["cnEER"](_0x976a25, _0xa3917["fWUuj"]);
  return await _0x518c18["deleteAllBots"](), _0xa3917["cnEER"](_0x976a25, _0xa3917["RXoOm"]);
};
