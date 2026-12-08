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
    TelegraPh,
    UploadFileUgu
  } = require("../lib/uploader"),
  getMediaBuffer = async _0x8e1af0 => {
    const _0xcc549 = {
      'YwtkO': "imageMessage",
      'xfXWp': "image",
      'ZTiXI': ".jpg",
      'OBYJW': "videoMessage",
      'PkZvP': "video",
      'hCsUv': ".mp4",
      'XLoKy': "audioMessage",
      'bcvJj': "audio",
      'YjqWg': ".mp3",
      'xOrFg': "stickerMessage",
      'uhWmR': "sticker",
      'XWCAl': ".webp",
      'qRYqn': "documentMessage",
      'oRYFs': "document",
      'fgCwJ': function (_0x151f83, _0x50b7b0, _0xee4c4e) {
        return _0x151f83(_0x50b7b0, _0xee4c4e);
      },
      'UvGFn': ".bin"
    };
    if (!_0x8e1af0) return null;
    const _0x156f28 = [{
      'key': _0xcc549["YwtkO"],
      'type': _0xcc549["xfXWp"],
      'ext': _0xcc549["ZTiXI"]
    }, {
      'key': _0xcc549["OBYJW"],
      'type': _0xcc549["PkZvP"],
      'ext': _0xcc549["hCsUv"]
    }, {
      'key': _0xcc549["XLoKy"],
      'type': _0xcc549["bcvJj"],
      'ext': _0xcc549["YjqWg"]
    }, {
      'key': _0xcc549["xOrFg"],
      'type': _0xcc549["uhWmR"],
      'ext': _0xcc549["XWCAl"]
    }, {
      'key': _0xcc549["qRYqn"],
      'type': _0xcc549["oRYFs"],
      'ext': null
    }];
    for (const {
      key: _0x40c722,
      type: _0x51225d,
      ext: _0xf614b6
    } of _0x156f28) {
      if (!_0x8e1af0[_0x40c722]) continue;
      const _0x40adfc = await _0xcc549["fgCwJ"](downloadContentFromMessage, _0x8e1af0[_0x40c722], _0x51225d),
        _0x28bbf0 = [];
      for await (const _0x4b6f84 of _0x40adfc) _0x28bbf0["push"](_0x4b6f84);
      const _0x8ea098 = _0xf614b6 || path["extname"](_0x8e1af0[_0x40c722]?.["fileName"] || '') || _0xcc549["UvGFn"];
      return {
        'buffer': Buffer["concat"](_0x28bbf0),
        'ext': _0x8ea098,
        'type': _0x40c722
      };
    }
    return null;
  };
