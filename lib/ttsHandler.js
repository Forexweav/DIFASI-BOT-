const fetch = require("node-fetch"),
  {
    execSync
  } = require("child_process"),
  fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext");
function getTmpDir() {
  const _0x4e65b4 = {
      'YKUSq': function (_0x7e3507) {
        return _0x7e3507();
      },
      'mrhMX': "tmp"
    },
    _0x4382ad = _0x4e65b4["YKUSq"](get)["baseDir"] || path["join"](__dirname, '..');
  return path["join"](_0x4382ad, _0x4e65b4["mrhMX"]);
}
module["exports"] = async (_0x23f9e4, _0xad3c2c) => {
  const _0x8029c0 = {
      'ivZvm': function (_0x27577c) {
        return _0x27577c();
      },
      'CwRvE': function (_0x14d869, _0x2b51b4) {
        return _0x14d869(_0x2b51b4);
      },
      'nmZNX': function (_0x4ffeaf, _0x573290) {
        return _0x4ffeaf(_0x573290);
      },
      'pCVdz': "Invalid API response",
      'JwUdu': function (_0x5ef946, _0x1bdfb4) {
        return _0x5ef946(_0x1bdfb4);
      },
      'yzWpA': function (_0x4fb385, _0x1aec2a, _0x7e6f88) {
        return _0x4fb385(_0x1aec2a, _0x7e6f88);
      },
      'YBqIz': "ignore",
      'DeVrG': "audio/ogg; codecs=opus",
      'VxVxM': "[TTS]",
      'BNkoU': "\u274C Failed to generate voice note."
    },
    {
      sock: _0x8553ad,
      msg: _0x5a40a0,
      jid: _0x52cd29,
      args: _0x4fc13e,
      prefix: _0x517df0,
      command: _0x126671
    } = _0x23f9e4,
    _0x3d9bd8 = _0x4fc13e["join"]('\x20')["trim"]();
  if (!_0x3d9bd8) return _0x23f9e4["reply"]("\uD83C\uDFA4 *" + _0x126671 + "* \u2014 speak as " + _0xad3c2c + "\n\nUsage: " + _0x517df0 + _0x126671 + " <text>");
  let _0x2b232a, _0xc5d479;
  try {
    const _0x134acd = _0x8029c0["ivZvm"](getTmpDir);
    fs["mkdirSync"](_0x134acd, {
      'recursive': !![]
    });
    const _0x44fed1 = "https://apiskeith2-production-3020.up.railway.app/ai/tts?q=" + _0x8029c0["CwRvE"](encodeURIComponent, _0x3d9bd8),
      _0x35ebd6 = await _0x8029c0["nmZNX"](fetch, _0x44fed1),
      _0x3c40cc = await _0x35ebd6["json"]();
    if (!_0x3c40cc["status"] || !_0x3c40cc["result"]?.["voices"]) throw new Error(_0x8029c0["pCVdz"]);
    const _0x384e48 = _0x3c40cc["result"]["voices"]["find"](_0x1f1655 => _0x1f1655["voice_name"] === _0xad3c2c);
    if (!_0x384e48 || !_0x384e48["audio_url"]) throw new Error("Voice \"" + _0xad3c2c + "\" not found");
    const _0x141fb5 = await _0x8029c0["JwUdu"](fetch, _0x384e48["audio_url"]),
      _0x5b9aee = await _0x141fb5["buffer"]();
    _0x2b232a = path["join"](_0x134acd, "tts_" + Date["now"]() + ".wav"), _0xc5d479 = path["join"](_0x134acd, "tts_" + Date["now"]() + ".ogg"), fs["writeFileSync"](_0x2b232a, _0x5b9aee), _0x8029c0["yzWpA"](execSync, "ffmpeg -y -i \"" + _0x2b232a + "\" -c:a libopus -b:a 16k \"" + _0xc5d479 + '\x22', {
      'stdio': _0x8029c0["YBqIz"]
    }), await _0x8553ad["sendMessage"](_0x52cd29, {
      'audio': fs["readFileSync"](_0xc5d479),
      'mimetype': _0x8029c0["DeVrG"],
      'ptt': !![]
    }, {
      'quoted': _0x5a40a0
    });
  } catch (_0x40d079) {
    console["error"](_0x8029c0["VxVxM"], _0x40d079), _0x23f9e4["reply"](_0x8029c0["BNkoU"]);
  } finally {
    try {
      if (_0x2b232a) fs["unlinkSync"](_0x2b232a);
    } catch (_0x2c1dc4) {}
    try {
      if (_0xc5d479) fs["unlinkSync"](_0xc5d479);
    } catch (_0x39a956) {}
  }
};
