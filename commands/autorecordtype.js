const config = require("../config"),
  defaults = require("../defaults"),
  VALID = ["off", "all", "groups", "dms"];
module["exports"] = async _0x1d29fe => {
  const _0x12b152 = {
      'uAqDr': function (_0x3c99b6, _0x1e9d72) {
        return _0x3c99b6(_0x1e9d72);
      },
      'ZbjVA': "\u274C Owner/sudo only!",
      'wjRAU': "off",
      'hAPLd': function (_0x5cfe54, _0x588528) {
        return _0x5cfe54(_0x588528);
      },
      'MfjpC': function (_0x2dd9b1, _0x4b9737) {
        return _0x2dd9b1 + _0x4b9737;
      },
      'pukhW': function (_0x12f01c, _0x1e3c94) {
        return _0x12f01c + _0x1e3c94;
      },
      'eGICp': function (_0x323aba, _0x1833d9) {
        return _0x323aba + _0x1833d9;
      },
      'kjsSz': function (_0x2ff471, _0x13e5f2) {
        return _0x2ff471 + _0x13e5f2;
      },
      'hHWIl': function (_0x3e822c, _0x2b531b) {
        return _0x3e822c + _0x2b531b;
      },
      'VJOeT': function (_0x2e3a35, _0xf87899) {
        return _0x2e3a35 + _0xf87899;
      },
      'wfPLN': function (_0x58c7c6, _0x54dd5d) {
        return _0x58c7c6 + _0x54dd5d;
      },
      'ytIwh': "\uD83C\uDFAD *AUTO RECORD TYPE*\n",
      'Acahm': "\uD83D\uDCCD *Current:* ",
      'JXLod': "*Usage:* .autorecordtype <scope>\n",
      'gnrJw': "\u2022 off    \u2014 disabled\n",
      'gOhHo': "\u2022 all    \u2014 everywhere\n",
      'CqNYU': "\u2022 groups \u2014 groups only\n",
      'ZttIJ': "\u2022 dms    \u2014 DMs only\n",
      'wBzMy': "_Alternates record + type randomly_\n",
      'ogcOJ': function (_0x50dd8e, _0x1f6781) {
        return _0x50dd8e !== _0x1f6781;
      },
      'zXivs': function (_0x218657, _0x46667f) {
        return _0x218657 + _0x46667f;
      },
      'adudl': function (_0x442c3a, _0x495c3f) {
        return _0x442c3a === _0x495c3f;
      },
      'KfzpF': "\u274C *OFF* \u2014 Record+Type flex disabled\n",
      'tkpVE': function (_0x2d1775, _0x5c2a31) {
        return _0x2d1775 + _0x5c2a31;
      },
      'eBeok': function (_0x53d9ce, _0xd48f3c) {
        return _0x53d9ce + _0xd48f3c;
      },
      'mUCKW': "\u2705 *",
      'pgUXK': "* \u2014 Flex in ",
      'IAUss': "_Auto Type + Auto Record disabled_\n"
    },
    {
      reply: _0x4e73e7,
      args: _0x5833fe,
      isSudo: _0x3f933e
    } = _0x1d29fe;
  if (!_0x3f933e) return _0x12b152["uAqDr"](_0x4e73e7, _0x12b152["ZbjVA"]);
  const _0x3d0043 = _0x5833fe[0]?.["toLowerCase"]();
  if (!_0x3d0043 || !VALID["includes"](_0x3d0043)) {
    const _0x22151c = config["autoRecordType"] ?? defaults["autoRecordType"] ?? _0x12b152["wjRAU"];
    return _0x12b152["hAPLd"](_0x4e73e7, _0x12b152["MfjpC"](_0x12b152["pukhW"](_0x12b152["MfjpC"](_0x12b152["MfjpC"](_0x12b152["eGICp"](_0x12b152["kjsSz"](_0x12b152["hHWIl"](_0x12b152["kjsSz"](_0x12b152["VJOeT"](_0x12b152["wfPLN"](_0x12b152["ytIwh"], _0x12b152["Acahm"]), _0x22151c), '\x0a'), _0x12b152["JXLod"]), _0x12b152["gnrJw"]), _0x12b152["gOhHo"]), _0x12b152["CqNYU"]), _0x12b152["ZttIJ"]), _0x12b152["wBzMy"]), ''));
  }
  _0x12b152["ogcOJ"](_0x3d0043, _0x12b152["wjRAU"]) && (config["autoType"] = _0x12b152["wjRAU"], config["autoRecord"] = _0x12b152["wjRAU"]), config["autoRecordType"] = _0x3d0043, await _0x12b152["hAPLd"](_0x4e73e7, _0x12b152["zXivs"](_0x12b152["eGICp"](_0x12b152["ytIwh"], _0x12b152["adudl"](_0x3d0043, _0x12b152["wjRAU"]) ? _0x12b152["KfzpF"] : _0x12b152["tkpVE"](_0x12b152["MfjpC"](_0x12b152["pukhW"](_0x12b152["zXivs"](_0x12b152["eBeok"](_0x12b152["mUCKW"], _0x3d0043["toUpperCase"]()), _0x12b152["pgUXK"]), _0x3d0043), '\x0a'), _0x12b152["IAUss"])), ''));
};
