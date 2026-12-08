'use strict';

const reactEngine = require("../functions/reactEngine"),
  SCOPE_ALIASES = {
    'gc': "groups",
    'group': "groups",
    'groups': "groups",
    'dm': "dms",
    'dms': "dms",
    'all': "all",
    'off': "off"
  };
module["exports"] = async _0x42ee43 => {
  const _0x1faffc = {
      'duWdc': function (_0x50153a, _0x3f0069) {
        return _0x50153a && _0x3f0069;
      },
      'Dkxal': function (_0xcf57be, _0x3ac215) {
        return _0xcf57be(_0x3ac215);
      },
      'aWsMY': "\u274C *Owner/Sudo only*",
      'tPtTN': "Auto-react disabled",
      'xgeqv': "Reacting in DMs only",
      'xvJXx': "Reacting in groups only",
      'AIeTW': "Reacting everywhere",
      'pkjQK': function (_0x2e74f7, _0x5d8afe) {
        return _0x2e74f7 === _0x5d8afe;
      },
      'GmIDz': "custom",
      'LcvBL': function (_0x135b3c, _0x3c009b) {
        return _0x135b3c(_0x3c009b);
      },
      'VZDyV': "\u274C Provide emojis: .autoreact custom \uD83D\uDE02 \uD83D\uDD25 \uD83D\uDDFF",
      'vJmKe': "\u274C No valid emojis found in your input.",
      'VZNVf': function (_0x4477d7, _0x1192fe) {
        return _0x4477d7 === _0x1192fe;
      },
      'kqGaq': "add",
      'dShlI': "\u26A0\uFE0F Chat already in custom list",
      'Pfqbs': "\u2705 Chat added to auto-react list",
      'suDRR': "rem",
      'UkbOq': "remove",
      'Iudoz': function (_0x3facff, _0x15eceb) {
        return _0x3facff(_0x15eceb);
      },
      'kJIIO': "\u26A0\uFE0F Chat not in custom list",
      'SMasj': "\u2705 Chat removed from auto-react list",
      'guFsT': function (_0x5132b7, _0xd6c637) {
        return _0x5132b7 === _0xd6c637;
      },
      'OCyZp': "list",
      'HVFIa': "No custom chats",
      'jdjAR': function (_0x1b1dc4, _0x12a446) {
        return _0x1b1dc4(_0x12a446);
      },
      'QOqwQ': function (_0x21c80b, _0x4661ea) {
        return _0x21c80b === _0x4661ea;
      },
      'hAhhQ': "clear",
      'zDCEn': function (_0x14c584, _0x4cfc98) {
        return _0x14c584(_0x4cfc98);
      },
      'QwLjP': "\u2705 Custom chats cleared",
      'GSjvn': function (_0x2e86df, _0x347461) {
        return _0x2e86df === _0x347461;
      },
      'nTrTj': "\u274C This chat is not in custom list. Use .autoreact add first.",
      'AEyYC': "\u274C Provide emojis: .autoreact on \uD83D\uDE02 \uD83D\uDD25",
      'gtyeo': "\u274C No valid emojis found.",
      'IVQwc': "\u274C Failed to set emojis for this chat",
      'MXXBY': function (_0x3e859b, _0x228220) {
        return _0x3e859b(_0x228220);
      },
      'BRLzU': "reset",
      'efeAq': "\u2705 Custom chat emojis reset to default pool",
      'bJCNw': function (_0x67858c, _0x41014b) {
        return _0x67858c + _0x41014b;
      },
      'uwnkw': function (_0x52a807, _0x1f6d26) {
        return _0x52a807 + _0x1f6d26;
      },
      'zCpMC': function (_0x1a2640, _0x7d37e2) {
        return _0x1a2640 + _0x7d37e2;
      },
      'gCOTa': "default blob"
    },
    {
      reply: _0xba3c50,
      args: _0x18ea5f,
      jid: _0x1a9390,
      isOwner: _0x133e06,
      isSudo: _0x59d9ef
    } = _0x42ee43;
  if (_0x1faffc["duWdc"](!_0x133e06, !_0x59d9ef)) return _0x1faffc["Dkxal"](_0xba3c50, _0x1faffc["aWsMY"]);
  const _0x4373c7 = (_0x18ea5f[0] || '')["toLowerCase"](),
    _0x149b30 = _0x18ea5f["slice"](1);
  if (SCOPE_ALIASES[_0x4373c7]) {
    const _0x398809 = SCOPE_ALIASES[_0x4373c7];
    reactEngine["setMode"](_0x398809);
    const _0x5a4e85 = {
      'off': _0x1faffc["tPtTN"],
      'dms': _0x1faffc["xgeqv"],
      'groups': _0x1faffc["xvJXx"],
      'all': _0x1faffc["AIeTW"]
    };
    return _0x1faffc["Dkxal"](_0xba3c50, '✅\x20' + _0x5a4e85[_0x398809]);
  }
  if (_0x1faffc["pkjQK"](_0x4373c7, _0x1faffc["GmIDz"])) {
    const _0xdedc21 = _0x149b30["join"]('\x20')["trim"]();
    if (!_0xdedc21) return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["VZDyV"]);
    const _0x4c6c16 = reactEngine["extractEmojis"](_0xdedc21),
      {
        valid: _0x73c0fd,
        invalid: _0x5c9d49
      } = reactEngine["validateEmojis"](_0x4c6c16);
    if (!_0x73c0fd["length"]) return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["vJmKe"]);
    if (_0x5c9d49["length"]) return _0x1faffc["Dkxal"](_0xba3c50, "\u274C Invalid emojis ignored: " + _0x5c9d49["join"]('\x20'));
    return reactEngine["setGlobalEmojis"](_0x73c0fd), _0x1faffc["Dkxal"](_0xba3c50, "\u2705 Global pool set (" + _0x73c0fd["length"] + " emojis)");
  }
  if (_0x1faffc["VZNVf"](_0x4373c7, _0x1faffc["kqGaq"])) {
    const _0x495e68 = _0x149b30[0] && _0x149b30[0]["includes"]('@') ? _0x149b30[0] : _0x1a9390,
      _0x26fe8a = reactEngine["addCustomChat"](_0x495e68);
    if (!_0x26fe8a) return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["dShlI"]);
    return _0x1faffc["Dkxal"](_0xba3c50, _0x1faffc["Pfqbs"]);
  }
  if (_0x1faffc["VZNVf"](_0x4373c7, _0x1faffc["suDRR"]) || _0x1faffc["VZNVf"](_0x4373c7, _0x1faffc["UkbOq"])) {
    const _0x3368ff = _0x149b30[0] && _0x149b30[0]["includes"]('@') ? _0x149b30[0] : _0x1a9390,
      _0x1cd3a9 = reactEngine["removeCustomChat"](_0x3368ff);
    if (!_0x1cd3a9) return _0x1faffc["Iudoz"](_0xba3c50, _0x1faffc["kJIIO"]);
    return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["SMasj"]);
  }
  if (_0x1faffc["guFsT"](_0x4373c7, _0x1faffc["OCyZp"])) {
    const _0x62735b = reactEngine["listCustomChats"]();
    if (!_0x62735b["length"]) return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["HVFIa"]);
    return _0x1faffc["jdjAR"](_0xba3c50, _0x62735b["map"]((_0x321203, _0x2b04a0) => _0x2b04a0 + 1 + '.\x20' + _0x321203)["join"]('\x0a'));
  }
  if (_0x1faffc["QOqwQ"](_0x4373c7, _0x1faffc["hAhhQ"])) return reactEngine["clearCustomChats"](), _0x1faffc["zDCEn"](_0xba3c50, _0x1faffc["QwLjP"]);
  if (_0x1faffc["GSjvn"](_0x4373c7, 'on')) {
    if (!reactEngine["listCustomChats"]()["includes"](_0x1a9390)) return _0x1faffc["zDCEn"](_0xba3c50, _0x1faffc["nTrTj"]);
    const _0x276c16 = _0x149b30["join"]('\x20')["trim"]();
    if (!_0x276c16) return _0x1faffc["Iudoz"](_0xba3c50, _0x1faffc["AEyYC"]);
    const _0x1a63b4 = reactEngine["extractEmojis"](_0x276c16),
      {
        valid: _0xf6b711,
        invalid: _0x3b15c3
      } = reactEngine["validateEmojis"](_0x1a63b4);
    if (!_0xf6b711["length"]) return _0x1faffc["Dkxal"](_0xba3c50, _0x1faffc["gtyeo"]);
    if (_0x3b15c3["length"]) return _0x1faffc["Iudoz"](_0xba3c50, "\u274C Invalid emojis ignored: " + _0x3b15c3["join"]('\x20'));
    const _0x41c05a = reactEngine["setChatEmojis"](_0x1a9390, _0xf6b711);
    if (!_0x41c05a) return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["IVQwc"]);
    return _0x1faffc["MXXBY"](_0xba3c50, "\u2705 Custom emojis set for this chat (" + _0xf6b711["length"] + ')');
  }
  if (_0x1faffc["guFsT"](_0x4373c7, _0x1faffc["BRLzU"])) return reactEngine["resetChatEmojis"](), _0x1faffc["Dkxal"](_0xba3c50, _0x1faffc["efeAq"]);
  const _0x54cfd2 = reactEngine["getState"]();
  return _0x1faffc["LcvBL"](_0xba3c50, _0x1faffc["bJCNw"](_0x1faffc["bJCNw"](_0x1faffc["bJCNw"](_0x1faffc["uwnkw"](_0x1faffc["zCpMC"](_0x1faffc["bJCNw"](_0x1faffc["uwnkw"](_0x1faffc["uwnkw"](_0x1faffc["uwnkw"](_0x1faffc["uwnkw"](_0x1faffc["uwnkw"]("Mode: " + _0x54cfd2["mode"] + '\x0a', "Custom chats: " + _0x54cfd2["customChats"]["length"] + '\x0a'), "Global emojis: " + (_0x54cfd2["globalEmojis"]["length"] || _0x1faffc["gCOTa"]) + '\x0a\x0a'), "Usage:\n"), "off | dms | groups | all\n"), "custom \uD83D\uDE02 \uD83D\uDD25 \uD83D\uDDFF \u2192 Set the global emoji pool\n"), "add [jid] \u2192 Add a chat to the custom list\n"), "rem [jid] \u2192 Remove a chat from the custom list\n"), "list \u2192 Show custom chats\n"), "clear \u2192 Clear all custom chats\n"), "on \uD83D\uDE02 \uD83D\uDD25 \u2192 Set emojis for this custom chat\n"), "reset \u2192 Reset custom chat emojis to default pool"));
};
