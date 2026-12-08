'use strict';

const fs = require('fs'),
  path = require("path"),
  {
    execSync
  } = require("child_process"),
  {
    get
  } = require("./configContext"),
  THRESHOLDS = {
    'WARNING': 0x50,
    'CRITICAL': 0x5a,
    'EMERGENCY': 0x5f
  };
let monitorInterval = null,
  lastCleanup = 0;
const CLEANUP_COOLDOWN = 300000,
  getStorageUsage = () => {
    const _0x5cc577 = {
      'nQhqx': function (_0x15e09e, _0x562734) {
        return _0x15e09e(_0x562734);
      },
      'TqDxU': function (_0x1fbb5c, _0x44323d, _0x2eecbd) {
        return _0x1fbb5c(_0x44323d, _0x2eecbd);
      },
      'aMuNC': "du -sm ~ | cut -f1",
      'LENeS': "utf8",
      'tpLOi': function (_0xac4942, _0x56771f) {
        return _0xac4942(_0x56771f);
      },
      'EKeHs': "df -k ~ | tail -1 | awk '{print $2}'",
      'aBSdA': function (_0x1be9b8, _0x378ccd) {
        return _0x1be9b8 / _0x378ccd;
      },
      'jaPpc': function (_0x2ade3f, _0x2472fd) {
        return _0x2ade3f - _0x2472fd;
      },
      'QwRIg': function (_0x37b9a1, _0xdce52e) {
        return _0x37b9a1 * _0xdce52e;
      },
      'XPJHz': function (_0x48016f, _0x3c923b) {
        return _0x48016f / _0x3c923b;
      },
      'wMYqB': "[STORAGE-GUARD] Failed:"
    };
    try {
      const _0x49c40b = _0x5cc577["nQhqx"](parseInt, _0x5cc577["TqDxU"](execSync, _0x5cc577["aMuNC"], {
          'encoding': _0x5cc577["LENeS"]
        })["trim"]()),
        _0x9f6997 = _0x5cc577["tpLOi"](parseInt, _0x5cc577["TqDxU"](execSync, _0x5cc577["EKeHs"], {
          'encoding': _0x5cc577["LENeS"]
        })["trim"]()),
        _0x8bddd4 = Math["round"](_0x5cc577["aBSdA"](_0x9f6997, 1024)),
        _0x4f7fac = Math["max"](_0x5cc577["jaPpc"](_0x8bddd4, _0x49c40b), 0),
        _0x7c4fd2 = Math["round"](_0x5cc577["QwRIg"](_0x5cc577["XPJHz"](_0x49c40b, _0x8bddd4), 100));
      return {
        'usedMB': _0x49c40b,
        'limitMB': _0x8bddd4,
        'leftMB': _0x4f7fac,
        'percentUsed': _0x7c4fd2
      };
    } catch (_0x442d6d) {
      return console["error"](_0x5cc577["wMYqB"], _0x442d6d["message"]), {
        'usedMB': 0x0,
        'limitMB': 0x0,
        'leftMB': 0x0,
        'percentUsed': 0x0
      };
    }
  },
  formatMB = _0x4a6119 => {
    const _0x58491b = {
      'fWrCs': function (_0x293b2f, _0xbede5b) {
        return _0x293b2f >= _0xbede5b;
      },
      'bbCze': function (_0x232575, _0x275016) {
        return _0x232575 + _0x275016;
      },
      'KLUiq': function (_0x2230b9, _0x5b410d) {
        return _0x2230b9 / _0x5b410d;
      },
      'OrtjC': " GB",
      'YrdJu': function (_0x2bed10, _0xf7f683) {
        return _0x2bed10 + _0xf7f683;
      },
      'UBAZQ': " MB"
    };
    if (_0x58491b["fWrCs"](_0x4a6119, 1024)) return _0x58491b["bbCze"](_0x58491b["KLUiq"](_0x4a6119, 1024)["toFixed"](2), _0x58491b["OrtjC"]);
    return _0x58491b["YrdJu"](_0x4a6119, _0x58491b["UBAZQ"]);
  },
  clearDir = (_0x56a99b, _0x2e9c1c = null) => {
    const _0x5b162e = {
      'Lftje': function (_0xe32269, _0x219940) {
        return _0xe32269 === _0x219940;
      },
      'RICCH': "[STORAGE-GUARD] Failed deleting:",
      'GybPu': function (_0x915995, _0x3efd26) {
        return _0x915995 / _0x3efd26;
      },
      'fFFPb': "[STORAGE-GUARD] clearDir error:"
    };
    try {
      if (!fs["existsSync"](_0x56a99b)) return {
        'count': 0x0,
        'freedMB': 0x0
      };
      const _0x40b7c5 = fs["readdirSync"](_0x56a99b);
      let _0x420185 = 0,
        _0x599d13 = 0;
      for (const _0x386920 of _0x40b7c5) {
        if (_0x2e9c1c && _0x5b162e["Lftje"](_0x386920, _0x2e9c1c)) continue;
        try {
          const _0x32e519 = path["join"](_0x56a99b, _0x386920),
            _0x5b71cd = fs["statSync"](_0x32e519);
          _0x599d13 += _0x5b71cd["size"], _0x5b71cd["isDirectory"]() ? fs["rmSync"](_0x32e519, {
            'recursive': !![],
            'force': !![]
          }) : fs["unlinkSync"](_0x32e519), _0x420185++;
        } catch (_0x17e92b) {
          console["error"](_0x5b162e["RICCH"], _0x386920);
        }
      }
      return {
        'count': _0x420185,
        'freedMB': Math["round"](_0x5b162e["GybPu"](_0x5b162e["GybPu"](_0x599d13, 1024), 1024))
      };
    } catch (_0x589388) {
      return console["error"](_0x5b162e["fFFPb"], _0x589388["message"]), {
        'count': 0x0,
        'freedMB': 0x0
      };
    }
  },
  performCleanup = () => {
    const _0x531dec = {
        'TwgZi': function (_0x3dd45d, _0x227c10) {
          return _0x3dd45d < _0x227c10;
        },
        'wqrkn': function (_0x57f029, _0x3d3a49) {
          return _0x57f029 - _0x3d3a49;
        },
        'SLftY': "[STORAGE-GUARD] Cleanup cooldown active",
        'xKedv': function (_0x5d277e) {
          return _0x5d277e();
        },
        'rKkRg': "[STORAGE-GUARD] Auto cleanup triggered for",
        'UGFCx': "src",
        'fsQCn': "session_media",
        'aztsn': "session_msgs",
        'hnCBe': "session_statuses",
        'kDFxH': "session_vo",
        'vZJoB': "tmp",
        'TRjrW': function (_0xd874fd, _0x27f184) {
          return _0xd874fd(_0x27f184);
        },
        'OdkuB': "[STORAGE-GUARD] Cleaned",
        'dtVrJ': "files | Freed",
        'UzLbR': function (_0x7ce74c, _0x59154c) {
          return _0x7ce74c(_0x59154c);
        }
      },
      _0x5e6b09 = Date["now"]();
    if (_0x531dec["TwgZi"](_0x531dec["wqrkn"](_0x5e6b09, lastCleanup), CLEANUP_COOLDOWN)) return console["log"](_0x531dec["SLftY"]), null;
    const _0x6c8caf = _0x531dec["xKedv"](get)["baseDir"] || path["join"](__dirname, '..');
    console["log"](_0x531dec["rKkRg"], _0x6c8caf);
    let _0x5a9202 = 0,
      _0x469ec7 = 0;
    const _0x3eaa9 = [path["join"](_0x6c8caf, _0x531dec["UGFCx"], _0x531dec["fsQCn"]), path["join"](_0x6c8caf, _0x531dec["UGFCx"], _0x531dec["aztsn"]), path["join"](_0x6c8caf, _0x531dec["UGFCx"], _0x531dec["hnCBe"]), path["join"](_0x6c8caf, _0x531dec["UGFCx"], _0x531dec["kDFxH"]), path["join"](_0x6c8caf, _0x531dec["vZJoB"])];
    for (const _0x81fc60 of _0x3eaa9) {
      const _0x40ba29 = _0x531dec["TRjrW"](clearDir, _0x81fc60);
      _0x5a9202 += _0x40ba29["count"], _0x469ec7 += _0x40ba29["freedMB"];
    }
    return lastCleanup = _0x5e6b09, console["log"](_0x531dec["OdkuB"], _0x5a9202, _0x531dec["dtVrJ"], _0x531dec["UzLbR"](formatMB, _0x469ec7)), {
      'totalFiles': _0x5a9202,
      'totalFreed': _0x469ec7
    };
  },
  monitorCheck = () => {
    const _0x1b1901 = {
        'wQgfO': function (_0x3082ec) {
          return _0x3082ec();
        },
        'KMiQT': function (_0x7ea512, _0x5817bf) {
          return _0x7ea512 >= _0x5817bf;
        },
        'pkoxV': "EMERGENCY",
        'MAjdE': "CRITICAL",
        'fyJUM': "WARNING",
        'DxOVJ': function (_0x553f90, _0x5cb999) {
          return _0x553f90 !== _0x5cb999;
        },
        'RJjLv': "[STORAGE-GUARD]",
        'BhnYn': "| Used:",
        'lIBdL': function (_0x340c03, _0x181d2c) {
          return _0x340c03 + _0x181d2c;
        },
        'BrIQS': "| Left:",
        'uyBGB': function (_0x3e745c, _0x46af82) {
          return _0x3e745c + _0x46af82;
        },
        'Wcmkv': function (_0x503feb, _0x38980e) {
          return _0x503feb === _0x38980e;
        },
        'zSKXK': function (_0x18559d) {
          return _0x18559d();
        },
        'gcKBJ': "[STORAGE-GUARD] After cleanup:"
      },
      _0x1af6fd = _0x1b1901["wQgfO"](getStorageUsage);
    if (!_0x1af6fd["limitMB"]) return;
    const _0x3f263e = _0x1af6fd["percentUsed"];
    let _0x50e4dc = 'OK';
    if (_0x1b1901["KMiQT"](_0x3f263e, THRESHOLDS["EMERGENCY"])) _0x50e4dc = _0x1b1901["pkoxV"];else {
      if (_0x1b1901["KMiQT"](_0x3f263e, THRESHOLDS["CRITICAL"])) _0x50e4dc = _0x1b1901["MAjdE"];else {
        if (_0x1b1901["KMiQT"](_0x3f263e, THRESHOLDS["WARNING"])) _0x50e4dc = _0x1b1901["fyJUM"];
      }
    }
    _0x1b1901["DxOVJ"](_0x50e4dc, 'OK') && console["log"](_0x1b1901["RJjLv"], _0x50e4dc, _0x1b1901["BhnYn"], _0x1b1901["lIBdL"](_0x1af6fd["usedMB"], 'MB'), _0x1b1901["BrIQS"], _0x1b1901["lIBdL"](_0x1af6fd["leftMB"], 'MB'), '|', _0x1b1901["uyBGB"](_0x3f263e, '%'));
    if (_0x1b1901["Wcmkv"](_0x50e4dc, _0x1b1901["pkoxV"])) {
      _0x1b1901["zSKXK"](performCleanup);
      const _0x4fa8e8 = _0x1b1901["zSKXK"](getStorageUsage);
      console["log"](_0x1b1901["gcKBJ"], _0x1b1901["lIBdL"](_0x4fa8e8["percentUsed"], '%'));
    }
  },
  startMonitoring = (_0x1a65d4 = 5) => {
    const _0x1353cb = {
      'NOfjj': function (_0x1a75e2) {
        return _0x1a75e2();
      },
      'mcKTg': "[STORAGE-GUARD] Storage guard initialized",
      'UcIvE': "[STORAGE-GUARD] Monitoring every",
      'LtmLb': "minutes",
      'rsqKV': function (_0x1269f8) {
        return _0x1269f8();
      },
      'zvoMJ': "[STORAGE-GUARD] Current:",
      'JtroI': function (_0x3ff332, _0x3080ab) {
        return _0x3ff332 + _0x3080ab;
      },
      'dSYIt': "MB /",
      'QNVtW': function (_0x58a400, _0x5555c0) {
        return _0x58a400 + _0x5555c0;
      },
      'BDfhW': function (_0x2cc376, _0x4c147c) {
        return _0x2cc376 + _0x4c147c;
      },
      'RRlCb': function (_0x3f6383, _0x758599) {
        return _0x3f6383 + _0x758599;
      },
      'GnCrN': "[STORAGE-GUARD] Free:",
      'KFpaz': function (_0x13965e, _0x1cc264) {
        return _0x13965e + _0x1cc264;
      },
      'jDZQI': "[STORAGE-GUARD] Thresholds:",
      'BGaBw': function (_0x4b75b9, _0x155e19) {
        return _0x4b75b9 >= _0x155e19;
      },
      'omrBF': "[STORAGE-GUARD] Emergency usage detected",
      'tkPoI': function (_0x1fb84a) {
        return _0x1fb84a();
      },
      'DKEhb': function (_0x19c73f, _0x1e02b1) {
        return _0x19c73f * _0x1e02b1;
      },
      'oiUmO': function (_0x3a4200, _0x5be12f) {
        return _0x3a4200 * _0x5be12f;
      },
      'mTExl': function (_0x483062, _0x27ff6c, _0x113219) {
        return _0x483062(_0x27ff6c, _0x113219);
      },
      'KonHJ': "[STORAGE-GUARD] Monitoring active"
    };
    if (monitorInterval) return;
    console["log"](_0x1353cb["mcKTg"]), console["log"](_0x1353cb["UcIvE"], _0x1a65d4, _0x1353cb["LtmLb"]);
    const _0x3d94de = _0x1353cb["rsqKV"](getStorageUsage);
    console["log"](_0x1353cb["zvoMJ"], _0x1353cb["JtroI"](_0x3d94de["usedMB"], _0x1353cb["dSYIt"]), _0x1353cb["QNVtW"](_0x3d94de["limitMB"], 'MB'), _0x1353cb["BDfhW"](_0x1353cb["RRlCb"]('(', _0x3d94de["percentUsed"]), '%)')), console["log"](_0x1353cb["GnCrN"], _0x1353cb["KFpaz"](_0x3d94de["leftMB"], 'MB')), console["log"](_0x1353cb["jDZQI"], THRESHOLDS);
    _0x1353cb["BGaBw"](_0x3d94de["percentUsed"], THRESHOLDS["EMERGENCY"]) && (console["log"](_0x1353cb["omrBF"]), _0x1353cb["tkPoI"](performCleanup));
    const _0x2bcdb9 = _0x1353cb["DKEhb"](_0x1353cb["oiUmO"](_0x1a65d4, 60), 1000);
    monitorInterval = _0x1353cb["mTExl"](setInterval, () => {
      _0x1353cb["NOfjj"](monitorCheck);
    }, _0x2bcdb9), console["log"](_0x1353cb["KonHJ"]);
  },
  stopMonitoring = () => {
    const _0x47d4e9 = {
      'Chsou': function (_0x5bb7c2, _0x4bbc6a) {
        return _0x5bb7c2(_0x4bbc6a);
      },
      'TGiQh': "[STORAGE-GUARD] Monitoring stopped"
    };
    monitorInterval && (_0x47d4e9["Chsou"](clearInterval, monitorInterval), monitorInterval = null, console["log"](_0x47d4e9["TGiQh"]));
  };
module["exports"] = {
  'startMonitoring': startMonitoring,
  'stopMonitoring': stopMonitoring,
  'getStorageUsage': getStorageUsage,
  'performCleanup': performCleanup,
  'clearDir': clearDir,
  'formatMB': formatMB,
  'THRESHOLDS': THRESHOLDS
};
