const fs = require('fs'),
  path = require("path"),
  {
    tmpdir
  } = require('os'),
  axios = require("axios"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    UploadFileUgu
  } = require("../lib/uploader"),
  config = require("../config"),
  defaults = require("../defaults"),
  getMediaBuffer = async _0x1a5881 => {
    const _0x12e635 = {
      'YLAsx': function (_0x596420, _0x124a69, _0x297235) {
        return _0x596420(_0x124a69, _0x297235);
      },
      'IIFxF': "image",
      'IYWKL': ".jpg",
      'NTXcn': "imageMessage"
    };
    if (!_0x1a5881) return null;
    if (_0x1a5881["imageMessage"]) {
      const _0x33f0a7 = await _0x12e635["YLAsx"](downloadContentFromMessage, _0x1a5881["imageMessage"], _0x12e635["IIFxF"]),
        _0x5df55b = [];
      for await (const _0x1a4d28 of _0x33f0a7) _0x5df55b["push"](_0x1a4d28);
      return {
        'buffer': Buffer["concat"](_0x5df55b),
        'ext': _0x12e635["IYWKL"],
        'type': _0x12e635["NTXcn"]
      };
    }
    return null;
  };
module["exports"] = async _0x33ba5 => {
  const _0x4f670b = {
      'wjQkl': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'JuMRS': function (_0x2ebbc5, _0x2dd8f) {
        return _0x2ebbc5(_0x2dd8f);
      },
      'ggcvz': function (_0x4a3ec6, _0x262356) {
        return _0x4a3ec6(_0x262356);
      },
      'zCRMo': function (_0x5065e4, _0x21535b) {
        return _0x5065e4 !== _0x21535b;
      },
      'hVHTF': "imageMessage",
      'vqJLm': "\u274C Only images are supported. Please reply to an image.",
      'oUXnY': function (_0x2df5ef) {
        return _0x2df5ef();
      },
      'dCJlA': function (_0x55864c, _0x28e762) {
        return _0x55864c === _0x28e762;
      },
      'xVvkA': "string",
      'ZguJc': "Upload failed",
      'uYFmu': "\u274C Could not obtain image URL.",
      'tFiUg': "What's in this image",
      'bFpsG': "No result from vision API",
      'OKBAU': "[analyze]",
      'SFDSv': function (_0x2c2481, _0x32c6d1) {
        return _0x2c2481(_0x32c6d1);
      },
      'gAZXo': "\u274C Failed to analyze the image. It might be too large or the service is unavailable."
    },
    {
      sock: _0x312e96,
      msg: _0x53b620,
      jid: _0x5cf2a0,
      args: _0x1d62b3,
      reply: _0x5f2bbf,
      quoted: _0x5d4294,
      prefix: _0x127a40
    } = _0x33ba5,
    _0x44d815 = config["botName"] || defaults["botName"] || _0x4f670b["wjQkl"];
  let _0x1c4e51 = _0x1d62b3[0]?.["trim"]();
  if (!_0x1c4e51) {
    let _0xc887fc = await _0x4f670b["JuMRS"](getMediaBuffer, _0x53b620["message"]);
    if (!_0xc887fc && _0x5d4294?.["message"]) _0xc887fc = await _0x4f670b["ggcvz"](getMediaBuffer, _0x5d4294["message"]);
    if (!_0xc887fc) return _0x4f670b["JuMRS"](_0x5f2bbf, "\uD83D\uDDBC\uFE0F *AI Vision*\n\nUsage:\n" + _0x127a40 + "analyze <image url>\n" + _0x127a40 + "analyze (reply to an image)\n\n_Example: " + _0x127a40 + "analyze https://i.imgur.com/..._");
    if (_0x4f670b["zCRMo"](_0xc887fc["type"], _0x4f670b["hVHTF"])) return _0x4f670b["ggcvz"](_0x5f2bbf, _0x4f670b["vqJLm"]);
    const _0x42ad3c = Date["now"](),
      _0x380403 = path["join"](_0x4f670b["oUXnY"](tmpdir), "vanguard_analyze_" + _0x42ad3c + ".jpg");
    try {
      fs["writeFileSync"](_0x380403, _0xc887fc["buffer"]);
      const _0xfc0fad = await _0x4f670b["JuMRS"](UploadFileUgu, _0x380403);
      _0x1c4e51 = _0x4f670b["dCJlA"](typeof _0xfc0fad, _0x4f670b["xVvkA"]) ? _0xfc0fad : _0xfc0fad?.["url"] || _0xfc0fad?.["url_full"] || '';
      if (!_0x1c4e51) throw new Error(_0x4f670b["ZguJc"]);
    } finally {
      try {
        fs["unlinkSync"](_0x380403);
      } catch (_0x4cc21e) {}
    }
  }
  if (!_0x1c4e51) return _0x4f670b["JuMRS"](_0x5f2bbf, _0x4f670b["uYFmu"]);
  const _0x363bc6 = _0x4f670b["tFiUg"],
    _0x10409a = "https://apiskeith2-production-3020.up.railway.app/ai/vision?image=" + _0x4f670b["ggcvz"](encodeURIComponent, _0x1c4e51) + "&q=" + _0x4f670b["ggcvz"](encodeURIComponent, _0x363bc6);
  try {
    const {
      data: _0x375b83
    } = await axios["get"](_0x10409a, {
      'timeout': 0x7530
    });
    if (!_0x375b83["status"] || !_0x375b83["result"]) throw new Error(_0x4f670b["bFpsG"]);
    const _0x20f4f9 = "\uD83D\uDDBC\uFE0F *Image Analysis*\n\n" + _0x375b83["result"] + "\n\n> Vision Powered By *" + _0x44d815 + '*';
    await _0x4f670b["ggcvz"](_0x5f2bbf, _0x20f4f9);
  } catch (_0x1b9f86) {
    console["error"](_0x4f670b["OKBAU"], _0x1b9f86), await _0x4f670b["SFDSv"](_0x5f2bbf, _0x4f670b["gAZXo"]);
  }
};
