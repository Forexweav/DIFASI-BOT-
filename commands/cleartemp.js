const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0x99cab2 = {
      'OMUzw': function (_0x166f20) {
        return _0x166f20();
      }
    },
    _0x1b1313 = _0x99cab2["OMUzw"](get);
  return _0x1b1313["baseDir"] || path["join"](__dirname, '..');
}
const clearDir = (_0x2c8e2f, _0x55e3b3 = null) => {
  const _0x5d4eea = {
    'Olkub': function (_0x54080a, _0x49147b) {
      return _0x54080a === _0x49147b;
    }
  };
  try {
    if (!fs["existsSync"](_0x2c8e2f)) return 0;
    const _0xd75dfb = fs["readdirSync"](_0x2c8e2f);
    let _0x2ffb1c = 0;
    for (const _0x4c467e of _0xd75dfb) {
      if (_0x55e3b3 && _0x5d4eea["Olkub"](_0x4c467e, _0x55e3b3)) continue;
      try {
        const _0x15ceb0 = path["join"](_0x2c8e2f, _0x4c467e),
          _0xcb2760 = fs["statSync"](_0x15ceb0);
        _0xcb2760["isDirectory"]() ? fs["rmSync"](_0x15ceb0, {
          'recursive': !![],
          'force': !![]
        }) : fs["unlinkSync"](_0x15ceb0), _0x2ffb1c++;
      } catch (_0x2319b9) {}
    }
    return _0x2ffb1c;
  } catch {
    return 0;
  }
};
module["exports"] = async _0x49520c => {
  const _0x1be232 = {
      'sTpwn': function (_0xd450d, _0x1e1664) {
        return _0xd450d(_0x1e1664);
      },
      'HnkoV': "\u274C Only sudo/owner can use this command!",
      'Hmvvl': function (_0x2ddd68, _0x99e0ce) {
        return _0x2ddd68(_0x99e0ce);
      },
      'qSepH': "\u23F3 *Clearing temp files...*",
      'rIoTx': function (_0x225899) {
        return _0x225899();
      },
      'hcsVt': "src",
      'IoeKx': function (_0xce3af9, _0x452a8a) {
        return _0xce3af9(_0x452a8a);
      },
      'TAWJr': "session_media",
      'IPsHl': "session_msgs",
      'ksBDk': function (_0x1bab4a, _0x191507) {
        return _0x1bab4a(_0x191507);
      },
      'zDWpE': "session_statuses",
      'speNV': function (_0x1e3640, _0x20cb38) {
        return _0x1e3640(_0x20cb38);
      },
      'PWymn': "session_vo",
      'cLFXo': function (_0xd46612, _0x213112, _0x192d0f) {
        return _0xd46612(_0x213112, _0x192d0f);
      },
      'llBZW': "creds.json",
      'xPnKC': function (_0x2b1489, _0x3c4f1d) {
        return _0x2b1489 + _0x3c4f1d;
      },
      'HtGEU': function (_0x1547b9, _0x3ae623) {
        return _0x1547b9 + _0x3ae623;
      },
      'MzhnK': function (_0x4dbbf6, _0x1705f1) {
        return _0x4dbbf6 + _0x1705f1;
      },
      'PUEHI': function (_0x26c7e8, _0xc63f5c) {
        return _0x26c7e8(_0xc63f5c);
      },
      'XjCik': function (_0x1b6961, _0x417f98) {
        return _0x1b6961 + _0x417f98;
      },
      'NvOoj': function (_0x43d985, _0x4d069b) {
        return _0x43d985 + _0x4d069b;
      },
      'ikCjg': function (_0x341da3, _0x42d8b9) {
        return _0x341da3 + _0x42d8b9;
      },
      'WyJqO': function (_0x51fb1f, _0x1aac68) {
        return _0x51fb1f + _0x1aac68;
      },
      'RyTct': function (_0x171dcb, _0x25deef) {
        return _0x171dcb + _0x25deef;
      },
      'BPdZW': function (_0x5dc463, _0x25d31d) {
        return _0x5dc463 + _0x25d31d;
      },
      'rqClW': function (_0x153dd1, _0x1f65a2) {
        return _0x153dd1 + _0x1f65a2;
      },
      'JrEnO': function (_0x46a994, _0x26c871) {
        return _0x46a994 + _0x26c871;
      },
      'HpYWV': function (_0x32d77c, _0x9fc0df) {
        return _0x32d77c + _0x9fc0df;
      },
      'QVbbm': "\uD83E\uDDF9 *CLEAR TEMP*\n",
      'EnkZj': "\u2705 *Cleanup Complete!*\n",
      'bBMQv': "\uD83D\uDCBE *Media files:* ",
      'Dgzlj': " deleted\n",
      'ixytY': "\uD83D\uDCAC *Message cache:* ",
      'zBtzH': "\uD83D\uDCF8 *Status cache:* ",
      'GbcNC': "\uD83D\uDC41\uFE0F *View-once cache:* ",
      'vUarN': "\uD83D\uDD11 *Session files:* ",
      'cAxON': "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n",
      'ZTznC': "\uD83D\uDDD1\uFE0F *Total:* ",
      'umJsx': " files\n",
      'nZElH': "_creds.json preserved \u2705_\n"
    },
    {
      reply: _0x42fab0,
      isSudo: _0x1b7de7
    } = _0x49520c;
  if (!_0x1b7de7) return _0x1be232["sTpwn"](_0x42fab0, _0x1be232["HnkoV"]);
  await _0x1be232["Hmvvl"](_0x42fab0, _0x1be232["qSepH"]);
  const _0x43eb6b = _0x1be232["rIoTx"](getBaseDir),
    _0x345beb = path["join"](_0x43eb6b, _0x1be232["hcsVt"]),
    _0x4870c2 = _0x43eb6b,
    _0x11ba3e = _0x1be232["IoeKx"](clearDir, path["join"](_0x345beb, _0x1be232["TAWJr"])),
    _0x4d8384 = _0x1be232["Hmvvl"](clearDir, path["join"](_0x345beb, _0x1be232["IPsHl"])),
    _0x47560a = _0x1be232["ksBDk"](clearDir, path["join"](_0x345beb, _0x1be232["zDWpE"])),
    _0x3dd776 = _0x1be232["speNV"](clearDir, path["join"](_0x345beb, _0x1be232["PWymn"])),
    _0x1827c1 = _0x1be232["cLFXo"](clearDir, _0x4870c2, _0x1be232["llBZW"]),
    _0x313552 = _0x1be232["xPnKC"](_0x1be232["xPnKC"](_0x1be232["HtGEU"](_0x1be232["MzhnK"](_0x11ba3e, _0x4d8384), _0x47560a), _0x3dd776), _0x1827c1);
  await _0x1be232["PUEHI"](_0x42fab0, _0x1be232["xPnKC"](_0x1be232["HtGEU"](_0x1be232["HtGEU"](_0x1be232["XjCik"](_0x1be232["NvOoj"](_0x1be232["MzhnK"](_0x1be232["ikCjg"](_0x1be232["MzhnK"](_0x1be232["NvOoj"](_0x1be232["WyJqO"](_0x1be232["RyTct"](_0x1be232["ikCjg"](_0x1be232["BPdZW"](_0x1be232["XjCik"](_0x1be232["HtGEU"](_0x1be232["WyJqO"](_0x1be232["BPdZW"](_0x1be232["rqClW"](_0x1be232["XjCik"](_0x1be232["JrEnO"](_0x1be232["HpYWV"](_0x1be232["ikCjg"](_0x1be232["QVbbm"], _0x1be232["EnkZj"]), _0x1be232["bBMQv"]), _0x11ba3e), _0x1be232["Dgzlj"]), _0x1be232["ixytY"]), _0x4d8384), _0x1be232["Dgzlj"]), _0x1be232["zBtzH"]), _0x47560a), _0x1be232["Dgzlj"]), _0x1be232["GbcNC"]), _0x3dd776), _0x1be232["Dgzlj"]), _0x1be232["vUarN"]), _0x1827c1), _0x1be232["Dgzlj"]), _0x1be232["cAxON"]), _0x1be232["ZTznC"]), _0x313552), _0x1be232["umJsx"]), _0x1be232["nZElH"]), ''));
};
