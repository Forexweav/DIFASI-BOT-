'use strict';

const mammoth = require("mammoth"),
  {
    jsPDF
  } = require("jspdf"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys");
module["exports"] = async _0x308f77 => {
  const _0x137a6d = {
      'DeEMb': function (_0x179bb7, _0x232819) {
        return _0x179bb7(_0x232819);
      },
      'uNNfI': "\u274C Please reply to a Word document (.docx) to convert it to PDF.",
      'DElcu': "word",
      'cpxQv': "officedocument",
      'FstDV': ".docx",
      'eoQrr': function (_0x5ce29a, _0x2d59a8) {
        return _0x5ce29a(_0x2d59a8);
      },
      'culgf': "\u274C The quoted file is not a valid Word document.",
      'AmUYB': function (_0x1670ce, _0x224aed) {
        return _0x1670ce(_0x224aed);
      },
      'TbkZz': function (_0x19e244, _0x149e11, _0xf21551, _0x208a68, _0x5e373a) {
        return _0x19e244(_0x149e11, _0xf21551, _0x208a68, _0x5e373a);
      },
      'QzpIx': "buffer",
      'JnRZp': function (_0x367d7f, _0x44fc1a) {
        return _0x367d7f === _0x44fc1a;
      },
      'wAhYj': function (_0x1d1d08, _0x3d0382) {
        return _0x1d1d08(_0x3d0382);
      },
      'EyjEH': "\u274C Could not find any text inside the Word document.",
      'WCgzs': "arraybuffer",
      'JGpMS': "application/pdf",
      'bILOn': "Converted.pdf",
      'HIXPS': "\uD83D\uDCC4 *Here is your PDF.*\n_Note: Complex formatting may be lost._",
      'kxOLn': "[WORD2PDF]",
      'RCxKd': function (_0x3f5e0d, _0x1e2fb9) {
        return _0x3f5e0d(_0x1e2fb9);
      },
      'AcrMB': "\u274C Failed to convert Word to PDF."
    },
    {
      sock: _0x68e7e8,
      msg: _0x4acd7f,
      jid: _0x48212d,
      quoted: _0xe28e1e,
      reply: _0x687570,
      react: _0x38a593
    } = _0x308f77;
  if (!_0xe28e1e || !_0xe28e1e["message"]?.["documentMessage"]) return _0x137a6d["DeEMb"](_0x687570, _0x137a6d["uNNfI"]);
  const _0x2d6121 = _0xe28e1e["message"]["documentMessage"]["mimetype"] || '',
    _0x20e277 = _0xe28e1e["message"]["documentMessage"]["fileName"] || '';
  if (!_0x2d6121["includes"](_0x137a6d["DElcu"]) && !_0x2d6121["includes"](_0x137a6d["cpxQv"]) && !_0x20e277["endsWith"](_0x137a6d["FstDV"])) return _0x137a6d["eoQrr"](_0x687570, _0x137a6d["culgf"]);
  await _0x137a6d["AmUYB"](_0x38a593, '⏳');
  try {
    const _0xf67b8b = await _0x137a6d["TbkZz"](downloadMediaMessage, _0xe28e1e, _0x137a6d["QzpIx"], {}, {
        'logger': console
      }),
      _0x315098 = await mammoth["extractRawText"]({
        'buffer': _0xf67b8b
      }),
      _0x3f557d = _0x315098["value"];
    if (!_0x3f557d || _0x137a6d["JnRZp"](_0x3f557d["trim"](), '')) return await _0x137a6d["AmUYB"](_0x38a593, '❌'), _0x137a6d["wAhYj"](_0x687570, _0x137a6d["EyjEH"]);
    const _0x82a3c3 = new jsPDF(),
      _0x45d380 = _0x82a3c3["splitTextToSize"](_0x3f557d, 180);
    _0x82a3c3["text"](_0x45d380, 15, 20);
    const _0x371bf0 = Buffer["from"](_0x82a3c3["output"](_0x137a6d["WCgzs"]));
    await _0x68e7e8["sendMessage"](_0x48212d, {
      'document': _0x371bf0,
      'mimetype': _0x137a6d["JGpMS"],
      'fileName': _0x137a6d["bILOn"],
      'caption': _0x137a6d["HIXPS"]
    }, {
      'quoted': _0x4acd7f
    }), await _0x137a6d["AmUYB"](_0x38a593, '✅');
  } catch (_0x55b6cd) {
    return console["error"](_0x137a6d["kxOLn"], _0x55b6cd["message"]), await _0x137a6d["RCxKd"](_0x38a593, '❌'), _0x137a6d["AmUYB"](_0x687570, _0x137a6d["AcrMB"]);
  }
};
