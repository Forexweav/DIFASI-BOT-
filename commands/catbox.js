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
  getMediaBuffer = async _0x2595b2 => {
    const _0x35d8d0 = {
      'CVkKH': "imageMessage",
      'fJCSC': "image",
      'KsofW': ".jpg",
      'ubiXw': "videoMessage",
      'zQMVS': "video",
      'utUqB': ".mp4",
      'Ehrze': "audioMessage",
      'CwNQA': "audio",
      'CDFvy': ".mp3",
      'eHizK': "stickerMessage",
      'GBzsD': "sticker",
      'nqNpQ': ".webp",
      'RUcgJ': "documentMessage",
      'rIHtO': "document",
      'tyaGm': function (_0x12bb29, _0x44775b, _0x1daf16) {
        return _0x12bb29(_0x44775b, _0x1daf16);
      },
      'WnqMR': ".bin"
    };
    if (!_0x2595b2) return null;
    const _0x48fbf1 = [{
      'key': _0x35d8d0["CVkKH"],
      'type': _0x35d8d0["fJCSC"],
      'ext': _0x35d8d0["KsofW"]
    }, {
      'key': _0x35d8d0["ubiXw"],
      'type': _0x35d8d0["zQMVS"],
      'ext': _0x35d8d0["utUqB"]
    }, {
      'key': _0x35d8d0["Ehrze"],
      'type': _0x35d8d0["CwNQA"],
      'ext': _0x35d8d0["CDFvy"]
    }, {
      'key': _0x35d8d0["eHizK"],
      'type': _0x35d8d0["GBzsD"],
      'ext': _0x35d8d0["nqNpQ"]
    }, {
      'key': _0x35d8d0["RUcgJ"],
      'type': _0x35d8d0["rIHtO"],
      'ext': null
    }];
    for (const {
      key: _0x57582e,
      type: _0x4d0130,
      ext: _0x393b70
    } of _0x48fbf1) {
      if (!_0x2595b2[_0x57582e]) continue;
      const _0x2c758a = await _0x35d8d0["tyaGm"](downloadContentFromMessage, _0x2595b2[_0x57582e], _0x4d0130),
        _0x25288d = [];
      for await (const _0x400c04 of _0x2c758a) _0x25288d["push"](_0x400c04);
      const _0x3524a4 = _0x393b70 || path["extname"](_0x2595b2[_0x57582e]?.["fileName"] || '') || _0x35d8d0["WnqMR"];
      return {
        'buffer': Buffer["concat"](_0x25288d),
        'ext': _0x3524a4
      };
    }
    return null;
  },
  uploadToCatbox = async (_0x2205cf, _0x2686e3) => {
    const _0x28ed7d = {
        'piork': "reqtype",
        'NpAOz': "fileupload",
        'sJOWB': "userhash",
        'AcYoH': "fileToUpload",
        'UEZzl': "https://catbox.moe/user/api.php",
        'Ziawh': function (_0x415198, _0x3b34d9) {
          return _0x415198(_0x3b34d9);
        },
        'nUtmp': function (_0x11a768, _0x4be459) {
          return _0x11a768 !== _0x4be459;
        },
        'FAyVH': "https://",
        'QcYiP': function (_0x46bba4, _0x43f943) {
          return _0x46bba4 || _0x43f943;
        },
        'IpApP': "Empty response"
      },
      _0x1b1ed4 = new FormData();
    _0x1b1ed4["append"](_0x28ed7d["piork"], _0x28ed7d["NpAOz"]), _0x1b1ed4["append"](_0x28ed7d["sJOWB"], CATBOX_USERHASH), _0x1b1ed4["append"](_0x28ed7d["AcYoH"], fs["createReadStream"](_0x2205cf), _0x2686e3);
    const _0x3dcf22 = await axios["post"](_0x28ed7d["UEZzl"], _0x1b1ed4, {
        'headers': _0x1b1ed4["getHeaders"](),
        'timeout': 0x15f90,
        'maxContentLength': Infinity,
        'maxBodyLength': Infinity,
        'validateStatus': () => !![]
      }),
      _0x4e507b = _0x28ed7d["Ziawh"](String, _0x3dcf22["data"])["trim"]();
    if (_0x28ed7d["nUtmp"](_0x3dcf22["status"], 200) || !_0x4e507b["startsWith"](_0x28ed7d["FAyVH"])) throw new Error("Catbox error (" + _0x3dcf22["status"] + "): " + _0x28ed7d["QcYiP"](_0x4e507b, _0x28ed7d["IpApP"]));
    return _0x4e507b;
  };
