const fs = require('fs'),
  path = require("path"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0x599b91 = {
      'fDDZG': function (_0x5bafe4) {
        return _0x5bafe4();
      }
    },
    _0xd96584 = _0x599b91["fDDZG"](get);
  return _0xd96584["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x181305 => {
  const _0x21ac8c = {
      'xTETT': "\u274C Only owner/sudo can use this command!",
      'xRiKF': "\u274C Reply to a video message to set it as the menu video.",
      'wkIsG': "\u274C The replied message is not a video.",
      'ltlwR': function (_0xf016be, _0x374a32) {
        return _0xf016be > _0x374a32;
      },
      'hWYnZ': function (_0xcfb041, _0x300248) {
        return _0xcfb041 > _0x300248;
      },
      'NpXNJ': function (_0x671c7b, _0x23546c) {
        return _0x671c7b * _0x23546c;
      },
      'vFPap': function (_0x6e1cc9, _0x5435b1) {
        return _0x6e1cc9 * _0x5435b1;
      },
      'LBUvp': function (_0x467e1a, _0x326e2c) {
        return _0x467e1a / _0x326e2c;
      },
      'uQHCa': function (_0x377254, _0x2d84a8) {
        return _0x377254 / _0x2d84a8;
      },
      'LkOnP': function (_0x37a0b5) {
        return _0x37a0b5();
      },
      'Yohan': "assets",
      'yGMfN': "menuvideo.mp4",
      'iRATJ': function (_0x4c2b81, _0x270a40, _0x5cbdcb, _0x3cfdb5, _0x2c0f60) {
        return _0x4c2b81(_0x270a40, _0x5cbdcb, _0x3cfdb5, _0x2c0f60);
      },
      'YFReW': "buffer",
      'cTebS': function (_0x2ce634, _0x2e30cf) {
        return _0x2ce634 === _0x2e30cf;
      },
      'HIwPU': "Downloaded buffer is empty",
      'JYCIz': function (_0x207c99, _0x4a7255) {
        return _0x207c99 * _0x4a7255;
      },
      'jqiUF': function (_0x1d8751, _0x43cc17) {
        return _0x1d8751 * _0x43cc17;
      },
      'lKNYl': function (_0xf63648, _0x83b06) {
        return _0xf63648 / _0x83b06;
      },
      'prWZy': "\u2705 Menu video updated for this bot. It will now appear in menu style 7.",
      'CxwDv': "[SETMENUVIDEO]",
      'pCNRE': function (_0x3dd253, _0x521b29) {
        return _0x3dd253 + _0x521b29;
      },
      'DXoCM': "\u274C Failed to download/save the video: "
    },
    {
      sock: _0x2affc3,
      msg: _0x976240,
      jid: _0x4153ec,
      isSudo: _0x2cdd02
    } = _0x181305;
  if (!_0x2cdd02) return _0x181305["reply"](_0x21ac8c["xTETT"]);
  const _0x251926 = _0x976240["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["quotedMessage"];
  if (!_0x251926) return _0x181305["reply"](_0x21ac8c["xRiKF"]);
  const _0x5a6c45 = _0x251926["videoMessage"];
  if (!_0x5a6c45) return _0x181305["reply"](_0x21ac8c["wkIsG"]);
  if (_0x5a6c45["seconds"] && _0x21ac8c["ltlwR"](_0x5a6c45["seconds"], 30)) return _0x181305["reply"]("\u274C Video is too long (" + _0x5a6c45["seconds"] + "s). Maximum duration is 30 seconds.");
  const _0x437c29 = _0x5a6c45["fileLength"];
  if (_0x437c29 && _0x21ac8c["hWYnZ"](_0x437c29, _0x21ac8c["NpXNJ"](_0x21ac8c["vFPap"](20, 1024), 1024))) return _0x181305["reply"]("\u274C Video is too large (" + _0x21ac8c["LBUvp"](_0x21ac8c["uQHCa"](_0x437c29, 1024), 1024)["toFixed"](1) + " MB). Maximum size is 20 MB.");
  const _0x2f2a4e = _0x21ac8c["LkOnP"](getBaseDir),
    _0x1106ba = path["join"](_0x2f2a4e, _0x21ac8c["Yohan"]),
    _0x4b00b5 = path["join"](_0x1106ba, _0x21ac8c["yGMfN"]);
  try {
    const _0x559ac0 = await _0x21ac8c["iRATJ"](downloadMediaMessage, {
      'key': _0x976240["key"],
      'message': {
        'videoMessage': _0x5a6c45
      }
    }, _0x21ac8c["YFReW"], {}, {
      'logger': {
        'info': () => {},
        'debug': () => {},
        'warn': () => {}
      }
    });
    if (!_0x559ac0 || _0x21ac8c["cTebS"](_0x559ac0["length"], 0)) throw new Error(_0x21ac8c["HIwPU"]);
    if (_0x21ac8c["hWYnZ"](_0x559ac0["length"], _0x21ac8c["JYCIz"](_0x21ac8c["jqiUF"](20, 1024), 1024))) return _0x181305["reply"]("\u274C Downloaded video is too large (" + _0x21ac8c["LBUvp"](_0x21ac8c["lKNYl"](_0x559ac0["length"], 1024), 1024)["toFixed"](1) + " MB).");
    if (!fs["existsSync"](_0x1106ba)) fs["mkdirSync"](_0x1106ba, {
      'recursive': !![]
    });
    fs["writeFileSync"](_0x4b00b5, _0x559ac0), await _0x181305["reply"](_0x21ac8c["prWZy"]);
  } catch (_0x31fdf4) {
    console["error"](_0x21ac8c["CxwDv"], _0x31fdf4), await _0x181305["reply"](_0x21ac8c["pCNRE"](_0x21ac8c["DXoCM"], _0x31fdf4["message"]));
  }
};
