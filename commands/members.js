module["exports"] = async _0x146153 => {
  const _0x3c09e3 = {
      'LulhO': function (_0x75fd4e, _0x189bd6) {
        return _0x75fd4e === _0x189bd6;
      },
      'VPyus': "superadmin",
      'aqhfd': function (_0x460f56, _0xe0646d) {
        return _0x460f56 === _0xe0646d;
      },
      'JsWQZ': "admin",
      'kZIgx': function (_0x3e60b7, _0xad2030) {
        return _0x3e60b7 + _0xad2030;
      },
      'rWsCJ': function (_0x36c5c9, _0x4351a) {
        return _0x36c5c9 + _0x4351a;
      },
      'TmzNI': function (_0x1bdafc, _0x12cd3e) {
        return _0x1bdafc + _0x12cd3e;
      },
      'tYEPw': function (_0x130586, _0x4fec95) {
        return _0x130586 + _0x4fec95;
      },
      'TbTIj': ". @",
      'YZJAB': function (_0x1e84f2, _0x4d06d9) {
        return _0x1e84f2(_0x4d06d9);
      },
      'qziXW': "\u274C This command can only be used in groups!",
      'czRTS': function (_0x53659f, _0x5c6f7c) {
        return _0x53659f + _0x5c6f7c;
      },
      'BcISt': function (_0xd5d1ac, _0x1e2963) {
        return _0xd5d1ac + _0x1e2963;
      },
      'XDtCA': function (_0x5e7ecc, _0x5506ac) {
        return _0x5e7ecc + _0x5506ac;
      },
      'giTjx': function (_0x5dc02f, _0x49eb39) {
        return _0x5dc02f + _0x49eb39;
      },
      'CeyKO': "\uD83D\uDC65 *MEMBERS LIST*\n",
      'bNvfb': "\uD83D\uDCDB *Group:* ",
      'cxliG': "\uD83D\uDC64 *Total:* ",
      'QuAmP': "\uD83D\uDC51 Owner \u2B50 Admin \uD83D\uDC64 Member\n",
      'hpmQd': function (_0x216a30, _0x31764e) {
        return _0x216a30(_0x31764e);
      },
      'UOnSM': function (_0x454918, _0x33ad11) {
        return _0x454918 + _0x33ad11;
      },
      'JZUop': "\u274C Failed to fetch members: "
    },
    {
      reply: _0x3bc4d1,
      sock: _0x557c56,
      jid: _0x1b441f,
      fromGroup: _0x30fd75,
      msg: _0x5de3db
    } = _0x146153;
  if (!_0x30fd75) return _0x3c09e3["YZJAB"](_0x3bc4d1, _0x3c09e3["qziXW"]);
  try {
    const _0xfbcc1e = await _0x557c56["groupMetadata"](_0x1b441f),
      _0x166458 = _0xfbcc1e["participants"],
      _0x3bdd0b = _0x166458["map"](_0x5ae70a => _0x5ae70a['id']),
      _0x5008ea = _0x166458["map"]((_0xb28c99, _0x23e64b) => {
        const _0x18a9e8 = _0xb28c99['id']["split"]('@')[0],
          _0x27194c = _0x3c09e3["LulhO"](_0xb28c99["admin"], _0x3c09e3["VPyus"]) ? '👑' : _0x3c09e3["aqhfd"](_0xb28c99["admin"], _0x3c09e3["JsWQZ"]) ? '⭐' : '👤';
        return _0x3c09e3["kZIgx"](_0x3c09e3["rWsCJ"](_0x3c09e3["TmzNI"](_0x3c09e3["TmzNI"](_0x3c09e3["tYEPw"]('', _0x27194c), '\x20'), _0x3c09e3["kZIgx"](_0x23e64b, 1)), _0x3c09e3["TbTIj"]), _0x18a9e8);
      })["join"]('\x0a'),
      _0x582ba9 = _0x3c09e3["rWsCJ"](_0x3c09e3["czRTS"](_0x3c09e3["TmzNI"](_0x3c09e3["BcISt"](_0x3c09e3["czRTS"](_0x3c09e3["tYEPw"](_0x3c09e3["XDtCA"](_0x3c09e3["czRTS"](_0x3c09e3["giTjx"](_0x3c09e3["rWsCJ"](_0x3c09e3["CeyKO"], _0x3c09e3["bNvfb"]), _0xfbcc1e["subject"]), '\x0a'), _0x3c09e3["cxliG"]), _0x166458["length"]), '\x0a'), _0x5008ea), '\x0a'), _0x3c09e3["QuAmP"]), '');
    await _0x557c56["sendMessage"](_0x1b441f, {
      'text': _0x582ba9,
      'mentions': _0x3bdd0b
    }, {
      'quoted': _0x5de3db
    });
  } catch (_0x47fdc3) {
    await _0x3c09e3["hpmQd"](_0x3bc4d1, _0x3c09e3["UOnSM"](_0x3c09e3["JZUop"], _0x47fdc3["message"]));
  }
};
