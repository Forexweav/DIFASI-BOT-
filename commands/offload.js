module["exports"] = async _0x31e720 => {
  const _0x5336b7 = {
      'DyQrt': function (_0x1f4ed9, _0x4d9ccb) {
        return _0x1f4ed9(_0x4d9ccb);
      },
      'ptLRj': "\u274C Command Restricted To Master bot only.",
      'HyNeS': "\u274CCommand Restricted Master owner only.",
      'FJAOi': function (_0x4ce7f8, _0x2a0b79) {
        return _0x4ce7f8(_0x2a0b79);
      },
      'clPhD': "\u274C Usage: .offload <botID>",
      'RFLUp': function (_0x33474a, _0x409374) {
        return _0x33474a === _0x409374;
      },
      'WBwDr': function (_0xad0004, _0x105a91) {
        return _0xad0004(_0x105a91);
      },
      'HwDvY': "\u274C Error : Bot not found."
    },
    {
      reply: _0x3d856d,
      args: _0x4a6912,
      isMaster: _0xd4ce38,
      isOwner: _0x2daa9a,
      manager: _0x4d2190
    } = _0x31e720;
  if (!_0xd4ce38) return _0x5336b7["DyQrt"](_0x3d856d, _0x5336b7["ptLRj"]);
  if (!_0x2daa9a) return _0x5336b7["DyQrt"](_0x3d856d, _0x5336b7["HyNeS"]);
  const _0xcbe1f = _0x4a6912[0]?.["trim"]();
  if (!_0xcbe1f) return _0x5336b7["FJAOi"](_0x3d856d, _0x5336b7["clPhD"]);
  const _0x2b3a38 = await _0x4d2190["offloadBotMedia"](_0xcbe1f);
  if (_0x5336b7["RFLUp"](_0x2b3a38, null)) return _0x5336b7["WBwDr"](_0x3d856d, _0x5336b7["HwDvY"]);
  return _0x5336b7["WBwDr"](_0x3d856d, "\u2705 Cleared " + _0x2b3a38 + " media items for " + _0xcbe1f + '.');
};
