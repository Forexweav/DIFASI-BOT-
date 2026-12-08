const fs = require('fs'),
  path = require("path"),
  {
    tmpdir
  } = require('os'),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    TelegraPh,
    UploadFileUgu
  } = require("../lib/uploader"),
  config = require("../config"),
  defaults = require("../defaults"),
  getMediaBuffer = async _0x17a3a9 => {
    const _0x46d379 = {
      'lGLtc': "imageMessage",
      'BoUUd': "image",
      'vQWec': ".jpg",
      'yCweT': "videoMessage",
      'INwoF': "video",
      'JvhSP': ".mp4",
      'qNVar': "audioMessage",
      'OwRVn': "audio",
      'jddlM': ".mp3",
      'lpRuL': "stickerMessage",
      'DYtRz': "sticker",
      'LzuaW': ".webp",
      'RYEQL': "documentMessage",
      'vdQrV': "document",
      'SjPro': function (_0x4aa8e3, _0x1160b9, _0x268a4f) {
        return _0x4aa8e3(_0x1160b9, _0x268a4f);
      },
      'cFGnn': ".bin"
    };
    if (!_0x17a3a9) return null;
    const _0x14a49f = [{
      'key': _0x46d379["lGLtc"],
      'type': _0x46d379["BoUUd"],
      'ext': _0x46d379["vQWec"]
    }, {
      'key': _0x46d379["yCweT"],
      'type': _0x46d379["INwoF"],
      'ext': _0x46d379["JvhSP"]
    }, {
      'key': _0x46d379["qNVar"],
      'type': _0x46d379["OwRVn"],
      'ext': _0x46d379["jddlM"]
    }, {
      'key': _0x46d379["lpRuL"],
      'type': _0x46d379["DYtRz"],
      'ext': _0x46d379["LzuaW"]
    }, {
      'key': _0x46d379["RYEQL"],
      'type': _0x46d379["vdQrV"],
      'ext': null
    }];
    for (const {
      key: _0x543ac9,
      type: _0xb125c,
      ext: _0x12c679
    } of _0x14a49f) {
      if (!_0x17a3a9[_0x543ac9]) continue;
      const _0x34bb62 = await _0x46d379["SjPro"](downloadContentFromMessage, _0x17a3a9[_0x543ac9], _0xb125c),
        _0x291e51 = [];
      for await (const _0x33f573 of _0x34bb62) _0x291e51["push"](_0x33f573);
      const _0x3cb2a5 = _0x12c679 || path["extname"](_0x17a3a9[_0x543ac9]?.["fileName"] || '') || _0x46d379["cFGnn"];
      return {
        'buffer': Buffer["concat"](_0x291e51),
        'ext': _0x3cb2a5
      };
    }
    return null;
  };
