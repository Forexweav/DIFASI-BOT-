module["exports"] = async _0x5aa954 => {
  const _0x415dd2 = {
      'LgqJB': function (_0x20d2a0, _0x4e1177) {
        return _0x20d2a0(_0x4e1177);
      },
      'ujfqK': "\u274C This command can only be used in groups!",
      'KicKX': function (_0x4a7fb2, _0x2bf5bd) {
        return _0x4a7fb2 + _0x2bf5bd;
      },
      'WOuPL': function (_0x19f5fc, _0x192559) {
        return _0x19f5fc < _0x192559;
      },
      'HkdHy': function (_0xcc1ca2, _0x2dbe91) {
        return _0xcc1ca2(_0x2dbe91);
      },
      'QMhBP': function (_0x13b5b3, _0x4f765) {
        return _0x13b5b3(_0x4f765);
      },
      'QPncc': "\u274C Provide at least *2 options* for the poll!",
      'ScEIJ': function (_0x4abc1b, _0x180deb) {
        return _0x4abc1b > _0x180deb;
      },
      'uPNYc': function (_0x94b916, _0x370ae6) {
        return _0x94b916(_0x370ae6);
      },
      'GdhSu': "\u274C Maximum *12 options* allowed!",
      'OZEeZ': function (_0x366d3c, _0x34f424) {
        return _0x366d3c(_0x34f424);
      }
    },
    {
      reply: _0x5948b7,
      sock: _0x312b11,
      jid: _0x4fcf88,
      fromGroup: _0x43ab0d,
      args: _0xb95c8d,
      body: _0x39af1e,
      prefix: _0x3369c1
    } = _0x5aa954;
  if (!_0x43ab0d) return _0x415dd2["LgqJB"](_0x5948b7, _0x415dd2["ujfqK"]);
  const _0x4e5f97 = _0x39af1e["slice"](_0x415dd2["KicKX"](_0x3369c1["length"], 5))["trim"](),
    _0x5c2ec1 = _0x4e5f97["split"]('|')["map"](_0x3ae0a9 => _0x3ae0a9["trim"]())["filter"](Boolean);
  if (_0x415dd2["WOuPL"](_0x5c2ec1["length"], 3)) return _0x415dd2["HkdHy"](_0x5948b7, "\u274C Usage: *.poll Question | Option1 | Option2 | ...*\n_Example: .poll Best fruit? | Mango | Apple | Banana_");
  const _0x2e24d7 = _0x5c2ec1[0],
    _0x152cdb = _0x5c2ec1["slice"](1);
  if (_0x415dd2["WOuPL"](_0x152cdb["length"], 2)) return _0x415dd2["QMhBP"](_0x5948b7, _0x415dd2["QPncc"]);
  if (_0x415dd2["ScEIJ"](_0x152cdb["length"], 12)) return _0x415dd2["uPNYc"](_0x5948b7, _0x415dd2["GdhSu"]);
  try {
    await _0x312b11["sendMessage"](_0x4fcf88, {
      'poll': {
        'name': _0x2e24d7,
        'values': _0x152cdb,
        'selectableCount': 0x1
      }
    });
  } catch (_0x38d6f2) {
    await _0x415dd2["OZEeZ"](_0x5948b7, "\u274C Failed to create poll: " + _0x38d6f2["message"]);
  }
};
