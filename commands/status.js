const os = require('os'),
  {
    formatBytes,
    formatUptime
  } = require("../lib/utils");
module["exports"] = async _0x8a99ff => {
  const _0xb7d6d1 = {
      'yGUjb': function (_0x5530c1, _0x41452a) {
        return _0x5530c1 - _0x41452a;
      },
      'WUMHU': function (_0x540f35, _0x1b1aab) {
        return _0x540f35 * _0x1b1aab;
      },
      'HCXsg': function (_0x16593e, _0xc3265d) {
        return _0x16593e / _0xc3265d;
      },
      'HDMRe': function (_0x8bc971, _0x40ad75) {
        return _0x8bc971(_0x40ad75);
      },
      'Hkabm': "Unknown",
      'jYWzF': function (_0xa1da23, _0x4c8665) {
        return _0xa1da23(_0x4c8665);
      },
      'OHBXv': function (_0x600a89, _0x4b9250) {
        return _0x600a89 + _0x4b9250;
      },
      'IMOcI': function (_0x2bda17, _0x1edc4d) {
        return _0x2bda17 + _0x1edc4d;
      },
      'cwSSP': function (_0x26ec79, _0x186f6e) {
        return _0x26ec79 + _0x186f6e;
      },
      'HuupM': function (_0x44c57c, _0x3dd6b1) {
        return _0x44c57c + _0x3dd6b1;
      },
      'nOqKD': function (_0x1f4c4f, _0x4dd5fd) {
        return _0x1f4c4f + _0x4dd5fd;
      },
      'djVgC': function (_0x4aa8f9, _0x17dcf6) {
        return _0x4aa8f9 + _0x17dcf6;
      },
      'Rlxfc': function (_0x177b9a, _0x2f2925) {
        return _0x177b9a + _0x2f2925;
      },
      'anjII': function (_0xac843f, _0x519c4a) {
        return _0xac843f + _0x519c4a;
      },
      'rIxZt': function (_0x485738, _0x4162f6) {
        return _0x485738 + _0x4162f6;
      },
      'AFGhD': function (_0x439d38, _0x932f1c) {
        return _0x439d38 + _0x932f1c;
      },
      'bWWoe': function (_0x59726b, _0x2465ba) {
        return _0x59726b + _0x2465ba;
      },
      'xXZxo': function (_0x1f1021, _0x27e3b2) {
        return _0x1f1021 + _0x27e3b2;
      },
      'ITvRy': function (_0x4d7538, _0x1e982a) {
        return _0x4d7538 + _0x1e982a;
      },
      'pOgQb': function (_0x48afb1, _0x6baf) {
        return _0x48afb1 + _0x6baf;
      },
      'uEhUp': function (_0x4a97fb, _0x465a4c) {
        return _0x4a97fb + _0x465a4c;
      },
      'pbpnZ': function (_0x25e359, _0x38e999) {
        return _0x25e359 + _0x38e999;
      },
      'UCvdK': function (_0x520cd6, _0x2ef20d) {
        return _0x520cd6 + _0x2ef20d;
      },
      'cPDGh': function (_0x259baa, _0x344d85) {
        return _0x259baa + _0x344d85;
      },
      'kEMgU': function (_0x3fa348, _0x533fad) {
        return _0x3fa348 + _0x533fad;
      },
      'dWDxq': function (_0x413686, _0x48a8fe) {
        return _0x413686 + _0x48a8fe;
      },
      'hnAWA': function (_0x3de126, _0x39e11f) {
        return _0x3de126 + _0x39e11f;
      },
      'pVUVg': function (_0x4eb4b9, _0x566ac2) {
        return _0x4eb4b9 + _0x566ac2;
      },
      'FJxdW': function (_0x2df7f8, _0x37336d) {
        return _0x2df7f8 + _0x37336d;
      },
      'irkWd': function (_0x8ef7ed, _0x4c6cfe) {
        return _0x8ef7ed + _0x4c6cfe;
      },
      'ywkVa': function (_0x2a9773, _0x328d10) {
        return _0x2a9773 + _0x328d10;
      },
      'FwTdj': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'ygqmB': "\u2503 \uD83D\uDCCA *SYSTEM STATUS*\n",
      'PhYbo': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'Okwtt': "\u2503 \uD83D\uDDA5\uFE0F *OS Info*\n",
      'EGCYy': "\u2503 \u2022 Platform: ",
      'LVzEi': "\u2503 \u2022 Release: ",
      'UvVXK': "\u2503 \u2022 Arch: ",
      'Ifmij': "\u2503 \u2022 Hostname: ",
      'HsfLt': "\u2503 \uD83D\uDCBE *Memory*\n",
      'lizYf': "\u2503 \u2022 Total: ",
      'xocnK': function (_0x258865, _0x32920f) {
        return _0x258865(_0x32920f);
      },
      'NVkHJ': "\u2503 \u2022 Used:  ",
      'NMynk': "%)\n",
      'WHKYI': "\u2503 \u2022 Free:  ",
      'QwXvn': function (_0x1a2ee7, _0x5cdb13) {
        return _0x1a2ee7(_0x5cdb13);
      },
      'lvwPB': "\u2503 \uD83D\uDDA5\uFE0F *CPU*\n",
      'IZSen': "\u2503 \u2022 ",
      'bCDnT': "\u2503 \u2022 Cores: ",
      'ueTVc': "\u2503 \u23F1\uFE0F *Uptime*\n",
      'bNEWl': "\u2503 \u2022 System: ",
      'MJWQw': "\u2503 \u2022 Bot: ",
      'OjdBQ': "\u2503 \uD83D\uDFE2 *Node.js:* ",
      'rkArG': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      reply: _0x415b4c
    } = _0x8a99ff,
    _0xb191bd = os["platform"](),
    _0x50b32d = os["release"](),
    _0x446376 = os["arch"](),
    _0x3266c7 = os["hostname"](),
    _0x1ded91 = os["totalmem"](),
    _0x2c1e50 = os["freemem"](),
    _0x2786fe = _0xb7d6d1["yGUjb"](_0x1ded91, _0x2c1e50),
    _0x1e7766 = _0xb7d6d1["WUMHU"](_0xb7d6d1["HCXsg"](_0x2786fe, _0x1ded91), 100)["toFixed"](1),
    _0x548232 = _0xb7d6d1["HDMRe"](formatUptime, os["uptime"]()),
    _0x19dbe4 = _0xb7d6d1["HDMRe"](formatUptime, process["uptime"]()),
    _0x2a7ad0 = process["version"],
    _0x222ff5 = os["cpus"](),
    _0x582b65 = _0x222ff5[0]?.["model"] || _0xb7d6d1["Hkabm"];
  await _0xb7d6d1["jYWzF"](_0x415b4c, _0xb7d6d1["OHBXv"](_0xb7d6d1["IMOcI"](_0xb7d6d1["cwSSP"](_0xb7d6d1["HuupM"](_0xb7d6d1["IMOcI"](_0xb7d6d1["OHBXv"](_0xb7d6d1["OHBXv"](_0xb7d6d1["nOqKD"](_0xb7d6d1["djVgC"](_0xb7d6d1["Rlxfc"](_0xb7d6d1["nOqKD"](_0xb7d6d1["OHBXv"](_0xb7d6d1["IMOcI"](_0xb7d6d1["OHBXv"](_0xb7d6d1["HuupM"](_0xb7d6d1["djVgC"](_0xb7d6d1["anjII"](_0xb7d6d1["HuupM"](_0xb7d6d1["rIxZt"](_0xb7d6d1["AFGhD"](_0xb7d6d1["OHBXv"](_0xb7d6d1["bWWoe"](_0xb7d6d1["anjII"](_0xb7d6d1["IMOcI"](_0xb7d6d1["anjII"](_0xb7d6d1["rIxZt"](_0xb7d6d1["Rlxfc"](_0xb7d6d1["xXZxo"](_0xb7d6d1["ITvRy"](_0xb7d6d1["pOgQb"](_0xb7d6d1["rIxZt"](_0xb7d6d1["uEhUp"](_0xb7d6d1["ITvRy"](_0xb7d6d1["uEhUp"](_0xb7d6d1["pbpnZ"](_0xb7d6d1["uEhUp"](_0xb7d6d1["UCvdK"](_0xb7d6d1["AFGhD"](_0xb7d6d1["cPDGh"](_0xb7d6d1["IMOcI"](_0xb7d6d1["kEMgU"](_0xb7d6d1["dWDxq"](_0xb7d6d1["hnAWA"](_0xb7d6d1["cPDGh"](_0xb7d6d1["nOqKD"](_0xb7d6d1["pVUVg"](_0xb7d6d1["dWDxq"](_0xb7d6d1["FJxdW"](_0xb7d6d1["irkWd"](_0xb7d6d1["ywkVa"](_0xb7d6d1["FwTdj"], _0xb7d6d1["ygqmB"]), _0xb7d6d1["PhYbo"]), _0xb7d6d1["FwTdj"]), _0xb7d6d1["Okwtt"]), _0xb7d6d1["EGCYy"]), _0xb191bd), '\x0a'), _0xb7d6d1["LVzEi"]), _0x50b32d), '\x0a'), _0xb7d6d1["UvVXK"]), _0x446376), '\x0a'), _0xb7d6d1["Ifmij"]), _0x3266c7), '\x0a'), '┃\x0a'), _0xb7d6d1["HsfLt"]), _0xb7d6d1["lizYf"]), _0xb7d6d1["xocnK"](formatBytes, _0x1ded91)), '\x0a'), _0xb7d6d1["NVkHJ"]), _0xb7d6d1["xocnK"](formatBytes, _0x2786fe)), '\x20('), _0x1e7766), _0xb7d6d1["NMynk"]), _0xb7d6d1["WHKYI"]), _0xb7d6d1["QwXvn"](formatBytes, _0x2c1e50)), '\x0a'), '┃\x0a'), _0xb7d6d1["lvwPB"]), _0xb7d6d1["IZSen"]), _0x582b65), '\x0a'), _0xb7d6d1["bCDnT"]), _0x222ff5["length"]), '\x0a'), '┃\x0a'), _0xb7d6d1["ueTVc"]), _0xb7d6d1["bNEWl"]), _0x548232), '\x0a'), _0xb7d6d1["MJWQw"]), _0x19dbe4), '\x0a'), '┃\x0a'), _0xb7d6d1["OjdBQ"]), _0x2a7ad0), '\x0a'), _0xb7d6d1["rkArG"]));
};
