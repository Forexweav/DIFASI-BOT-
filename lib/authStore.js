const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext");
function getBaseDir() {
  const _0x33b06a = {
      'biPKO': function (_0x24e1ad) {
        return _0x24e1ad();
      },
      'iUQOy': "authStore: baseDir not in context"
    },
    _0x3b534c = _0x33b06a["biPKO"](get);
  if (!_0x3b534c || !_0x3b534c["baseDir"]) throw new Error(_0x33b06a["iUQOy"]);
  return _0x3b534c["baseDir"];
}
function getFile(_0x7fd5f6) {
  const _0x194e97 = {
      'CVrPc': function (_0x342edc) {
        return _0x342edc();
      },
      'SPEjY': "data"
    },
    _0x4591a5 = _0x194e97["CVrPc"](getBaseDir),
    _0x4df89b = path["join"](_0x4591a5, _0x194e97["SPEjY"]);
  if (!fs["existsSync"](_0x4df89b)) fs["mkdirSync"](_0x4df89b, {
    'recursive': !![]
  });
  return path["join"](_0x4df89b, _0x7fd5f6);
}
const _num = _0x41b838 => _0x41b838 ? _0x41b838["replace"](/:[0-9]+/, '')["replace"](/@.+/, '') : '',
  _load = _0x6ffc4 => {
    const _0x139cb6 = {
      'QuWSa': "utf8"
    };
    try {
      if (!fs["existsSync"](_0x6ffc4)) return [];
      const _0x24cd09 = JSON["parse"](fs["readFileSync"](_0x6ffc4, _0x139cb6["QuWSa"]));
      if (!Array["isArray"](_0x24cd09)) return [];
      return _0x24cd09["map"](_0x3342b1 => typeof _0x3342b1 === "string" ? {
        'num': _0x3342b1["trim"](),
        'aliases': [_0x3342b1["trim"]() + "@s.whatsapp.net"]
      } : _0x3342b1)["filter"](_0x109840 => _0x109840["num"]["length"] >= 7);
    } catch {
      return [];
    }
  },
  _save = (_0x544e6e, _0x45c2ee) => {
    try {
      return fs["mkdirSync"](path["dirname"](_0x544e6e), {
        'recursive': !![]
      }), fs["writeFileSync"](_0x544e6e, JSON["stringify"](_0x45c2ee, null, 2)), !![];
    } catch {
      return ![];
    }
  },
  _matches = (_0x559a67, _0x2286d3) => {
    const _0x3096fe = {
      'KpXtK': function (_0x4855e4, _0x45c263) {
        return _0x4855e4(_0x45c263);
      },
      'KiCth': function (_0x4b5757, _0x59bfb5) {
        return _0x4b5757 === _0x59bfb5;
      }
    };
    if (!_0x2286d3 || !_0x559a67["num"]) return ![];
    const _0x3493ad = _0x3096fe["KpXtK"](_num, _0x2286d3);
    return _0x3096fe["KiCth"](_0x3493ad, _0x559a67["num"]);
  },
  makeStore = _0x5fdc02 => ({
    'getEntries': () => _load(getFile(_0x5fdc02)),
    'getList': () => _load(getFile(_0x5fdc02))["map"](_0x53a159 => _0x53a159["num"]),
    'match': _0x331acf => _load(getFile(_0x5fdc02))["some"](_0x24110b => _matches(_0x24110b, _0x331acf)),
    'add': _0x27e73d => {
      const _0x2f39c2 = {
          'ArYwH': function (_0x3d2be4, _0x3c4bd5) {
            return _0x3d2be4(_0x3c4bd5);
          },
          'WNvHO': function (_0x3fa5ac, _0x2c685a) {
            return _0x3fa5ac(_0x2c685a);
          },
          'jJClQ': function (_0x2efab7, _0x482e51) {
            return _0x2efab7 + _0x482e51;
          },
          'eJPFY': "@s.whatsapp.net",
          'PnvPK': function (_0xf81c07, _0x549520, _0x3b82c8) {
            return _0xf81c07(_0x549520, _0x3b82c8);
          }
        },
        _0x515e8b = _0x2f39c2["ArYwH"](getFile, _0x5fdc02),
        _0x59a430 = _0x2f39c2["WNvHO"](_load, _0x515e8b);
      if (_0x59a430["some"](_0x497711 => _0x497711["num"] === _0x27e73d)) return ![];
      return _0x59a430["push"]({
        'num': _0x27e73d,
        'aliases': [_0x2f39c2["jJClQ"](_0x27e73d, _0x2f39c2["eJPFY"])]
      }), _0x2f39c2["PnvPK"](_save, _0x515e8b, _0x59a430);
    },
    'rem': _0x442cd5 => {
      const _0x214cf6 = {
          'FgtKb': function (_0x507d8a, _0x506831) {
            return _0x507d8a(_0x506831);
          },
          'XLPpt': function (_0x5e00df, _0x2980e1) {
            return _0x5e00df === _0x2980e1;
          },
          'UgHYM': function (_0x3eb234, _0xcd72f2, _0x265b57) {
            return _0x3eb234(_0xcd72f2, _0x265b57);
          }
        },
        _0x1c4a31 = _0x214cf6["FgtKb"](getFile, _0x5fdc02),
        _0x2b048b = _0x214cf6["FgtKb"](_load, _0x1c4a31),
        _0x4f8f12 = _0x2b048b["filter"](_0x34a58e => _0x34a58e["num"] !== _0x442cd5);
      if (_0x214cf6["XLPpt"](_0x4f8f12["length"], _0x2b048b["length"])) return ![];
      return _0x214cf6["UgHYM"](_save, _0x1c4a31, _0x4f8f12);
    },
    'clear': () => _save(getFile(_0x5fdc02), []),
    'saveList': _0x492558 => _save(getFile(_0x5fdc02), _0x492558["map"](_0x2d51a6 => ({
      'num': _0x2d51a6,
      'aliases': [_0x2d51a6 + "@s.whatsapp.net"]
    }))),
    'addAlias': (_0x517b37, _0x56724b) => {
      const _0x422458 = {
          'mcuxS': function (_0x42c57b, _0x18c123) {
            return _0x42c57b(_0x18c123);
          },
          'rRbGI': function (_0x3b1cf6, _0x276351) {
            return _0x3b1cf6(_0x276351);
          },
          'GglKu': function (_0x3b42da, _0x462ff9, _0x423e98) {
            return _0x3b42da(_0x462ff9, _0x423e98);
          }
        },
        _0x5ebe40 = _0x422458["mcuxS"](getFile, _0x5fdc02),
        _0x353def = _0x422458["rRbGI"](_load, _0x5ebe40),
        _0x21df61 = _0x353def["find"](_0x3ca07d => _0x3ca07d["num"] === _0x517b37);
      if (!_0x21df61) return ![];
      const _0x4d39c2 = _0x56724b["replace"](/:[0-9]+@/, '@');
      if (_0x21df61["aliases"]["includes"](_0x4d39c2)) return ![];
      return _0x21df61["aliases"]["push"](_0x4d39c2), _0x422458["GglKu"](_save, _0x5ebe40, _0x353def);
    }
  }),
  sudo = makeStore("sudo.json"),
  gsudo = makeStore("gsudo.json"),
  dmsudo = makeStore("dmsudo.json"),
  banned = makeStore("banned.json"),
  gban = makeStore("gban.json"),
  dmban = makeStore("dmban.json");
