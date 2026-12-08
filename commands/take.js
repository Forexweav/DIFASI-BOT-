const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0xeea76a => {
  const _0x28361c = {
      'byqso': function (_0x43bffe, _0x540883) {
        return _0x43bffe(_0x540883);
      },
      'CGJYx': "\u274C Reply to a sticker to take it!\n_Usage: .take (reply to sticker)_",
      'YHQGm': function (_0x5a29b9, _0x542b9f, _0x559dfc) {
        return _0x5a29b9(_0x542b9f, _0x559dfc);
      },
      'IPJuc': "sticker",
      'AaloS': function (_0x120c7f, _0x402b8a) {
        return _0x120c7f(_0x402b8a);
      },
      'ZQnFC': function (_0x3b91da, _0x32dc81) {
        return _0x3b91da + _0x32dc81;
      },
      'xFktb': "\u274C Failed to take sticker: "
    },
    {
      sock: _0x37de2b,
      msg: _0x303f79,
      jid: _0x1870ec,
      quoted: _0x24548c,
      reply: _0x1ee709
    } = _0xeea76a;
  if (!_0x24548c?.["message"]?.["stickerMessage"]) return _0x28361c["byqso"](_0x1ee709, _0x28361c["CGJYx"]);
  try {
    const _0x538391 = await _0x28361c["YHQGm"](downloadContentFromMessage, _0x24548c["message"]["stickerMessage"], _0x28361c["IPJuc"]);
    let _0x5800a0 = Buffer["from"]([]);
    for await (const _0x2e3227 of _0x538391) _0x5800a0 = Buffer["concat"]([_0x5800a0, _0x2e3227]);
    await _0x37de2b["sendMessage"](_0x1870ec, {
      'sticker': _0x5800a0
    }, {
      'quoted': _0x303f79
    });
  } catch (_0x401526) {
    await _0x28361c["AaloS"](_0x1ee709, _0x28361c["ZQnFC"](_0x28361c["xFktb"], _0x401526["message"]));
  }
};
