module["exports"] = async _0x33b6eb => {
  const _0x1589ed = {
      'IMzvN': function (_0x2491b2, _0x3af6ea) {
        return _0x2491b2(_0x3af6ea);
      },
      'jHLUe': "\u274C Provide text to decode.",
      'wRwpS': "base64",
      'hbfra': "utf8",
      'ggAuS': function (_0x1a797b, _0x450e52) {
        return _0x1a797b(_0x450e52);
      },
      'zPUri': function (_0x3221d2, _0x6176e0) {
        return _0x3221d2(_0x6176e0);
      },
      'GtFTm': "\u274C Invalid Base64 string!"
    },
    {
      reply: _0x28f9fb,
      args: _0x5cf4e3
    } = _0x33b6eb,
    _0x283e95 = _0x5cf4e3["join"]('\x20');
  if (!_0x283e95) return _0x1589ed["IMzvN"](_0x28f9fb, _0x1589ed["jHLUe"]);
  try {
    const _0x4bbe41 = Buffer["from"](_0x283e95, _0x1589ed["wRwpS"])["toString"](_0x1589ed["hbfra"]);
    return _0x1589ed["ggAuS"](_0x28f9fb, _0x4bbe41);
  } catch (_0x2c8e8c) {
    return _0x1589ed["zPUri"](_0x28f9fb, _0x1589ed["GtFTm"]);
  }
};
