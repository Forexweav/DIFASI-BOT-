const {
  isSudo
} = require("../lib/utils");
module["exports"] = async _0x1df35b => {
  const _0xa15f5d = {
      'HIcrl': function (_0x33cb77, _0x2b8d33) {
        return _0x33cb77(_0x2b8d33);
      },
      'sVqBG': "\u274C Only owner/sudo can use this command!",
      'OoVdp': function (_0x26fc06, _0x150e8a) {
        return _0x26fc06 === _0x150e8a;
      },
      'NbPNF': "close",
      'KcjMh': function (_0x4a5531, _0x548b2a) {
        return _0x4a5531 === _0x548b2a;
      },
      'xUNEn': "open",
      'cxGyg': function (_0x3390a9, _0x466dca) {
        return _0x3390a9(_0x466dca);
      },
      'MbWTl': function (_0x4865e1, _0x70a791) {
        return _0x4865e1 + _0x70a791;
      },
      'dBXEg': function (_0x4ce3f0, _0x182722) {
        return _0x4ce3f0 + _0x182722;
      },
      'ANLJP': function (_0x285b47, _0x421278) {
        return _0x285b47 + _0x421278;
      },
      'wCMFP': "Usage:\n",
      'JbDJe': ".vanguardsend <group_link>               \u2192 join + send 3 messages\n",
      'nrOpS': ".vanguardsend <group_link> | msg1 | msg2 | msg3\n",
      'dRTCQ': ".vanguardsend close <group_link>\n",
      'CiRNE': ".vanguardsend open <group_link>",
      'xLpYL': "chat.whatsapp.com/",
      'xopaD': function (_0xd4bb16, _0x2d1f93) {
        return _0xd4bb16(_0x2d1f93);
      },
      'fwWze': "\u274C Invalid group link!",
      'bSQMh': "announcement",
      'AeRLT': "not_announcement",
      'wHekS': "closed",
      'zqpQg': "opened",
      'uHIiH': function (_0x1d0682, _0x3986c6) {
        return _0x1d0682(_0x3986c6);
      },
      'NfQrN': function (_0x19da42, _0x1ef575) {
        return _0x19da42 === _0x1ef575;
      },
      'AXCqK': "\uD83D\uDD25 \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 has entered",
      'WJtbF': "\uD83D\uDC40 Am Watching ",
      'dEYhB': "\u26A1 Wassup yall ",
      'XWrVG': function (_0x3ef48e, _0x2dd7dd) {
        return _0x3ef48e < _0x2dd7dd;
      },
      'WcNMb': function (_0x1037c3, _0x56898f) {
        return _0x1037c3 - _0x56898f;
      },
      'wLaGJ': function (_0x258396, _0x221cb9) {
        return _0x258396(_0x221cb9);
      },
      'UgEbC': function (_0x543b44, _0x3c138a) {
        return _0x543b44 + _0x3c138a;
      },
      'ipRRu': "\u274C Failed: "
    },
    {
      sock: _0x124ebc,
      reply: _0x1d3cf3,
      args: _0x3bd908
    } = _0x1df35b;
  if (!_0x1df35b["isSudo"]) return _0xa15f5d["HIcrl"](_0x1d3cf3, _0xa15f5d["sVqBG"]);
  const _0x51e9c1 = _0x3bd908[0]?.["toLowerCase"](),
    _0x489a26 = _0xa15f5d["OoVdp"](_0x51e9c1, _0xa15f5d["NbPNF"]) || _0xa15f5d["KcjMh"](_0x51e9c1, _0xa15f5d["xUNEn"]) ? _0x3bd908[1] : _0x3bd908[0];
  if (!_0x489a26) return _0xa15f5d["cxGyg"](_0x1d3cf3, _0xa15f5d["MbWTl"](_0xa15f5d["dBXEg"](_0xa15f5d["dBXEg"](_0xa15f5d["ANLJP"](_0xa15f5d["wCMFP"], _0xa15f5d["JbDJe"]), _0xa15f5d["nrOpS"]), _0xa15f5d["dRTCQ"]), _0xa15f5d["CiRNE"]));
  const _0x4beff5 = _0x489a26["split"](_0xa15f5d["xLpYL"])[1];
  if (!_0x4beff5) return _0xa15f5d["xopaD"](_0x1d3cf3, _0xa15f5d["fwWze"]);
  try {
    const _0x1c882d = await _0x124ebc["groupAcceptInvite"](_0x4beff5);
    if (_0xa15f5d["OoVdp"](_0x51e9c1, _0xa15f5d["NbPNF"]) || _0xa15f5d["OoVdp"](_0x51e9c1, _0xa15f5d["xUNEn"])) return await _0x124ebc["groupSettingUpdate"](_0x1c882d, _0xa15f5d["OoVdp"](_0x51e9c1, _0xa15f5d["NbPNF"]) ? _0xa15f5d["bSQMh"] : _0xa15f5d["AeRLT"]), await _0x124ebc["sendMessage"](_0x1c882d, {
      'text': "\u2699\uFE0F Group has been " + (_0xa15f5d["OoVdp"](_0x51e9c1, _0xa15f5d["NbPNF"]) ? _0xa15f5d["wHekS"] : _0xa15f5d["zqpQg"]) + " by \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16"
    }), _0xa15f5d["uHIiH"](_0x1d3cf3, "\u2705 Group " + _0x51e9c1 + "ed successfully.");
    const _0xa6f7cc = _0x3bd908["slice"](1)["join"]('\x20')["split"]('|');
    let _0x2fec11 = _0xa6f7cc["map"](_0x3cd3e8 => _0x3cd3e8["trim"]())["filter"](_0x586601 => _0x586601)["slice"](0, 3);
    _0xa15f5d["NfQrN"](_0x2fec11["length"], 0) && (_0x2fec11 = [_0xa15f5d["AXCqK"], _0xa15f5d["WJtbF"], _0xa15f5d["dEYhB"]]);
    for (let _0x346f35 = 0; _0xa15f5d["XWrVG"](_0x346f35, _0x2fec11["length"]); _0x346f35++) {
      await _0x124ebc["sendMessage"](_0x1c882d, {
        'text': _0x2fec11[_0x346f35]
      }), _0xa15f5d["XWrVG"](_0x346f35, _0xa15f5d["WcNMb"](_0x2fec11["length"], 1)) && (await new Promise(_0x308d59 => setTimeout(_0x308d59, 900)));
    }
    return _0xa15f5d["wLaGJ"](_0x1d3cf3, "\u2705 Joined group and sent " + _0x2fec11["length"] + " messages successfully.");
  } catch (_0x319de7) {
    return _0xa15f5d["wLaGJ"](_0x1d3cf3, _0xa15f5d["UgEbC"](_0xa15f5d["ipRRu"], _0x319de7["message"]));
  }
};
