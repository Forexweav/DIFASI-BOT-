const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x39c7ce => {
  const _0x1bdc62 = {
      'IuTty': function (_0x37dd05, _0x4583a4) {
        return _0x37dd05(_0x4583a4);
      },
      'PmsNX': "\u274C This command can only be used in groups!",
      'tBxOs': function (_0x82520, _0x33c6b0) {
        return _0x82520(_0x33c6b0);
      },
      'hBwBf': "\u274C Only sudo/owner can use this command!",
      'YCFMX': "\u274C Reply to media (image/video/audio/sticker)",
      'NFDTL': "sticker",
      'gJijj': "image",
      'hgGtS': "video",
      'VpSaY': "audio",
      'AkPxG': "document",
      'XubNQ': "\u274C The replied message is not a supported media type!",
      'HlPqy': function (_0x118fc3, _0x42a28a, _0xb19d4d) {
        return _0x118fc3(_0x42a28a, _0xb19d4d);
      },
      'PHEwC': function (_0x5c74ae, _0x466ae5) {
        return _0x5c74ae === _0x466ae5;
      },
      'frIwj': "\u274C Could not download media. The message may be an expired stub.",
      'whMEo': function (_0x3d0235, _0x5a6ed1) {
        return _0x3d0235 === _0x5a6ed1;
      },
      'AFhTS': "video/mp4",
      'ivCzc': "audio/ogg; codecs=opus",
      'pOJOW': function (_0x3e308a, _0x254751) {
        return _0x3e308a === _0x254751;
      },
      'vHrRM': "application/octet-stream",
      'uBePT': "[MTAG ERROR]",
      'ovacx': function (_0x6b9a0f, _0x18e0b7) {
        return _0x6b9a0f(_0x18e0b7);
      },
      'twhBS': function (_0x36a291, _0x183c36) {
        return _0x36a291 + _0x183c36;
      },
      'GZPzL': "\u274C Failed to tag media: "
    },
    {
      sock: _0x431323,
      msg: _0x3b7e81,
      jid: _0x4ce872,
      fromGroup: _0x241e9b,
      isSudo: _0x247a4f,
      quoted: _0x14c8a7,
      reply: _0x2f8ee1
    } = _0x39c7ce;
  if (!_0x241e9b) return _0x1bdc62["IuTty"](_0x2f8ee1, _0x1bdc62["PmsNX"]);
  if (!_0x247a4f) return _0x1bdc62["tBxOs"](_0x2f8ee1, _0x1bdc62["hBwBf"]);
  try {
    if (!_0x14c8a7?.["message"]) return _0x1bdc62["tBxOs"](_0x2f8ee1, _0x1bdc62["YCFMX"]);
    const _0x5a8115 = _0x14c8a7["message"],
      _0x43c14d = Object["keys"](_0x5a8115)[0],
      _0x6e1454 = {
        'stickerMessage': _0x1bdc62["NFDTL"],
        'imageMessage': _0x1bdc62["gJijj"],
        'videoMessage': _0x1bdc62["hgGtS"],
        'audioMessage': _0x1bdc62["VpSaY"],
        'documentMessage': _0x1bdc62["AkPxG"]
      },
      _0x569f37 = _0x6e1454[_0x43c14d];
    if (!_0x569f37 || !_0x5a8115[_0x43c14d]) return _0x1bdc62["IuTty"](_0x2f8ee1, _0x1bdc62["XubNQ"]);
    const _0x489d06 = _0x5a8115[_0x43c14d],
      _0x48b821 = await _0x1bdc62["HlPqy"](downloadContentFromMessage, _0x489d06, _0x569f37),
      _0x1ccf7a = [];
    for await (const _0xec8f02 of _0x48b821) {
      _0x1ccf7a["push"](_0xec8f02);
    }
    const _0x44bef2 = Buffer["concat"](_0x1ccf7a);
    if (!_0x44bef2 || _0x1bdc62["PHEwC"](_0x44bef2["length"], 0)) return _0x1bdc62["IuTty"](_0x2f8ee1, _0x1bdc62["frIwj"]);
    const _0x65628c = await _0x431323["groupMetadata"](_0x4ce872),
      _0x1bc3c6 = _0x65628c["participants"]["map"](_0x509b72 => _0x509b72['id']),
      _0x2ff43f = {
        [_0x569f37]: _0x44bef2,
        'mentions': _0x1bc3c6
      };
    _0x489d06["caption"] && (_0x2ff43f["caption"] = _0x489d06["caption"]);
    if (_0x1bdc62["whMEo"](_0x569f37, _0x1bdc62["hgGtS"])) _0x2ff43f["mimetype"] = _0x489d06["mimetype"] || _0x1bdc62["AFhTS"];
    _0x1bdc62["PHEwC"](_0x569f37, _0x1bdc62["VpSaY"]) && (_0x2ff43f["mimetype"] = _0x489d06["mimetype"] || _0x1bdc62["ivCzc"], _0x2ff43f["ptt"] = _0x489d06["ptt"] || ![]), _0x1bdc62["pOJOW"](_0x569f37, _0x1bdc62["AkPxG"]) && (_0x2ff43f["mimetype"] = _0x489d06["mimetype"] || _0x1bdc62["vHrRM"], _0x2ff43f["fileName"] = _0x489d06["fileName"] || _0x1bdc62["AkPxG"]), await _0x431323["sendMessage"](_0x4ce872, _0x2ff43f, {
      'quoted': _0x3b7e81
    });
  } catch (_0x1748eb) {
    console["error"](_0x1bdc62["uBePT"], _0x1748eb), await _0x1bdc62["ovacx"](_0x2f8ee1, _0x1bdc62["twhBS"](_0x1bdc62["GZPzL"], _0x1748eb["message"]));
  }
};
