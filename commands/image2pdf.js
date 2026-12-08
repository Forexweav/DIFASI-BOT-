'use strict';

const {
    jsPDF
  } = require("jspdf"),
  sharp = require("sharp"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys");
module["exports"] = async _0x3423e0 => {
  const _0x3cd3b6 = {
      'NCBgT': function (_0x2c87c6, _0x28217d) {
        return _0x2c87c6(_0x28217d);
      },
      'OpmQo': "\u274C Please reply to an image to convert it to PDF.",
      'HEmZG': function (_0x189ada, _0x5cccfb) {
        return _0x189ada(_0x5cccfb);
      },
      'hVOiZ': function (_0xd5d4ac, _0x381ff1, _0x1ad416, _0x33e71a, _0x1cd8dc) {
        return _0xd5d4ac(_0x381ff1, _0x1ad416, _0x33e71a, _0x1cd8dc);
      },
      'XuLVM': "buffer",
      'dnLan': function (_0x3c1ef4, _0x4e0b11) {
        return _0x3c1ef4 > _0x4e0b11;
      },
      'WgHJN': "landscape",
      'RoGVE': "portrait",
      'nUcdl': "base64",
      'QQhTV': function (_0x5a56c3, _0x47f058) {
        return _0x5a56c3 === _0x47f058;
      },
      'uTEtX': "JPEG",
      'jbgdj': "PNG",
      'TmGlK': "arraybuffer",
      'YFCbm': "application/pdf",
      'TFJli': "Image.pdf",
      'FDoVb': "\uD83D\uDCC4 *Here is your PDF.*",
      'xSiGT': "[IMAGE2PDF]",
      'xUqxI': "\u274C Failed to convert image to PDF."
    },
    {
      sock: _0x249298,
      msg: _0x45edfb,
      jid: _0x1a7f8a,
      quoted: _0x465881,
      reply: _0x237d7d,
      react: _0x45c606
    } = _0x3423e0;
  if (!_0x465881 || !_0x465881["message"]?.["imageMessage"]) return _0x3cd3b6["NCBgT"](_0x237d7d, _0x3cd3b6["OpmQo"]);
  await _0x3cd3b6["HEmZG"](_0x45c606, '⏳');
  try {
    const _0x5f5e03 = await _0x3cd3b6["hVOiZ"](downloadMediaMessage, _0x465881, _0x3cd3b6["XuLVM"], {}, {
        'logger': console
      }),
      _0x2ea8fd = await _0x3cd3b6["HEmZG"](sharp, _0x5f5e03)["metadata"](),
      _0x12de6b = _0x2ea8fd["width"],
      _0x21d424 = _0x2ea8fd["height"],
      _0x38616e = _0x3cd3b6["dnLan"](_0x12de6b, _0x21d424) ? _0x3cd3b6["WgHJN"] : _0x3cd3b6["RoGVE"],
      _0x16f3bc = new jsPDF({
        'orientation': _0x38616e,
        'unit': 'px',
        'format': [_0x12de6b, _0x21d424]
      }),
      _0xca4ce3 = _0x5f5e03["toString"](_0x3cd3b6["nUcdl"]),
      _0x2eb809 = _0x3cd3b6["QQhTV"](_0x2ea8fd["format"]["toUpperCase"](), _0x3cd3b6["uTEtX"]) ? _0x3cd3b6["uTEtX"] : _0x3cd3b6["jbgdj"];
    _0x16f3bc["addImage"]("data:image/" + _0x2ea8fd["format"] + ";base64," + _0xca4ce3, _0x2eb809, 0, 0, _0x12de6b, _0x21d424);
    const _0x4380cb = Buffer["from"](_0x16f3bc["output"](_0x3cd3b6["TmGlK"]));
    await _0x249298["sendMessage"](_0x1a7f8a, {
      'document': _0x4380cb,
      'mimetype': _0x3cd3b6["YFCbm"],
      'fileName': _0x3cd3b6["TFJli"],
      'caption': _0x3cd3b6["FDoVb"]
    }, {
      'quoted': _0x45edfb
    }), await _0x3cd3b6["HEmZG"](_0x45c606, '✅');
  } catch (_0x33c215) {
    return console["error"](_0x3cd3b6["xSiGT"], _0x33c215["message"]), await _0x3cd3b6["NCBgT"](_0x45c606, '❌'), _0x3cd3b6["NCBgT"](_0x237d7d, _0x3cd3b6["xUqxI"]);
  }
};
