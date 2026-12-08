const fs = require('fs'),
  path = require("path"),
  os = require('os'),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0x2010dd = {
      'wXJef': function (_0xc6aa5e) {
        return _0xc6aa5e();
      }
    },
    _0x429272 = _0x2010dd["wXJef"](get);
  return _0x429272["baseDir"] || path["join"](__dirname, '..');
}
const SRC_DIR = path["join"](getBaseDir(), "src"),
  SESSION_DIR = getBaseDir(),
  getFolderStats = _0x3a32c4 => {
    try {
      if (!fs["existsSync"](_0x3a32c4)) return {
        'count': 0x0,
        'size': 0x0
      };
      const _0x4ac119 = fs["readdirSync"](_0x3a32c4);
      let _0x456e8b = 0,
        _0x17b15d = 0;
      for (const _0x383676 of _0x4ac119) {
        try {
          const _0x1ea1f9 = path["join"](_0x3a32c4, _0x383676),
            _0x768c69 = fs["statSync"](_0x1ea1f9);
          _0x768c69["isFile"]() && (_0x456e8b++, _0x17b15d += _0x768c69["size"]);
        } catch (_0xa646f6) {}
      }
      return {
        'count': _0x456e8b,
        'size': _0x17b15d
      };
    } catch {
      return {
        'count': 0x0,
        'size': 0x0
      };
    }
  },
  formatSize = _0x1266e3 => {
    const _0x481429 = {
      'qzLuw': function (_0x5b2e2e, _0xcc045e) {
        return _0x5b2e2e === _0xcc045e;
      },
      'qVmSK': "0 B",
      'lsmRh': function (_0x3f049a, _0x3493cd) {
        return _0x3f049a < _0x3493cd;
      },
      'rCsgu': function (_0x33ca04, _0x377cfe) {
        return _0x33ca04 + _0x377cfe;
      },
      'kTCNa': function (_0x54e7ff, _0x192e13) {
        return _0x54e7ff < _0x192e13;
      },
      'GRqyD': function (_0x3a96d3, _0x51f0f7) {
        return _0x3a96d3 * _0x51f0f7;
      },
      'admGj': function (_0x40ba79, _0x70a280) {
        return _0x40ba79 / _0x70a280;
      },
      'eeSMC': " KB",
      'mtziO': function (_0x4affe3, _0x2ac3fa) {
        return _0x4affe3 + _0x2ac3fa;
      },
      'aRTpZ': " MB"
    };
    if (_0x481429["qzLuw"](_0x1266e3, 0)) return _0x481429["qVmSK"];
    if (_0x481429["lsmRh"](_0x1266e3, 1024)) return _0x481429["rCsgu"](_0x1266e3, '\x20B');
    if (_0x481429["kTCNa"](_0x1266e3, _0x481429["GRqyD"](1024, 1024))) return _0x481429["rCsgu"](_0x481429["admGj"](_0x1266e3, 1024)["toFixed"](1), _0x481429["eeSMC"]);
    return _0x481429["mtziO"](_0x481429["admGj"](_0x1266e3, _0x481429["GRqyD"](1024, 1024))["toFixed"](2), _0x481429["aRTpZ"]);
  },
  progressBar = (_0x1c47fa, _0x3c9c82, _0x368f57 = 10) => {
    const _0x5d7f64 = {
        'WiufE': function (_0x582a66, _0x3fb1e5) {
          return _0x582a66 > _0x3fb1e5;
        },
        'UAunX': function (_0x14009a, _0x21041d) {
          return _0x14009a / _0x21041d;
        },
        'DjYLr': function (_0x5e4d4c, _0xb44073) {
          return _0x5e4d4c * _0xb44073;
        },
        'HYxUG': function (_0x13196c, _0x51ed92) {
          return _0x13196c - _0x51ed92;
        },
        'yrtql': function (_0x193ca5, _0x5f28bc) {
          return _0x193ca5 + _0x5f28bc;
        },
        'wYMAy': function (_0x5bf535, _0x3bcb2d) {
          return _0x5bf535 + _0x3bcb2d;
        },
        'nBPuU': function (_0x4fcbed, _0xfbc0be) {
          return _0x4fcbed + _0xfbc0be;
        },
        'UNxGN': function (_0xca4ffe, _0x5d559d) {
          return _0xca4ffe + _0x5d559d;
        },
        'MPMQz': function (_0x33f18f, _0x1fea32) {
          return _0x33f18f + _0x1fea32;
        },
        'LtLWS': function (_0x4c52af, _0x24cec2) {
          return _0x4c52af * _0x24cec2;
        }
      },
      _0x189f17 = _0x5d7f64["WiufE"](_0x3c9c82, 0) ? Math["min"](_0x5d7f64["UAunX"](_0x1c47fa, _0x3c9c82), 1) : 0,
      _0x363d6e = Math["round"](_0x5d7f64["DjYLr"](_0x189f17, _0x368f57)),
      _0x50797c = _0x5d7f64["HYxUG"](_0x368f57, _0x363d6e),
      _0xb253a4 = _0x5d7f64["yrtql"]('█'["repeat"](_0x363d6e), '░'["repeat"](_0x50797c));
    return _0x5d7f64["wYMAy"](_0x5d7f64["nBPuU"](_0x5d7f64["UNxGN"](_0x5d7f64["MPMQz"]('[', _0xb253a4), ']\x20'), Math["round"](_0x5d7f64["LtLWS"](_0x189f17, 100))), '%');
  };
