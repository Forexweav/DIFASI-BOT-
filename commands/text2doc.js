'use strict';

const {
  Document,
  Packer,
  Paragraph,
  TextRun
} = require("docx");
module["exports"] = async _0x16d902 => {
  const _0x162155 = {
      'NFCan': function (_0x117e9b, _0x300451) {
        return _0x117e9b === _0x300451;
      },
      'thzze': "none",
      'mWgvf': function (_0x33efcd, _0xf237f8) {
        return _0x33efcd == _0xf237f8;
      },
      'gizbz': function (_0x1dbc9d, _0x23c12f) {
        return _0x1dbc9d(_0x23c12f);
      },
      'hlKiu': "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      'APBJz': "Document.docx",
      'hkkgh': "\uD83D\uDCDD *Here is your Word document.*",
      'hvIPY': function (_0x4eafeb, _0x51bc5b) {
        return _0x4eafeb(_0x51bc5b);
      },
      'vhKgu': "[TEXT2DOC]",
      'byUBE': function (_0xf804de, _0x77b8c3) {
        return _0xf804de(_0x77b8c3);
      },
      'FtRfC': "\u274C Failed to generate Word document."
    },
    {
      sock: _0xb3120d,
      msg: _0x483daa,
      jid: _0x5109e7,
      args: _0x249418,
      reply: _0x5963e1,
      react: _0xff092f,
      prefix: _0x22a149,
      command: _0x2b712e
    } = _0x16d902,
    _0x2510c5 = _0x162155["NFCan"](_0x22a149, _0x162155["thzze"]) || _0x162155["NFCan"](_0x22a149, '') || _0x162155["mWgvf"](_0x22a149, null) ? '' : _0x22a149,
    _0x4b6e82 = '' + _0x2510c5 + _0x2b712e,
    _0x3f4538 = _0x249418["join"]('\x20');
  if (!_0x3f4538) return _0x162155["gizbz"](_0x5963e1, "\uD83D\uDCDD *Text to Word*\n\nUsage: `" + _0x4b6e82 + " <text>`\nExample: `" + _0x4b6e82 + " This is my document content.`");
  await _0x162155["gizbz"](_0xff092f, '⏳');
  try {
    const _0xa91eb1 = new Document({
        'sections': [{
          'properties': {},
          'children': [new Paragraph({
            'children': [new TextRun({
              'text': _0x3f4538,
              'size': 0x18
            })]
          })]
        }]
      }),
      _0x5d6cb5 = await Packer["toBuffer"](_0xa91eb1);
    await _0xb3120d["sendMessage"](_0x5109e7, {
      'document': _0x5d6cb5,
      'mimetype': _0x162155["hlKiu"],
      'fileName': _0x162155["APBJz"],
      'caption': _0x162155["hkkgh"]
    }, {
      'quoted': _0x483daa
    }), await _0x162155["hvIPY"](_0xff092f, '✅');
  } catch (_0x31b27a) {
    return console["error"](_0x162155["vhKgu"], _0x31b27a["message"]), await _0x162155["gizbz"](_0xff092f, '❌'), _0x162155["byUBE"](_0x5963e1, _0x162155["FtRfC"]);
  }
};
