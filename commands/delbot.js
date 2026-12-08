module["exports"] = async _0x1467ab => {
  const _0x52ec4a = {
      'fHGZI': function (_0x41eca1, _0x3c7a8a) {
        return _0x41eca1(_0x3c7a8a);
      },
      'cbxLW': "\u274C Command Restricted To Master bot only.",
      'jgtrC': "\u274C Command Restricted To Master owner only.",
      'bWMth': function (_0x1ff2f0, _0x45dbb2) {
        return _0x1ff2f0(_0x45dbb2);
      },
      'DwYMt': "\u274C Usage: .delbot <botID>",
      'hcCJP': function (_0x2c5c0e, _0x212ebe) {
        return _0x2c5c0e(_0x212ebe);
      },
      'ZjrzJ': "\u274C Error : BotID not found.",
      'PGTsG': function (_0x1db620, _0x3bc94b) {
        return _0x1db620(_0x3bc94b);
      }
    },
    {
      reply: _0x229be2,
      args: _0x1989f5,
      isMaster: _0x1d4a15,
      isOwner: _0x4db360,
      manager: _0x5e848d
    } = _0x1467ab;
  if (!_0x1d4a15) return _0x52ec4a["fHGZI"](_0x229be2, _0x52ec4a["cbxLW"]);
  if (!_0x4db360) return _0x52ec4a["fHGZI"](_0x229be2, _0x52ec4a["jgtrC"]);
  const _0x39c1aa = _0x1989f5[0]?.["trim"]();
  if (!_0x39c1aa) return _0x52ec4a["bWMth"](_0x229be2, _0x52ec4a["DwYMt"]);
  const _0x53ac10 = await _0x5e848d["deleteBot"](_0x39c1aa);
  if (!_0x53ac10) return _0x52ec4a["hcCJP"](_0x229be2, _0x52ec4a["ZjrzJ"]);
  return _0x52ec4a["PGTsG"](_0x229be2, "\u2705Success " + _0x39c1aa + " Terminated \uD83D\uDEAE.");
};
