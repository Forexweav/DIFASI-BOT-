const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x368842 => {
  const _0x5f5569 = {
      'vIRhe': "\u274C This command can only be used in groups!",
      'gWmRu': function (_0x52ce43, _0x131b0a) {
        return _0x52ce43 + _0x131b0a;
      },
      'LBtxl': ". \uD83D\uDD39 @",
      'jSruC': function (_0x3fd564, _0x127c0a) {
        return _0x3fd564 || _0x127c0a;
      },
      'lGZwT': function (_0x6f9988, _0x488e7e) {
        return _0x6f9988 + _0x488e7e;
      },
      'OHpHO': function (_0x28baed, _0x3ab867) {
        return _0x28baed + _0x3ab867;
      },
      'KlmXv': function (_0x10fa17, _0x3ee94a) {
        return _0x10fa17 + _0x3ee94a;
      },
      'aJGIL': function (_0x19ac36, _0x113da3) {
        return _0x19ac36 + _0x113da3;
      },
      'TzrYA': function (_0x162fac, _0xaf33c) {
        return _0x162fac + _0xaf33c;
      },
      'qUcuK': function (_0x44fc2d, _0x1e3fe6) {
        return _0x44fc2d + _0x1e3fe6;
      },
      'rcSXE': function (_0x1b40f8, _0x57802f) {
        return _0x1b40f8 + _0x57802f;
      },
      'SwgOK': function (_0x32bbd6, _0x11e394) {
        return _0x32bbd6 + _0x11e394;
      },
      'xRNWb': function (_0x49b838, _0x3af321) {
        return _0x49b838 + _0x3af321;
      },
      'KMjzO': function (_0x242b78, _0x4ca431) {
        return _0x242b78 + _0x4ca431;
      },
      'YfFOT': function (_0x416c0f, _0x9f0e1) {
        return _0x416c0f + _0x9f0e1;
      },
      'Yrjkl': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'DewfG': "\u2503 \uD83D\uDCE2 *ATTENTION EVERYONE*\n",
      'AHitf': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'RDQuF': "\u2503 \uD83E\uDDD1\u200D\uD83D\uDCBB *Tagged By:* @",
      'uOThS': "\u2503 \uD83D\uDCAC *MESSAGE:* ",
      'SFuwh': function (_0xdc1433, _0x4ddc55) {
        return _0xdc1433 || _0x4ddc55;
      },
      'AyrJt': "No Message Provided",
      'UjMwe': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'wlpOT': function (_0x212149, _0x426384) {
        return _0x212149 + _0x426384;
      },
      'aUjPa': "\u274C Failed to tag all: "
    },
    {
      sock: _0x3b5f2d,
      msg: _0x5f5cc2,
      jid: _0xc34afb,
      fromGroup: _0x2ee040,
      sender: _0x13a0ba,
      senderNum: _0xde5f4,
      args: _0x28c487,
      quoted: _0x3e62e5,
      isSudo: _0xd80fe0
    } = _0x368842;
  if (!_0x2ee040) return async function () {
    await _0x3b5f2d["sendMessage"](_0xc34afb, {
      'text': _0x5f5569["vIRhe"]
    }, {
      'quoted': _0x5f5cc2
    });
  }();
  try {
    const _0x26397f = await _0x3b5f2d["groupMetadata"](_0xc34afb),
      _0x53b89e = _0x26397f["participants"],
      _0xa6d87c = _0x53b89e["map"](_0x1b52a1 => _0x1b52a1['id']);
    let _0x3254c5 = null;
    const _0x4cbf72 = _0x28c487["join"]('\x20')["trim"]();
    if (_0x4cbf72) _0x3254c5 = _0x4cbf72;else {
      if (_0x3e62e5?.["message"]) {
        const _0x5c7f73 = _0x3e62e5["message"],
          _0x364432 = _0x5c7f73["conversation"] || _0x5c7f73["extendedTextMessage"]?.["text"] || null;
        if (_0x364432) _0x3254c5 = _0x364432;else {
          const _0x1ac05f = _0x5c7f73["imageMessage"]?.["caption"] || _0x5c7f73["videoMessage"]?.["caption"] || _0x5c7f73["documentMessage"]?.["caption"] || null;
          _0x3254c5 = _0x5f5569["jSruC"](_0x1ac05f, null);
        }
      }
    }
    const _0x36770a = _0x53b89e["map"]((_0x59c635, _0x23046d) => {
        const _0x4b93f8 = _0x59c635['id']["split"]('@')[0];
        return _0x5f5569["gWmRu"](_0x5f5569["gWmRu"](_0x5f5569["gWmRu"](_0x23046d, 1), _0x5f5569["LBtxl"]), _0x4b93f8);
      })["join"]('\x0a'),
      _0x13df2f = _0x5f5569["lGZwT"](_0x5f5569["OHpHO"](_0x5f5569["OHpHO"](_0x5f5569["gWmRu"](_0x5f5569["gWmRu"](_0x5f5569["KlmXv"](_0x5f5569["gWmRu"](_0x5f5569["aJGIL"](_0x5f5569["TzrYA"](_0x5f5569["qUcuK"](_0x5f5569["rcSXE"](_0x5f5569["SwgOK"](_0x5f5569["OHpHO"](_0x5f5569["xRNWb"](_0x5f5569["KMjzO"](_0x5f5569["YfFOT"](_0x5f5569["Yrjkl"], _0x5f5569["DewfG"]), _0x5f5569["AHitf"]), _0x5f5569["Yrjkl"]), _0x5f5569["RDQuF"]), _0xde5f4), '\x0a'), _0x5f5569["AHitf"]), _0x5f5569["Yrjkl"]), _0x5f5569["uOThS"]), _0x5f5569["SFuwh"](_0x3254c5, _0x5f5569["AyrJt"])), '\x0a'), _0x5f5569["AHitf"]), _0x5f5569["Yrjkl"]), _0x36770a), '\x0a'), _0x5f5569["UjMwe"]);
    await _0x3b5f2d["sendMessage"](_0xc34afb, {
      'text': _0x13df2f,
      'mentions': _0xa6d87c
    }, {
      'quoted': _0x5f5cc2
    });
  } catch (_0x9c62a) {
    await _0x3b5f2d["sendMessage"](_0xc34afb, {
      'text': _0x5f5569["wlpOT"](_0x5f5569["aUjPa"], _0x9c62a["message"])
    }, {
      'quoted': _0x5f5cc2
    });
  }
};
