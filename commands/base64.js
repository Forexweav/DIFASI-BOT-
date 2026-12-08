module["exports"] = async _0x431c35 => {
  const _0x9a23ea = {
      'LYfZB': function (_0x3d2037, _0x1576a9) {
        return _0x3d2037 || _0x1576a9;
      },
      'qpRtO': function (_0x199f28, _0x4e7d59) {
        return _0x199f28(_0x4e7d59);
      },
      'UQCWj': function (_0x3ae951, _0x2b5740) {
        return _0x3ae951 + _0x2b5740;
      },
      'lYJiC': function (_0x295f67, _0x66a6e2) {
        return _0x295f67 + _0x66a6e2;
      },
      'OvTSu': function (_0x100105, _0x36ae77) {
        return _0x100105 + _0x36ae77;
      },
      'GWuBi': "\uD83D\uDD12 *BASE64*\n",
      'szZGL': "\u274C Usage:\n",
      'CdmAn': "\u2022 *.base64 encode <text>*\n",
      'gQZRq': "\u2022 *.base64 decode <text>*\n",
      'QOKtc': function (_0x5c2f96, _0x36800e) {
        return _0x5c2f96 === _0x36800e;
      },
      'hKSNQ': "encode",
      'WuXwt': "utf8",
      'bHhrI': "base64",
      'ihYpQ': function (_0xb964a5, _0x20bce9) {
        return _0xb964a5(_0x20bce9);
      },
      'njiOR': function (_0x3661b2, _0x1466f8) {
        return _0x3661b2 === _0x1466f8;
      },
      'zfvel': "decode",
      'NVOcO': "\u274C Invalid Base64 string!",
      'ljCXo': "\u274C Mode must be *encode* or *decode*"
    },
    {
      reply: _0x4d02cd,
      args: _0x58df88
    } = _0x431c35,
    _0x5af274 = _0x58df88[0]?.["toLowerCase"](),
    _0xe97de1 = _0x58df88["slice"](1)["join"]('\x20');
  if (_0x9a23ea["LYfZB"](!_0x5af274, !_0xe97de1)) return _0x9a23ea["qpRtO"](_0x4d02cd, _0x9a23ea["UQCWj"](_0x9a23ea["lYJiC"](_0x9a23ea["OvTSu"](_0x9a23ea["GWuBi"], _0x9a23ea["szZGL"]), _0x9a23ea["CdmAn"]), _0x9a23ea["gQZRq"]));
  if (_0x9a23ea["QOKtc"](_0x5af274, _0x9a23ea["hKSNQ"])) {
    const _0x53d69d = Buffer["from"](_0xe97de1, _0x9a23ea["WuXwt"])["toString"](_0x9a23ea["bHhrI"]);
    return _0x9a23ea["ihYpQ"](_0x4d02cd, _0x53d69d);
  } else {
    if (_0x9a23ea["njiOR"](_0x5af274, _0x9a23ea["zfvel"])) try {
      const _0x311e90 = Buffer["from"](_0xe97de1, _0x9a23ea["bHhrI"])["toString"](_0x9a23ea["WuXwt"]);
      return _0x9a23ea["ihYpQ"](_0x4d02cd, _0x311e90);
    } catch (_0x58f58d) {
      return _0x9a23ea["ihYpQ"](_0x4d02cd, _0x9a23ea["NVOcO"]);
    } else return _0x9a23ea["qpRtO"](_0x4d02cd, _0x9a23ea["ljCXo"]);
  }
};
