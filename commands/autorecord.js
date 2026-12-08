const config = require("../config"),
  defaults = require("../defaults"),
  VALID = ["off", "all", "groups", "dms"];
module["exports"] = async _0x70a912 => {
  const _0x4e88a2 = {
      'nawJi': function (_0x2f3abd, _0x109df5) {
        return _0x2f3abd(_0x109df5);
      },
      'PEirs': "\u274C Owner/sudo only!",
      'fgwHu': "off",
      'XvEoT': function (_0x1121e0, _0x25f263) {
        return _0x1121e0(_0x25f263);
      },
      'NTxPQ': function (_0x1ed61b, _0x5bfa72) {
        return _0x1ed61b + _0x5bfa72;
      },
      'NrMys': function (_0x350be2, _0x3eaa31) {
        return _0x350be2 + _0x3eaa31;
      },
      'SSCNp': function (_0x101631, _0x5b843b) {
        return _0x101631 + _0x5b843b;
      },
      'DuXlJ': function (_0x3a7452, _0xae4801) {
        return _0x3a7452 + _0xae4801;
      },
      'XSAqX': function (_0x370a94, _0x5512ba) {
        return _0x370a94 + _0x5512ba;
      },
      'KpvOe': "\uD83C\uDF99\uFE0F *AUTO RECORD*\n",
      'wEHuo': "\uD83D\uDCCD *Current:* ",
      'WyUQG': "*Usage:* .autorecord <scope>\n",
      'YexNh': "\u2022 off    \u2014 disabled\n",
      'DHTRx': "\u2022 all    \u2014 everywhere\n",
      'gLgmH': "\u2022 groups \u2014 groups only\n",
      'KXKhs': "\u2022 dms    \u2014 DMs only\n",
      'LnVhv': function (_0x23600c, _0x2da0b6) {
        return _0x23600c !== _0x2da0b6;
      },
      'AXJbA': function (_0x173131, _0x46603c) {
        return _0x173131 + _0x46603c;
      },
      'DJesD': function (_0x26e1b5, _0x57a4aa) {
        return _0x26e1b5 === _0x57a4aa;
      },
      'wvSGP': "\u274C *OFF* \u2014 Recording indicator disabled\n",
      'ofpRD': function (_0x25a06a, _0x15537e) {
        return _0x25a06a + _0x15537e;
      },
      'LqkVf': function (_0x150999, _0x37f1c5) {
        return _0x150999 + _0x37f1c5;
      },
      'VqFhL': function (_0x5d09c1, _0x3bb707) {
        return _0x5d09c1 + _0x3bb707;
      },
      'XDdbo': "\u2705 *",
      'ZsxOU': "* \u2014 Recording in ",
      'hMQnd': "_Auto Type + RecordType disabled_\n"
    },
    {
      reply: _0x1e21d9,
      args: _0x57f2d7,
      isSudo: _0x198db8
    } = _0x70a912;
  if (!_0x198db8) return _0x4e88a2["nawJi"](_0x1e21d9, _0x4e88a2["PEirs"]);
  const _0x39dd43 = _0x57f2d7[0]?.["toLowerCase"]();
  if (!_0x39dd43 || !VALID["includes"](_0x39dd43)) {
    const _0x2a120f = config["autoRecord"] ?? defaults["autoRecord"] ?? _0x4e88a2["fgwHu"];
    return _0x4e88a2["XvEoT"](_0x1e21d9, _0x4e88a2["NTxPQ"](_0x4e88a2["NrMys"](_0x4e88a2["NTxPQ"](_0x4e88a2["SSCNp"](_0x4e88a2["DuXlJ"](_0x4e88a2["XSAqX"](_0x4e88a2["SSCNp"](_0x4e88a2["SSCNp"](_0x4e88a2["SSCNp"](_0x4e88a2["KpvOe"], _0x4e88a2["wEHuo"]), _0x2a120f), '\x0a'), _0x4e88a2["WyUQG"]), _0x4e88a2["YexNh"]), _0x4e88a2["DHTRx"]), _0x4e88a2["gLgmH"]), _0x4e88a2["KXKhs"]), ''));
  }
  _0x4e88a2["LnVhv"](_0x39dd43, _0x4e88a2["fgwHu"]) && (config["autoType"] = _0x4e88a2["fgwHu"], config["autoRecordType"] = _0x4e88a2["fgwHu"]), config["autoRecord"] = _0x39dd43, await _0x4e88a2["XvEoT"](_0x1e21d9, _0x4e88a2["XSAqX"](_0x4e88a2["AXJbA"](_0x4e88a2["KpvOe"], _0x4e88a2["DJesD"](_0x39dd43, _0x4e88a2["fgwHu"]) ? _0x4e88a2["wvSGP"] : _0x4e88a2["NrMys"](_0x4e88a2["ofpRD"](_0x4e88a2["LqkVf"](_0x4e88a2["VqFhL"](_0x4e88a2["AXJbA"](_0x4e88a2["XDdbo"], _0x39dd43["toUpperCase"]()), _0x4e88a2["ZsxOU"]), _0x39dd43), '\x0a'), _0x4e88a2["hMQnd"])), ''));
};