module["exports"] = {
  'getSudoList': sudo["getList"],
  'getSudoEntries': sudo["getEntries"],
  'matchSudo': sudo["match"],
  'addSudo': sudo["add"],
  'remSudo': sudo["rem"],
  'clearSudo': sudo["clear"],
  'saveSudoList': sudo["saveList"],
  'addSudoAlias': sudo["addAlias"],
  'getGSudoList': gsudo["getList"],
  'getGSudoEntries': gsudo["getEntries"],
  'matchGSudo': gsudo["match"],
  'addGSudo': gsudo["add"],
  'remGSudo': gsudo["rem"],
  'clearGSudo': gsudo["clear"],
  'addGSudoAlias': gsudo["addAlias"],
  'getDMSudoList': dmsudo["getList"],
  'getDMSudoEntries': dmsudo["getEntries"],
  'matchDMSudo': dmsudo["match"],
  'addDMSudo': dmsudo["add"],
  'remDMSudo': dmsudo["rem"],
  'clearDMSudo': dmsudo["clear"],
  'addDMSudoAlias': dmsudo["addAlias"],
  'getBannedList': banned["getList"],
  'getBannedEntries': banned["getEntries"],
  'matchBanned': banned["match"],
  'addBan': banned["add"],
  'remBan': banned["rem"],
  'clearBan': banned["clear"],
  'saveBannedList': banned["saveList"],
  'addBanAlias': banned["addAlias"],
  'getGBanList': gban["getList"],
  'matchGBan': gban["match"],
  'addGBan': gban["add"],
  'remGBan': gban["rem"],
  'clearGBan': gban["clear"],
  'getDMBanList': dmban["getList"],
  'matchDMBan': dmban["match"],
  'addDMBan': dmban["add"],
  'remDMBan': dmban["rem"],
  'clearDMBan': dmban["clear"]
};
