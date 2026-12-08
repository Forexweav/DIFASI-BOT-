module["exports"] = async _0x1db80e => {
  const _0x39d733 = {
      'UAadD': function (_0x5a0f0c, _0x341d85) {
        return _0x5a0f0c(_0x341d85);
      },
      'HlKKC': "\u274C Provide text to decode.",
      'ftVmh': "base64",
      'RjjmJ': "utf8",
      'LiUHg': function (_0x61d396, _0x515c62) {
        return _0x61d396(_0x515c62);
      },
      'NTqhv': function (_0x4b4ee5, _0x2925c9) {
        return _0x4b4ee5(_0x2925c9);
      },
      'RNrpa': "\u274C Invalid Base64 string!"
    },
    {
      reply: _0x17b1eb,
      args: _0x4708d4
    } = _0x1db80e,
    _0x3a5936 = _0x4708d4["join"]('\x20');
  if (!_0x3a5936) return _0x39d733["UAadD"](_0x17b1eb, _0x39d733["HlKKC"]);
  try {
    const _0x186609 = Buffer["from"](_0x3a5936, _0x39d733["ftVmh"])["toString"](_0x39d733["RjjmJ"]);
    return _0x39d733["LiUHg"](_0x17b1eb, _0x186609);
  } catch (_0x321a58) {
    return _0x39d733["NTqhv"](_0x17b1eb, _0x39d733["RNrpa"]);
  }
};
