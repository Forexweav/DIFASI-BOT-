const {
  getStoredMessages
} = require("../lib/messageStore");
module["exports"] = async _0x134fb0 => {
  const _0x1cb82b = {
      'JtplE': function (_0x3e3bf6, _0x49b0c4) {
        return _0x3e3bf6 + _0x49b0c4;
      },
      'BTxkF': "\u274C This command can only be used in groups!",
      'QgxeF': function (_0x31dc2e, _0x5dfcbf) {
        return _0x31dc2e(_0x5dfcbf);
      },
      'CJUFw': function (_0x3a4974, _0x3b3012) {
        return _0x3a4974 + _0x3b3012;
      },
      'MEXBc': function (_0x5bbf12, _0x384579) {
        return _0x5bbf12 > _0x384579;
      },
      'EnrGp': "\u2705 *Everyone is active!* \uD83E\uDD73",
      'KZBTn': function (_0x53aabc, _0x2b597a) {
        return _0x53aabc + _0x2b597a;
      },
      'sfPdh': function (_0x1d118d, _0xe9d415) {
        return _0x1d118d + _0xe9d415;
      },
      'vslDm': function (_0x395d39, _0x531a3c) {
        return _0x395d39 + _0x531a3c;
      },
      'QVbbi': function (_0x2fb757, _0x351ece) {
        return _0x2fb757 + _0x351ece;
      },
      'djPQG': function (_0x208308, _0x27e848) {
        return _0x208308 + _0x27e848;
      },
      'HaMAc': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'UPIGO': "\u2503 \uD83D\uDE34 *INACTIVE MEMBERS*\n",
      'sCawP': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'OhNxF': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'PDjge': function (_0x30074b, _0x453d92) {
        return _0x30074b > _0x453d92;
      },
      'LummI': "\u274C Failed to fetch inactive members: "
    },
    {
      sock: _0x2772e7,
      msg: _0x18d04e,
      jid: _0x52bfeb,
      fromGroup: _0xc326a8,
      senderNum: _0x368d3a
    } = _0x134fb0;
  if (!_0xc326a8) return _0x2772e7["sendMessage"](_0x52bfeb, {
    'text': _0x1cb82b["BTxkF"]
  }, {
    'quoted': _0x18d04e
  });
  try {
    const _0x33f111 = await _0x2772e7["groupMetadata"](_0x52bfeb),
      _0x42637a = _0x33f111["participants"],
      _0x40567e = _0x1cb82b["QgxeF"](getStoredMessages, _0x52bfeb),
      _0x83294d = new Map();
    for (const _0x8809ec of _0x40567e) {
      const _0x13deda = _0x8809ec["sender"];
      if (!_0x13deda) continue;
      _0x83294d["set"](_0x13deda, _0x1cb82b["CJUFw"](_0x83294d["get"](_0x13deda) || 0, 1));
    }
    const _0x59b54e = _0x42637a["filter"](_0x5c4109 => !_0x83294d["has"](_0x5c4109['id']) || _0x83294d["get"](_0x5c4109['id']) === 0)["map"]((_0x59d929, _0x21148f) => {
        const _0x3e5288 = _0x59d929['id']["split"]('@')[0];
        return _0x1cb82b["JtplE"](_0x21148f, 1) + ". \uD83D\uDD39 @" + _0x3e5288;
      }),
      _0x4f4a0f = _0x1cb82b["MEXBc"](_0x59b54e["length"], 0) ? _0x59b54e["join"]('\x0a') : _0x1cb82b["EnrGp"],
      _0x3049dd = _0x1cb82b["JtplE"](_0x1cb82b["JtplE"](_0x1cb82b["CJUFw"](_0x1cb82b["KZBTn"](_0x1cb82b["sfPdh"](_0x1cb82b["vslDm"](_0x1cb82b["QVbbi"](_0x1cb82b["djPQG"](_0x1cb82b["vslDm"](_0x1cb82b["CJUFw"](_0x1cb82b["vslDm"](_0x1cb82b["HaMAc"], _0x1cb82b["UPIGO"]), _0x1cb82b["sCawP"]), _0x1cb82b["HaMAc"]), "\u2503 \uD83D\uDC65 *Total members:* " + _0x42637a["length"] + '\x0a'), "\u2503 \uD83D\uDCA4 *Inactive (0 msg):* " + _0x59b54e["length"] + '\x0a'), "\u2503 \uD83D\uDCC5 *Period:* Last 6 hours\n"), _0x1cb82b["sCawP"]), _0x1cb82b["HaMAc"]), _0x4f4a0f), '\x0a'), _0x1cb82b["OhNxF"]);
    await _0x2772e7["sendMessage"](_0x52bfeb, {
      'text': _0x3049dd,
      'mentions': _0x1cb82b["PDjge"](_0x59b54e["length"], 0) ? _0x59b54e["map"](_0x5ad8aa => {
        const _0xd0f021 = _0x5ad8aa["split"]('@')[1]?.["split"]('\x20')[0];
      }) : []
    }, {
      'quoted': _0x18d04e
    });
  } catch (_0x212b65) {
    await _0x2772e7["sendMessage"](_0x52bfeb, {
      'text': _0x1cb82b["QVbbi"](_0x1cb82b["LummI"], _0x212b65["message"])
    }, {
      'quoted': _0x18d04e
    });
  }
};
