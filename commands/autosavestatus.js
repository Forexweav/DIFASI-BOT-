const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x32f519 => {
  const _0x43d526 = {
      'zILZx': function (_0x2352c4, _0x459e53) {
        return _0x2352c4(_0x459e53);
      },
      'plmtU': "\u274C Only sudo/owner can use this command!",
      'zpGJc': "off",
      'CpWum': function (_0x5f4936, _0x1ca533) {
        return _0x5f4936 + _0x1ca533;
      },
      'HZqSO': function (_0x3771f0, _0x145ead) {
        return _0x3771f0 + _0x145ead;
      },
      'OVugY': function (_0xded483, _0x33fc6c) {
        return _0xded483 + _0x33fc6c;
      },
      'tvyhW': "\uD83D\uDCF8 *AUTO SAVE STATUS*\n",
      'zeAvy': "\uD83D\uDCCD *Current:* ",
      'mQnYG': function (_0x2653de, _0x3f609f) {
        return _0x2653de + _0x3f609f;
      },
      'qAeDM': function (_0x31391f, _0x784f84) {
        return _0x31391f + _0x784f84;
      },
      'RyJOm': "\uD83D\uDCF1 *Numbers:* ",
      'plUDK': "*Usage:*\n",
      'zqaNs': ".autosavestatus off\n",
      'DbFJF': ".autosavestatus all\n",
      'hxhbj': ".autosavestatus contacts\n",
      'dChBV': ".autosavestatus group\n",
      'MzeAN': ".autosavestatus YOUR_WHATSAPP_NUMBER\n",
      'wDOzN': ".autosavestatus 256787...,256745...\n",
      'aYqVz': "numbers",
      'SuvzN': function (_0x4101ef, _0x368132) {
        return _0x4101ef(_0x368132);
      },
      'ViruT': function (_0x105c7c, _0x2854b1) {
        return _0x105c7c + _0x2854b1;
      },
      'PjXAD': function (_0x1348d6, _0x33ec76) {
        return _0x1348d6 + _0x33ec76;
      },
      'Udqgl': "\u2705 *Mode:* NUMBERS\n",
      'IoiHx': "\uD83D\uDCF1 *Tracking:* ",
      'Vesfb': "_Statuses forwarded to owner inbox_\n",
      'IMNNb': "all",
      'wAvHD': "contacts",
      'RJgrb': "group",
      'GdmDk': "\u274C Invalid mode! Use: off / all / contacts / group / <number>",
      'kMnyQ': "\u274C *OFF* \u2014 No statuses saved",
      'RlrLt': "\u2705 *ALL* \u2014 Every status forwarded to owner",
      'LyhEu': "\u2705 *CONTACTS* \u2014 Only saved contacts forwarded",
      'YzbvV': "\u2705 *GROUP* \u2014 Only group mentions forwarded",
      'AOPgY': function (_0x4dbbf7, _0x8a9ce3) {
        return _0x4dbbf7 + _0x8a9ce3;
      }
    },
    {
      reply: _0x6805fd,
      args: _0x839d92,
      isSudo: _0x3709dd
    } = _0x32f519;
  if (!_0x3709dd) return _0x43d526["zILZx"](_0x6805fd, _0x43d526["plmtU"]);
  const _0x50ffea = _0x839d92[0]?.["toLowerCase"]();
  if (!_0x50ffea) {
    const _0x209c9b = config["autoSaveStatus"] ?? defaults["autoSaveStatus"] ?? _0x43d526["zpGJc"],
      _0x533358 = config["autoSaveStatusNumbers"] ?? [];
    return _0x43d526["zILZx"](_0x6805fd, _0x43d526["CpWum"](_0x43d526["CpWum"](_0x43d526["HZqSO"](_0x43d526["CpWum"](_0x43d526["CpWum"](_0x43d526["HZqSO"](_0x43d526["CpWum"](_0x43d526["HZqSO"](_0x43d526["HZqSO"](_0x43d526["OVugY"](_0x43d526["HZqSO"](_0x43d526["OVugY"](_0x43d526["tvyhW"], _0x43d526["zeAvy"]), _0x209c9b["toUpperCase"]()), '\x0a'), _0x533358["length"] ? _0x43d526["mQnYG"](_0x43d526["qAeDM"](_0x43d526["RyJOm"], _0x533358["join"](',\x20')), '\x0a') : ''), _0x43d526["plUDK"]), _0x43d526["zqaNs"]), _0x43d526["DbFJF"]), _0x43d526["hxhbj"]), _0x43d526["dChBV"]), _0x43d526["MzeAN"]), _0x43d526["wDOzN"]), ''));
  }
  if (/^[0-9,]+$/["test"](_0x50ffea)) {
    const _0x43d2d8 = _0x50ffea["split"](',')["map"](_0x2d12fe => _0x2d12fe["replace"](/[^0-9]/g, '')["trim"]())["filter"](Boolean);
    return config["autoSaveStatus"] = _0x43d526["aYqVz"], config["autoSaveStatusNumbers"] = _0x43d2d8, _0x43d526["SuvzN"](_0x6805fd, _0x43d526["mQnYG"](_0x43d526["OVugY"](_0x43d526["HZqSO"](_0x43d526["ViruT"](_0x43d526["OVugY"](_0x43d526["PjXAD"](_0x43d526["tvyhW"], _0x43d526["Udqgl"]), _0x43d526["IoiHx"]), _0x43d2d8["join"](',\x20')), '\x0a'), _0x43d526["Vesfb"]), ''));
  }
  const _0x4c6321 = [_0x43d526["zpGJc"], _0x43d526["IMNNb"], _0x43d526["wAvHD"], _0x43d526["RJgrb"]];
  if (!_0x4c6321["includes"](_0x50ffea)) return _0x43d526["zILZx"](_0x6805fd, _0x43d526["GdmDk"]);
  config["autoSaveStatus"] = _0x50ffea, config["autoSaveStatusNumbers"] = [];
  const _0x7066e1 = {
    'off': _0x43d526["kMnyQ"],
    'all': _0x43d526["RlrLt"],
    'contacts': _0x43d526["LyhEu"],
    'group': _0x43d526["YzbvV"]
  };
  await _0x43d526["zILZx"](_0x6805fd, _0x43d526["HZqSO"](_0x43d526["PjXAD"](_0x43d526["CpWum"](_0x43d526["AOPgY"](_0x43d526["AOPgY"](_0x43d526["tvyhW"], ''), _0x7066e1[_0x50ffea]), '\x0a'), _0x43d526["Vesfb"]), ''));
};
