'use strict';

module["exports"] = async _0x480d6f => {
  const _0x52e0fb = {
      'pAgOS': "\u2764\uFE0F\u200D\uD83D\uDD25",
      'oEVqy': "\u2764\uFE0F\u200D\uD83E\uDE79",
      'dQPKQ': function (_0x16d35c, _0x151208) {
        return _0x16d35c < _0x151208;
      },
      'jaWLL': "\u2764\uFE0F\u200D\uD83D\uDD25\u2764\uFE0F\u200D\uD83D\uDD25",
      'UgrTi': "[SLOWHEART_CMD]"
    },
    {
      sock: _0x4a8541,
      jid: _0x76265b,
      msg: _0xd8f829
    } = _0x480d6f,
    _0x38b155 = ['🤍', '🩶', '🖤', '🤎', '🧡', '💛', '💚', '🩵', '💙', '💜', '🩷', '💓', '💗', '💖', '💘', '💝', '💟', '💕', '💞', '❣️', '❤️', _0x52e0fb["pAgOS"], _0x52e0fb["oEVqy"], '🫀', '🫶', '💌', '💋'];
  try {
    const _0x6258f6 = await _0x4a8541["sendMessage"](_0x76265b, {
      'text': _0x38b155[0]
    }, {
      'quoted': _0xd8f829
    });
    for (let _0x1602c1 = 1; _0x52e0fb["dQPKQ"](_0x1602c1, _0x38b155["length"]); _0x1602c1++) {
      await new Promise(_0x5e7167 => setTimeout(_0x5e7167, 1500)), await _0x4a8541["sendMessage"](_0x76265b, {
        'text': _0x38b155[_0x1602c1],
        'edit': _0x6258f6["key"]
      })["catch"](() => {});
    }
    await new Promise(_0x3fd2f3 => setTimeout(_0x3fd2f3, 1500)), await _0x4a8541["sendMessage"](_0x76265b, {
      'text': _0x52e0fb["jaWLL"],
      'edit': _0x6258f6["key"]
    })["catch"](() => {});
  } catch (_0x356d09) {
    console["error"](_0x52e0fb["UgrTi"], _0x356d09["message"]);
  }
};
