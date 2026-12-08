'use strict';

const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext"),
  DEFAULT_POOL = ['😂', '😭', '❤️', '🥰', '😳', '🙌', '🥲', '😍', '🔥', '💀', '😤', '🙏', '🙄', '🗿', '🙂', '😁', '😘', '😏', '🥵', '🫣', '🤗', '👄', '😎', '🥳', '😕', '😋', '😌', '😩', '😒', '🤔', '👍', '🤧', '🤤', '🫠', '🤭', '😆', '😅', '🤣', '😊', '😇', '🥹', '😉', '😜', '😝', '😛', '🤑', '😠', '😡', '🤬', '😈', '👿', '💯', '🫶', '👏', '🤝', '💪', '🤙', '👌', '✌️', '🤞', '🫰', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '💫', '⭐', '🌟', '✨', '🎉', '🎊', '🏆', '🥇', '🎯', '💥', '💢', '💨', '💦', '🌈', '⚡', '🎶', '🎵', '👑', '💎', '🫧', '🧿', '🎀', '🙈', '🙉', '🙊', '🐐', '🦁', '🐯', '🦊', '🦄', '🐉', '🦋', '🌹', '🌺', '🌸', '🍀', '🌙', '☀️', '🌊', "\uD83C\uDFD4\uFE0F", '🤡', '👻', '☠️', '🥶', '🥴', '🤢', '🥸', '🧐', '🤓', '🎭', '🎲', '🎮', '🏅', '🚀', '🛸', '🌍', '🌅', '🌌', '🌃', "\uD83C\uDFD9\uFE0F", '🎆', '🎇', '🩷', '🩵', '🩶', '🫀', '🧠', '👀', '💅', '🫦', '🌿', '🍃', '🌾', '🍁', '🌻', '🌼', '🌷', '🌱', '🌵', '🎋', '🪴', '🫐', '🍇', '🍓', '🍑', '🥭', '🍍', '🥥', '🍒', '🍌'];
function getHelperFile() {
  const _0x525753 = {
      'zJWAY': function (_0x4f465c) {
        return _0x4f465c();
      },
      'FAGxa': "data",
      'QLKqq': "autoreacthelper.json"
    },
    _0x2d1e6c = _0x525753["zJWAY"](get)["baseDir"] || path["join"](__dirname, '..');
  return path["join"](_0x2d1e6c, _0x525753["FAGxa"], _0x525753["QLKqq"]);
}
const getPool = () => {
    const _0x5d3378 = {
      'CXMoU': function (_0x50d590) {
        return _0x50d590();
      },
      'ZOTnM': "utf8"
    };
    try {
      const _0x1e2cba = _0x5d3378["CXMoU"](getHelperFile);
      if (!fs["existsSync"](_0x1e2cba)) return DEFAULT_POOL;
      const _0x488cf1 = JSON["parse"](fs["readFileSync"](_0x1e2cba, _0x5d3378["ZOTnM"]));
      return Array["isArray"](_0x488cf1) && _0x488cf1["length"] ? _0x488cf1 : DEFAULT_POOL;
    } catch {
      return DEFAULT_POOL;
    }
  },
  savePool = _0x376c73 => {
    const _0x33f216 = {
      'bqFOS': function (_0x1ef080) {
        return _0x1ef080();
      }
    };
    try {
      const _0x33c9fc = _0x33f216["bqFOS"](getHelperFile),
        _0x4fa9b5 = path["dirname"](_0x33c9fc);
      if (!fs["existsSync"](_0x4fa9b5)) fs["mkdirSync"](_0x4fa9b5, {
        'recursive': !![]
      });
      return fs["writeFileSync"](_0x33c9fc, JSON["stringify"](_0x376c73, null, 2)), !![];
    } catch {
      return ![];
    }
  },
  resetPool = () => savePool(DEFAULT_POOL),
  inScope = (_0x4e2086, _0x3efe4c) => {
    const _0x584ffd = {
        'iEJuQ': "1|3|4|2|0",
        'oNUfH': function (_0x2c814a, _0x5e8447) {
          return _0x2c814a === _0x5e8447;
        },
        'juqvP': "off",
        'gleof': function (_0x336ecd, _0x227b28) {
          return _0x336ecd === _0x227b28;
        },
        'zPoIf': function (_0x26ee46, _0x25aded) {
          return _0x26ee46 === _0x25aded;
        },
        'OcCEO': "dms",
        'sHOad': "all",
        'VpLeo': function (_0x193fab, _0x3d1acf) {
          return _0x193fab === _0x3d1acf;
        },
        'vTdWD': "groups"
      },
      _0x2627fc = _0x584ffd["iEJuQ"]["split"]('|');
    let _0x5b91d4 = 0;
    while (!![]) {
      switch (_0x2627fc[_0x5b91d4++]) {
        case '0':
          return ![];
        case '1':
          if (!_0x4e2086 || _0x584ffd["oNUfH"](_0x4e2086, _0x584ffd["juqvP"]) || _0x584ffd["gleof"](_0x4e2086, ![])) return ![];
          continue;
        case '2':
          if (_0x584ffd["zPoIf"](_0x4e2086, _0x584ffd["OcCEO"])) return !_0x3efe4c;
          continue;
        case '3':
          if (_0x584ffd["oNUfH"](_0x4e2086, !![]) || _0x584ffd["gleof"](_0x4e2086, _0x584ffd["sHOad"])) return !![];
          continue;
        case '4':
          if (_0x584ffd["VpLeo"](_0x4e2086, _0x584ffd["vTdWD"])) return _0x3efe4c;
          continue;
      }
      break;
    }
  },
  enforce = (_0x15caf1, _0x4fcf50, _0x157b2c, _0x339ef2, _0x47962c) => {
    const _0x49e9be = {
      'udDya': function (_0x4b5ae7, _0xaa69a6, _0x1beca1) {
        return _0x4b5ae7(_0xaa69a6, _0x1beca1);
      },
      'tfNjf': function (_0x2c79ad) {
        return _0x2c79ad();
      },
      'gwGRy': function (_0x9cf4c2, _0x2b024f) {
        return _0x9cf4c2 * _0x2b024f;
      },
      'JPhzl': function (_0x28363d, _0x5b76ab) {
        return _0x28363d(_0x5b76ab);
      }
    };
    if (!_0x49e9be["udDya"](inScope, _0x47962c, _0x339ef2)) return;
    const _0x340e24 = _0x49e9be["tfNjf"](getPool),
      _0x5cb2e8 = _0x340e24[Math["floor"](_0x49e9be["gwGRy"](Math["random"](), _0x340e24["length"]))];
    _0x49e9be["JPhzl"](setImmediate, async () => {
      try {
        await _0x15caf1["sendMessage"](_0x157b2c, {
          'react': {
            'text': _0x5cb2e8,
            'key': _0x4fcf50["key"]
          }
        });
      } catch (_0x468495) {}
    });
  };
module["exports"] = {
  'enforce': enforce,
  'getPool': getPool,
  'savePool': savePool,
  'resetPool': resetPool,
  'DEFAULT_POOL': DEFAULT_POOL
};
