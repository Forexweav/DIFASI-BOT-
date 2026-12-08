const {
  getStoredMessages
} = require("../lib/messageStore");
module["exports"] = async _0x4f9382 => {
  const _0x15cefe = {
      'gdvIW': "\u274C This command can only be used in groups!",
      'mrwzi': function (_0x3872a9, _0x2f71d5) {
        return _0x3872a9(_0x2f71d5);
      },
      'zZhdC': function (_0x255ab0, _0x2b81c8) {
        return _0x255ab0 + _0x2b81c8;
      },
      'HBjyi': function (_0x3c686c, _0x10e7e3) {
        return _0x3c686c + _0x10e7e3;
      },
      'UcpXY': function (_0x22d16e, _0x58819e) {
        return _0x22d16e + _0x58819e;
      },
      'MvhFj': function (_0x1a16dc, _0x58245f) {
        return _0x1a16dc + _0x58245f;
      },
      'gqpoO': function (_0x59fc14, _0x56b8ea) {
        return _0x59fc14 + _0x56b8ea;
      },
      'aIFZJ': function (_0x3023ee, _0x3827ff) {
        return _0x3023ee + _0x3827ff;
      },
      'LQEeG': function (_0x3d94c8, _0x5c4419) {
        return _0x3d94c8 + _0x5c4419;
      },
      'NYoXF': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'hwFQX': "\u2503 \uD83D\uDCCA *GROUP ACTIVITY RANKING*\n",
      'Bihsq': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'zefVh': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'RBXnz': function (_0x27e49e, _0x462fa7) {
        return _0x27e49e + _0x462fa7;
      },
      'EXiPh': "\u274C Failed to fetch activity: "
    },
    {
      sock: _0x35e39c,
      msg: _0x5e7f4f,
      jid: _0x1e5bc2,
      fromGroup: _0x2b420e,
      senderNum: _0x31e07c
    } = _0x4f9382;
  if (!_0x2b420e) return _0x35e39c["sendMessage"](_0x1e5bc2, {
    'text': _0x15cefe["gdvIW"]
  }, {
    'quoted': _0x5e7f4f
  });
  try {
    const _0x5141eb = await _0x35e39c["groupMetadata"](_0x1e5bc2),
      _0x236da5 = _0x5141eb["participants"],
      _0x3942dc = _0x15cefe["mrwzi"](getStoredMessages, _0x1e5bc2),
      _0x2dabde = new Map();
    for (const _0x3f8876 of _0x3942dc) {
      const _0x56e5a6 = _0x3f8876["sender"];
      if (!_0x56e5a6) continue;
      _0x2dabde["set"](_0x56e5a6, _0x15cefe["zZhdC"](_0x2dabde["get"](_0x56e5a6) || 0, 1));
    }
    const _0x5e2d72 = _0x236da5["map"](_0x42ed70 => {
      const _0xb0c9c5 = _0x42ed70['id']["split"]('@')[0],
        _0x1f54c3 = _0x2dabde["get"](_0x42ed70['id']) || 0;
      return {
        'jid': _0x42ed70['id'],
        'num': _0xb0c9c5,
        'count': _0x1f54c3
      };
    });
    _0x5e2d72["sort"]((_0x2a8cdf, _0x18aee4) => _0x18aee4["count"] - _0x2a8cdf["count"]);
    const _0xe0579d = _0x5e2d72["map"]((_0x3531ca, _0x504afe) => _0x504afe + 1 + ". \uD83D\uDD39 @" + _0x3531ca["num"] + " \u2014 " + _0x3531ca["count"] + " msg" + (_0x3531ca["count"] !== 1 ? 's' : ''))["join"]('\x0a'),
      _0x55126e = _0x3942dc["length"],
      _0x3f42f3 = _0x5e2d72["filter"](_0x32f97b => _0x32f97b["count"] > 0)["length"],
      _0x264f7f = Math["max"](..._0x5e2d72["map"](_0x4304ba => _0x4304ba["num"]["length"])),
      _0x51e792 = _0x15cefe["HBjyi"](_0x15cefe["UcpXY"](_0x15cefe["MvhFj"](_0x15cefe["UcpXY"](_0x15cefe["gqpoO"](_0x15cefe["gqpoO"](_0x15cefe["zZhdC"](_0x15cefe["UcpXY"](_0x15cefe["gqpoO"](_0x15cefe["aIFZJ"](_0x15cefe["zZhdC"](_0x15cefe["LQEeG"](_0x15cefe["NYoXF"], _0x15cefe["hwFQX"]), _0x15cefe["Bihsq"]), _0x15cefe["NYoXF"]), "\u2503 \uD83D\uDC65 *Members:* " + _0x236da5["length"] + '\x0a'), "\u2503 \uD83D\uDCAC *Total messages:* " + _0x55126e + '\x0a'), "\u2503 \uD83D\uDDE3\uFE0F  *Active users:* " + _0x3f42f3 + '\x0a'), "\u2503 \uD83D\uDCC5 *Period:* Last 6 hours\n"), _0x15cefe["Bihsq"]), _0x15cefe["NYoXF"]), _0xe0579d), '\x0a'), _0x15cefe["zefVh"]);
    await _0x35e39c["sendMessage"](_0x1e5bc2, {
      'text': _0x51e792,
      'mentions': _0x5e2d72["map"](_0x3219b6 => _0x3219b6["jid"])
    }, {
      'quoted': _0x5e7f4f
    });
  } catch (_0x180b07) {
    await _0x35e39c["sendMessage"](_0x1e5bc2, {
      'text': _0x15cefe["RBXnz"](_0x15cefe["EXiPh"], _0x180b07["message"])
    }, {
      'quoted': _0x5e7f4f
    });
  }
};
