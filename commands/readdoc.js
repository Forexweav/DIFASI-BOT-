'use strict';

const pdfParse = require("pdf-parse"),
  mammoth = require("mammoth"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys");
module["exports"] = async _0x1c3995 => {
  const _0x38f271 = {
      'DLTLd': function (_0x3b4352, _0x1c4168) {
        return _0x3b4352(_0x1c4168);
      },
      'aDbmR': "\u274C Please reply to a PDF or Word (.docx) document.",
      'lRfDl': "pdf",
      'ZNbZH': "word",
      'HKiLo': "officedocument",
      'niBpN': function (_0x3e82e2, _0x21ea83) {
        return _0x3e82e2 && _0x21ea83;
      },
      'ToRcO': function (_0x3c9798, _0x292504) {
        return _0x3c9798(_0x292504);
      },
      'ttPPS': "\u274C Only PDF and .docx files are supported.",
      'VXRIP': function (_0x3852b4, _0x25573e, _0x2aa7b4, _0x57cad2, _0x689345) {
        return _0x3852b4(_0x25573e, _0x2aa7b4, _0x57cad2, _0x689345);
      },
      'sJlNz': "buffer",
      'HOflu': function (_0x2e901c, _0x21e482) {
        return _0x2e901c === _0x21e482;
      },
      'tIHsy': "\u274C Could not find any text inside this document.",
      'rbwhh': function (_0x59bc67, _0x35d667) {
        return _0x59bc67 > _0x35d667;
      },
      'ijSzH': function (_0x132da9, _0x58a653) {
        return _0x132da9 + _0x58a653;
      },
      'pDjhp': "\n\n... [Document truncated due to length]",
      'RJyGp': function (_0x21d2b2, _0x4694c6) {
        return _0x21d2b2(_0x4694c6);
      },
      'WJuLO': function (_0x366e4e, _0x59b023) {
        return _0x366e4e(_0x59b023);
      },
      'VZpXY': "[READDOC]",
      'bdaQV': function (_0x2a4ae2, _0x462c20) {
        return _0x2a4ae2(_0x462c20);
      },
      'seUCD': "\u274C Failed to read the document."
    },
    {
      sock: _0x546fc4,
      msg: _0x1744f6,
      jid: _0x20f14a,
      quoted: _0x22c653,
      reply: _0x3cd278,
      react: _0x3fa816,
      prefix: _0x2036c6,
      command: _0x4a6a4a
    } = _0x1c3995;
  if (!_0x22c653 || !_0x22c653["message"]?.["documentMessage"]) return _0x38f271["DLTLd"](_0x3cd278, _0x38f271["aDbmR"]);
  const _0x19b611 = _0x22c653["message"]["documentMessage"]["mimetype"],
    _0x339df8 = _0x19b611["includes"](_0x38f271["lRfDl"]),
    _0x57d2d8 = _0x19b611["includes"](_0x38f271["ZNbZH"]) || _0x19b611["includes"](_0x38f271["HKiLo"]);
  if (_0x38f271["niBpN"](!_0x339df8, !_0x57d2d8)) return _0x38f271["ToRcO"](_0x3cd278, _0x38f271["ttPPS"]);
  await _0x38f271["DLTLd"](_0x3fa816, '📄');
  try {
    const _0x3cc981 = await _0x38f271["VXRIP"](downloadMediaMessage, _0x22c653, _0x38f271["sJlNz"], {}, {
      'logger': console
    });
    let _0x47e3a7 = '';
    if (_0x339df8) {
      const _0xc8d7f0 = await _0x38f271["DLTLd"](pdfParse, _0x3cc981);
      _0x47e3a7 = _0xc8d7f0["text"];
    } else {
      if (_0x57d2d8) {
        const _0x4994a2 = await mammoth["extractRawText"]({
          'buffer': _0x3cc981
        });
        _0x47e3a7 = _0x4994a2["value"];
      }
    }
    if (!_0x47e3a7 || _0x38f271["HOflu"](_0x47e3a7["trim"](), '')) return _0x38f271["ToRcO"](_0x3cd278, _0x38f271["tIHsy"]);
    return _0x38f271["rbwhh"](_0x47e3a7["length"], 3000) && (_0x47e3a7 = _0x38f271["ijSzH"](_0x47e3a7["substring"](0, 3000), _0x38f271["pDjhp"])), await _0x38f271["RJyGp"](_0x3fa816, '✅'), _0x38f271["WJuLO"](_0x3cd278, "\uD83D\uDCC4 *Extracted Text:*\n\n");
  } catch (_0x25199a) {
    return console["error"](_0x38f271["VZpXY"], _0x25199a["message"]), await _0x38f271["bdaQV"](_0x3fa816, '❌'), _0x38f271["bdaQV"](_0x3cd278, _0x38f271["seUCD"]);
  }
};