module["exports"] = async _0x4ccefc => {
  const _0x186994 = {
      'nuYxo': function (_0x4425b0, _0x50ab19) {
        return _0x4425b0(_0x50ab19);
      },
      'WqCpA': function (_0xdbca24, _0x5b5a11) {
        return _0xdbca24(_0x5b5a11);
      },
      'ArdLP': function (_0x5bc9c9, _0x38ccbc) {
        return _0x5bc9c9 + _0x38ccbc;
      },
      'bqVhh': "\u274C Reply to an image, video, audio, sticker or document to upload it .\n",
      'rdxqz': "_Supports: image, video, audio, sticker, document_",
      'ZNqFr': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'amSEU': function (_0x31a5d8) {
        return _0x31a5d8();
      },
      'PFbZH': "\u23F3 *Uploading ...*",
      'Wqzyz': function (_0x5a3d56, _0x2c1493, _0x21678f) {
        return _0x5a3d56(_0x2c1493, _0x21678f);
      },
      'PqFVC': "[Catbox]",
      'GMlKm': function (_0x4e7873, _0x26a3d3) {
        return _0x4e7873(_0x26a3d3);
      },
      'Oxriy': "\u274C Upload failed: "
    },
    {
      sock: _0x550c02,
      msg: _0x704cbb,
      jid: _0xea507,
      quoted: _0x3cd209,
      reply: _0x28df57
    } = _0x4ccefc;
  let _0x3654be = await _0x186994["nuYxo"](getMediaBuffer, _0x704cbb["message"]);
  !_0x3654be && _0x3cd209?.["message"] && (_0x3654be = await _0x186994["WqCpA"](getMediaBuffer, _0x3cd209["message"]));
  if (!_0x3654be) return _0x186994["WqCpA"](_0x28df57, _0x186994["ArdLP"](_0x186994["bqVhh"], _0x186994["rdxqz"]));
  const _0x32392f = config["botName"] || defaults["botName"] || _0x186994["ZNqFr"],
    _0x1baebe = Date["now"](),
    _0x58bbf3 = path["join"](_0x186994["amSEU"](tmpdir), "vanguard_catbox_" + _0x1baebe + _0x3654be["ext"]),
    _0x20847f = "file" + _0x3654be["ext"];
  try {
    fs["writeFileSync"](_0x58bbf3, _0x3654be["buffer"]), await _0x186994["nuYxo"](_0x28df57, _0x186994["PFbZH"]);
    const _0x5493e2 = await _0x186994["Wqzyz"](uploadToCatbox, _0x58bbf3, _0x20847f);
    await _0x550c02["sendMessage"](_0xea507, {
      'text': "\u2705 *Uploaded Successfully*\n\n" + _0x5493e2 + "\n\n> _" + _0x32392f + '_'
    }, {
      'quoted': _0x704cbb
    });
  } catch (_0x1d6420) {
    console["error"](_0x186994["PqFVC"], _0x1d6420["message"]), await _0x186994["GMlKm"](_0x28df57, _0x186994["ArdLP"](_0x186994["Oxriy"], _0x1d6420["message"]));
  } finally {
    try {
      fs["unlinkSync"](_0x58bbf3);
    } catch (_0x3de5c7) {}
  }
};
