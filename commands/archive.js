module["exports"] = async _0x58fdbc => {
  const _0x2657a1 = {
      'hifOG': function (_0x38f3ca, _0x1064ee) {
        return _0x38f3ca && _0x1064ee;
      },
      'SIOkX': function (_0x2b65ab, _0x37c1b4) {
        return _0x2b65ab(_0x37c1b4);
      },
      'gaeaV': "\u274C *Access Denied:* This command is restricted to the \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 owner.",
      'HGJng': "\uD83D\uDCE6 *Processing archive request...*",
      'CsbuL': function (_0x5eb923, _0x3fc477) {
        return _0x5eb923 + _0x3fc477;
      },
      'TtUnA': function (_0x771ab2, _0x22a835) {
        return _0x771ab2 + _0x22a835;
      },
      'rOhKC': function (_0x1e49c6, _0x145341) {
        return _0x1e49c6 + _0x145341;
      },
      'AQViX': function (_0x1df6fa, _0x563257) {
        return _0x1df6fa + _0x563257;
      },
      'OMgwH': function (_0x1da81d, _0x573668) {
        return _0x1da81d(_0x573668);
      },
      'FXvUB': "[ARCHIVE] Error:"
    },
    {
      reply: _0x18766a,
      sock: _0x4bd256,
      jid: _0x4fa748,
      msg: _0x5df570,
      isOwner: _0x3c8e5a,
      isSudo: _0x46d75d
    } = _0x58fdbc;
  if (_0x2657a1["hifOG"](!_0x3c8e5a, !_0x46d75d)) return _0x2657a1["SIOkX"](_0x18766a, _0x2657a1["gaeaV"]);
  await _0x2657a1["SIOkX"](_0x18766a, _0x2657a1["HGJng"]);
  try {
    await _0x4bd256["chatModify"]({
      'archive': !![],
      'lastMessages': [{
        'key': _0x5df570["key"],
        'messageTimestamp': _0x5df570["messageTimestamp"]
      }]
    }, _0x4fa748);
    const _0x200bd5 = _0x2657a1["CsbuL"](_0x2657a1["TtUnA"](_0x2657a1["rOhKC"](_0x2657a1["CsbuL"](_0x2657a1["CsbuL"](_0x2657a1["AQViX"]('\x0a', "\uD83D\uDCE6 *CHAT ARCHIVED*\n"), '\x0a'), "The current chat has been\n"), "moved to your archives.\n"), '\x0a'), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Security_");
    await _0x2657a1["OMgwH"](_0x18766a, _0x200bd5);
  } catch (_0x147a37) {
    console["error"](_0x2657a1["FXvUB"], _0x147a37["message"]), await _0x2657a1["OMgwH"](_0x18766a, "\u274C *System Error:* Failed to archive chat. (" + _0x147a37["message"] + ')');
  }
};
