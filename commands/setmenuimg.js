const fs = require('fs'),
  path = require("path"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    get
  } = require("../lib/configContext");
function getBaseDir() {
  const _0x3d76d8 = {
      'jEoBw': function (_0x15760b) {
        return _0x15760b();
      }
    },
    _0x5df840 = _0x3d76d8["jEoBw"](get);
  return _0x5df840["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x37d989 => {
  const _0xbcb540 = {
      'BsVaU': "\u274C Owner/Sudo only!",
      'TFjny': "\uD83D\uDCF8 *Reply to an image to set it as this bot's menu image.*",
      'rnCuo': "\u274C *Only image files are accepted.*\n_Videos, stickers, documents \u2014 not allowed._",
      'ywYgW': function (_0x5f516e) {
        return _0x5f516e();
      },
      'OiSqw': "assets",
      'CSLVD': "menuimage.jpg",
      'BFjKH': "\u23F3 _Saving menu image..._",
      'kPVEA': function (_0x1a7332, _0x22c993, _0x595d11) {
        return _0x1a7332(_0x22c993, _0x595d11);
      },
      'rJAxT': "image",
      'RqQFB': function (_0x377104, _0x4c9ba1) {
        return _0x377104 === _0x4c9ba1;
      },
      'aDkyg': "Downloaded buffer is empty",
      'FtGYp': "\u2705 Menu image updated for this bot.",
      'Fprnl': "[SETMENUIMAGE]"
    },
    {
      sock: _0x2f6ad4,
      msg: _0x517f00,
      jid: _0x4d4729,
      quoted: _0x20d444,
      isSudo: _0x2dac58
    } = _0x37d989;
  if (!_0x2dac58) return _0x37d989["reply"](_0xbcb540["BsVaU"]);
  if (!_0x20d444 || !_0x20d444["message"]) return _0x37d989["reply"](_0xbcb540["TFjny"]);
  const _0x260bda = _0x20d444["message"],
    _0x4bf2b3 = _0x260bda["imageMessage"] || _0x260bda["viewOnceMessage"]?.["message"]?.["imageMessage"];
  if (!_0x4bf2b3) return _0x37d989["reply"](_0xbcb540["rnCuo"]);
  const _0x304689 = _0xbcb540["ywYgW"](getBaseDir),
    _0x15a7b5 = path["join"](_0x304689, _0xbcb540["OiSqw"]),
    _0x156a67 = path["join"](_0x15a7b5, _0xbcb540["CSLVD"]);
  try {
    let _0x429a59;
    try {
      _0x429a59 = await _0x2f6ad4["sendMessage"](_0x4d4729, {
        'text': _0xbcb540["BFjKH"]
      }, {
        'quoted': _0x517f00
      });
    } catch (_0x6ad0ef) {}
    if (!fs["existsSync"](_0x15a7b5)) fs["mkdirSync"](_0x15a7b5, {
      'recursive': !![]
    });
    const _0x64a209 = await _0xbcb540["kPVEA"](downloadContentFromMessage, _0x4bf2b3, _0xbcb540["rJAxT"]),
      _0x27ac18 = [];
    for await (const _0x2640d5 of _0x64a209) _0x27ac18["push"](_0x2640d5);
    const _0x1f60d5 = Buffer["concat"](_0x27ac18);
    if (!_0x1f60d5 || _0xbcb540["RqQFB"](_0x1f60d5["length"], 0)) throw new Error(_0xbcb540["aDkyg"]);
    fs["writeFileSync"](_0x156a67, _0x1f60d5), _0x429a59?.["key"] ? await _0x2f6ad4["sendMessage"](_0x4d4729, {
      'text': _0xbcb540["FtGYp"],
      'edit': _0x429a59["key"]
    }) : await _0x37d989["reply"](_0xbcb540["FtGYp"]);
  } catch (_0x42c715) {
    console["error"](_0xbcb540["Fprnl"], _0x42c715), await _0x37d989["reply"]("\u274C Failed: " + _0x42c715["message"]);
  }
};
