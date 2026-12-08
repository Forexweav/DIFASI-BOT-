const config = require("../config"),
  defaults = require("../defaults"),
  VALID = ["off", "all", "groups", "dms"];
module["exports"] = async _0xb55647 => {
  const _0xb5eefe = {
      'Wectp': function (_0x2d00e2, _0x114689) {
        return _0x2d00e2(_0x114689);
      },
      'VanoF': "\u274C Owner/sudo only!",
      'YWWOv': "off",
      'TOYcK': function (_0x3206e3, _0x3e3f23) {
        return _0x3206e3(_0x3e3f23);
      },
      'OITGK': function (_0x42779f, _0x278d09) {
        return _0x42779f + _0x278d09;
      },
      'wlVJa': function (_0x4aadea, _0x12af6d) {
        return _0x4aadea + _0x12af6d;
      },
      'SaoZV': function (_0x5901ce, _0x466e91) {
        return _0x5901ce + _0x466e91;
      },
      'PvSzY': function (_0x2a545f, _0x56f4f) {
        return _0x2a545f + _0x56f4f;
      },
      'LMbYN': function (_0x550e11, _0xc214d7) {
        return _0x550e11 + _0xc214d7;
      },
      'iHghh': "\uD83D\uDC41\uFE0F *AUTO READ*\n",
      'aajVw': "\uD83D\uDCCD *Current:* ",
      'NxsgP': "*Usage:* .autoread <scope>\n",
      'ZaGmo': "\u2022 off    \u2014 disabled\n",
      'QFhaE': "\u2022 all    \u2014 everywhere\n",
      'CmahF': "\u2022 groups \u2014 groups only\n",
      'PXhoZ': "\u2022 dms    \u2014 DMs only\n",
      'fUbDg': function (_0x49032a, _0x2a3424) {
        return _0x49032a(_0x2a3424);
      },
      'JvGms': function (_0x5da4e3, _0x134e6b) {
        return _0x5da4e3 + _0x134e6b;
      },
      'xDYGf': function (_0x4fbcd7, _0x22ba0d) {
        return _0x4fbcd7 === _0x22ba0d;
      },
      'HaNxj': "\u274C *OFF* \u2014 Auto read disabled\n",
      'XKlaP': function (_0x29fb61, _0xf4ff7f) {
        return _0x29fb61 + _0xf4ff7f;
      },
      'APjeL': function (_0x42a997, _0x2797b2) {
        return _0x42a997 + _0x2797b2;
      },
      'xDztm': function (_0x25811e, _0x146522) {
        return _0x25811e + _0x146522;
      },
      'vqldf': "\u2705 *",
      'oSXCR': "* \u2014 Reading in "
    },
    {
      reply: _0x5e099a,
      args: _0xa2f1a7,
      isSudo: _0x4d0486
    } = _0xb55647;
  if (!_0x4d0486) return _0xb5eefe["Wectp"](_0x5e099a, _0xb5eefe["VanoF"]);
  const _0x51f6c9 = _0xa2f1a7[0]?.["toLowerCase"]();
  if (!_0x51f6c9 || !VALID["includes"](_0x51f6c9)) {
    const _0x308169 = config["autoRead"] ?? defaults["autoRead"] ?? _0xb5eefe["YWWOv"];
    return _0xb5eefe["TOYcK"](_0x5e099a, _0xb5eefe["OITGK"](_0xb5eefe["OITGK"](_0xb5eefe["OITGK"](_0xb5eefe["wlVJa"](_0xb5eefe["SaoZV"](_0xb5eefe["SaoZV"](_0xb5eefe["SaoZV"](_0xb5eefe["PvSzY"](_0xb5eefe["LMbYN"](_0xb5eefe["iHghh"], _0xb5eefe["aajVw"]), _0x308169), '\x0a'), _0xb5eefe["NxsgP"]), _0xb5eefe["ZaGmo"]), _0xb5eefe["QFhaE"]), _0xb5eefe["CmahF"]), _0xb5eefe["PXhoZ"]), ''));
  }
  config["autoRead"] = _0x51f6c9, await _0xb5eefe["fUbDg"](_0x5e099a, _0xb5eefe["SaoZV"](_0xb5eefe["JvGms"](_0xb5eefe["iHghh"], _0xb5eefe["xDYGf"](_0x51f6c9, _0xb5eefe["YWWOv"]) ? _0xb5eefe["HaNxj"] : _0xb5eefe["XKlaP"](_0xb5eefe["JvGms"](_0xb5eefe["APjeL"](_0xb5eefe["xDztm"](_0xb5eefe["vqldf"], _0x51f6c9["toUpperCase"]()), _0xb5eefe["oSXCR"]), _0x51f6c9), '\x0a')), ''));
};
