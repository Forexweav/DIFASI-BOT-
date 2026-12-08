'use strict';

const pdfParse = require("pdf-parse"),
  {
    Document,
    Packer,
    Paragraph,
    TextRun
  } = require("docx"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys");
module["exports"] = async _0x1d68eb => {
  const _0x27b877 = {
      'qiWUz': function (_0x1b1675, _0x2a7f18) {
        return _0x1b1675(_0x2a7f18);
      },
      'IeBcz': "\u274C Please reply to a PDF document to convert it to Word.",
      'iyTEz': "pdf",
      'CDcCG': ".pdf",
      'Uhumm': function (_0xdfd01b, _0x4e6c43) {
        return _0xdfd01b(_0x4e6c43);
      },
      'OkZFa': "\u274C The quoted file is not a valid PDF.",
      'CaZUi': function (_0x56211a, _0x4a1837, _0x1da7b3, _0x53e235, _0x312fc1) {
        return _0x56211a(_0x4a1837, _0x1da7b3, _0x53e235, _0x312fc1);
      },
      'WSNPv': "buffer",
      'mycqw': function (_0x562e89, _0x3dc31d) {
        return _0x562e89 === _0x3dc31d;
      },
      'BsQgy': function (_0x590ab5, _0x18e505) {
        return _0x590ab5(_0x18e505);
      },
      'LSMjA': function (_0x51616e, _0x54bcec) {
        return _0x51616e(_0x54bcec);
      },
      'vgKYL': "\u274C This PDF might be scanned images (OCR needed) or has no selectable text.",
      'MSnid': "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      'mGgvQ': "Converted.docx",
      'SDuvy': "\uD83D\uDCDD *Here is your Word document.*\n_Note: Images and complex tables are removed._",
      'JZTTd': function (_0x37c73a, _0x6fa53) {
        return _0x37c73a(_0x6fa53);
      },
      'XLsjS': "[PDF2WORD]",
      'tbTLH': function (_0x1b7166, _0x482326) {
        return _0x1b7166(_0x482326);
      },
      'koeHT': "\u274C Failed to convert PDF to Word."
    },
    {
      sock: _0x194c4b,
      msg: _0x25d38d,
      jid: _0x2b4405,
      quoted: _0x2825a7,
      reply: _0x150189,
      react: _0x2c6164
    } = _0x1d68eb;
  if (!_0x2825a7 || !_0x2825a7["message"]?.["documentMessage"]) return _0x27b877["qiWUz"](_0x150189, _0x27b877["IeBcz"]);
  const _0x102978 = _0x2825a7["message"]["documentMessage"]["mimetype"] || '',
    _0x214c0a = _0x2825a7["message"]["documentMessage"]["fileName"] || '';
  if (!_0x102978["includes"](_0x27b877["iyTEz"]) && !_0x214c0a["endsWith"](_0x27b877["CDcCG"])) return _0x27b877["Uhumm"](_0x150189, _0x27b877["OkZFa"]);
  await _0x27b877["qiWUz"](_0x2c6164, '⏳');
  try {
    const _0x12f0f6 = await _0x27b877["CaZUi"](downloadMediaMessage, _0x2825a7, _0x27b877["WSNPv"], {}, {
        'logger': console
      }),
      _0x49e920 = await _0x27b877["Uhumm"](pdfParse, _0x12f0f6),
      _0x27cb78 = _0x49e920["text"];
    if (!_0x27cb78 || _0x27b877["mycqw"](_0x27cb78["trim"](), '')) return await _0x27b877["BsQgy"](_0x2c6164, '❌'), _0x27b877["LSMjA"](_0x150189, _0x27b877["vgKYL"]);
    const _0x49f0bd = _0x27cb78["split"]('\x0a')["map"](_0x3a0f8c => new Paragraph({
        'children': [new TextRun({
          'text': _0x3a0f8c,
          'size': 0x18
        })]
      })),
      _0x4cf6c1 = new Document({
        'sections': [{
          'properties': {},
          'children': _0x49f0bd
        }]
      }),
      _0x2ca8cf = await Packer["toBuffer"](_0x4cf6c1);
    await _0x194c4b["sendMessage"](_0x2b4405, {
      'document': _0x2ca8cf,
      'mimetype': _0x27b877["MSnid"],
      'fileName': _0x27b877["mGgvQ"],
      'caption': _0x27b877["SDuvy"]
    }, {
      'quoted': _0x25d38d
    }), await _0x27b877["JZTTd"](_0x2c6164, '✅');
  } catch (_0xaff54) {
    return console["error"](_0x27b877["XLsjS"], _0xaff54["message"]), await _0x27b877["tbTLH"](_0x2c6164, '❌'), _0x27b877["Uhumm"](_0x150189, _0x27b877["koeHT"]);
  }
};
