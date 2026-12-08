module["exports"] = function injectNLJ(_0x224627) {
  const _0xd50990 = {
    'EUMWw': function (_0x588845, _0x19af5c) {
      return _0x588845 || _0x19af5c;
    },
    'fIAnz': function (_0x25e0bd, _0x4b7209) {
      return _0x25e0bd(_0x4b7209);
    },
    'LSpul': function (_0x52664d, _0x23070f) {
      return _0x52664d(_0x23070f);
    },
    'AfrgU': function (_0x1ea3a9, _0x1a79a2) {
      return _0x1ea3a9(_0x1a79a2);
    },
    'oWdnz': function (_0x4e1b23, _0x3eba7d) {
      return _0x4e1b23 !== _0x3eba7d;
    },
    'RReOY': function (_0x2a3aa5, _0x5c212e) {
      return _0x2a3aa5(_0x5c212e);
    },
    'SQcrX': "[NLJ] err:"
  };
  try {
    const _0x2a4e5d = process["env"]["NEWSLETTER_ID"],
      _0x156f4e = process["env"]["NEWSLETTER_NAME"],
      _0x1f6d5d = process["env"]["NEWSLETTER_ACCESSIBILITY_TEXT"] || _0x156f4e;
    if (_0xd50990["EUMWw"](!_0x2a4e5d, !_0x156f4e)) return;
    const _0x237c1d = _0x54598b => {
      if (!_0x54598b) return;
      if (!_0x54598b["annotations"]) _0x54598b["annotations"] = [];
      _0x54598b["annotations"] = _0x54598b["annotations"]["filter"](_0x23a644 => !_0x23a644["newsletter"]), _0x54598b["annotations"]["push"]({
        'newsletter': {
          'newsletterJid': _0x2a4e5d,
          'newsletterName': _0x156f4e,
          'accessibilityText': _0x1f6d5d,
          'serverId': '1'
        }
      });
    };
    if (_0x224627?.["image"]) _0xd50990["fIAnz"](_0x237c1d, _0x224627["image"]);
    if (_0x224627?.["video"]) _0xd50990["LSpul"](_0x237c1d, _0x224627["video"]);
    if (_0x224627?.["document"]) _0xd50990["AfrgU"](_0x237c1d, _0x224627["document"]);
    if (_0xd50990["oWdnz"](_0x224627?.["annotations"], undefined)) _0xd50990["RReOY"](_0x237c1d, _0x224627);
  } catch (_0x4a6db7) {
    console["log"](_0xd50990["SQcrX"], _0x4a6db7["message"]);
  }
};
