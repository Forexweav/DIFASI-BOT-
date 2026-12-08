'use strict';

const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext"),
  FORBIDDEN = ["emojicmd", "listemojicmd", "clearemojicmd"];
function getBaseDir() {
  const _0x23a052 = {
      'zJoBd': function (_0x3297c8) {
        return _0x3297c8();
      }
    },
    _0x59df4a = _0x23a052["zJoBd"](get);
  return _0x59df4a["baseDir"] || path["join"](__dirname, '..');
}
function getDbDir() {
  const _0x33b00a = {
    'XJtLt': function (_0x2087b5) {
      return _0x2087b5();
    },
    'usGYM': "src",
    'fQXWB': "emojis"
  };
  return path["join"](_0x33b00a["XJtLt"](getBaseDir), _0x33b00a["usGYM"], _0x33b00a["fQXWB"]);
}
function getDbFile() {
  const _0x30edc3 = {
    'sKYAO': function (_0x5859de) {
      return _0x5859de();
    },
    'WuFxL': "emojiDb.json"
  };
  return path["join"](_0x30edc3["sKYAO"](getDbDir), _0x30edc3["WuFxL"]);
}
const loadDb = () => {
    const _0x3eceee = {
      'xzgJs': function (_0x2ad8d2) {
        return _0x2ad8d2();
      },
      'fKcGQ': "utf8"
    };
    try {
      const _0x38345c = _0x3eceee["xzgJs"](getDbFile);
      if (!fs["existsSync"](_0x38345c)) return {};
      return JSON["parse"](fs["readFileSync"](_0x38345c, _0x3eceee["fKcGQ"]));
    } catch (_0x4af7b3) {
      return {};
    }
  },
  saveDb = _0x5de759 => {
    const _0x430104 = {
      'VaFLZ': function (_0x53df65) {
        return _0x53df65();
      },
      'oxNOl': function (_0x26f0fe) {
        return _0x26f0fe();
      },
      'VzCux': "[EMOJI_CMD] save error:"
    };
    try {
      const _0x113389 = _0x430104["VaFLZ"](getDbDir);
      fs["mkdirSync"](_0x113389, {
        'recursive': !![]
      }), fs["writeFileSync"](_0x430104["oxNOl"](getDbFile), JSON["stringify"](_0x5de759, null, 2));
    } catch (_0x5bee52) {
      console["error"](_0x430104["VzCux"], _0x5bee52["message"]);
    }
  },
  extractEmojiCommand = _0x1ffd94 => {
    const _0x41a595 = {
      'CZQer': function (_0x5bdd25) {
        return _0x5bdd25();
      }
    };
    if (!_0x1ffd94) return null;
    const _0x138ad0 = _0x41a595["CZQer"](loadDb),
      _0x28bdc2 = Object["keys"](_0x138ad0)["sort"]((_0x95e036, _0x82d1c7) => _0x82d1c7["length"] - _0x95e036["length"]);
    for (const _0x21c23f of _0x28bdc2) {
      if (_0x1ffd94["startsWith"](_0x21c23f)) {
        const _0x2959c8 = _0x1ffd94["slice"](_0x21c23f["length"])["trim"]();
        return {
          'emoji': _0x21c23f,
          'command': _0x138ad0[_0x21c23f],
          'rest': _0x2959c8
        };
      }
    }
    return null;
  },
  runEmojiCommand = async (_0x1fe7c3, _0x357e28, _0xe9018, _0x5caac8) => {
    const _0x50fe68 = {
      'qmWan': function (_0x541210, _0x369692) {
        return _0x541210(_0x369692);
      },
      'OAjMc': function (_0x381ab4, _0x3ec534) {
        return _0x381ab4 + _0x3ec534;
      },
      'YYdln': "[EMOJI_CMD] run error:"
    };
    try {
      const _0x3720e4 = _0x50fe68["qmWan"](extractEmojiCommand, _0xe9018["body"] || '');
      if (!_0x3720e4) return ![];
      const {
        command: _0x2b6014,
        rest: _0x529ce8
      } = _0x3720e4;
      if (!_0x5caac8[_0x2b6014]) return ![];
      const _0x5aecab = _0x529ce8 ? _0x529ce8["split"](/\s+/)["filter"](Boolean) : [],
        _0x34acb2 = {
          ..._0xe9018,
          'command': _0x2b6014,
          'args': _0x5aecab,
          'body': _0x50fe68["OAjMc"](_0x2b6014, _0x529ce8 ? _0x50fe68["OAjMc"]('\x20', _0x529ce8) : '')
        };
      return await _0x5caac8[_0x2b6014](_0x34acb2), !![];
    } catch (_0x5b50b2) {
      return console["error"](_0x50fe68["YYdln"], _0x5b50b2["message"]), ![];
    }
  };
module["exports"] = {
  'loadDb': loadDb,
  'saveDb': saveDb,
  'extractEmojiCommand': extractEmojiCommand,
  'runEmojiCommand': runEmojiCommand,
  'FORBIDDEN': FORBIDDEN
};
