module["exports"] = async _0x38a53f => {
  const {
    sock: _0xb5a17b,
    jid: _0x578b2f,
    sender: _0x5f1515
  } = _0x38a53f;
  try {
    await _0xb5a17b["chatModify"]({
      'clear': {
        'messages': []
      }
    }, _0x578b2f), await _0xb5a17b["sendMessage"](_0x578b2f, {
      'text': "\uD83D\uDDD1\uFE0F *Chat Cleared*\n\nHistory wiped on bot device.\nFresh start \u2728",
      'mentions': [_0x5f1515]
    });
  } catch (_0x5cf722) {
    await _0xb5a17b["sendMessage"](_0x578b2f, {
      'text': "\u274C Failed to clear chat\n" + _0x5cf722["message"],
      'mentions': [_0x5f1515]
    });
  }
};
