const fs = require('fs'),
  path = require("path"),
  axios = require("axios"),
  FormData = require("form-data"),
  {
    tmpdir
  } = require('os'),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  config = require("../config"),
  defaults = require("../defaults"),
  CATBOX_USERHASH = "f7ed04e68f9e71c448096caff",
  getMediaBuffer = async _0x271c67 => {
    const _0x48281e = {
      'DejQV': "imageMessage",
      'YlpIF': "image",
      'joAwd': ".jpg",
      'rZPlj': "videoMessage",
      'EnCpH': "video",
      'fPrEp': ".mp4",
      'LsUrC': "audioMessage",
      'TTNpX': "audio",
      'rsVsh': ".mp3",
      'NTher': "stickerMessage",
      'tFXSs': "sticker",
      'QOFWi': ".webp",
      'FdwqR': "documentMessage",
      'rPCdg': "document",
      'ukyhr': function (_0x29232c, _0x47ec16, _0x4768c5) {
        return _0x29232c(_0x47ec16, _0x4768c5);
      },
      'PTSxL': ".bin"
    };
    if (!_0x271c67) return null;
    const _0x3a4f27 = [{
      'key': _0x48281e["DejQV"],
      'type': _0x48281e["YlpIF"],
      'ext': _0x48281e["joAwd"]
    }, {
      'key': _0x48281e["rZPlj"],
      'type': _0x48281e["EnCpH"],
      'ext': _0x48281e["fPrEp"]
    }, {
      'key': _0x48281e["LsUrC"],
      'type': _0x48281e["TTNpX"],
      'ext': _0x48281e["rsVsh"]
    }, {
      'key': _0x48281e["NTher"],
      'type': _0x48281e["tFXSs"],
      'ext': _0x48281e["QOFWi"]
    }, {
      'key': _0x48281e["FdwqR"],
      'type': _0x48281e["rPCdg"],
      'ext': null
    }];
    for (const {
      key: _0x58561e,
      type: _0x44619f,
      ext: _0x291378
    } of _0x3a4f27) {
      if (!_0x271c67[_0x58561e]) continue;
      const _0x1f4e2f = await _0x48281e["ukyhr"](downloadContentFromMessage, _0x271c67[_0x58561e], _0x44619f),
        _0xfab94 = [];
      for await (const _0x210fda of _0x1f4e2f) _0xfab94["push"](_0x210fda);
      const _0x1a96af = _0x291378 || path["extname"](_0x271c67[_0x58561e]?.["fileName"] || '') || _0x48281e["PTSxL"];
      return {
        'buffer': Buffer["concat"](_0xfab94),
        'ext': _0x1a96af
      };
    }
    return null;
  },
  uploadToCatbox = async (_0x8a3a52, _0x56797c) => {
    const _0x2331c1 = {
        'vYXMG': "reqtype",
        'tleAX': "fileupload",
        'azukE': "userhash",
        'KsNPr': "fileToUpload",
        'mwzWw': "https://catbox.moe/user/api.php",
        'MiNTK': function (_0x456cd1, _0x4eb770) {
          return _0x456cd1(_0x4eb770);
        },
        'UqbCX': function (_0x4f77ac, _0x3081d4) {
          return _0x4f77ac !== _0x3081d4;
        },
        'gIGAN': "https://",
        'ptPvi': function (_0x9417a9, _0x590c08) {
          return _0x9417a9 || _0x590c08;
        },
        'aTCPk': "Empty response"
      },
      _0x2d2fba = new FormData();
    _0x2d2fba["append"](_0x2331c1["vYXMG"], _0x2331c1["tleAX"]), _0x2d2fba["append"](_0x2331c1["azukE"], CATBOX_USERHASH), _0x2d2fba["append"](_0x2331c1["KsNPr"], fs["createReadStream"](_0x8a3a52), _0x56797c);
    const _0x2d0561 = await axios["post"](_0x2331c1["mwzWw"], _0x2d2fba, {
        'headers': _0x2d2fba["getHeaders"](),
        'timeout': 0x15f90,
        'maxContentLength': Infinity,
        'maxBodyLength': Infinity,
        'validateStatus': () => !![]
      }),
      _0x5936b8 = _0x2331c1["MiNTK"](String, _0x2d0561["data"])["trim"]();
    if (_0x2331c1["UqbCX"](_0x2d0561["status"], 200) || !_0x5936b8["startsWith"](_0x2331c1["gIGAN"])) throw new Error("Catbox error (" + _0x2d0561["status"] + "): " + _0x2331c1["ptPvi"](_0x5936b8, _0x2331c1["aTCPk"]));
    return _0x5936b8;
  };
