const {
  isSudo
} = require("../lib/utils");
module["exports"] = async _0x13b015 => {
  const _0x37841a = {
      'zpASP': function (_0x4977af, _0x3e1c77) {
        return _0x4977af(_0x3e1c77);
      },
      'WhOVG': "\u274C Only owner/sudo can use this command!",
      'niCRY': function (_0x54a198, _0x5934d1) {
        return _0x54a198(_0x5934d1);
      },
      'JICVF': function (_0x25773c, _0x4d6608) {
        return _0x25773c + _0x4d6608;
      },
      'CZxGj': function (_0x29a5c5, _0x54f4e8) {
        return _0x29a5c5 + _0x54f4e8;
      },
      'iXsKF': "Usage:\n",
      'hQBhz': ".vanguardspam <group_link> <message>          \u2192 spam 1 message 100 times\n",
      'iAnWN': ".vanguardspam <group_link> | msg1 | msg2 | ...   \u2192 send up to 100 different messages",
      'fflmH': "chat.whatsapp.com/",
      'bbUGx': function (_0x434439, _0x42ef7a) {
        return _0x434439 < _0x42ef7a;
      },
      'fidwW': "\u274C Invalid group link! Use full chat.whatsapp.com/... link",
      'KCtiR': "bad-request",
      'HWaIl': "already",
      'ouXPb': function (_0x147d05, _0x3e2137) {
        return _0x147d05(_0x3e2137);
      },
      'lJlpn': "\u2139\uFE0F Already in group \u2014 continuing with spam",
      'qhccG': function (_0x106006, _0x352a00) {
        return _0x106006(_0x352a00);
      },
      'Dfunv': "\u274C Cannot access group. Link may be invalid/expired.",
      'bMqfq': function (_0x1c68d9, _0x267619) {
        return _0x1c68d9(_0x267619);
      },
      'Yoxyi': function (_0xfb8060, _0x561e9a) {
        return _0xfb8060 + _0x561e9a;
      },
      'xagIf': "\u274C Join failed: ",
      'mfeax': function (_0x22b516, _0x2e8dad) {
        return _0x22b516 === _0x2e8dad;
      },
      'hEocp': function (_0x475268, _0x40988b) {
        return _0x475268 === _0x40988b;
      },
      'SxToZ': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 SPAM \uD83D\uDD25",
      'pseYu': function (_0xb3c674, _0x294381) {
        return _0xb3c674 * _0x294381;
      },
      'rJyPR': function (_0x4be69b, _0x3b9847) {
        return _0x4be69b(_0x3b9847);
      },
      'QZcFv': function (_0x38a99e, _0x35b4c7) {
        return _0x38a99e % _0x35b4c7;
      },
      'hdPRL': function (_0x58f8fc, _0x18bac1) {
        return _0x58f8fc + _0x18bac1;
      }
    },
    {
      sock: _0x2960f1,
      reply: _0x32dec6,
      args: _0x5c4705
    } = _0x13b015;
  if (!_0x13b015["isSudo"]) return _0x37841a["zpASP"](_0x32dec6, _0x37841a["WhOVG"]);
  const _0x2b80af = _0x5c4705[0];
  if (!_0x2b80af) return _0x37841a["niCRY"](_0x32dec6, _0x37841a["JICVF"](_0x37841a["CZxGj"](_0x37841a["iXsKF"], _0x37841a["hQBhz"]), _0x37841a["iAnWN"]));
  const _0x1d9fa8 = _0x2b80af["split"](_0x37841a["fflmH"])[1]?.["trim"]();
  if (!_0x1d9fa8 || _0x37841a["bbUGx"](_0x1d9fa8["length"], 20)) return _0x37841a["zpASP"](_0x32dec6, _0x37841a["fidwW"]);
  let _0x50307f;
  try {
    _0x50307f = await _0x2960f1["groupAcceptInvite"](_0x1d9fa8);
  } catch (_0x5e553c) {
    if (_0x5e553c["message"]["includes"](_0x37841a["KCtiR"]) || _0x5e553c["message"]["includes"](_0x37841a["HWaIl"])) try {
      const _0x513705 = await _0x2960f1["groupGetInviteInfo"](_0x1d9fa8);
      _0x50307f = _0x513705['id'], _0x37841a["ouXPb"](_0x32dec6, _0x37841a["lJlpn"]);
    } catch {
      return _0x37841a["qhccG"](_0x32dec6, _0x37841a["Dfunv"]);
    } else return _0x37841a["bMqfq"](_0x32dec6, _0x37841a["Yoxyi"](_0x37841a["xagIf"], _0x5e553c["message"]));
  }
  const _0x3788bd = _0x5c4705["slice"](1)["join"]('\x20');
  let _0x237f8c = _0x3788bd["split"]('|')["map"](_0x2da70d => _0x2da70d["trim"]())["filter"](_0x990fc1 => _0x990fc1["length"] > 0);
  _0x37841a["mfeax"](_0x237f8c["length"], 0) && _0x5c4705[1] && (_0x237f8c = [_0x5c4705["slice"](1)["join"]('\x20')]);
  _0x37841a["hEocp"](_0x237f8c["length"], 0) && (_0x237f8c = [_0x37841a["SxToZ"]]);
  const _0x55dd96 = Math["min"](_0x37841a["pseYu"](_0x237f8c["length"], 100), 100);
  let _0x2b77d7 = 0;
  _0x37841a["rJyPR"](_0x32dec6, "\uD83D\uDE80 Starting spam to group...\nSending up to 100 messages...");
  for (let _0x691d72 = 0; _0x37841a["bbUGx"](_0x691d72, 100); _0x691d72++) {
    const _0x7bc4b3 = _0x237f8c[_0x37841a["QZcFv"](_0x691d72, _0x237f8c["length"])];
    try {
      await _0x2960f1["sendMessage"](_0x50307f, {
        'text': _0x7bc4b3
      }), _0x2b77d7++, await new Promise(_0x5104b3 => setTimeout(_0x5104b3, 700 + Math["random"]() * 600));
    } catch (_0x2846ce) {
      break;
    }
  }
  return _0x37841a["niCRY"](_0x32dec6, _0x37841a["hdPRL"](_0x37841a["hdPRL"]("\u2705 Vanguard Spam Complete!\n", "\uD83D\uDCE8 Messages sent: 0/100\n"), "\uD83D\uDD25 Group: " + _0x50307f["split"]('@')[0]));
};