module["exports"] = async _0xc76827 => {
  const _0x50658c = {
      'EQTjB': function (_0x2e212a, _0x3fc489) {
        return _0x2e212a(_0x3fc489);
      },
      'BkeuM': function (_0x9aa409, _0x5b88ae) {
        return _0x9aa409(_0x5b88ae);
      },
      'xnFNg': "audioMessage",
      'qKFSg': "videoMessage",
      'eOYzb': "imageMessage",
      'onPpV': "\u23F3 Please wait...",
      'KIhzH': function (_0x30808e) {
        return _0x30808e();
      },
      'TDhAA': ".jpg",
      'rwTwH': ".jpeg",
      'zWthr': ".png",
      'BHNzm': ".webp",
      'vgTRh': function (_0x546506, _0x24a720) {
        return _0x546506 === _0x24a720;
      },
      'Lghtk': "string",
      'ifSxn': function (_0xe6dabd, _0x3145a9) {
        return _0xe6dabd === _0x3145a9;
      },
      'XBZVZ': "\u274C Upload failed \u2014 no URL returned.",
      'DLfIz': "\uD83D\uDD0E Scanning...",
      'vjgym': "https://apis.xwolf.space/api/shazam/recognize",
      'kMJnT': "application/json",
      'ATWtd': "\u274C Could not identify the song. Try a clearer audio clip.",
      'bITcs': "Unknown",
      'WwtcI': function (_0x60d87a, _0x4093ea) {
        return _0x60d87a + _0x4093ea;
      },
      'eBNxQ': "\u274C Error: "
    },
    {
      sock: _0x31cd8c,
      msg: _0x50b79a,
      jid: _0x199fb6,
      quoted: _0x2d2e77,
      reply: _0x1ab15b,
      command: _0x53cb3b
    } = _0xc76827;
  let _0x4a5ad4 = await _0x50658c["EQTjB"](getMediaBuffer, _0x50b79a["message"]);
  if (!_0x4a5ad4 && _0x2d2e77?.["message"]) _0x4a5ad4 = await _0x50658c["BkeuM"](getMediaBuffer, _0x2d2e77["message"]);
  if (!_0x4a5ad4) return _0x50658c["EQTjB"](_0x1ab15b, "\u274C Reply to media Video /audio /voicenote to " + _0x53cb3b + " It");
  const _0x4d4e9e = [_0x50658c["xnFNg"], _0x50658c["qKFSg"], _0x50658c["eOYzb"]];
  if (!_0x4d4e9e["includes"](_0x4a5ad4["type"])) return _0x50658c["EQTjB"](_0x1ab15b, "\u274C Reply to media Video /audio /voicenote to " + _0x53cb3b + " It");
  const _0x5d31fd = await _0x31cd8c["sendMessage"](_0x199fb6, {
      'text': _0x50658c["onPpV"]
    }, {
      'quoted': _0x50b79a
    }),
    _0xb8336f = Date["now"](),
    _0x24aade = path["join"](_0x50658c["KIhzH"](tmpdir), "vanguard_" + _0x53cb3b + '_' + _0xb8336f + _0x4a5ad4["ext"]);
  try {
    fs["writeFileSync"](_0x24aade, _0x4a5ad4["buffer"]);
    let _0x1ec84a = '';
    const _0x211873 = [_0x50658c["TDhAA"], _0x50658c["rwTwH"], _0x50658c["zWthr"], _0x50658c["BHNzm"]]["includes"](_0x4a5ad4["ext"]);
    if (_0x211873) try {
      _0x1ec84a = await _0x50658c["EQTjB"](TelegraPh, _0x24aade);
    } catch (_0x596ad2) {
      const _0x550b2d = await _0x50658c["EQTjB"](UploadFileUgu, _0x24aade);
      _0x1ec84a = _0x50658c["vgTRh"](typeof _0x550b2d, _0x50658c["Lghtk"]) ? _0x550b2d : _0x550b2d["url"] || _0x550b2d["url_full"] || '';
    } else {
      const _0x34d74a = await _0x50658c["BkeuM"](UploadFileUgu, _0x24aade);
      _0x1ec84a = _0x50658c["ifSxn"](typeof _0x34d74a, _0x50658c["Lghtk"]) ? _0x34d74a : _0x34d74a["url"] || _0x34d74a["url_full"] || '';
    }
    if (!_0x1ec84a) {
      await _0x31cd8c["sendMessage"](_0x199fb6, {
        'text': _0x50658c["XBZVZ"],
        'edit': _0x5d31fd["key"]
      });
      return;
    }
    await _0x31cd8c["sendMessage"](_0x199fb6, {
      'text': _0x50658c["DLfIz"],
      'edit': _0x5d31fd["key"]
    });
    const {
      data: _0x222872
    } = await axios["post"](_0x50658c["vjgym"], {
      'url': _0x1ec84a
    }, {
      'timeout': 0x7530,
      'headers': {
        'Content-Type': _0x50658c["kMJnT"]
      }
    });
    if (!_0x222872["success"] || !_0x222872["title"]) {
      await _0x31cd8c["sendMessage"](_0x199fb6, {
        'text': _0x50658c["ATWtd"],
        'edit': _0x5d31fd["key"]
      });
      return;
    }
    const _0x1a9158 = ["\uD83C\uDFB5 *" + _0x222872["title"] + '*', "\uD83C\uDFA4 Artist: " + (_0x222872["artist"] || _0x50658c["bITcs"]), "\uD83D\uDCBF Album: " + (_0x222872["album"] || _0x50658c["bITcs"]), "\uD83C\uDFBC Genre: " + (_0x222872["genre"] || _0x50658c["bITcs"]), "\uD83D\uDCC5 Year: " + (_0x222872["year"] || _0x50658c["bITcs"])];
    if (_0x222872["spotify"]) _0x1a9158["push"]("\uD83C\uDFA7 Spotify: " + _0x222872["spotify"]);
    await _0x31cd8c["sendMessage"](_0x199fb6, {
      'text': _0x1a9158["join"]('\x0a'),
      'edit': _0x5d31fd["key"]
    });
  } catch (_0x923120) {
    await _0x31cd8c["sendMessage"](_0x199fb6, {
      'text': _0x50658c["WwtcI"](_0x50658c["eBNxQ"], _0x923120["response"]?.["data"]?.["message"] || _0x923120["message"]),
      'edit': _0x5d31fd["key"]
    });
  } finally {
    try {
      fs["unlinkSync"](_0x24aade);
    } catch (_0x3ff701) {}
  }
};
