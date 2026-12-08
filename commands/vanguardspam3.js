const {
  isSudo
} = require("../lib/utils");
module["exports"] = async _0x39e28d => {
  const _0x54cd94 = {
      'jxSuc': function (_0x2bb3b0, _0x10834f) {
        return _0x2bb3b0(_0x10834f);
      },
      'kiSRP': "\u274C Only owner/sudo can use this command!",
      'UVLPh': function (_0x41dcd7, _0x13ca1e) {
        return _0x41dcd7 + _0x13ca1e;
      },
      'pvqRd': function (_0x2aa6e4, _0x1cf808) {
        return _0x2aa6e4 + _0x1cf808;
      },
      'uqAuP': "Usage:\n",
      'gDRWd': ".vanguardspam3 <group_link> <count> <message>\n\n",
      'kbZgC': "Examples:\n",
      'JjILH': ".vanguardspam3 https://chat.whatsapp.com/ABC123 50 VANGUARD \uD83D\uDD25\n",
      'hssof': ".vanguardspam3 https://chat.whatsapp.com/ABC123 100 Test spam",
      'qZpRJ': "chat.whatsapp.com/",
      'LVYMj': function (_0x62703c, _0x21c9c3) {
        return _0x62703c < _0x21c9c3;
      },
      'kVlaK': "\u274C Invalid group link! Use full chat.whatsapp.com/... link",
      'Lodvm': function (_0x134a7c, _0xca3f5a) {
        return _0x134a7c(_0xca3f5a);
      },
      'NLZUN': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 SPAM \uD83D\uDD25",
      'vyraU': "bad-request",
      'JuiYt': "already",
      'qVrSl': function (_0x3f69c3, _0x10154c) {
        return _0x3f69c3(_0x10154c);
      },
      'fgJdP': "\u2139\uFE0F Already member \u2014 skipping join step",
      'cDHsw': function (_0x3c744b, _0x5bcc19) {
        return _0x3c744b(_0x5bcc19);
      },
      'IYiES': "\u274C Cannot access group. Link expired or invalid.",
      'tTaJC': function (_0x2ef5d6, _0x10dc6d) {
        return _0x2ef5d6(_0x10dc6d);
      },
      'bYALW': function (_0x5056ee, _0x22835f) {
        return _0x5056ee + _0x22835f;
      },
      'BMbKa': function (_0x4ad904, _0x324725) {
        return _0x4ad904(_0x324725);
      },
      'jgxEB': "\u274C Failed: ",
      'ZAlTT': "Unknown error"
    },
    {
      sock: _0x51f8f8,
      reply: _0xeac601,
      args: _0x5d76af
    } = _0x39e28d;
  if (!_0x39e28d["isSudo"]) return _0x54cd94["jxSuc"](_0xeac601, _0x54cd94["kiSRP"]);
  const _0x1d5953 = _0x5d76af[0];
  if (!_0x1d5953) return _0x54cd94["jxSuc"](_0xeac601, _0x54cd94["UVLPh"](_0x54cd94["UVLPh"](_0x54cd94["pvqRd"](_0x54cd94["UVLPh"](_0x54cd94["uqAuP"], _0x54cd94["gDRWd"]), _0x54cd94["kbZgC"]), _0x54cd94["JjILH"]), _0x54cd94["hssof"]));
  const _0xf8aa71 = _0x1d5953["split"](_0x54cd94["qZpRJ"])[1]?.["trim"]();
  if (!_0xf8aa71 || _0x54cd94["LVYMj"](_0xf8aa71["length"], 20)) return _0x54cd94["jxSuc"](_0xeac601, _0x54cd94["kVlaK"]);
  let _0x3449de = _0x54cd94["Lodvm"](parseInt, _0x5d76af[1]) || 100;
  _0x3449de = Math["min"](Math["max"](_0x3449de, 1), 199);
  let _0x135d59 = _0x5d76af["slice"](2)["join"]('\x20') || _0x54cd94["NLZUN"];
  try {
    let _0x58c3d1;
    try {
      _0x58c3d1 = await _0x51f8f8["groupAcceptInvite"](_0xf8aa71);
    } catch (_0x1e5d1f) {
      if (_0x1e5d1f["message"]["includes"](_0x54cd94["vyraU"]) || _0x1e5d1f["message"]["includes"](_0x54cd94["JuiYt"])) try {
        const _0x4477ed = await _0x51f8f8["groupGetInviteInfo"](_0xf8aa71);
        _0x58c3d1 = _0x4477ed['id'], _0x54cd94["qVrSl"](_0xeac601, _0x54cd94["fgJdP"]);
      } catch {
        return _0x54cd94["cDHsw"](_0xeac601, _0x54cd94["IYiES"]);
      } else throw _0x1e5d1f;
    }
    _0x54cd94["cDHsw"](_0xeac601, "\uD83D\uDE80 Starting spam \u2192 " + _0x3449de + " messages...");
    let _0xa0021b = 0;
    for (let _0x4022ce = 0; _0x54cd94["LVYMj"](_0x4022ce, _0x3449de); _0x4022ce++) {
      try {
        await _0x51f8f8["sendMessage"](_0x58c3d1, {
          'text': _0x135d59
        }), _0xa0021b++, await new Promise(_0x3f5bb0 => setTimeout(_0x3f5bb0, 180 + Math["random"]() * 120));
      } catch (_0x2c32ab) {
        break;
      }
    }
    return _0x54cd94["tTaJC"](_0xeac601, _0x54cd94["bYALW"](_0x54cd94["UVLPh"]("\u2705 Done!\n", "Sent: 0/" + _0x3449de + " messages\n"), "Group: " + _0x58c3d1["split"]('@')[0]));
  } catch (_0x140242) {
    return _0x54cd94["BMbKa"](_0xeac601, _0x54cd94["UVLPh"](_0x54cd94["jgxEB"], _0x140242["message"] || _0x54cd94["ZAlTT"]));
  }
};
