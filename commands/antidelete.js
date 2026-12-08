const config = require("../config"),
  defaults = require("../defaults"),
  SCOPE_MAP = {
    'off': "off",
    'dms': "dms",
    'dm': "dms",
    'gc': "groups",
    'group': "groups",
    'groups': "groups",
    'all': "all",
    'on': "all"
  },
  SCOPE_LABEL = {
    'off': "OFF",
    'dms': "DMs only",
    'groups': "Groups only",
    'all': "Everywhere"
  };
module["exports"] = async _0x34ec53 => {
  const _0x54e41d = {
      'zgeCo': function (_0x107866, _0x5d274e) {
        return _0x107866(_0x5d274e);
      },
      'lKPqD': "\u274C Owner/Sudo only!",
      'jeghP': function (_0xd9467e, _0x1b42e8) {
        return _0xd9467e === _0x1b42e8;
      },
      'ECixW': "add",
      'eTNYd': function (_0x4bab88, _0x592c4d) {
        return _0x4bab88(_0x592c4d);
      },
      'JAkmK': function (_0x6979f1, _0x12feed) {
        return _0x6979f1(_0x12feed);
      },
      'mMYev': "rem",
      'TQnXX': "remove",
      'aREeY': function (_0x14a00f, _0x4614d6) {
        return _0x14a00f(_0x4614d6);
      },
      'NcjwO': function (_0x39369f, _0x40b909) {
        return _0x39369f === _0x40b909;
      },
      'uVDzB': "list",
      'ehGrU': "\uD83D\uDCCB No custom chats set",
      'GjDfr': function (_0x28943a, _0x112e8d) {
        return _0x28943a(_0x112e8d);
      },
      'CAReb': function (_0x479d6c, _0x33f567) {
        return _0x479d6c + _0x33f567;
      },
      'ZeqGb': function (_0x29368f, _0x2b49a1) {
        return _0x29368f === _0x2b49a1;
      },
      'OwmSG': "clear",
      'zGhUS': function (_0x1c6711, _0x4c074f) {
        return _0x1c6711(_0x4c074f);
      },
      'oVVxX': "\u2705 Custom chats cleared",
      'scxWY': "off",
      'UHEtY': function (_0x8e16bb, _0x568605) {
        return _0x8e16bb(_0x568605);
      },
      'FzTKm': function (_0x43d943, _0x4d803e) {
        return _0x43d943 + _0x4d803e;
      },
      'XiNLZ': function (_0x5bbe84, _0x325388) {
        return _0x5bbe84 + _0x325388;
      },
      'ijuRr': function (_0x18f166, _0x5384c3) {
        return _0x18f166 + _0x5384c3;
      },
      'rQvCB': function (_0x177cce, _0x26e21a) {
        return _0x177cce + _0x26e21a;
      },
      'IUOYU': function (_0x978300, _0x34ec59) {
        return _0x978300 + _0x34ec59;
      },
      'kXNUB': "\uD83E\uDD16 *ANTIDELETE MODE*\n\n",
      'kOpZv': "\u2022 `.antidelete off` \u2013 disable globally\n",
      'jknTl': "\u2022 `.antidelete dms` \u2013 only private chats\n",
      'KeHWp': "\u2022 `.antidelete gc` \u2013 only groups\n",
      'SwECx': "\u2022 `.antidelete all/on` \u2013 everywhere\n",
      'tUwlF': "\u2022 `.antidelete add <jid>` \u2013 add custom chat\n",
      'qMbXr': "\u2022 `.antidelete rem <jid>` \u2013 remove custom chat\n",
      'oIKhB': "\u2022 `.antidelete list` \u2013 show custom chats\n",
      'mhetS': "\u2022 `.antidelete clear` \u2013 clear custom chats\n\n",
      'XQQlo': "Custom chats don't respect modes\n\n",
      'TofIv': "OFF"
    },
    {
      reply: _0x4ae141,
      args: _0x3469d9,
      isSudo: _0x1f17b2,
      jid: _0x3b5e43
    } = _0x34ec53;
  if (!_0x1f17b2) return _0x54e41d["zgeCo"](_0x4ae141, _0x54e41d["lKPqD"]);
  const _0x2e2145 = (_0x3469d9[0] || '')["toLowerCase"](),
    _0x4b4f7e = Array["isArray"](config["antideleteCustom"]) ? config["antideleteCustom"]["slice"]() : [];
  if (_0x54e41d["jeghP"](_0x2e2145, _0x54e41d["ECixW"])) {
    const _0x16626e = _0x3469d9[1]?.["trim"]() || _0x3b5e43;
    if (_0x4b4f7e["includes"](_0x16626e)) return _0x54e41d["eTNYd"](_0x4ae141, "\u26A0\uFE0F " + _0x16626e + " already in custom list");
    return _0x4b4f7e["push"](_0x16626e), config["antideleteCustom"] = _0x4b4f7e, _0x54e41d["JAkmK"](_0x4ae141, "\u2705 Added to antidelete custom list:\n" + _0x16626e);
  }
  if (_0x54e41d["jeghP"](_0x2e2145, _0x54e41d["mMYev"]) || _0x54e41d["jeghP"](_0x2e2145, _0x54e41d["TQnXX"])) {
    const _0x4694b1 = _0x3469d9[1]?.["trim"]() || _0x3b5e43;
    if (!_0x4b4f7e["includes"](_0x4694b1)) return _0x54e41d["eTNYd"](_0x4ae141, "\u26A0\uFE0F " + _0x4694b1 + " is not in custom list");
    return config["antideleteCustom"] = _0x4b4f7e["filter"](_0x530f6a => _0x530f6a !== _0x4694b1), _0x54e41d["aREeY"](_0x4ae141, "\u2705 Removed from antidelete custom list:\n" + _0x4694b1);
  }
  if (_0x54e41d["NcjwO"](_0x2e2145, _0x54e41d["uVDzB"])) {
    if (!_0x4b4f7e["length"]) return _0x54e41d["zgeCo"](_0x4ae141, _0x54e41d["ehGrU"]);
    return _0x54e41d["GjDfr"](_0x4ae141, _0x54e41d["CAReb"]("\uD83D\uDCCB *Antidelete custom chats* (" + _0x4b4f7e["length"] + ")\n\n", _0x4b4f7e["map"]((_0x2737f9, _0x1cffcb) => _0x1cffcb + 1 + '.\x20' + _0x2737f9)["join"]('\x0a')));
  }
  if (_0x54e41d["ZeqGb"](_0x2e2145, _0x54e41d["OwmSG"])) return config["antideleteCustom"] = [], _0x54e41d["zGhUS"](_0x4ae141, _0x54e41d["oVVxX"]);
  if (SCOPE_MAP[_0x2e2145]) {
    const _0x664fbe = SCOPE_MAP[_0x2e2145];
    return config["antidelete"] = _0x664fbe, _0x54e41d["eTNYd"](_0x4ae141, "\u2705 Antidelete: *" + SCOPE_LABEL[_0x664fbe] + '*');
  }
  const _0x1c9601 = config["antidelete"] ?? defaults["antidelete"] ?? _0x54e41d["scxWY"],
    _0x80ae31 = Array["isArray"](config["antideleteCustom"]) ? config["antideleteCustom"] : [];
  return _0x54e41d["UHEtY"](_0x4ae141, _0x54e41d["FzTKm"](_0x54e41d["XiNLZ"](_0x54e41d["CAReb"](_0x54e41d["ijuRr"](_0x54e41d["ijuRr"](_0x54e41d["FzTKm"](_0x54e41d["rQvCB"](_0x54e41d["CAReb"](_0x54e41d["IUOYU"](_0x54e41d["XiNLZ"](_0x54e41d["CAReb"](_0x54e41d["kXNUB"], _0x54e41d["kOpZv"]), _0x54e41d["jknTl"]), _0x54e41d["KeHWp"]), _0x54e41d["SwECx"]), _0x54e41d["tUwlF"]), _0x54e41d["qMbXr"]), _0x54e41d["oIKhB"]), _0x54e41d["mhetS"]), _0x54e41d["XQQlo"]), "\uD83D\uDCCD *Mode:* " + (SCOPE_LABEL[_0x1c9601] || _0x54e41d["TofIv"]) + '\x0a'), "\uD83D\uDCCB *Custom chats:* " + _0x80ae31["length"]));
};
