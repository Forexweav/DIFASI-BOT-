'use strict';

const {
  jsPDF
} = require("jspdf");
module["exports"] = async _0x1422b9 => {
  const _0xafbad7 = {
      'KLCRb': function (_0x448625, _0x501d5b) {
        return _0x448625 === _0x501d5b;
      },
      'KdOyR': "none",
      'OOoHI': function (_0xf64759, _0x58ef75) {
        return _0xf64759 === _0x58ef75;
      },
      'vvOuj': function (_0x41902d, _0x2220b0) {
        return _0x41902d == _0x2220b0;
      },
      'BcpMe': function (_0x238227, _0x531a0c) {
        return _0x238227(_0x531a0c);
      },
      'JrRuV': function (_0x729a0d, _0x3d4ffb) {
        return _0x729a0d(_0x3d4ffb);
      },
      'TJRAs': "arraybuffer",
      'BfpDt': "application/pdf",
      'ujpVK': "Document.pdf",
      'xybHS': "\uD83D\uDCC4 *Here is your PDF document.*",
      'HvNnd': function (_0x4385b9, _0x1a1850) {
        return _0x4385b9(_0x1a1850);
      },
      'wZmJU': "[TEXT2PDF]",
      'dWoln': function (_0xefe8ea, _0x2a83a3) {
        return _0xefe8ea(_0x2a83a3);
      },
      'fEcfs': "\u274C Failed to generate PDF."
    },
    {
      sock: _0x1acc83,
      msg: _0x2f4ac1,
      jid: _0x1da0df,
      args: _0x4bd598,
      reply: _0x56eef2,
      react: _0x4d27d1,
      prefix: _0x2841e6,
      command: _0x26ec3f
    } = _0x1422b9,
    _0x2933e6 = _0xafbad7["KLCRb"](_0x2841e6, _0xafbad7["KdOyR"]) || _0xafbad7["OOoHI"](_0x2841e6, '') || _0xafbad7["vvOuj"](_0x2841e6, null) ? '' : _0x2841e6,
    _0x24404d = '' + _0x2933e6 + _0x26ec3f,
    _0x114343 = _0x4bd598["join"]('\x20');
  if (!_0x114343) return _0xafbad7["BcpMe"](_0x56eef2, "\uD83D\uDCC4 *Text to PDF*\n\nUsage: `" + _0x24404d + " <text>`\nExample: `" + _0x24404d + " This is my document content.`");
  await _0xafbad7["JrRuV"](_0x4d27d1, '⏳');
  try {
    const _0x41d8d3 = new jsPDF(),
      _0x17de82 = _0x41d8d3["splitTextToSize"](_0x114343, 180);
    _0x41d8d3["text"](_0x17de82, 15, 20);
    const _0x2e54a4 = Buffer["from"](_0x41d8d3["output"](_0xafbad7["TJRAs"]));
    await _0x1acc83["sendMessage"](_0x1da0df, {
      'document': _0x2e54a4,
      'mimetype': _0xafbad7["BfpDt"],
      'fileName': _0xafbad7["ujpVK"],
      'caption': _0xafbad7["xybHS"]
    }, {
      'quoted': _0x2f4ac1
    }), await _0xafbad7["HvNnd"](_0x4d27d1, '✅');
  } catch (_0xbd0420) {
    return console["error"](_0xafbad7["wZmJU"], _0xbd0420["message"]), await _0xafbad7["JrRuV"](_0x4d27d1, '❌'), _0xafbad7["dWoln"](_0x56eef2, _0xafbad7["fEcfs"]);
  }
};