module["exports"] = async _0x1b7764 => {
  const _0xa152dd = {
      'twgOh': function (_0x22c41b, _0x429f02) {
        return _0x22c41b(_0x429f02);
      },
      'lvNKc': function (_0x316d53, _0x25754d) {
        return _0x316d53(_0x25754d);
      },
      'hniTO': function (_0x3b6363, _0x35079c) {
        return _0x3b6363 + _0x35079c;
      },
      'Xexny': "\u274C Reply to an image, video, audio, sticker or document to upload it .\n",
      'ZlwWc': "_Supports: image, video, audio, sticker, document_",
      'JwWrH': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'xIFNP': function (_0x191f90) {
        return _0x191f90();
      },
      'qofQl': function (_0x106e20, _0x5c0530) {
        return _0x106e20(_0x5c0530);
      },
      'xiYLS': "\u23F3 *Uploading ...*",
      'Avblv': function (_0x102c94, _0x163f96, _0x308d95) {
        return _0x102c94(_0x163f96, _0x308d95);
      },
      'qLrmQ': "[Catbox]",
      'ETVhc': function (_0x28eeb7, _0x2ac91d) {
        return _0x28eeb7(_0x2ac91d);
      },
      'WJEIU': function (_0x7c4684, _0x1add09) {
        return _0x7c4684 + _0x1add09;
      },
      'KkjaY': "\u274C Upload failed: "
    },
    {
      sock: _0x51afca,
      msg: _0x5876b0,
      jid: _0x59bb60,
      quoted: _0x4cfd0d,
      reply: _0x5d924a
    } = _0x1b7764;
  let _0x53e5ad = await _0xa152dd["twgOh"](getMediaBuffer, _0x5876b0["message"]);
  !_0x53e5ad && _0x4cfd0d?.["message"] && (_0x53e5ad = await _0xa152dd["lvNKc"](getMediaBuffer, _0x4cfd0d["message"]));
  if (!_0x53e5ad) return _0xa152dd["lvNKc"](_0x5d924a, _0xa152dd["hniTO"](_0xa152dd["Xexny"], _0xa152dd["ZlwWc"]));
  const _0x5501a9 = config["botName"] || defaults["botName"] || _0xa152dd["JwWrH"],
    _0x53bb95 = Date["now"](),
    _0x4aa93e = path["join"](_0xa152dd["xIFNP"](tmpdir), "vanguard_catbox_" + _0x53bb95 + _0x53e5ad["ext"]),
    _0xc48e9c = "file" + _0x53e5ad["ext"];
  try {
    fs["writeFileSync"](_0x4aa93e, _0x53e5ad["buffer"]), await _0xa152dd["qofQl"](_0x5d924a, _0xa152dd["xiYLS"]);
    const _0x32e4b4 = await _0xa152dd["Avblv"](uploadToCatbox, _0x4aa93e, _0xc48e9c);
    await _0x51afca["sendMessage"](_0x59bb60, {
      'text': "\u2705 *Uploaded Successfully*\n\n" + _0x32e4b4 + "\n\n> _" + _0x5501a9 + '_'
    }, {
      'quoted': _0x5876b0
    });
  } catch (_0x290532) {
    console["error"](_0xa152dd["qLrmQ"], _0x290532["message"]), await _0xa152dd["ETVhc"](_0x5d924a, _0xa152dd["WJEIU"](_0xa152dd["KkjaY"], _0x290532["message"]));
  } finally {
    try {
      fs["unlinkSync"](_0x4aa93e);
    } catch (_0x2aed7c) {}
  }
};