module["exports"] = async _0x4a3e9a => {
  const _0x2a9a60 = {
      'GHYFz': function (_0x4badec, _0x37aa88) {
        return _0x4badec(_0x37aa88);
      },
      'jWVOM': "\u274C Only sudo/owner can use this command!",
      'RxTTP': function (_0x51c93b) {
        return _0x51c93b();
      },
      'oUHvp': "src",
      'UFVfk': "session_media",
      'vvAJF': "session_msgs",
      'fyoKA': function (_0x11846d, _0x4bf163) {
        return _0x11846d(_0x4bf163);
      },
      'UIswW': "session_statuses",
      'KNhKl': function (_0x487f71, _0xaffec5) {
        return _0x487f71(_0xaffec5);
      },
      'KvEZw': "session_vo",
      'HdQSb': function (_0x524b2a, _0x15293b) {
        return _0x524b2a(_0x15293b);
      },
      'cFGgL': function (_0x36e41f, _0x3ad24c) {
        return _0x36e41f + _0x3ad24c;
      },
      'pufUa': function (_0x206477, _0x547698) {
        return _0x206477 + _0x547698;
      },
      'ewrlP': function (_0x30e6a6, _0x2ec31d) {
        return _0x30e6a6 + _0x2ec31d;
      },
      'jcpOr': function (_0x4447a7, _0x5e3e4d) {
        return _0x4447a7 + _0x5e3e4d;
      },
      'IAvzh': function (_0x2feb9d, _0x2a2bc3) {
        return _0x2feb9d - _0x2a2bc3;
      },
      'KHGCN': "child_process",
      'EFkWE': "df / --output=used,size -k | tail -1",
      'vUkIA': function (_0x429421, _0x41562f) {
        return _0x429421 * _0x41562f;
      },
      'ashVU': function (_0x403973, _0x3bce54) {
        return _0x403973(_0x3bce54);
      },
      'PXFEV': function (_0x26031d, _0x4ecb6f) {
        return _0x26031d + _0x4ecb6f;
      },
      'fcEqr': function (_0x417717, _0x2f7f88) {
        return _0x417717 + _0x2f7f88;
      },
      'kaqEb': function (_0x434e0e, _0x5f3e74) {
        return _0x434e0e + _0x5f3e74;
      },
      'HdtKr': function (_0x38708d, _0x434f06) {
        return _0x38708d + _0x434f06;
      },
      'Ypkub': function (_0x449bb0, _0xa587d) {
        return _0x449bb0 + _0xa587d;
      },
      'AOHdO': function (_0x10d4a7, _0x361b1f) {
        return _0x10d4a7 + _0x361b1f;
      },
      'NJozL': function (_0x4801f2, _0x403d26) {
        return _0x4801f2 + _0x403d26;
      },
      'TIbtg': function (_0x5763a7, _0x220b5c) {
        return _0x5763a7 + _0x220b5c;
      },
      'gwgYc': function (_0x219900, _0x284c73) {
        return _0x219900 + _0x284c73;
      },
      'btcYX': function (_0x53c74e, _0x65c43b) {
        return _0x53c74e + _0x65c43b;
      },
      'ffLoi': function (_0x3c36d1, _0x398f38) {
        return _0x3c36d1 + _0x398f38;
      },
      'ZhphT': function (_0x1227a6, _0x26a17c) {
        return _0x1227a6 + _0x26a17c;
      },
      'CRZfR': function (_0x4f34c8, _0x273fb9) {
        return _0x4f34c8 + _0x273fb9;
      },
      'ypsel': function (_0xb1f2f, _0x5c13f8) {
        return _0xb1f2f + _0x5c13f8;
      },
      'qGION': function (_0x148358, _0x4396a3) {
        return _0x148358 + _0x4396a3;
      },
      'pkTUZ': function (_0x3ee3df, _0x31ef1e) {
        return _0x3ee3df + _0x31ef1e;
      },
      'tuYtO': function (_0x2e86e4, _0x4ba010) {
        return _0x2e86e4 + _0x4ba010;
      },
      'Rdbgv': function (_0x48c455, _0x473659) {
        return _0x48c455 + _0x473659;
      },
      'nKDWZ': function (_0x382521, _0x3886d1) {
        return _0x382521 + _0x3886d1;
      },
      'kdEEB': function (_0xfa546f, _0x4e02e5) {
        return _0xfa546f + _0x4e02e5;
      },
      'abtAN': function (_0x36aa49, _0x3bad37) {
        return _0x36aa49 + _0x3bad37;
      },
      'vgLme': function (_0xae0d2b, _0x59f1ba) {
        return _0xae0d2b + _0x59f1ba;
      },
      'eTFJy': function (_0xd68557, _0x56ff95) {
        return _0xd68557 + _0x56ff95;
      },
      'xFIcV': function (_0x217c84, _0x5797b5) {
        return _0x217c84 + _0x5797b5;
      },
      'TUjHt': function (_0x3be702, _0x2d74b5) {
        return _0x3be702 + _0x2d74b5;
      },
      'FizVc': function (_0x1a9286, _0xab594) {
        return _0x1a9286 + _0xab594;
      },
      'TFrEC': function (_0x13ff9b, _0x91b72b) {
        return _0x13ff9b + _0x91b72b;
      },
      'mpWqp': function (_0x2e4866, _0x8982a5) {
        return _0x2e4866 + _0x8982a5;
      },
      'IavJt': function (_0x363fef, _0x41d63c) {
        return _0x363fef + _0x41d63c;
      },
      'rwzyu': function (_0x5f4076, _0x44af7c) {
        return _0x5f4076 + _0x44af7c;
      },
      'sBrCo': function (_0x4b7424, _0x542e61) {
        return _0x4b7424 + _0x542e61;
      },
      'BvdPN': function (_0x33b5d4, _0x4975d5) {
        return _0x33b5d4 + _0x4975d5;
      },
      'pmiIt': function (_0x1751f3, _0x484e95) {
        return _0x1751f3 + _0x484e95;
      },
      'Mceas': function (_0x4ff122, _0xd58d89) {
        return _0x4ff122 + _0xd58d89;
      },
      'lFkMv': function (_0x2e5d10, _0x46594e) {
        return _0x2e5d10 + _0x46594e;
      },
      'FpKxq': function (_0x517ca4, _0xb287bb) {
        return _0x517ca4 + _0xb287bb;
      },
      'PvoYz': function (_0x344722, _0x50d02a) {
        return _0x344722 + _0x50d02a;
      },
      'DUWxr': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'EYmsw': "\u2503 \uD83D\uDCCA *TEMP REPO*\n",
      'EXiMO': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'TiqLy': "\u2503 \uD83D\uDCC1 *Temp Folders:*\n",
      'VmBdn': "\u2503 \uD83D\uDCBE *Media cache*\n",
      'zquOG': "\u2503    ",
      'EWXzp': " files \u2014 ",
      'Ardqm': function (_0x424973, _0x6db2be) {
        return _0x424973(_0x6db2be);
      },
      'RDuke': "\u2503 \uD83D\uDCAC *Message cache*\n",
      'mwJbu': "\u2503 \uD83D\uDCF8 *Status cache*\n",
      'DGfVn': "\u2503 \uD83D\uDC41\uFE0F *View-once cache*\n",
      'UeFnI': function (_0x1ccdab, _0x3a1d2e) {
        return _0x1ccdab(_0x3a1d2e);
      },
      'xXcEd': "\u2503 \uD83D\uDD11 *Session files*\n",
      'xkfeM': function (_0x16f7af, _0x5d3961) {
        return _0x16f7af(_0x5d3961);
      },
      'dkzek': "\u2503 \uD83D\uDDD1\uFE0F *Total temp:* ",
      'iiEOk': "\u2503 \uD83D\uDDA5\uFE0F *System Resources:*\n",
      'NcchC': "\u2503 \uD83E\uDDE0 *RAM Usage*\n",
      'uOKCS': function (_0xa767fb, _0x325343) {
        return _0xa767fb(_0x325343);
      },
      'iTIng': " / ",
      'PTOqg': function (_0x388a38, _0x36f8d5) {
        return _0x388a38(_0x36f8d5);
      },
      'fGMmF': function (_0xca4639, _0x4e73c2, _0x8efb71) {
        return _0xca4639(_0x4e73c2, _0x8efb71);
      },
      'tdNnT': "\u2503 \uD83E\uDD16 *Bot RAM (RSS)*\n",
      'FtQCM': "\u2503 \uD83D\uDD0B *Bot Heap*\n",
      'TTntP': function (_0x48dca1, _0x4bd9d0) {
        return _0x48dca1(_0x4bd9d0);
      },
      'taTXt': function (_0x20c5ad, _0x268638) {
        return _0x20c5ad > _0x268638;
      },
      'opTNe': function (_0x31f8ee, _0x1075c6) {
        return _0x31f8ee + _0x1075c6;
      },
      'gpILU': function (_0x29851f, _0x17eb3e) {
        return _0x29851f + _0x17eb3e;
      },
      'scOKH': function (_0x404ab7, _0x2c4628) {
        return _0x404ab7 + _0x2c4628;
      },
      'zjexo': function (_0x1b6981, _0x46ddac) {
        return _0x1b6981 + _0x46ddac;
      },
      'tudox': function (_0x3932c1, _0x470a7) {
        return _0x3932c1 + _0x470a7;
      },
      'RglVG': "\u2503 \uD83D\uDCBF *Disk Usage*\n",
      'lCnHr': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      reply: _0x2caad3,
      isSudo: _0x5531d4
    } = _0x4a3e9a;
  if (!_0x5531d4) return _0x2a9a60["GHYFz"](_0x2caad3, _0x2a9a60["jWVOM"]);
  const _0x505adf = _0x2a9a60["RxTTP"](getBaseDir),
    _0x163cb9 = path["join"](_0x505adf, _0x2a9a60["oUHvp"]),
    _0x53d313 = _0x505adf,
    _0xdce8f3 = _0x2a9a60["GHYFz"](getFolderStats, path["join"](_0x163cb9, _0x2a9a60["UFVfk"])),
    _0x24fca6 = _0x2a9a60["GHYFz"](getFolderStats, path["join"](_0x163cb9, _0x2a9a60["vvAJF"])),
    _0x3efb0f = _0x2a9a60["fyoKA"](getFolderStats, path["join"](_0x163cb9, _0x2a9a60["UIswW"])),
    _0x351a26 = _0x2a9a60["KNhKl"](getFolderStats, path["join"](_0x163cb9, _0x2a9a60["KvEZw"])),
    _0x75cebf = _0x2a9a60["HdQSb"](getFolderStats, _0x53d313),
    _0x6afac5 = _0x2a9a60["cFGgL"](_0x2a9a60["cFGgL"](_0x2a9a60["pufUa"](_0x2a9a60["ewrlP"](_0xdce8f3["count"], _0x24fca6["count"]), _0x3efb0f["count"]), _0x351a26["count"]), _0x75cebf["count"]),
    _0x1f9710 = _0x2a9a60["cFGgL"](_0x2a9a60["jcpOr"](_0x2a9a60["jcpOr"](_0x2a9a60["ewrlP"](_0xdce8f3["size"], _0x24fca6["size"]), _0x3efb0f["size"]), _0x351a26["size"]), _0x75cebf["size"]),
    _0xbfa759 = os["totalmem"](),
    _0x1a58f1 = os["freemem"](),
    _0x301d54 = _0x2a9a60["IAvzh"](_0xbfa759, _0x1a58f1),
    _0x178d4a = process["memoryUsage"](),
    _0x43cb10 = _0x178d4a["rss"],
    _0x2dd609 = _0x178d4a["heapUsed"];
  let _0x4d34a6 = 0,
    _0x304c6d = 0;
  try {
    const {
        execSync: _0x209dea
      } = _0x2a9a60["HdQSb"](require, _0x2a9a60["KHGCN"]),
      _0x107c94 = _0x2a9a60["KNhKl"](_0x209dea, _0x2a9a60["EFkWE"])["toString"]()["trim"](),
      [_0x38d1e4, _0x19dba9] = _0x107c94["split"](/\s+/)["map"](Number);
    _0x4d34a6 = _0x2a9a60["vUkIA"](_0x38d1e4, 1024), _0x304c6d = _0x2a9a60["vUkIA"](_0x19dba9, 1024);
  } catch (_0x30ea2f) {}
  await _0x2a9a60["ashVU"](_0x2caad3, _0x2a9a60["ewrlP"](_0x2a9a60["pufUa"](_0x2a9a60["PXFEV"](_0x2a9a60["jcpOr"](_0x2a9a60["pufUa"](_0x2a9a60["fcEqr"](_0x2a9a60["kaqEb"](_0x2a9a60["HdtKr"](_0x2a9a60["Ypkub"](_0x2a9a60["PXFEV"](_0x2a9a60["HdtKr"](_0x2a9a60["AOHdO"](_0x2a9a60["Ypkub"](_0x2a9a60["NJozL"](_0x2a9a60["TIbtg"](_0x2a9a60["PXFEV"](_0x2a9a60["PXFEV"](_0x2a9a60["Ypkub"](_0x2a9a60["gwgYc"](_0x2a9a60["cFGgL"](_0x2a9a60["ewrlP"](_0x2a9a60["gwgYc"](_0x2a9a60["btcYX"](_0x2a9a60["ffLoi"](_0x2a9a60["kaqEb"](_0x2a9a60["ZhphT"](_0x2a9a60["CRZfR"](_0x2a9a60["ypsel"](_0x2a9a60["qGION"](_0x2a9a60["pkTUZ"](_0x2a9a60["tuYtO"](_0x2a9a60["fcEqr"](_0x2a9a60["Rdbgv"](_0x2a9a60["nKDWZ"](_0x2a9a60["kdEEB"](_0x2a9a60["abtAN"](_0x2a9a60["vgLme"](_0x2a9a60["eTFJy"](_0x2a9a60["xFIcV"](_0x2a9a60["TUjHt"](_0x2a9a60["gwgYc"](_0x2a9a60["ypsel"](_0x2a9a60["FizVc"](_0x2a9a60["TFrEC"](_0x2a9a60["ypsel"](_0x2a9a60["ypsel"](_0x2a9a60["TUjHt"](_0x2a9a60["mpWqp"](_0x2a9a60["IavJt"](_0x2a9a60["AOHdO"](_0x2a9a60["btcYX"](_0x2a9a60["rwzyu"](_0x2a9a60["sBrCo"](_0x2a9a60["pkTUZ"](_0x2a9a60["BvdPN"](_0x2a9a60["pmiIt"](_0x2a9a60["btcYX"](_0x2a9a60["xFIcV"](_0x2a9a60["Mceas"](_0x2a9a60["lFkMv"](_0x2a9a60["eTFJy"](_0x2a9a60["fcEqr"](_0x2a9a60["pkTUZ"](_0x2a9a60["gwgYc"](_0x2a9a60["TIbtg"](_0x2a9a60["ffLoi"](_0x2a9a60["nKDWZ"](_0x2a9a60["Rdbgv"](_0x2a9a60["FpKxq"](_0x2a9a60["PvoYz"](_0x2a9a60["DUWxr"], _0x2a9a60["EYmsw"]), _0x2a9a60["EXiMO"]), _0x2a9a60["DUWxr"]), _0x2a9a60["TiqLy"]), '┃\x0a'), _0x2a9a60["VmBdn"]), _0x2a9a60["zquOG"]), _0xdce8f3["count"]), _0x2a9a60["EWXzp"]), _0x2a9a60["Ardqm"](formatSize, _0xdce8f3["size"])), '\x0a'), '┃\x0a'), _0x2a9a60["RDuke"]), _0x2a9a60["zquOG"]), _0x24fca6["count"]), _0x2a9a60["EWXzp"]), _0x2a9a60["fyoKA"](formatSize, _0x24fca6["size"])), '\x0a'), '┃\x0a'), _0x2a9a60["mwJbu"]), _0x2a9a60["zquOG"]), _0x3efb0f["count"]), _0x2a9a60["EWXzp"]), _0x2a9a60["HdQSb"](formatSize, _0x3efb0f["size"])), '\x0a'), '┃\x0a'), _0x2a9a60["DGfVn"]), _0x2a9a60["zquOG"]), _0x351a26["count"]), _0x2a9a60["EWXzp"]), _0x2a9a60["UeFnI"](formatSize, _0x351a26["size"])), '\x0a'), '┃\x0a'), _0x2a9a60["xXcEd"]), _0x2a9a60["zquOG"]), _0x75cebf["count"]), _0x2a9a60["EWXzp"]), _0x2a9a60["xkfeM"](formatSize, _0x75cebf["size"])), '\x0a'), '┃\x0a'), _0x2a9a60["dkzek"]), _0x6afac5), _0x2a9a60["EWXzp"]), _0x2a9a60["UeFnI"](formatSize, _0x1f9710)), '\x0a'), _0x2a9a60["EXiMO"]), _0x2a9a60["DUWxr"]), _0x2a9a60["iiEOk"]), '┃\x0a'), _0x2a9a60["NcchC"]), _0x2a9a60["zquOG"]), _0x2a9a60["uOKCS"](formatSize, _0x301d54)), _0x2a9a60["iTIng"]), _0x2a9a60["PTOqg"](formatSize, _0xbfa759)), '\x0a'), _0x2a9a60["zquOG"]), _0x2a9a60["fGMmF"](progressBar, _0x301d54, _0xbfa759)), '\x0a'), '┃\x0a'), _0x2a9a60["tdNnT"]), _0x2a9a60["zquOG"]), _0x2a9a60["KNhKl"](formatSize, _0x43cb10)), '\x0a'), '┃\x0a'), _0x2a9a60["FtQCM"]), _0x2a9a60["zquOG"]), _0x2a9a60["TTntP"](formatSize, _0x2dd609)), '\x0a'), _0x2a9a60["taTXt"](_0x304c6d, 0) ? _0x2a9a60["pmiIt"](_0x2a9a60["opTNe"](_0x2a9a60["gpILU"](_0x2a9a60["scOKH"](_0x2a9a60["ZhphT"](_0x2a9a60["zjexo"](_0x2a9a60["tudox"](_0x2a9a60["mpWqp"](_0x2a9a60["sBrCo"]('┃\x0a', _0x2a9a60["RglVG"]), _0x2a9a60["zquOG"]), _0x2a9a60["UeFnI"](formatSize, _0x4d34a6)), _0x2a9a60["iTIng"]), _0x2a9a60["xkfeM"](formatSize, _0x304c6d)), '\x0a'), _0x2a9a60["zquOG"]), _0x2a9a60["fGMmF"](progressBar, _0x4d34a6, _0x304c6d)), '\x0a') : ''), _0x2a9a60["lCnHr"]));
};
