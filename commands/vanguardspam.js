const {
  isSudo
} = require("../lib/utils");
module["exports"] = async _0x560f45 => {
  const _0x727f9 = {
      'opchY': function (_0x57ae90, _0x399e73) {
        return _0x57ae90(_0x399e73);
      },
      'kPzga': "\u274C Only owner/sudo can use this command!",
      'nzNZp': function (_0x27e0b8, _0x296476) {
        return _0x27e0b8(_0x296476);
      },
      'xUqNX': function (_0x9f2878, _0x48f5b8) {
        return _0x9f2878 + _0x48f5b8;
      },
      'AzyJS': function (_0x2c8de7, _0x43770b) {
        return _0x2c8de7 + _0x43770b;
      },
      'EkHzT': "Usage:\n",
      'sArBa': ".vanguardspam <group_link> <message>          \u2192 spam 1 message 100 times\n",
      'XFEiT': ".vanguardspam <group_link> | msg1 | msg2 | ...   \u2192 send up to 100 different messages",
      'ORzjn': "chat.whatsapp.com/",
      'phfQE': function (_0x4a34e8, _0x2a37a5) {
        return _0x4a34e8 < _0x2a37a5;
      },
      'BsxTR': "\u274C Invalid group link! Use full chat.whatsapp.com/... link",
      'ROMwf': "bad-request",
      'TgsiN': "already",
      'mGmBi': "\u2139\uFE0F Already in group \u2014 continuing with spam",
      'tgnGY': "\u274C Cannot access group. Link may be invalid/expired.",
      'BVFAB': function (_0x5f08c3, _0x2ffcb1) {
        return _0x5f08c3 + _0x2ffcb1;
      },
      'MggOx': "\u274C Join failed: ",
      'UnZTA': function (_0x5e30f9, _0x39adc2) {
        return _0x5e30f9 === _0x39adc2;
      },
      'WPZIn': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 SPAM \uD83D\uDD25",
      'NXVtr': function (_0x51ed02, _0x509b67) {
        return _0x51ed02 * _0x509b67;
      },
      'sBOvw': function (_0x16cd13, _0x2209ee) {
        return _0x16cd13 % _0x2209ee;
      },
      'EnaMK': function (_0x38cede, _0x57fbb5) {
        return _0x38cede(_0x57fbb5);
      },
      'IOoYc': function (_0xdca058, _0x12c860) {
        return _0xdca058 + _0x12c860;
      },
      'xqvpB': function (_0x5c474, _0x580526) {
        return _0x5c474 + _0x580526;
      }
    },
    {
      sock: _0x531f36,
      reply: _0xf4a990,
      args: _0xa4f7c8
    } = _0x560f45;
  if (!_0x560f45["isSudo"]) return _0x727f9["opchY"](_0xf4a990, _0x727f9["kPzga"]);
  const _0x281abc = _0xa4f7c8[0];
  if (!_0x281abc) return _0x727f9["nzNZp"](_0xf4a990, _0x727f9["xUqNX"](_0x727f9["AzyJS"](_0x727f9["EkHzT"], _0x727f9["sArBa"]), _0x727f9["XFEiT"]));
  const _0x3997c9 = _0x281abc["split"](_0x727f9["ORzjn"])[1]?.["trim"]();
  if (!_0x3997c9 || _0x727f9["phfQE"](_0x3997c9["length"], 20)) return _0x727f9["nzNZp"](_0xf4a990, _0x727f9["BsxTR"]);
  let _0x3b59b5;
  try {
    _0x3b59b5 = await _0x531f36["groupAcceptInvite"](_0x3997c9);
  } catch (_0x17dc9f) {
    if (_0x17dc9f["message"]["includes"](_0x727f9["ROMwf"]) || _0x17dc9f["message"]["includes"](_0x727f9["TgsiN"])) try {
      const _0x183a03 = await _0x531f36["groupGetInviteInfo"](_0x3997c9);
      _0x3b59b5 = _0x183a03['id'], _0x727f9["nzNZp"](_0xf4a990, _0x727f9["mGmBi"]);
    } catch {
      return _0x727f9["opchY"](_0xf4a990, _0x727f9["tgnGY"]);
    } else return _0x727f9["opchY"](_0xf4a990, _0x727f9["BVFAB"](_0x727f9["MggOx"], _0x17dc9f["message"]));
  }
  const _0x5c192f = _0xa4f7c8["slice"](1)["join"]('\x20');
  let _0x718764 = _0x5c192f["split"]('|')["map"](_0x1e72f0 => _0x1e72f0["trim"]())["filter"](_0x40da90 => _0x40da90["length"] > 0);
  _0x727f9["UnZTA"](_0x718764["length"], 0) && _0xa4f7c8[1] && (_0x718764 = [_0xa4f7c8["slice"](1)["join"]('\x20')]);
  _0x727f9["UnZTA"](_0x718764["length"], 0) && (_0x718764 = [_0x727f9["WPZIn"]]);
  const _0x8f98b4 = Math["min"](_0x727f9["NXVtr"](_0x718764["length"], 100), 100);
  let _0x187eb4 = 0;
  _0x727f9["opchY"](_0xf4a990, "\uD83D\uDE80 Starting spam to group...\nSending up to 100 messages...");
  for (let _0x4a1e3b = 0; _0x727f9["phfQE"](_0x4a1e3b, 100); _0x4a1e3b++) {
    const _0x5716bf = _0x718764[_0x727f9["sBOvw"](_0x4a1e3b, _0x718764["length"])];
    try {
      await _0x531f36["sendMessage"](_0x3b59b5, {
        'text': _0x5716bf
      }), _0x187eb4++, await new Promise(_0x124509 => setTimeout(_0x124509, 700 + Math["random"]() * 600));
    } catch (_0x19831e) {
      break;
    }
  }
  return _0x727f9["EnaMK"](_0xf4a990, _0x727f9["IOoYc"](_0x727f9["xqvpB"]("\u2705 Vanguard Spam Complete!\n", "\uD83D\uDCE8 Messages sent: 0/100\n"), "\uD83D\uDD25 Group: " + _0x3b59b5["split"]('@')[0]));
};
