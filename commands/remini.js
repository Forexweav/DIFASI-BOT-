const axios = require("axios"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    uploadImage
  } = require("../lib/uploadImage");
async function getImageUrl(_0x3b39a0, _0x215090) {
  const _0x175ae0 = {
      'NqkwT': function (_0x4b9d7e, _0x5ce946, _0x1a5be8) {
        return _0x4b9d7e(_0x5ce946, _0x1a5be8);
      },
      'sMASi': "image",
      'xNVcE': function (_0x5b582c, _0x3c54e9) {
        return _0x5b582c(_0x3c54e9);
      }
    },
    _0xf76b = _0x215090["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["quotedMessage"];
  if (_0xf76b?.["imageMessage"]) {
    const _0x409dae = await _0x175ae0["NqkwT"](downloadContentFromMessage, _0xf76b["imageMessage"], _0x175ae0["sMASi"]),
      _0x27e1f6 = [];
    for await (const _0x4609f9 of _0x409dae) _0x27e1f6["push"](_0x4609f9);
    const _0x2ecf96 = Buffer["concat"](_0x27e1f6);
    return await _0x175ae0["xNVcE"](uploadImage, _0x2ecf96);
  }
  if (_0x215090["message"]?.["imageMessage"]) {
    const _0x3d9588 = await _0x175ae0["NqkwT"](downloadContentFromMessage, _0x215090["message"]["imageMessage"], _0x175ae0["sMASi"]),
      _0x1d15a6 = [];
    for await (const _0x28f3aa of _0x3d9588) _0x1d15a6["push"](_0x28f3aa);
    const _0x433b2f = Buffer["concat"](_0x1d15a6);
    return await _0x175ae0["xNVcE"](uploadImage, _0x433b2f);
  }
  return null;
}
module["exports"] = async _0x221c19 => {
  const _0x5d41ab = {
      'Kwpqv': function (_0x432adf, _0x306f4f) {
        return _0x432adf > _0x306f4f;
      },
      'LBstN': "http",
      'NNlJm': function (_0x3aad6a, _0x5a689e) {
        return _0x3aad6a(_0x5a689e);
      },
      'oVbMW': "\u274C Invalid URL!\n\nUsage: `.remini https://example.com/image.jpg`",
      'UDiVq': function (_0x293ff4, _0x3f5b23) {
        return _0x293ff4(_0x3f5b23);
      },
      'VVUNC': "\uD83D\uDCF8 Processing image...",
      'SwWwY': function (_0xa8e7b2, _0xf95a17, _0x4e7ece) {
        return _0xa8e7b2(_0xf95a17, _0x4e7ece);
      },
      'gmXGR': function (_0x60fdd2, _0x4af835) {
        return _0x60fdd2(_0x4af835);
      },
      'Xonwx': "\uD83D\uDCF8 *Remini AI Enhancement*\n\nReply to an image or send one with `.remini`",
      'TrOxY': "\u2728 Enhancing image with Remini AI...\nPlease wait.",
      'Aofaa': function (_0x467da6, _0x125aeb) {
        return _0x467da6(_0x125aeb);
      },
      'JmrsQ': "API failed",
      'Drjbi': "arraybuffer",
      'LUwwN': "\u2728 *Image Enhanced Successfully!*\n\n\uD835\uDDE3\uD835\uDDE2\uD835\uDDEA\uD835\uDDD8\uD835\uDDE5\uD835\uDDD8\uD835\uDDD7 \uD835\uDDD5\uD835\uDDEC \uD835\uDDE9\uD835\uDDD4\uD835\uDDE1\uD835\uDDDA\uD835\uDDE8\uD835\uDDD4\uD835\uDDE5\uD835\uDDD7 \uD835\uDDE0\uD835\uDDD7 \uD83D\uDD25",
      'SIyUJ': "Remini Error:",
      'wUJih': "\u274C Failed to enhance image. Please try again later."
    },
    {
      sock: _0x4f5769,
      jid: _0x510e3f,
      msg: _0x2a8cf2,
      reply: _0x3dd96c,
      args: _0x429f60
    } = _0x221c19;
  let _0x3e49f5 = null;
  if (_0x5d41ab["Kwpqv"](_0x429f60["length"], 0)) {
    const _0x454392 = _0x429f60["join"]('\x20')["trim"]();
    if (_0x454392["startsWith"](_0x5d41ab["LBstN"])) _0x3e49f5 = _0x454392;else return _0x5d41ab["NNlJm"](_0x3dd96c, _0x5d41ab["oVbMW"]);
  } else {
    await _0x5d41ab["UDiVq"](_0x3dd96c, _0x5d41ab["VVUNC"]), _0x3e49f5 = await _0x5d41ab["SwWwY"](getImageUrl, _0x4f5769, _0x2a8cf2);
    if (!_0x3e49f5) return _0x5d41ab["gmXGR"](_0x3dd96c, _0x5d41ab["Xonwx"]);
  }
  await _0x5d41ab["UDiVq"](_0x3dd96c, _0x5d41ab["TrOxY"]);
  try {
    const _0x9f4ce7 = "https://api.princetechn.com/api/tools/remini?apikey=prince_tech_api_azfsbshfb&url=" + _0x5d41ab["Aofaa"](encodeURIComponent, _0x3e49f5),
      _0x3e8039 = await axios["get"](_0x9f4ce7, {
        'timeout': 0xea60
      });
    if (!_0x3e8039["data"]?.["success"] || !_0x3e8039["data"]?.["result"]?.["image_url"]) throw new Error(_0x5d41ab["JmrsQ"]);
    const _0x1991df = _0x3e8039["data"]["result"]["image_url"],
      _0x117496 = await axios["get"](_0x1991df, {
        'responseType': _0x5d41ab["Drjbi"],
        'timeout': 0x7530
      });
    await _0x4f5769["sendMessage"](_0x510e3f, {
      'image': _0x117496["data"],
      'caption': _0x5d41ab["LUwwN"]
    }, {
      'quoted': _0x2a8cf2
    });
  } catch (_0x3266d5) {
    console["error"](_0x5d41ab["SIyUJ"], _0x3266d5["message"]), await _0x5d41ab["UDiVq"](_0x3dd96c, _0x5d41ab["wUJih"]);
  }
};
