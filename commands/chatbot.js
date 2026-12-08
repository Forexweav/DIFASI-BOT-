const {
    loadCustomChats,
    addCustomChat,
    removeCustomChat,
    clearCustomChats
  } = require("../lib/chatbotSettings"),
  config = require("../config");
module["exports"] = async _0x2184d1 => {
  const _0x34a85a = {
      'nSrQB': function (_0x5af06d, _0x445add) {
        return _0x5af06d && _0x445add;
      },
      'Kfied': function (_0x188481, _0x328146) {
        return _0x188481(_0x328146);
      },
      'SfCjZ': "\u274C Only sudo/owner can use this command.",
      'twLuU': "dms",
      'nkxee': "off",
      'qZCiG': function (_0x406481) {
        return _0x406481();
      },
      'XMqPO': function (_0x51c7d7, _0x56fb69) {
        return _0x51c7d7 + _0x56fb69;
      },
      'WCBYB': function (_0x139cf9, _0x23eac2) {
        return _0x139cf9 + _0x23eac2;
      },
      'CYIgc': function (_0x29bf42, _0x4a9d21) {
        return _0x29bf42 + _0x4a9d21;
      },
      'dRVBU': function (_0x23f840, _0x5dae26) {
        return _0x23f840 + _0x5dae26;
      },
      'etgKC': function (_0x3e2fcb, _0x5cabe8) {
        return _0x3e2fcb + _0x5cabe8;
      },
      'cLHkH': function (_0x4477bb, _0x2b0f4a) {
        return _0x4477bb + _0x2b0f4a;
      },
      'eimAR': "\uD83E\uDD16 *CHATBOT MODE*\n\n",
      'GnHBU': "group",
      'NLZTY': "all",
      'yvAPy': function (_0x1f3ccf, _0x526b1b) {
        return _0x1f3ccf === _0x526b1b;
      },
      'qHjob': "groups",
      'TUPBr': function (_0x1409e2, _0xe28686) {
        return _0x1409e2 !== _0xe28686;
      },
      'SMFLs': "add",
      'dPWrW': function (_0x18ff77, _0x2bce23) {
        return _0x18ff77 === _0x2bce23;
      },
      'glHEZ': "\u274C Invalid JID. Provide a full JID like `YOUR_JID` or a group JID.",
      'qSEGv': function (_0x1b05fa, _0x11e9eb) {
        return _0x1b05fa(_0x11e9eb);
      },
      'Bkeft': "\u26A0\uFE0F That chat is already in the custom list.",
      'sXVxL': "@g.us",
      'UYdot': "Group",
      'sCaDB': "chat",
      'ntpwT': function (_0xd4236a, _0x2082d7) {
        return _0xd4236a === _0x2082d7;
      },
      'fjxmd': "rem",
      'VMgGG': "\u274C Provide a valid JID.",
      'Bkigk': function (_0x3156af, _0x5ca3c3) {
        return _0x3156af(_0x5ca3c3);
      },
      'zhSVa': function (_0x44c48d, _0x3ec9ef) {
        return _0x44c48d(_0x3ec9ef);
      },
      'MitBl': "\u26A0\uFE0F That chat was not in the custom list.",
      'etKhg': function (_0x580f55, _0x51060b) {
        return _0x580f55(_0x51060b);
      },
      'rZQAR': "list",
      'TxhRj': function (_0x57cb29, _0x88911) {
        return _0x57cb29(_0x88911);
      },
      'FbMkC': "\uD83D\uDCCB No custom chats configured.",
      'YANje': function (_0x221c62, _0x103a0a) {
        return _0x221c62 + _0x103a0a;
      },
      'WKkcm': "\uD83D\uDCCB *Custom Chatbot Chats:*\n",
      'QMUDO': "clear",
      'ZBFmc': function (_0x40a12a) {
        return _0x40a12a();
      },
      'wHmAs': "\u2705 All custom chats cleared.",
      'ROQSo': function (_0xdb444d, _0x70b8b5) {
        return _0xdb444d(_0x70b8b5);
      },
      'zNzCF': "\u274C Unknown sub\u2011command. Use `.chatbot` for help."
    },
    {
      reply: _0x40efd0,
      args: _0x3d3651,
      prefix: _0x3592a9,
      isSudo: _0x1b8093,
      isOwner: _0xa42e5e,
      jid: _0x11215e
    } = _0x2184d1;
  if (_0x34a85a["nSrQB"](!_0x1b8093, !_0xa42e5e)) return _0x34a85a["Kfied"](_0x40efd0, _0x34a85a["SfCjZ"]);
  const _0xfd7ff = _0x3d3651[0]?.["toLowerCase"]();
  if (!_0xfd7ff) {
    const _0x4cfb3f = config["chatbotMode"] || (config["chatbot"] ? _0x34a85a["twLuU"] : _0x34a85a["nkxee"]),
      _0x343015 = _0x34a85a["qZCiG"](loadCustomChats);
    return _0x34a85a["Kfied"](_0x40efd0, _0x34a85a["XMqPO"](_0x34a85a["WCBYB"](_0x34a85a["WCBYB"](_0x34a85a["CYIgc"](_0x34a85a["dRVBU"](_0x34a85a["CYIgc"](_0x34a85a["XMqPO"](_0x34a85a["dRVBU"](_0x34a85a["etgKC"](_0x34a85a["cLHkH"](_0x34a85a["eimAR"], "\u2022 `" + _0x3592a9 + "chatbot off` \u2013 disable globally\n"), "\u2022 `" + _0x3592a9 + "chatbot dms` \u2013 only private chats\n"), "\u2022 `" + _0x3592a9 + "chatbot gc` \u2013 only groups\n"), "\u2022 `" + _0x3592a9 + "chatbot all` \u2013 everywhere\n"), "\u2022 `" + _0x3592a9 + "chatbot add <jid>` \u2013 add custom chat\n"), "\u2022 `" + _0x3592a9 + "chatbot rem <jid>` \u2013 remove custom chat\n"), "\u2022 `" + _0x3592a9 + "chatbot list` \u2013 show custom chats\n"), "\u2022 `" + _0x3592a9 + "chatbot clear` \u2013 clear custom chats\n\n"), "\uD83D\uDCCD *Mode:* " + _0x4cfb3f["toUpperCase"]() + '\x0a'), "\uD83D\uDCCB *Custom chats:* " + (_0x343015["length"] || '0')));
  }
  if ([_0x34a85a["nkxee"], _0x34a85a["twLuU"], 'gc', _0x34a85a["GnHBU"], _0x34a85a["NLZTY"]]["includes"](_0xfd7ff)) {
    const _0x52b7ce = _0x34a85a["yvAPy"](_0xfd7ff, 'gc') ? _0x34a85a["qHjob"] : _0xfd7ff;
    return config["chatbotMode"] = _0x52b7ce, config["chatbot"] = _0x34a85a["TUPBr"](_0x52b7ce, _0x34a85a["nkxee"]), _0x34a85a["Kfied"](_0x40efd0, "\u2705 Chatbot mode set to *" + _0x52b7ce["toUpperCase"]() + '*');
  }
  if (_0x34a85a["yvAPy"](_0xfd7ff, _0x34a85a["SMFLs"]) || _0x34a85a["dPWrW"](_0xfd7ff, 'on')) {
    let _0x4a5252 = _0x3d3651[1]?.["trim"]();
    if (!_0x4a5252) _0x4a5252 = _0x11215e;
    if (!_0x4a5252["includes"]('@')) return _0x34a85a["Kfied"](_0x40efd0, _0x34a85a["glHEZ"]);
    const _0x480c15 = _0x34a85a["qSEGv"](addCustomChat, _0x4a5252);
    if (!_0x480c15) return _0x34a85a["Kfied"](_0x40efd0, _0x34a85a["Bkeft"]);
    const _0x1447ac = _0x4a5252["endsWith"](_0x34a85a["sXVxL"]) ? _0x34a85a["UYdot"] : _0x34a85a["sCaDB"];
    return _0x34a85a["Kfied"](_0x40efd0, "\u2705 Added *" + _0x4a5252 + "* to chatbot list. Chatbot now active in this " + _0x1447ac + '.');
  }
  if (_0x34a85a["ntpwT"](_0xfd7ff, _0x34a85a["fjxmd"])) {
    let _0x3fd1e1 = _0x3d3651[1]?.["trim"]();
    if (!_0x3fd1e1) _0x3fd1e1 = _0x11215e;
    if (!_0x3fd1e1["includes"]('@')) return _0x34a85a["Kfied"](_0x40efd0, _0x34a85a["VMgGG"]);
    const _0x370f4c = _0x34a85a["Bkigk"](removeCustomChat, _0x3fd1e1);
    if (!_0x370f4c) return _0x34a85a["zhSVa"](_0x40efd0, _0x34a85a["MitBl"]);
    return _0x34a85a["etKhg"](_0x40efd0, "\u2705 Removed *" + _0x3fd1e1 + "* from chatbot list.");
  }
  if (_0x34a85a["dPWrW"](_0xfd7ff, _0x34a85a["rZQAR"])) {
    const _0x570195 = _0x34a85a["qZCiG"](loadCustomChats);
    if (!_0x570195["length"]) return _0x34a85a["TxhRj"](_0x40efd0, _0x34a85a["FbMkC"]);
    return _0x34a85a["qSEGv"](_0x40efd0, _0x34a85a["YANje"](_0x34a85a["WKkcm"], _0x570195["map"](_0x2b80d9 => '•\x20' + _0x2b80d9)["join"]('\x0a')));
  }
  if (_0x34a85a["ntpwT"](_0xfd7ff, _0x34a85a["QMUDO"])) return _0x34a85a["ZBFmc"](clearCustomChats), _0x34a85a["TxhRj"](_0x40efd0, _0x34a85a["wHmAs"]);
  return _0x34a85a["ROQSo"](_0x40efd0, _0x34a85a["zNzCF"]);
};
