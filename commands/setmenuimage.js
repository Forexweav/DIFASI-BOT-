const fs = require('fs'),
  path = require("path"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0xeedb94 = {
      'BPdWh': function (_0x55b4c1) {
        return _0x55b4c1();
      }
    },
    _0x442d7e = _0xeedb94["BPdWh"](get);
  return _0x442d7e["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x133a03 => {
  const _0x3a0331 = {
      'dYnEv': "\u274C Owner/Sudo only!",
      'ROAqt': "\uD83D\uDCF8 *Reply to an image to set it as this bot's menu image.*",
      'ekFtD': "\u274C *Only image files are accepted.*\n_Videos, stickers, documents \u2014 not allowed._",
      'wSIdo': function (_0x413ff2) {
        return _0x413ff2();
      },
      'unRPD': "assets",
      'bKEyJ': "menuimage.jpg",
      'lIpaw': "\u23F3 _Saving menu image..._",
      'BimFu': function (_0x1d9311, _0x248713, _0x230ec8) {
        return _0x1d9311(_0x248713, _0x230ec8);
      },
      'vrrPG': "image",
      'nBcqs': function (_0x5af066, _0x1a7da8) {
        return _0x5af066 === _0x1a7da8;
      },
      'ZjCCL': "Downloaded buffer is empty",
      'uXJwN': "\u2705 Menu image updated for this bot.",
      'jEPAi': "[SETMENUIMAGE]"
    },
    {
      sock: _0x2d3368,
      msg: _0x2c8df7,
      jid: _0x4cdc40,
      quoted: _0x5431b7,
      isSudo: _0x1d0f5a
    } = _0x133a03;
  if (!_0x1d0f5a) return _0x133a03["reply"](_0x3a0331["dYnEv"]);
  if (!_0x5431b7 || !_0x5431b7["message"]) return _0x133a03["reply"](_0x3a0331["ROAqt"]);
  const _0x22d1bb = _0x5431b7["message"],
    _0x368e96 = _0x22d1bb["imageMessage"] || _0x22d1bb["viewOnceMessage"]?.["message"]?.["imageMessage"];
  if (!_0x368e96) return _0x133a03["reply"](_0x3a0331["ekFtD"]);
  const _0x2265c2 = _0x3a0331["wSIdo"](getBaseDir),
    _0x213030 = path["join"](_0x2265c2, _0x3a0331["unRPD"]),
    _0x4734b1 = path["join"](_0x213030, _0x3a0331["bKEyJ"]);
  try {
    let _0x22b880;
    try {
      _0x22b880 = await _0x2d3368["sendMessage"](_0x4cdc40, {
        'text': _0x3a0331["lIpaw"]
      }, {
        'quoted': _0x2c8df7
      });
    } catch (_0x2ab7b3) {}
    if (!fs["existsSync"](_0x213030)) fs["mkdirSync"](_0x213030, {
      'recursive': !![]
    });
    const _0x1ca26d = await _0x3a0331["BimFu"](downloadContentFromMessage, _0x368e96, _0x3a0331["vrrPG"]),
      _0x498300 = [];
    for await (const _0x29305d of _0x1ca26d) _0x498300["push"](_0x29305d);
    const _0x2f9699 = Buffer["concat"](_0x498300);
    if (!_0x2f9699 || _0x3a0331["nBcqs"](_0x2f9699["length"], 0)) throw new Error(_0x3a0331["ZjCCL"]);
    fs["writeFileSync"](_0x4734b1, _0x2f9699), _0x22b880?.["key"] ? await _0x2d3368["sendMessage"](_0x4cdc40, {
      'text': _0x3a0331["uXJwN"],
      'edit': _0x22b880["key"]
    }) : await _0x133a03["reply"](_0x3a0331["uXJwN"]);
  } catch (_0x3a318c) {
    console["error"](_0x3a0331["jEPAi"], _0x3a318c), await _0x133a03["reply"]("\u274C Failed: " + _0x3a318c["message"]);
  }
};
