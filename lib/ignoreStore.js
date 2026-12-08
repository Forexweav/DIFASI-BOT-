const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext");
function getBaseDir() {
  const _0x524e8c = {
      'ekjXR': function (_0x52d8d3) {
        return _0x52d8d3();
      }
    },
    _0x16c800 = _0x524e8c["ekjXR"](get);
  if (!_0x16c800 || !_0x16c800["baseDir"]) return path["join"](__dirname, '..');
  return _0x16c800["baseDir"];
}
function getFile() {
  const _0x3f0655 = {
      'pnBYS': function (_0x340007) {
        return _0x340007();
      },
      'WCqPo': "data",
      'dtRqs': "ignorelist.json"
    },
    _0x415043 = _0x3f0655["pnBYS"](getBaseDir),
    _0x16362c = path["join"](_0x415043, _0x3f0655["WCqPo"]);
  if (!fs["existsSync"](_0x16362c)) fs["mkdirSync"](_0x16362c, {
    'recursive': !![]
  });
  return path["join"](_0x16362c, _0x3f0655["dtRqs"]);
}
const getIgnoreList = () => {
    const _0xd5b3ac = {
      'fbqSv': function (_0xb7dd40) {
        return _0xb7dd40();
      },
      'ZSaBV': "utf8"
    };
    try {
      const _0xb36b99 = _0xd5b3ac["fbqSv"](getFile);
      if (!fs["existsSync"](_0xb36b99)) return [];
      const _0x419845 = JSON["parse"](fs["readFileSync"](_0xb36b99, _0xd5b3ac["ZSaBV"]));
      return Array["isArray"](_0x419845) ? _0x419845 : [];
    } catch {
      return [];
    }
  },
  saveIgnoreList = _0xd7a345 => {
    const _0x4642fa = {
      'mYJGL': function (_0x6f2c58) {
        return _0x6f2c58();
      }
    };
    try {
      const _0x220716 = _0x4642fa["mYJGL"](getFile);
      return fs["mkdirSync"](path["dirname"](_0x220716), {
        'recursive': !![]
      }), fs["writeFileSync"](_0x220716, JSON["stringify"](_0xd7a345, null, 2)), !![];
    } catch {
      return ![];
    }
  },
  addIgnore = _0x556a57 => {
    const _0x57917d = {
        'Ceulo': function (_0x2b38df) {
          return _0x2b38df();
        },
        'NhoVa': function (_0x2c89b8, _0x35f85c) {
          return _0x2c89b8(_0x35f85c);
        }
      },
      _0x567c1f = _0x57917d["Ceulo"](getIgnoreList);
    if (_0x567c1f["includes"](_0x556a57)) return ![];
    return _0x567c1f["push"](_0x556a57), _0x57917d["NhoVa"](saveIgnoreList, _0x567c1f), !![];
  },
  removeIgnore = _0x9dfce3 => {
    const _0x2008a2 = {
        'yzbrq': function (_0x50ce3e) {
          return _0x50ce3e();
        },
        'mhDJV': function (_0x3473e6, _0x547df8) {
          return _0x3473e6 === _0x547df8;
        },
        'jQURN': function (_0x309f9f, _0x155d15) {
          return _0x309f9f(_0x155d15);
        }
      },
      _0x3913dd = _0x2008a2["yzbrq"](getIgnoreList),
      _0x47dc33 = _0x3913dd["filter"](_0x54056e => _0x54056e !== _0x9dfce3);
    if (_0x2008a2["mhDJV"](_0x47dc33["length"], _0x3913dd["length"])) return ![];
    return _0x2008a2["jQURN"](saveIgnoreList, _0x47dc33), !![];
  },
  clearIgnore = () => {
    const _0x23873f = {
      'ltdfU': function (_0x36507a, _0x52ca7f) {
        return _0x36507a(_0x52ca7f);
      }
    };
    _0x23873f["ltdfU"](saveIgnoreList, []);
  },
  isIgnored = _0xd9a419 => {
    const _0x5f3df9 = {
      'CviBR': function (_0x24b108) {
        return _0x24b108();
      }
    };
    return _0x5f3df9["CviBR"](getIgnoreList)["includes"](_0xd9a419);
  };
module["exports"] = {
  'getIgnoreList': getIgnoreList,
  'saveIgnoreList': saveIgnoreList,
  'addIgnore': addIgnore,
  'removeIgnore': removeIgnore,
  'clearIgnore': clearIgnore,
  'isIgnored': isIgnored
};
