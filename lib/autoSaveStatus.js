const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  pino = require("pino"),
  path = require("path"),
  fs = require('fs'),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    get
  } = require("./configContext"),
  logger = require("./logger"),
  RATE_LIMIT_MS = 30000,
  recentlySentStore = new Map();
function getRecentlySentMap() {
  const _0x1b4974 = {
      'VeUeo': function (_0x4a47b2) {
        return _0x4a47b2();
      }
    },
    _0x5242ad = _0x1b4974["VeUeo"](get)["baseDir"] || path["join"](__dirname, '..');
  return !recentlySentStore["has"](_0x5242ad) && recentlySentStore["set"](_0x5242ad, new Map()), recentlySentStore["get"](_0x5242ad);
}
const extractBody = _0x1c2705 => {
    const _0x27a857 = _0x1c2705["message"];
    if (!_0x27a857) return '';
    return _0x27a857["conversation"] || _0x27a857["extendedTextMessage"]?.["text"] || _0x27a857["imageMessage"]?.["caption"] || _0x27a857["videoMessage"]?.["caption"] || _0x27a857["documentMessage"]?.["caption"] || '';
  },
  getMediaType = _0x45ec0c => {
    const _0x878997 = {
        'oVzpz': "image",
        'bXNVu': "video",
        'AFknq': "audio",
        'SNOob': "sticker"
      },
      _0x3a5fea = _0x45ec0c["message"];
    if (!_0x3a5fea) return null;
    if (_0x3a5fea["imageMessage"]) return _0x878997["oVzpz"];
    if (_0x3a5fea["videoMessage"]) return _0x878997["bXNVu"];
    if (_0x3a5fea["audioMessage"]) return _0x878997["AFknq"];
    if (_0x3a5fea["stickerMessage"]) return _0x878997["SNOob"];
    return null;
  },
  passesFilter = (_0x1ff6ac, _0x3d9dc9, _0x520285, _0x390a2e) => {
    const _0x5e5b9c = {
        'chmrr': "@s.whatsapp.net",
        'WDdUN': "@lid",
        'xywES': "all",
        'Zbkdq': "contacts",
        'RNmOM': "group",
        'mqeWT': "numbers"
      },
      _0x5f135b = _0x1ff6ac["replace"](_0x5e5b9c["chmrr"], '')["replace"](_0x5e5b9c["WDdUN"], '')["replace"](/:[0-9]+@/, '')["trim"]();
    switch (_0x520285) {
      case _0x5e5b9c["xywES"]:
        return !![];
      case _0x5e5b9c["Zbkdq"]:
        return !!_0x3d9dc9;
      case _0x5e5b9c["RNmOM"]:
        return ![];
      case _0x5e5b9c["mqeWT"]:
        {
          if (!_0x390a2e || !_0x390a2e["length"]) return ![];
          return _0x390a2e["some"](_0x12ed8d => _0x12ed8d["replace"](/[^0-9]/g, '') === _0x5f135b["replace"](/[^0-9]/g, ''));
        }
      default:
        return ![];
    }
  },
  handleAutoSaveStatus = async (_0x3fbed6, _0x2ef62e, _0x316467) => {
    const _0x1e6180 = {
      'BzNbr': "off",
      'QQLPh': function (_0x14335a, _0x29fdb7) {
        return _0x14335a === _0x29fdb7;
      },
      'qmWmC': "@s.whatsapp.net",
      'tsHQL': "@lid",
      'puvjf': function (_0x593667, _0x2cae19, _0x569c57, _0x1a3097, _0x479315) {
        return _0x593667(_0x2cae19, _0x569c57, _0x1a3097, _0x479315);
      },
      'iellF': function (_0x564aba) {
        return _0x564aba();
      },
      'yiyUT': function (_0x37be33, _0x5c5709) {
        return _0x37be33 < _0x5c5709;
      },
      'LcRPb': function (_0xd60940, _0x239055) {
        return _0xd60940 - _0x239055;
      },
      'cttHt': function (_0x38b3fd, _0x448bec) {
        return _0x38b3fd + _0x448bec;
      },
      'BMknk': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'HzKDV': function (_0x4db952, _0x12a3bf) {
        return _0x4db952(_0x12a3bf);
      },
      'IUrwZ': function (_0xc54128, _0x30beb8) {
        return _0xc54128(_0x30beb8);
      },
      'JnHZG': function (_0x6b12aa, _0x23d047) {
        return _0x6b12aa * _0x23d047;
      },
      'vFRiA': function (_0x3d98e1, _0x318ed3) {
        return _0x3d98e1 / _0x318ed3;
      },
      'AgUiC': "en-KE",
      'cSvgi': "Africa/Nairobi",
      'umtAZ': function (_0x51a3e4, _0x24d019) {
        return _0x51a3e4 + _0x24d019;
      },
      'pdSdz': function (_0x383fd3, _0x3376e3) {
        return _0x383fd3 + _0x3376e3;
      },
      'oXyRW': function (_0xeca7d4, _0x31a1b1) {
        return _0xeca7d4 + _0x31a1b1;
      },
      'qepfi': function (_0x3d3bd8, _0x1413b1) {
        return _0x3d3bd8 + _0x1413b1;
      },
      'XvxbR': function (_0x4e1cb1, _0x4d558f) {
        return _0x4e1cb1 + _0x4d558f;
      },
      'DuPUK': function (_0x2c00f8, _0xa1ad8) {
        return _0x2c00f8 + _0xa1ad8;
      },
      'ymGON': function (_0x244c83, _0x19b69c) {
        return _0x244c83 + _0x19b69c;
      },
      'sVPxf': function (_0x28a2ef, _0x3138e9) {
        return _0x28a2ef + _0x3138e9;
      },
      'zCyRR': function (_0x21a150, _0x1a6b7f) {
        return _0x21a150 + _0x1a6b7f;
      },
      'YGUHt': function (_0x11621d, _0x53d650) {
        return _0x11621d + _0x53d650;
      },
      'Nqglh': function (_0x5e5ade, _0x4dc263) {
        return _0x5e5ade + _0x4dc263;
      },
      'ifijE': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'nOaCy': "\u2503 *\uD83E\uDD16 ",
      'QVWIi': " \uD83E\uDD16*\n",
      'cigBV': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'wJYuZ': "\u2503 \uD83D\uDCF8 *AUTO SAVED STATUS*\n",
      'tgAbN': "\u2503 \uD83D\uDC64 *From:* ",
      'WqpCK': function (_0x4325ad, _0x334475) {
        return _0x4325ad + _0x334475;
      },
      'uZmev': "\u2503 \uD83D\uDD50 *Time:* ",
      'NOmUg': function (_0x29c110, _0xc1bc30) {
        return _0x29c110 + _0xc1bc30;
      },
      'pSfMu': function (_0x5d4dbc, _0x16e9b5) {
        return _0x5d4dbc + _0x16e9b5;
      },
      'qCUMD': "\u2503 \uD83D\uDCAC *Caption:* ",
      'VZsIr': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'XzUCs': function (_0x448399, _0x499f01, _0x3f3f7a, _0x2858bd, _0x1d313e) {
        return _0x448399(_0x499f01, _0x3f3f7a, _0x2858bd, _0x1d313e);
      },
      'aiKYb': "buffer",
      'PQOYK': "silent",
      'LAdoJ': "audio",
      'FeVgj': function (_0x41366e, _0x5d09dc) {
        return _0x41366e / _0x5d09dc;
      }
    };
    try {
      const _0x5d3f75 = config["autoSaveStatus"] ?? defaults["autoSaveStatus"] ?? _0x1e6180["BzNbr"],
        _0x39d60d = config["autoSaveStatusNumbers"] ?? defaults["autoSaveStatusNumbers"] ?? [];
      if (!_0x5d3f75 || _0x1e6180["QQLPh"](_0x5d3f75, _0x1e6180["BzNbr"])) return;
      const _0x483672 = _0x2ef62e["pushName"] || null,
        _0x5afa2e = _0x316467["replace"](_0x1e6180["qmWmC"], '')["replace"](_0x1e6180["tsHQL"], '')["replace"](/:[0-9]+@/, '')["trim"]();
      if (!_0x1e6180["puvjf"](passesFilter, _0x316467, _0x483672, _0x5d3f75, _0x39d60d)) return;
      const _0x134b2a = _0x1e6180["iellF"](getRecentlySentMap),
        _0x43b90c = _0x134b2a["get"](_0x5afa2e) || 0;
      if (_0x1e6180["yiyUT"](_0x1e6180["LcRPb"](Date["now"](), _0x43b90c), RATE_LIMIT_MS)) return;
      _0x134b2a["set"](_0x5afa2e, Date["now"]());
      const _0x1dce60 = _0x1e6180["cttHt"](config["ownerNumber"] || defaults["ownerNumber"], _0x1e6180["qmWmC"]),
        _0x220a94 = config["botName"] || defaults["botName"] || _0x1e6180["BMknk"],
        _0x48bb77 = _0x1e6180["HzKDV"](getMediaType, _0x2ef62e),
        _0x1cf0a9 = _0x1e6180["IUrwZ"](extractBody, _0x2ef62e),
        _0x2d4f3a = new Date(_0x1e6180["JnHZG"](_0x2ef62e["messageTimestamp"] || _0x1e6180["vFRiA"](Date["now"](), 1000), 1000))["toLocaleString"](_0x1e6180["AgUiC"], {
          'timeZone': _0x1e6180["cSvgi"],
          'hour12': !![]
        }),
        _0x2b4cb8 = _0x1e6180["cttHt"](_0x1e6180["umtAZ"](_0x1e6180["pdSdz"](_0x1e6180["oXyRW"](_0x1e6180["umtAZ"](_0x1e6180["qepfi"](_0x1e6180["XvxbR"](_0x1e6180["oXyRW"](_0x1e6180["DuPUK"](_0x1e6180["ymGON"](_0x1e6180["cttHt"](_0x1e6180["sVPxf"](_0x1e6180["zCyRR"](_0x1e6180["ymGON"](_0x1e6180["YGUHt"](_0x1e6180["Nqglh"](_0x1e6180["sVPxf"](_0x1e6180["ifijE"], _0x1e6180["nOaCy"]), _0x220a94), _0x1e6180["QVWIi"]), _0x1e6180["cigBV"]), _0x1e6180["ifijE"]), _0x1e6180["wJYuZ"]), '┃\x0a'), _0x1e6180["tgAbN"]), _0x483672 ? _0x1e6180["pdSdz"](_0x1e6180["WqpCK"]('*', _0x483672), '*\x20') : ''), '+'), _0x5afa2e), '\x0a'), _0x1e6180["uZmev"]), _0x2d4f3a), '\x0a'), _0x1cf0a9 ? _0x1e6180["NOmUg"](_0x1e6180["pSfMu"](_0x1e6180["qCUMD"], _0x1cf0a9), '\x0a') : ''), _0x1e6180["VZsIr"]);
      if (!_0x48bb77) {
        if (!_0x1cf0a9) return;
        await _0x3fbed6["sendMessage"](_0x1dce60, {
          'text': _0x2b4cb8
        }), logger["info"]("\uD83D\uDCF8 AutoSave: text status from " + _0x5afa2e);
        return;
      }
      const _0x5f1e86 = await _0x1e6180["XzUCs"](downloadMediaMessage, _0x2ef62e, _0x1e6180["aiKYb"], {}, {
        'logger': _0x1e6180["IUrwZ"](pino, {
          'level': _0x1e6180["PQOYK"]
        })
      });
      if (!_0x5f1e86 || !_0x5f1e86["length"]) return;
      await _0x3fbed6["sendMessage"](_0x1dce60, {
        'text': _0x2b4cb8
      });
      const _0x3e19ea = {
        [_0x48bb77]: _0x5f1e86
      };
      if (_0x1cf0a9) _0x3e19ea["caption"] = _0x1cf0a9;
      if (_0x1e6180["QQLPh"](_0x48bb77, _0x1e6180["LAdoJ"])) _0x3e19ea["ptt"] = ![];
      await _0x3fbed6["sendMessage"](_0x1dce60, _0x3e19ea), logger["info"]("\uD83D\uDCF8 AutoSave: " + _0x48bb77 + " status from " + _0x5afa2e + '\x20(' + _0x1e6180["FeVgj"](_0x5f1e86["length"], 1024)["toFixed"](1) + " KB)");
    } catch (_0x140d43) {
      logger["error"]("\uD83D\uDCF8 AutoSave error: " + _0x140d43["message"]);
    }
  },
  handleGroupStatusSave = async (_0x2f1eee, _0x3479ec, _0x57b93f) => {
    const _0x12b896 = {
      'xdDrf': "off",
      'ffPLX': function (_0x554260, _0x5e4306) {
        return _0x554260 !== _0x5e4306;
      },
      'ivCGb': "group",
      'PsDeT': "all",
      'sNlMU': "@s.whatsapp.net",
      'RtPXf': "@lid",
      'WfczR': function (_0x35ae98) {
        return _0x35ae98();
      },
      'wFRzZ': function (_0x399ff6, _0x205416) {
        return _0x399ff6 + _0x205416;
      },
      'jFztC': "group_",
      'GXiKd': function (_0x42cb0e, _0x35304b) {
        return _0x42cb0e < _0x35304b;
      },
      'eiKXp': function (_0x524714, _0x476cbd) {
        return _0x524714 - _0x476cbd;
      },
      'kxunv': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'dVmzQ': "en-KE",
      'jGvkT': "Africa/Nairobi",
      'eUlTJ': function (_0x129401, _0x649cfb) {
        return _0x129401 + _0x649cfb;
      },
      'BpxGn': function (_0x5ddb73, _0x3b0983) {
        return _0x5ddb73 + _0x3b0983;
      },
      'VvvLi': function (_0x3f1354, _0x4aa402) {
        return _0x3f1354 + _0x4aa402;
      },
      'SwxqO': function (_0x287601, _0x3bd35e) {
        return _0x287601 + _0x3bd35e;
      },
      'dnzkI': function (_0x34a813, _0x42dbb7) {
        return _0x34a813 + _0x42dbb7;
      },
      'xxbvB': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'wSkSu': "\u2503 *\uD83E\uDD16 ",
      'UzZnN': " \uD83E\uDD16*\n",
      'SuwAM': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'dfYfr': "\u2503 \uD83D\uDC65 *GROUP STATUS MENTION*\n",
      'GUuGS': "\u2503 \uD83D\uDC64 *From:* +",
      'foDTI': "\u2503 \uD83D\uDD50 *Time:* ",
      'EzkaS': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    };
    try {
      const _0x3fe7a3 = config["autoSaveStatus"] ?? defaults["autoSaveStatus"] ?? _0x12b896["xdDrf"];
      if (_0x12b896["ffPLX"](_0x3fe7a3, _0x12b896["ivCGb"]) && _0x12b896["ffPLX"](_0x3fe7a3, _0x12b896["PsDeT"])) return;
      const _0x4e3b3f = _0x57b93f["replace"](_0x12b896["sNlMU"], '')["replace"](_0x12b896["RtPXf"], '')["replace"](/:[0-9]+@/, '')["trim"](),
        _0x3dbdee = _0x12b896["WfczR"](getRecentlySentMap),
        _0x3837dd = _0x3dbdee["get"](_0x12b896["wFRzZ"](_0x12b896["jFztC"], _0x4e3b3f)) || 0;
      if (_0x12b896["GXiKd"](_0x12b896["eiKXp"](Date["now"](), _0x3837dd), RATE_LIMIT_MS)) return;
      _0x3dbdee["set"](_0x12b896["wFRzZ"](_0x12b896["jFztC"], _0x4e3b3f), Date["now"]());
      const _0x514d9d = _0x12b896["wFRzZ"](config["ownerNumber"] || defaults["ownerNumber"], _0x12b896["sNlMU"]),
        _0x5f520c = config["botName"] || defaults["botName"] || _0x12b896["kxunv"],
        _0x14c93e = new Date()["toLocaleString"](_0x12b896["dVmzQ"], {
          'timeZone': _0x12b896["jGvkT"],
          'hour12': !![]
        });
      await _0x2f1eee["sendMessage"](_0x514d9d, {
        'text': _0x12b896["wFRzZ"](_0x12b896["wFRzZ"](_0x12b896["wFRzZ"](_0x12b896["eUlTJ"](_0x12b896["BpxGn"](_0x12b896["eUlTJ"](_0x12b896["eUlTJ"](_0x12b896["wFRzZ"](_0x12b896["VvvLi"](_0x12b896["BpxGn"](_0x12b896["SwxqO"](_0x12b896["VvvLi"](_0x12b896["VvvLi"](_0x12b896["dnzkI"](_0x12b896["xxbvB"], _0x12b896["wSkSu"]), _0x5f520c), _0x12b896["UzZnN"]), _0x12b896["SuwAM"]), _0x12b896["xxbvB"]), _0x12b896["dfYfr"]), '┃\x0a'), _0x12b896["GUuGS"]), _0x4e3b3f), '\x0a'), _0x12b896["foDTI"]), _0x14c93e), '\x0a'), _0x12b896["EzkaS"])
      }), logger["info"]("\uD83D\uDCF8 AutoSave: group mention from " + _0x4e3b3f);
    } catch (_0x429de7) {
      logger["error"]("\uD83D\uDCF8 AutoSave group error: " + _0x429de7["message"]);
    }
  };
setInterval(() => {
  const _0x40debf = {
      'KdEeK': function (_0x3d0a63, _0x46be10) {
        return _0x3d0a63 > _0x46be10;
      },
      'NmWpk': function (_0x14bf53, _0x1abaac) {
        return _0x14bf53 - _0x1abaac;
      },
      'UmhyV': function (_0x319a6b, _0x51a286) {
        return _0x319a6b * _0x51a286;
      }
    },
    _0x2a35b4 = Date["now"]();
  for (const _0x11f216 of recentlySentStore["values"]()) {
    for (const [_0x293ea9, _0x34dc47] of _0x11f216["entries"]()) {
      if (_0x40debf["KdEeK"](_0x40debf["NmWpk"](_0x2a35b4, _0x34dc47), _0x40debf["UmhyV"](RATE_LIMIT_MS, 2))) _0x11f216["delete"](_0x293ea9);
    }
  }
}, 3600000), module["exports"] = {
  'handleAutoSaveStatus': handleAutoSaveStatus,
  'handleGroupStatusSave': handleGroupStatusSave
};
