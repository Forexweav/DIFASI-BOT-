'use strict';

const translate = require("@vitalets/google-translate-api");
module["exports"] = async _0x34b74e => {
  const _0x446fc1 = {
      'zBLjz': function (_0x3f4d22, _0x36cba5) {
        return _0x3f4d22 === _0x36cba5;
      },
      'iZosf': "none",
      'ypXlI': function (_0x502161, _0x268da3) {
        return _0x502161 === _0x268da3;
      },
      'KSbhZ': function (_0x2b0d60, _0x5b4875) {
        return _0x2b0d60 == _0x5b4875;
      },
      'uKPUk': function (_0x5c7024, _0x375a4f) {
        return _0x5c7024 === _0x375a4f;
      },
      'Ixmzi': function (_0x189efe, _0x493526) {
        return _0x189efe(_0x493526);
      },
      'lKLnI': function (_0x3cbac8, _0x392a24) {
        return _0x3cbac8(_0x392a24);
      },
      'ZVdBr': function (_0x1f0862, _0x2ae6ce, _0x1daa3b) {
        return _0x1f0862(_0x2ae6ce, _0x1daa3b);
      },
      'Lmirv': function (_0x2441db, _0x12ee20) {
        return _0x2441db + _0x12ee20;
      },
      'OUBTm': "[TRANSLATE]",
      'wIRhb': function (_0x33869c, _0x45e584) {
        return _0x33869c(_0x45e584);
      },
      'GCctG': "\u274C Translation failed. Make sure the language code is valid (e.g., en, es, fr)."
    },
    {
      args: _0x1de51f,
      reply: _0x5d8c7e,
      react: _0x52e52c,
      quoted: _0x2e2c7e,
      prefix: _0x30253e,
      command: _0x15cbbc
    } = _0x34b74e,
    _0x59283c = _0x446fc1["zBLjz"](_0x30253e, _0x446fc1["iZosf"]) || _0x446fc1["ypXlI"](_0x30253e, '') || _0x446fc1["KSbhZ"](_0x30253e, null) ? '' : _0x30253e,
    _0x30c194 = '' + _0x59283c + _0x15cbbc;
  let _0x15bd41 = _0x1de51f["slice"](1)["join"]('\x20');
  if (_0x2e2c7e?.["message"]?.["conversation"]) _0x15bd41 = _0x2e2c7e["message"]["conversation"];else {
    if (_0x2e2c7e?.["message"]?.["extendedTextMessage"]?.["text"]) _0x15bd41 = _0x2e2c7e["message"]["extendedTextMessage"]["text"];else {
      if (!_0x15bd41 && _0x446fc1["uKPUk"](_0x1de51f["length"], 1) && _0x2e2c7e) _0x15bd41 = _0x2e2c7e["text"];
    }
  }
  const _0xac1d93 = _0x1de51f[0] || 'en';
  if (!_0x15bd41) return _0x446fc1["Ixmzi"](_0x5d8c7e, "\uD83C\uDF0D *Translator*\n\nUsage:\n`" + _0x30c194 + " <lang> <text>`\n`" + _0x30c194 + " <lang>` (Reply to a message)\n\nExample: `" + _0x30c194 + " es Hello world`");
  await _0x446fc1["lKLnI"](_0x52e52c, '🌍');
  try {
    const _0x4c5e0c = await _0x446fc1["ZVdBr"](translate, _0x15bd41, {
      'to': _0xac1d93
    });
    return await _0x446fc1["Ixmzi"](_0x52e52c, '✅'), _0x446fc1["lKLnI"](_0x5d8c7e, _0x446fc1["Lmirv"](_0x446fc1["Lmirv"]("\uD83C\uDF0D *Translation (" + _0x4c5e0c["from"]["language"]["iso"] + " \u2794 " + _0xac1d93 + ")*\n\n", "\uD83D\uDCDD *Original:*\n" + _0x15bd41 + '\x0a\x0a'), "\u2728 *Translated:*\n" + _0x4c5e0c["text"]));
  } catch (_0x158962) {
    return console["error"](_0x446fc1["OUBTm"], _0x158962["message"]), await _0x446fc1["lKLnI"](_0x52e52c, '❌'), _0x446fc1["wIRhb"](_0x5d8c7e, _0x446fc1["GCctG"]);
  }
};
