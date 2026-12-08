module["exports"] = async _0x1dc8bf => {
  const _0x512233 = {
      'Sowzu': function (_0x3519f6, _0x58b3f4) {
        return _0x3519f6(_0x58b3f4);
      },
      'boEeS': "\u274C _Command Supports Use in a group!_",
      'WpNGx': function (_0x3ef334, _0x43456c) {
        return _0x3ef334 && _0x43456c;
      },
      'pzNvP': function (_0x20aebc, _0xfebe48) {
        return _0x20aebc(_0xfebe48);
      },
      'qCPbe': "\u274C _For Admins only!_",
      'IJApA': "announcement",
      'ErDrQ': "\uD83D\uDD12 _Group locked! Only admins can send messages._",
      'cHQvx': function (_0x2087b4, _0x351267) {
        return _0x2087b4(_0x351267);
      },
      'FZwxt': function (_0xbea221, _0x3f8f43) {
        return _0xbea221 + _0x3f8f43;
      },
      'rsUxO': "\u274C Failed: "
    },
    {
      sock: _0xdd8e10,
      jid: _0x5782e8,
      reply: _0x51db83,
      fromGroup: _0xe9ba4e,
      isSudo: _0x16ca1d,
      senderNum: _0x574ace
    } = _0x1dc8bf;
  if (!_0xe9ba4e) return _0x512233["Sowzu"](_0x51db83, _0x512233["boEeS"]);
  const _0x5341dd = await _0xdd8e10["groupMetadata"](_0x5782e8)["catch"](() => null),
    _0xfa265a = _0x5341dd?.["participants"]?.["find"](_0x26759b => _0x26759b['id']["includes"](_0x574ace))?.["admin"];
  if (_0x512233["WpNGx"](!_0x16ca1d, !_0xfa265a)) return _0x512233["pzNvP"](_0x51db83, _0x512233["qCPbe"]);
  try {
    await _0xdd8e10["groupSettingUpdate"](_0x5782e8, _0x512233["IJApA"]), await _0x512233["Sowzu"](_0x51db83, _0x512233["ErDrQ"]);
  } catch (_0x58bdd1) {
    await _0x512233["cHQvx"](_0x51db83, _0x512233["FZwxt"](_0x512233["rsUxO"], _0x58bdd1["message"]));
  }
};
