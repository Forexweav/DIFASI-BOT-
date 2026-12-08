const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  config = require("../config"),
  defaults = require("../defaults"),
  downloadMedia = async (_0x46a35d, _0x14a7ef) => {
    const _0x141c42 = {
        'IZHRd': function (_0x51e4f4, _0x3b1547, _0x3bdf75) {
          return _0x51e4f4(_0x3b1547, _0x3bdf75);
        }
      },
      _0x7cac8 = await _0x141c42["IZHRd"](downloadContentFromMessage, _0x46a35d, _0x14a7ef);
    let _0x4c7e07 = Buffer["from"]([]);
    for await (const _0x1499e5 of _0x7cac8) {
      _0x4c7e07 = Buffer["concat"]([_0x4c7e07, _0x1499e5]);
    }
    return _0x4c7e07;
  };
module["exports"] = async _0x1c16fc => {
  const _0x2bf420 = {
      'SgLaR': function (_0x15fd46, _0x18a8fc) {
        return _0x15fd46(_0x18a8fc);
      },
      'BYtzk': "\u274C Only owner/sudo can use this command!",
      'KLLQH': function (_0x1ce54e, _0x9c3819) {
        return _0x1ce54e(_0x9c3819);
      },
      'NkPzv': function (_0x29c7cd, _0x29c1cb) {
        return _0x29c7cd === _0x29c1cb;
      },
      'ESWvi': "fetch2",
      'dXrCB': "\u274C Reply to a status to fetch it to inbox!\n_Usage: .fetch2 (reply to status)_",
      'sAebb': "\u274C Reply to a status to fetch it!\n_Usage: .fetch (reply to status)_",
      'wfuhw': function (_0x1927c1, _0x2d4228) {
        return _0x1927c1(_0x2d4228);
      },
      'NivRe': "\u274C Could not read the replied message!",
      'aePDD': function (_0x543ce5, _0x2e2a3c) {
        return _0x543ce5 + _0x2e2a3c;
      },
      'jyRig': "@s.whatsapp.net",
      'wYVYA': function (_0x4876a1, _0x1278ef) {
        return _0x4876a1 === _0x1278ef;
      },
      'WjYBo': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'VpEsZ': function (_0x32e9a8, _0x158ede, _0x1e46aa) {
        return _0x32e9a8(_0x158ede, _0x1e46aa);
      },
      'pwNsS': "image",
      'AhclQ': function (_0xb82932, _0x550538) {
        return _0xb82932 + _0x550538;
      },
      'ejvnM': "> *",
      'JGkND': " is on Fire* \uD83D\uDD25",
      'HJhYH': "image/jpeg",
      'hlHxf': function (_0x21141f, _0x46486f, _0x305575) {
        return _0x21141f(_0x46486f, _0x305575);
      },
      'Kbpur': "video",
      'nLLDD': function (_0x2ae1f3, _0x35b0fe) {
        return _0x2ae1f3 + _0x35b0fe;
      },
      'SCTaZ': "video/mp4",
      'qnDaO': function (_0x55693a, _0x3d781d, _0x55ed45) {
        return _0x55693a(_0x3d781d, _0x55ed45);
      },
      'FXybf': "audio",
      'rpUjg': "audio/ogg; codecs=opus",
      'LZXFe': function (_0x2e50d8, _0x388e0c) {
        return _0x2e50d8 + _0x388e0c;
      },
      'iFoaD': "\u274C Unsupported status type!",
      'nNspU': "\u274C Failed to fetch status: "
    },
    {
      reply: _0x11f8e7,
      sock: _0x519325,
      jid: _0x3d4f90,
      quoted: _0x54f73c,
      command: _0x513588,
      isSudo: _0x3de682
    } = _0x1c16fc;
  if (!_0x3de682) return _0x2bf420["SgLaR"](_0x11f8e7, _0x2bf420["BYtzk"]);
  if (!_0x54f73c) return _0x2bf420["KLLQH"](_0x11f8e7, _0x2bf420["NkPzv"](_0x513588, _0x2bf420["ESWvi"]) ? _0x2bf420["dXrCB"] : _0x2bf420["sAebb"]);
  const _0x19cbaf = _0x54f73c["message"];
  if (!_0x19cbaf) return _0x2bf420["wfuhw"](_0x11f8e7, _0x2bf420["NivRe"]);
  const _0x4a2761 = _0x19cbaf["imageMessage"],
    _0x10e9d1 = _0x19cbaf["videoMessage"],
    _0x559057 = _0x19cbaf["audioMessage"],
    _0x3dfa9d = _0x19cbaf["conversation"] || _0x19cbaf["extendedTextMessage"]?.["text"],
    _0x274d1c = _0x2bf420["aePDD"](config["ownerNumber"] || defaults["ownerNumber"], _0x2bf420["jyRig"]),
    _0x4de110 = _0x2bf420["wYVYA"](_0x513588, _0x2bf420["ESWvi"]) ? _0x274d1c : _0x3d4f90,
    _0xfcb19c = config["botName"] || defaults["botName"] || _0x2bf420["WjYBo"];
  try {
    if (_0x4a2761) {
      const _0x2977be = await _0x2bf420["VpEsZ"](downloadMedia, _0x4a2761, _0x2bf420["pwNsS"]);
      await _0x519325["sendMessage"](_0x4de110, {
        'image': _0x2977be,
        'caption': _0x4a2761["caption"] || _0x2bf420["aePDD"](_0x2bf420["AhclQ"](_0x2bf420["ejvnM"], _0xfcb19c), _0x2bf420["JGkND"]),
        'mimetype': _0x2bf420["HJhYH"]
      });
    } else {
      if (_0x10e9d1) {
        const _0x27f780 = await _0x2bf420["hlHxf"](downloadMedia, _0x10e9d1, _0x2bf420["Kbpur"]);
        await _0x519325["sendMessage"](_0x4de110, {
          'video': _0x27f780,
          'caption': _0x10e9d1["caption"] || _0x2bf420["aePDD"](_0x2bf420["nLLDD"](_0x2bf420["ejvnM"], _0xfcb19c), _0x2bf420["JGkND"]),
          'mimetype': _0x2bf420["SCTaZ"]
        });
      } else {
        if (_0x559057) {
          const _0x4e8a7b = await _0x2bf420["qnDaO"](downloadMedia, _0x559057, _0x2bf420["FXybf"]);
          await _0x519325["sendMessage"](_0x4de110, {
            'audio': _0x4e8a7b,
            'mimetype': _0x559057["mimetype"] || _0x2bf420["rpUjg"],
            'ptt': _0x559057["ptt"] || ![]
          });
        } else _0x3dfa9d ? await _0x519325["sendMessage"](_0x4de110, {
          'text': _0x3dfa9d || _0x2bf420["LZXFe"](_0x2bf420["aePDD"](_0x2bf420["ejvnM"], _0xfcb19c), _0x2bf420["JGkND"])
        }) : await _0x2bf420["SgLaR"](_0x11f8e7, _0x2bf420["iFoaD"]);
      }
    }
  } catch (_0x28a653) {
    await _0x2bf420["KLLQH"](_0x11f8e7, _0x2bf420["LZXFe"](_0x2bf420["nNspU"], _0x28a653["message"]));
  }
};
