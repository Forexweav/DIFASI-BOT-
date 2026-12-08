const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x2bdf3b => {
  const _0x3fa5fa = {
      'eISRt': function (_0x9853d8, _0x2c6329) {
        return _0x9853d8(_0x2c6329);
      },
      'KcYRC': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'Zvadh': function (_0x44dbb2, _0x3f10e1) {
        return _0x44dbb2(_0x3f10e1);
      },
      'vfQFI': function (_0x4b4909, _0x10d862, _0xd3004d) {
        return _0x4b4909(_0x10d862, _0xd3004d);
      },
      'ErJTJ': "/dictionary",
      'OaIMm': function (_0x667de3, _0x1c7f39) {
        return _0x667de3 > _0x1c7f39;
      },
      'BFUFl': function (_0x3264f0, _0x5d2656) {
        return _0x3264f0 + _0x5d2656;
      },
      'hIirX': "...",
      'lVQex': function (_0xde9fb6, _0x1d5a80) {
        return _0xde9fb6(_0x1d5a80);
      },
      'wJPYN': function (_0x3aeb64, _0x4eb8e4) {
        return _0x3aeb64(_0x4eb8e4);
      },
      'LRlHY': function (_0x1c2dce, _0x50bf8a) {
        return _0x1c2dce(_0x50bf8a);
      }
    },
    {
      args: _0x3fafca,
      reply: _0x244ead,
      react: _0x6c8c27,
      prefix: _0x2749bf
    } = _0x2bdf3b,
    _0x343787 = _0x3fafca["join"]('\x20')["trim"]();
  if (!_0x343787) return _0x3fa5fa["eISRt"](_0x244ead, "\u274C Usage: " + _0x2749bf + "dictionary <word>\nExample: " + _0x2749bf + "dictionary cat");
  const _0x3e4285 = config["botName"] || defaults["botName"] || _0x3fa5fa["KcYRC"];
  await _0x3fa5fa["Zvadh"](_0x6c8c27, '📖');
  try {
    const _0x3cdcc2 = await _0x3fa5fa["vfQFI"](fetchEduData, _0x3fa5fa["ErJTJ"], _0x343787),
      _0x6021c7 = _0x3cdcc2["meanings"] || [];
    let _0x3c209a = "\uD83D\uDCDA *" + _0x3cdcc2["word"] + '*\x0a';
    _0x6021c7["forEach"](_0x4e597b => {
      _0x3c209a += '\x0a*' + _0x4e597b["partOfSpeech"] + '*', _0x4e597b["definitions"]["slice"](0, 3)["forEach"](_0x12523e => {
        _0x3c209a += "\n- " + _0x12523e["definition"];
        if (_0x12523e["example"]) _0x3c209a += "\n  Example: " + _0x12523e["example"];
      });
    });
    _0x3cdcc2["phonetics"]?.["length"] && (_0x3c209a += "\n\uD83D\uDD0A Pronunciation: " + (_0x3cdcc2["phonetics"][0]["text"] || ''));
    _0x3c209a += "\n> _Powered by " + _0x3e4285 + '_';
    if (_0x3fa5fa["OaIMm"](_0x3c209a["length"], 3500)) _0x3c209a = _0x3fa5fa["BFUFl"](_0x3c209a["substring"](0, 3400), _0x3fa5fa["hIirX"]);
    await _0x3fa5fa["lVQex"](_0x244ead, _0x3c209a), await _0x3fa5fa["Zvadh"](_0x6c8c27, '✅');
  } catch (_0x3fefa5) {
    await _0x3fa5fa["wJPYN"](_0x6c8c27, '❌'), await _0x3fa5fa["LRlHY"](_0x244ead, '❌\x20' + _0x3fefa5["message"]);
  }
};
