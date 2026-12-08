module["exports"] = async _0x1b841f => {
  const _0x5aca35 = {
      'PpIua': function (_0x3a2729, _0x4508d1) {
        return _0x3a2729(_0x4508d1);
      },
      'wTowG': function (_0x3cde77, _0x13a65f) {
        return _0x3cde77 > _0x13a65f;
      },
      'FHcDM': function (_0x228b85, _0x4455ea) {
        return _0x228b85 + _0x4455ea;
      },
      'TwSpm': "\u274C Please reply to a user\u2019s message or tag them with @mention.\n",
      'NafBZ': "Usage: .userid (reply to message)  or  .userid @user",
      'qkrtH': "@s.whatsapp.net",
      'oHQWU': "@lid",
      'hOgHY': function (_0xd33bb5, _0x3e43a5) {
        return _0xd33bb5 + _0x3e43a5;
      },
      'nhcoX': function (_0xd55f3, _0x15f0b7) {
        return _0xd55f3(_0x15f0b7);
      }
    },
    {
      reply: _0x4961d4,
      msg: _0x1789e3,
      mentions: _0x5358e3
    } = _0x1b841f,
    _0xfcd754 = _0x2f03e9 => {
      const _0x1eb968 = _0x2f03e9["message"];
      if (!_0x1eb968) return null;
      const _0x156078 = _0x1eb968["extendedTextMessage"];
      if (_0x156078?.["contextInfo"]?.["quotedMessage"]) return {
        'message': _0x156078["contextInfo"]["quotedMessage"],
        'sender': _0x156078["contextInfo"]["participant"] || _0x156078["contextInfo"]["remoteJid"],
        'stanzaId': _0x156078["contextInfo"]["stanzaId"]
      };
      for (const _0x42c440 of Object["keys"](_0x1eb968)) {
        const _0x1d5c44 = _0x1eb968[_0x42c440];
        if (_0x1d5c44?.["contextInfo"]?.["quotedMessage"]) return {
          'message': _0x1d5c44["contextInfo"]["quotedMessage"],
          'sender': _0x1d5c44["contextInfo"]["participant"] || _0x1d5c44["contextInfo"]["remoteJid"],
          'stanzaId': _0x1d5c44["contextInfo"]["stanzaId"]
        };
      }
      return null;
    };
  let _0x363518 = null;
  const _0xc9715b = _0x5aca35["PpIua"](_0xfcd754, _0x1789e3);
  if (_0xc9715b?.["sender"]) _0x363518 = _0xc9715b["sender"];else _0x5358e3 && _0x5aca35["wTowG"](_0x5358e3["length"], 0) && (_0x363518 = _0x5358e3[0]);
  if (!_0x363518) return _0x5aca35["PpIua"](_0x4961d4, _0x5aca35["FHcDM"](_0x5aca35["TwSpm"], _0x5aca35["NafBZ"]));
  let _0x4f6222 = null;
  if (_0x363518["includes"](_0x5aca35["qkrtH"])) _0x4f6222 = _0x363518["split"]('@')[0];else {
    if (_0x363518["includes"](_0x5aca35["oHQWU"])) {}
  }
  const _0x36839a = _0x5aca35["hOgHY"](_0x5aca35["hOgHY"]("\uD83D\uDC64 *User ID*\n", "\uD83C\uDD94 JID: " + _0x363518), _0x4f6222 ? "\n\uD83D\uDCF1 Phone: +" + _0x4f6222 : '');
  return _0x5aca35["nhcoX"](_0x4961d4, _0x36839a);
};
