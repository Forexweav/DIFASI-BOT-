module["exports"] = async _0x118ced => {
  const _0x4b0e57 = {
      'CMAWT': function (_0x255395, _0x1bfd60) {
        return _0x255395(_0x1bfd60);
      },
      'idIFb': "\u274C *Access Denied:* Only Sudo/Owner.",
      'bgwzF': function (_0x5e20e1, _0x75c09c) {
        return _0x5e20e1(_0x75c09c);
      },
      'cdMrn': function (_0x7b0661, _0x453ef8) {
        return _0x7b0661 + _0x453ef8;
      },
      'fxyUC': function (_0x31f4ec, _0x37e66d) {
        return _0x31f4ec + _0x37e66d;
      },
      'yBRPh': function (_0x59ae2e, _0x3d83b3) {
        return _0x59ae2e + _0x3d83b3;
      },
      'qPzKG': function (_0xa1cb58, _0x644665) {
        return _0xa1cb58 + _0x644665;
      },
      'dVNio': function (_0x31f3f1, _0x509377) {
        return _0x31f3f1 || _0x509377;
      },
      'LAgBe': "Hello @all",
      'CmwTV': "@all",
      'vZrnM': function (_0x4442b2, _0x44c359) {
        return _0x4442b2(_0x44c359);
      },
      'kgHWt': function (_0x53fd7b, _0x5b3fdc) {
        return _0x53fd7b(_0x5b3fdc);
      },
      'MWagr': "\u274C Failed: "
    },
    {
      sock: _0x5258ba,
      jid: _0x316e34,
      isSudo: _0x339369,
      args: _0x1585b0,
      fromGroup: _0x2dc437,
      prefix: _0x51bb71,
      command: _0x57ae3,
      reply: _0x382186
    } = _0x118ced;
  if (!_0x339369) return _0x4b0e57["CMAWT"](_0x382186, _0x4b0e57["idIFb"]);
  let _0x5cafff = null,
    _0x37cffe = _0x1585b0["join"]('\x20')["trim"]();
  if (_0x2dc437) _0x5cafff = _0x316e34;else {
    const _0x58ad23 = _0x37cffe["match"](/\d+@g\.us/);
    _0x58ad23 && (_0x5cafff = _0x58ad23[0], _0x37cffe = _0x37cffe["replace"](_0x5cafff, '')["trim"]());
    if (!_0x5cafff) return _0x4b0e57["bgwzF"](_0x382186, _0x4b0e57["cdMrn"](_0x4b0e57["cdMrn"](_0x4b0e57["fxyUC"](_0x4b0e57["yBRPh"](_0x4b0e57["qPzKG"](_0x4b0e57["cdMrn"]("\uD83D\uDCE2 *ALL TAG*\n\n", "*In Group:*\n"), '*' + _0x51bb71 + _0x57ae3 + " [message]*\n"), "Ex: " + _0x51bb71 + _0x57ae3 + " Hello guys\n\n"), "*In DM:*\n"), '*' + _0x51bb71 + _0x57ae3 + " <groupJid> [message]*\n"), "Ex: " + _0x51bb71 + _0x57ae3 + " ******@g.us Hello guys"));
  }
  let _0xe05888 = _0x4b0e57["dVNio"](_0x37cffe, _0x4b0e57["LAgBe"]);
  !_0xe05888["toLowerCase"]()["includes"](_0x4b0e57["CmwTV"]) && (_0xe05888 = _0xe05888 + "\n\n@all");
  try {
    await _0x5258ba["sendMessage"](_0x5cafff, {
      'text': _0xe05888,
      'contextInfo': {
        'nonJidMentions': 0x1
      }
    }), !_0x2dc437 && (await _0x4b0e57["vZrnM"](_0x382186, "\u2705 All sent to " + _0x5cafff));
  } catch (_0x4aaefa) {
    await _0x4b0e57["kgHWt"](_0x382186, _0x4b0e57["qPzKG"](_0x4b0e57["MWagr"], _0x4aaefa["message"]));
  }
}, module["exports"]["command"] = ["all"];