module["exports"] = async _0x53ac23 => {
  const _0x1837f9 = {
      'cXggE': function (_0x490aac, _0x2a80ab) {
        return _0x490aac(_0x2a80ab);
      },
      'fFxKU': function (_0x51e20d, _0xff1669) {
        return _0x51e20d(_0xff1669);
      },
      'wapud': function (_0x227132, _0x4d79bd) {
        return _0x227132 + _0x4d79bd;
      },
      'PDCEw': "\u274C Send or reply to a media file to get a URL!\n",
      'kyvue': "_Supports: image, video, audio, sticker, document_",
      'GrtHT': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'CXMWJ': "\u23F3 *Uploading...*",
      'xroPe': function (_0x29b323) {
        return _0x29b323();
      },
      'iPgbJ': ".jpg",
      'ksXvR': ".jpeg",
      'CMNmL': ".png",
      'bhPGZ': ".webp",
      'JyxJS': function (_0x1f16f4, _0x506b89) {
        return _0x1f16f4(_0x506b89);
      },
      'ngCJX': function (_0x4608a7, _0x23f65f) {
        return _0x4608a7 === _0x23f65f;
      },
      'tYtVa': "string",
      'GEWlM': function (_0x3a3add, _0x48c5c8) {
        return _0x3a3add === _0x48c5c8;
      },
      'rlDTd': function (_0x3ae623, _0x3504c6) {
        return _0x3ae623(_0x3504c6);
      },
      'oZDXk': "\u274C Upload failed \u2014 no URL returned.",
      'NsZoU': "\u2705 *Uploaded Successfully*\n> *_",
      'TBvOz': " is on Fire \uD83D\uDD25_*",
      'gwbDi': function (_0x53787a, _0x1990c0) {
        return _0x53787a(_0x1990c0);
      },
      'IeTGd': function (_0x383991, _0x23bd3c) {
        return _0x383991 + _0x23bd3c;
      },
      'EvOyc': "\u274C Upload failed: "
    },
    {
      sock: _0x1d5410,
      msg: _0x40c76d,
      jid: _0x436622,
      quoted: _0x42139b,
      reply: _0x1eae0b
    } = _0x53ac23;
  let _0x5d2213 = await _0x1837f9["cXggE"](getMediaBuffer, _0x40c76d["message"]);
  if (!_0x5d2213 && _0x42139b?.["message"]) _0x5d2213 = await _0x1837f9["fFxKU"](getMediaBuffer, _0x42139b["message"]);
  if (!_0x5d2213) return _0x1837f9["fFxKU"](_0x1eae0b, _0x1837f9["wapud"](_0x1837f9["PDCEw"], _0x1837f9["kyvue"]));
  const _0x591bed = config["botName"] || defaults["botName"] || _0x1837f9["GrtHT"],
    _0x402076 = await _0x1d5410["sendMessage"](_0x436622, {
      'text': _0x1837f9["CXMWJ"]
    }, {
      'quoted': _0x40c76d
    }),
    _0x22fc5e = Date["now"](),
    _0x2c47c2 = path["join"](_0x1837f9["xroPe"](tmpdir), "vanguard_upload_" + _0x22fc5e + _0x5d2213["ext"]);
  try {
    fs["writeFileSync"](_0x2c47c2, _0x5d2213["buffer"]);
    let _0x2767fb = '';
    const _0x5c6bac = [_0x1837f9["iPgbJ"], _0x1837f9["ksXvR"], _0x1837f9["CMNmL"], _0x1837f9["bhPGZ"]]["includes"](_0x5d2213["ext"]);
    if (_0x5c6bac) try {
      _0x2767fb = await _0x1837f9["JyxJS"](TelegraPh, _0x2c47c2);
    } catch (_0x5473de) {
      const _0x1769da = await _0x1837f9["JyxJS"](UploadFileUgu, _0x2c47c2);
      _0x2767fb = _0x1837f9["ngCJX"](typeof _0x1769da, _0x1837f9["tYtVa"]) ? _0x1769da : _0x1769da["url"] || _0x1769da["url_full"] || '';
    } else {
      const _0x1e1f22 = await _0x1837f9["fFxKU"](UploadFileUgu, _0x2c47c2);
      _0x2767fb = _0x1837f9["GEWlM"](typeof _0x1e1f22, _0x1837f9["tYtVa"]) ? _0x1e1f22 : _0x1e1f22["url"] || _0x1e1f22["url_full"] || '';
    }
    if (!_0x2767fb) return _0x1837f9["rlDTd"](_0x1eae0b, _0x1837f9["oZDXk"]);
    await _0x1d5410["sendMessage"](_0x436622, {
      'text': _0x2767fb,
      'edit': _0x402076["key"]
    }), await _0x1d5410["sendMessage"](_0x436622, {
      'text': _0x1837f9["wapud"](_0x1837f9["wapud"](_0x1837f9["NsZoU"], _0x591bed), _0x1837f9["TBvOz"])
    }, {
      'quoted': _0x402076
    });
  } catch (_0x54706e) {
    await _0x1837f9["gwbDi"](_0x1eae0b, _0x1837f9["IeTGd"](_0x1837f9["EvOyc"], _0x54706e["message"]));
  } finally {
    try {
      fs["unlinkSync"](_0x2c47c2);
    } catch (_0x5f3a84) {}
  }
};
