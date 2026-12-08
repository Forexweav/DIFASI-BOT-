module["exports"] = async _0xa2dd74 => {
  const _0x3fd13f = {
      'PVYlC': function (_0x410395, _0x942b27) {
        return _0x410395(_0x942b27);
      },
      'CPUJc': function (_0x570256, _0x2ef08e) {
        return _0x570256 < _0x2ef08e;
      },
      'gOkNx': function (_0xf22cb9, _0x242ff8) {
        return _0xf22cb9 > _0x242ff8;
      },
      'wjkjw': function (_0x8cc901, _0x5282aa) {
        return _0x8cc901(_0x5282aa);
      },
      'bXdbS': "\u274C Password length must be between *4* and *128*!\n_Example: .genpass 20_",
      'UlWkY': "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      'IZEKf': "abcdefghijklmnopqrstuvwxyz",
      'zWYfu': "YOUR_WHATSAPP_NUMBER",
      'wGTtm': "!@#$%^&*()_+-=[]{}|;:,.<>?",
      'XxCyB': function (_0x922b1, _0x51dc2b) {
        return _0x922b1 + _0x51dc2b;
      },
      'Tftvn': function (_0x23667c, _0xac0003) {
        return _0x23667c + _0xac0003;
      },
      'FtoTL': function (_0x5e7e9b, _0xe8a99c) {
        return _0x5e7e9b + _0xe8a99c;
      },
      'lXgDW': function (_0x1da2c4, _0x42750f) {
        return _0x1da2c4 * _0x42750f;
      },
      'nRQoq': function (_0x2c6c8c, _0x550453) {
        return _0x2c6c8c * _0x550453;
      },
      'dFyYX': function (_0x1e9e63, _0x2d3a90) {
        return _0x1e9e63 < _0x2d3a90;
      },
      'pagpF': function (_0xa0058f, _0x43cdec) {
        return _0xa0058f * _0x43cdec;
      },
      'sZEiz': "\uD83D\uDD34 Weak",
      'szxvp': function (_0x4973a9, _0x5938b6) {
        return _0x4973a9 < _0x5938b6;
      },
      'UGltP': "\uD83D\uDFE1 Medium",
      'Vnkyh': "\uD83D\uDFE2 Strong",
      'YdqlL': "\uD83D\uDD35 Very Strong",
      'xFbQP': function (_0x70a9f9, _0x12bc97) {
        return _0x70a9f9 + _0x12bc97;
      },
      'VEaIr': function (_0x2987e8, _0x37130b) {
        return _0x2987e8 + _0x37130b;
      },
      'nVTeA': function (_0xd40f87, _0x341343) {
        return _0xd40f87 + _0x341343;
      },
      'AvRbh': function (_0x212f71, _0x378836) {
        return _0x212f71 + _0x378836;
      },
      'KswWG': "\uD83D\uDD10 *PASSWORD GENERATOR*\n",
      'xDkrF': "\uD83D\uDCCF *Length:* ",
      'cgEPI': "\uD83D\uDCAA *Strength:* ",
      'kqmgw': "\u26A0\uFE0F _Save this password somewhere safe!_\n"
    },
    {
      reply: _0x57e69e,
      sock: _0x4fd72a,
      jid: _0x23d81d,
      msg: _0x10a0bf,
      args: _0x1ac9bc
    } = _0xa2dd74,
    _0x4999c8 = _0x3fd13f["PVYlC"](parseInt, _0x1ac9bc[0]) || 16;
  if (_0x3fd13f["CPUJc"](_0x4999c8, 4) || _0x3fd13f["gOkNx"](_0x4999c8, 128)) return _0x3fd13f["wjkjw"](_0x57e69e, _0x3fd13f["bXdbS"]);
  const _0x2ad75c = _0x3fd13f["UlWkY"],
    _0x5dc083 = _0x3fd13f["IZEKf"],
    _0xc8c80e = _0x3fd13f["zWYfu"],
    _0x37dc5a = _0x3fd13f["wGTtm"],
    _0x189232 = _0x3fd13f["XxCyB"](_0x3fd13f["XxCyB"](_0x3fd13f["Tftvn"](_0x2ad75c, _0x5dc083), _0xc8c80e), _0x37dc5a);
  let _0x5dccfe = _0x3fd13f["Tftvn"](_0x3fd13f["FtoTL"](_0x3fd13f["XxCyB"](_0x2ad75c[Math["floor"](_0x3fd13f["lXgDW"](Math["random"](), _0x2ad75c["length"]))], _0x5dc083[Math["floor"](_0x3fd13f["lXgDW"](Math["random"](), _0x5dc083["length"]))]), _0xc8c80e[Math["floor"](_0x3fd13f["nRQoq"](Math["random"](), _0xc8c80e["length"]))]), _0x37dc5a[Math["floor"](_0x3fd13f["nRQoq"](Math["random"](), _0x37dc5a["length"]))]);
  for (let _0x539250 = _0x5dccfe["length"]; _0x3fd13f["dFyYX"](_0x539250, _0x4999c8); _0x539250++) {
    _0x5dccfe += _0x189232[Math["floor"](_0x3fd13f["pagpF"](Math["random"](), _0x189232["length"]))];
  }
  _0x5dccfe = _0x5dccfe["split"]('')["sort"](() => Math["random"]() - 0.5)["join"]('');
  let _0x4a930d = '';
  if (_0x3fd13f["dFyYX"](_0x4999c8, 8)) _0x4a930d = _0x3fd13f["sZEiz"];else {
    if (_0x3fd13f["szxvp"](_0x4999c8, 12)) _0x4a930d = _0x3fd13f["UGltP"];else {
      if (_0x3fd13f["dFyYX"](_0x4999c8, 20)) _0x4a930d = _0x3fd13f["Vnkyh"];else _0x4a930d = _0x3fd13f["YdqlL"];
    }
  }
  await _0x4fd72a["sendMessage"](_0x23d81d, {
    'text': _0x3fd13f["Tftvn"](_0x3fd13f["xFbQP"](_0x3fd13f["Tftvn"](_0x3fd13f["xFbQP"](_0x3fd13f["VEaIr"](_0x3fd13f["nVTeA"](_0x3fd13f["VEaIr"](_0x3fd13f["AvRbh"](_0x3fd13f["KswWG"], _0x3fd13f["xDkrF"]), _0x4999c8), '\x0a'), _0x3fd13f["cgEPI"]), _0x4a930d), '\x0a'), _0x3fd13f["kqmgw"]), '')
  }, {
    'quoted': _0x10a0bf
  }), await _0x4fd72a["sendMessage"](_0x23d81d, {
    'text': _0x3fd13f["VEaIr"](_0x3fd13f["xFbQP"]('`', _0x5dccfe), '`')
  }, {
    'quoted': _0x10a0bf
  });
};
