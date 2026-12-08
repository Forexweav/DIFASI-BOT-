const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x353510 => {
  const _0x91dfd4 = {
      'QSAON': function (_0x56d62c, _0x1b447d) {
        return _0x56d62c(_0x1b447d);
      },
      'AtVVL': "\u274C Reply to a sticker to steal it!\n_Usage: .steal (reply to sticker)_",
      'iOsBC': function (_0x4fb6d4, _0x56a0a6, _0x227a59) {
        return _0x4fb6d4(_0x56a0a6, _0x227a59);
      },
      'bfaOD': "sticker",
      'MMcxL': function (_0x4d33f7, _0x4eecb3) {
        return _0x4d33f7(_0x4eecb3);
      },
      'KOyGv': function (_0x275cb3, _0xbeb5cb) {
        return _0x275cb3 + _0xbeb5cb;
      },
      'oqTms': "\u274C Failed to steal sticker: "
    },
    {
      sock: _0xa0e2e1,
      msg: _0x1155e2,
      jid: _0x3641d8,
      quoted: _0x1ecb29,
      reply: _0x17635a
    } = _0x353510;
  if (!_0x1ecb29?.["message"]?.["stickerMessage"]) return _0x91dfd4["QSAON"](_0x17635a, _0x91dfd4["AtVVL"]);
  try {
    const _0xef9e94 = await _0x91dfd4["iOsBC"](downloadContentFromMessage, _0x1ecb29["message"]["stickerMessage"], _0x91dfd4["bfaOD"]);
    let _0x208d30 = Buffer["from"]([]);
    for await (const _0x3a1339 of _0xef9e94) _0x208d30 = Buffer["concat"]([_0x208d30, _0x3a1339]);
    await _0xa0e2e1["sendMessage"](_0x3641d8, {
      'sticker': _0x208d30
    }, {
      'quoted': _0x1155e2
    });
  } catch (_0x415074) {
    await _0x91dfd4["MMcxL"](_0x17635a, _0x91dfd4["KOyGv"](_0x91dfd4["oqTms"], _0x415074["message"]));
  }
};
