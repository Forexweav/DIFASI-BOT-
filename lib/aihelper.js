const axios = require("axios"),
  AI_APIS = [_0x25746d => "https://mistral.stacktoy.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x25746d), _0xa6ad0 => "https://llama.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0xa6ad0), _0x4a3774 => "https://mistral.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x4a3774)],
  askAI = async _0x53dd0c => {
    const _0x402d33 = {
      'ZUlCn': function (_0x1c70db, _0x22f365) {
        return _0x1c70db(_0x22f365);
      },
      'jbzjQ': function (_0x49e560, _0x43e8fa) {
        return _0x49e560 === _0x43e8fa;
      },
      'aeyFd': "string",
      'CEIFy': "All AI APIs failed"
    };
    for (const _0x5c3e63 of AI_APIS) {
      try {
        const {
            data: _0x31ae44
          } = await axios["get"](_0x402d33["ZUlCn"](_0x5c3e63, _0x53dd0c), {
            'timeout': 0x3a98
          }),
          _0x2a58d6 = _0x31ae44?.["data"]?.["response"];
        if (_0x2a58d6 && _0x402d33["jbzjQ"](typeof _0x2a58d6, _0x402d33["aeyFd"]) && _0x2a58d6["trim"]()) return _0x2a58d6["trim"]();
      } catch (_0x25411a) {
        continue;
      }
    }
    throw new Error(_0x402d33["CEIFy"]);
  };
module["exports"] = async (_0x2fcc39, {
  emoji: _0xacc686,
  name: _0x5c6260,
  color: _0x372091
}) => {
  const _0x5d0c01 = {
      'weuzf': function (_0x24a526, _0x47a854) {
        return _0x24a526(_0x47a854);
      },
      'grPyv': function (_0x213b92, _0x38a6cc) {
        return _0x213b92 + _0x38a6cc;
      },
      'LhuWG': function (_0x5d63e1, _0x287629) {
        return _0x5d63e1 + _0x287629;
      },
      'qMCEJ': function (_0xd57468, _0x4e28d5) {
        return _0xd57468 + _0x4e28d5;
      },
      'XyyGB': function (_0x324a9c, _0x3a1582) {
        return _0x324a9c + _0x3a1582;
      },
      'osGmj': function (_0x11efb0, _0x49330c) {
        return _0x11efb0 + _0x49330c;
      },
      'opnGx': function (_0x160593, _0x52fc57) {
        return _0x160593 + _0x52fc57;
      },
      'hBWdH': function (_0x502cb1, _0x4a7a91) {
        return _0x502cb1 + _0x4a7a91;
      },
      'LFWtZ': function (_0x4fdb47, _0x22fb55) {
        return _0x4fdb47 + _0x22fb55;
      },
      'PhgHU': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'wgkME': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'ZVpnR': "\u2503 _Usage: .",
      'HyHzH': " <your question>_\n",
      'mSEkJ': "\u2503 _Example: .",
      'uKCbH': " explain quantum physics_\n",
      'aCabL': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'vBAny': function (_0xf3f32a, _0x60226e) {
        return _0xf3f32a(_0x60226e);
      },
      'UnpQy': "*_Thinking \uD83E\uDDE0_*",
      'eirjS': function (_0x3b2954, _0x5bcb47) {
        return _0x3b2954(_0x5bcb47);
      },
      'EZaIK': function (_0x39d6bf, _0x59d781) {
        return _0x39d6bf(_0x59d781);
      },
      'hhjZN': "\u274C Failed to get AI response. Please try again later.",
      'hbzfb': function (_0x59e407, _0x4199f7) {
        return _0x59e407 + _0x4199f7;
      },
      'iiuPZ': function (_0x2d1063, _0x27435f) {
        return _0x2d1063 + _0x27435f;
      },
      'WTwmr': function (_0x2156e8, _0x33fa1c) {
        return _0x2156e8 + _0x33fa1c;
      },
      'kLTBK': function (_0x51aac4, _0xab9f5e) {
        return _0x51aac4 + _0xab9f5e;
      },
      'oIYax': function (_0x97120d, _0x47681d) {
        return _0x97120d + _0x47681d;
      },
      'btLZx': "\u2503 \u2753 *Query:* ",
      'frnHI': "\n\u2503 "
    },
    {
      sock: _0x562dbe,
      msg: _0x43740e,
      jid: _0xd75431,
      args: _0x52b800,
      reply: _0x1036f3
    } = _0x2fcc39,
    _0x5aaf4e = _0x52b800["join"]('\x20')["trim"]();
  if (!_0x5aaf4e) return _0x5d0c01["weuzf"](_0x1036f3, _0x5d0c01["grPyv"](_0x5d0c01["LhuWG"](_0x5d0c01["qMCEJ"](_0x5d0c01["XyyGB"](_0x5d0c01["osGmj"](_0x5d0c01["qMCEJ"](_0x5d0c01["osGmj"](_0x5d0c01["opnGx"](_0x5d0c01["grPyv"](_0x5d0c01["qMCEJ"](_0x5d0c01["hBWdH"](_0x5d0c01["opnGx"](_0x5d0c01["hBWdH"](_0x5d0c01["LFWtZ"](_0x5d0c01["PhgHU"], '┃\x20'), _0xacc686), '\x20*'), _0x5c6260), '*\x0a'), _0x5d0c01["wgkME"]), _0x5d0c01["PhgHU"]), _0x5d0c01["ZVpnR"]), _0x2fcc39["command"]), _0x5d0c01["HyHzH"]), _0x5d0c01["mSEkJ"]), _0x2fcc39["command"]), _0x5d0c01["uKCbH"]), _0x5d0c01["aCabL"]));
  await _0x5d0c01["vBAny"](_0x1036f3, _0x5d0c01["UnpQy"]);
  let _0x3e9578;
  try {
    _0x3e9578 = await _0x5d0c01["eirjS"](askAI, _0x5aaf4e);
  } catch (_0x40a3dd) {
    return _0x5d0c01["EZaIK"](_0x1036f3, _0x5d0c01["hhjZN"]);
  }
  await _0x5d0c01["weuzf"](_0x1036f3, _0x5d0c01["LhuWG"](_0x5d0c01["hbzfb"](_0x5d0c01["hBWdH"](_0x5d0c01["qMCEJ"](_0x5d0c01["XyyGB"](_0x5d0c01["iiuPZ"](_0x5d0c01["XyyGB"](_0x5d0c01["hbzfb"](_0x5d0c01["WTwmr"](_0x5d0c01["kLTBK"](_0x5d0c01["hBWdH"](_0x5d0c01["opnGx"](_0x5d0c01["oIYax"](_0x5d0c01["opnGx"](_0x5d0c01["opnGx"](_0x5d0c01["PhgHU"], '┃\x20'), _0xacc686), '\x20*'), _0x5c6260), '*\x0a'), _0x5d0c01["wgkME"]), _0x5d0c01["PhgHU"]), _0x5d0c01["btLZx"]), _0x5aaf4e), '\x0a'), '┃\x0a'), '┃\x20'), _0x3e9578["split"]('\x0a')["join"](_0x5d0c01["frnHI"])), '\x0a'), _0x5d0c01["aCabL"]));
};
