module["exports"] = async _0x18bcff => {
  const _0xce6e2 = {
      'xlVmv': function (_0x59226a, _0x30ec8e) {
        return _0x59226a && _0x30ec8e;
      },
      'fLyRf': function (_0x402e3e, _0x4e092c) {
        return _0x402e3e(_0x4e092c);
      },
      'TbQGE': "\u274C *Access Denied:* This command is restricted to the \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 owner.",
      'vaUTR': "\uD83D\uDCC2 *Processing unarchive request...*",
      'pfnFs': function (_0x4406e8, _0x1a23f7) {
        return _0x4406e8 + _0x1a23f7;
      },
      'NgvUX': function (_0x1a9209, _0x1080de) {
        return _0x1a9209 + _0x1080de;
      },
      'dlVDD': function (_0x2e90ad, _0x595d93) {
        return _0x2e90ad + _0x595d93;
      },
      'ftWFA': function (_0x8181e3, _0xad8b8b) {
        return _0x8181e3(_0xad8b8b);
      },
      'uChYg': "[UNARCHIVE] Error:",
      'YJdlS': function (_0x175b19, _0x2d84e7) {
        return _0x175b19(_0x2d84e7);
      }
    },
    {
      reply: _0xe03454,
      sock: _0x1f6393,
      jid: _0x506767,
      msg: _0xeb4231,
      isOwner: _0x23ba6d,
      isSudo: _0x550294
    } = _0x18bcff;
  if (_0xce6e2["xlVmv"](!_0x23ba6d, !_0x550294)) return _0xce6e2["fLyRf"](_0xe03454, _0xce6e2["TbQGE"]);
  await _0xce6e2["fLyRf"](_0xe03454, _0xce6e2["vaUTR"]);
  try {
    await _0x1f6393["chatModify"]({
      'archive': ![],
      'lastMessages': [{
        'key': _0xeb4231["key"],
        'messageTimestamp': _0xeb4231["messageTimestamp"]
      }]
    }, _0x506767);
    const _0xf132c4 = _0xce6e2["pfnFs"](_0xce6e2["NgvUX"](_0xce6e2["pfnFs"](_0xce6e2["dlVDD"](_0xce6e2["NgvUX"](_0xce6e2["dlVDD"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDCC2 *CHAT UNARCHIVED*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 The current chat has been\n"), "\u2503 restored to the main inbox.\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Security_");
    await _0xce6e2["ftWFA"](_0xe03454, _0xf132c4);
  } catch (_0x279b0e) {
    console["error"](_0xce6e2["uChYg"], _0x279b0e["message"]), await _0xce6e2["YJdlS"](_0xe03454, "\u274C *System Error:* Failed to unarchive chat. (" + _0x279b0e["message"] + ')');
  }
};
