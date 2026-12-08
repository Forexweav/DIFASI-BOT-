const {
    jidToNum
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults"),
  isValidNumber = _0x1f41f5 => typeof _0x1f41f5 === "string" && /^\d{10,15}$/["test"](_0x1f41f5),
  extractNumber = _0x2b4108 => {
    const _0x4dbf5f = {
      'sxPap': "@s.whatsapp.net",
      'rDtND': function (_0x389426, _0x941d53) {
        return _0x389426(_0x941d53);
      },
      'dMIIP': function (_0x246767, _0x24c71a) {
        return _0x246767(_0x24c71a);
      },
      'jtcfs': function (_0x3770b0, _0x1d447c) {
        return _0x3770b0(_0x1d447c);
      },
      'UEprP': "@lid"
    };
    if (_0x2b4108['id'] && _0x2b4108['id']["endsWith"](_0x4dbf5f["sxPap"])) {
      const _0x2f2145 = _0x2b4108['id']["split"]('@')[0]["split"](':')[0];
      if (_0x4dbf5f["rDtND"](isValidNumber, _0x2f2145)) return _0x2f2145;
    }
    if (_0x2b4108["participantAlt"] && _0x2b4108["participantAlt"]["endsWith"](_0x4dbf5f["sxPap"])) {
      const _0x5e2cff = _0x2b4108["participantAlt"]["split"]('@')[0]["split"](':')[0];
      if (_0x4dbf5f["dMIIP"](isValidNumber, _0x5e2cff)) return _0x5e2cff;
    }
    if (_0x2b4108["phoneNumber"]) {
      const _0x3e0bce = _0x4dbf5f["jtcfs"](String, _0x2b4108["phoneNumber"])["replace"](/[^0-9]/g, '');
      if (_0x4dbf5f["rDtND"](isValidNumber, _0x3e0bce)) return _0x3e0bce;
    }
    if (_0x2b4108['id'] && !_0x2b4108['id']["includes"](_0x4dbf5f["UEprP"])) {
      const _0x5859e0 = _0x2b4108['id']["split"]('@')[0]["split"](':')[0];
      if (_0x4dbf5f["rDtND"](isValidNumber, _0x5859e0)) return _0x5859e0;
    }
    return null;
  };
module["exports"] = async _0x4e9644 => {
  const _0xfb973b = {
      'bJQZL': function (_0xd43b5c, _0x28909f) {
        return _0xd43b5c && _0x28909f;
      },
      'mXAkW': function (_0xe81758, _0x15d2a7) {
        return _0xe81758(_0x15d2a7);
      },
      'QIvGv': "\u274C Only owner and sudo users can use this command!",
      'zGizD': "\u274C Mention or reply to someone to block!\n_Example: .block @user_",
      'bLRXa': function (_0x1a80cb, _0x5bad18) {
        return _0x1a80cb && _0x5bad18;
      },
      'eZkwQ': "@s.whatsapp.net",
      'qCLiA': function (_0x3987ff, _0x971025) {
        return _0x3987ff(_0x971025);
      },
      'rtuVS': "@lid",
      'kQwhi': function (_0x252f88, _0x58868f) {
        return _0x252f88(_0x58868f);
      },
      'IMdZP': function (_0x3f9f83, _0x5e3473) {
        return _0x3f9f83(_0x5e3473);
      },
      'CQMLz': "block",
      'hEGQp': function (_0x4fa0e7, _0x552fd0) {
        return _0x4fa0e7 + _0x552fd0;
      },
      'UBmdb': "\uD83D\uDEAB *USER BLOCKED*\n",
      'XWYeg': function (_0x4528df, _0x697115) {
        return _0x4528df + _0x697115;
      },
      'LRGsC': function (_0x1d9355, _0x143ff4) {
        return _0x1d9355(_0x143ff4);
      },
      'DrEoC': function (_0x4dd870, _0x355e52) {
        return _0x4dd870 !== _0x355e52;
      },
      'JsCjd': function (_0x20048f, _0x2d8dce) {
        return _0x20048f(_0x2d8dce);
      },
      'hsCtc': "\u2705 User blocked successfully (via LID).",
      'GXQec': function (_0x53a6cb, _0x5c3755) {
        return _0x53a6cb(_0x5c3755);
      },
      'ZuUtR': function (_0x438b14, _0x40b9a1) {
        return _0x438b14 + _0x40b9a1;
      },
      'bZhhY': "\u274C Failed to block: "
    },
    {
      reply: _0x5cb1f9,
      sock: _0x313822,
      jid: _0x439958,
      mentions: _0x5373b2,
      quoted: _0x185a93,
      isOwner: _0x2d0d17,
      isSudo: _0x579c2d,
      fromGroup: _0x2aac4c
    } = _0x4e9644;
  if (_0xfb973b["bJQZL"](!_0x2d0d17, !_0x579c2d)) return _0xfb973b["mXAkW"](_0x5cb1f9, _0xfb973b["QIvGv"]);
  let _0x37ed4a = _0x5373b2?.[0] || null;
  if (!_0x37ed4a && _0x185a93?.["sender"]) _0x37ed4a = _0x185a93["sender"];
  if (!_0x37ed4a) return _0xfb973b["mXAkW"](_0x5cb1f9, _0xfb973b["zGizD"]);
  let _0x5c3c3f = null,
    _0x223f15 = _0x37ed4a;
  try {
    if (_0xfb973b["bLRXa"](!_0x2aac4c, _0x185a93)) {
      const _0x405f47 = _0x185a93["key"]?.["remoteJidAlt"] || _0x185a93["remoteJidAlt"];
      _0x405f47 && _0x405f47["endsWith"](_0xfb973b["eZkwQ"]) && (_0x223f15 = _0x405f47, _0x5c3c3f = _0xfb973b["qCLiA"](jidToNum, _0x405f47));
    }
    if (!_0x5c3c3f && (_0x2aac4c || _0x37ed4a["endsWith"](_0xfb973b["rtuVS"]))) {
      if (_0x2aac4c) {
        const _0x247fb5 = await _0x313822["groupMetadata"](_0x439958),
          _0x27ddce = _0xfb973b["kQwhi"](jidToNum, _0x37ed4a),
          _0x3d36d7 = _0x247fb5["participants"]["find"](_0x2e67f1 => _0x2e67f1['id'] === _0x37ed4a || _0x2e67f1["lid"] === _0x37ed4a || jidToNum(_0x2e67f1["lid"]) === _0x27ddce || jidToNum(_0x2e67f1['id']) === _0x27ddce);
        _0x3d36d7 && (_0x5c3c3f = _0xfb973b["qCLiA"](extractNumber, _0x3d36d7));
      }
      if (!_0x5c3c3f && _0x37ed4a["endsWith"](_0xfb973b["rtuVS"])) try {
        const _0x1ef12f = await _0x313822["getJidFromLid"](_0x37ed4a);
        if (_0x1ef12f) _0x5c3c3f = _0xfb973b["kQwhi"](jidToNum, _0x1ef12f);
      } catch (_0x5abd83) {}
    }
    _0x5c3c3f && (_0x223f15 = _0x5c3c3f + "@s.whatsapp.net");
    const _0x18cb74 = _0x5c3c3f || _0xfb973b["IMdZP"](jidToNum, _0x223f15);
    await _0x313822["updateBlockStatus"](_0x223f15, _0xfb973b["CQMLz"]);
    const _0xcdf9d4 = _0xfb973b["hEGQp"](_0xfb973b["UBmdb"], "\uD83D\uDC64 @" + _0x18cb74 + " has been blocked\n");
    if (!_0x2aac4c) {
      const _0x117717 = _0xfb973b["XWYeg"](config["ownerNumber"] || defaults["ownerNumber"], _0xfb973b["eZkwQ"]);
      await _0x313822["sendMessage"](_0x117717, {
        'text': _0xcdf9d4,
        'mentions': [_0x223f15]
      });
    } else await _0xfb973b["LRGsC"](_0x5cb1f9, {
      'text': _0xcdf9d4,
      'mentions': [_0x223f15]
    });
  } catch (_0x556221) {
    try {
      if (_0x37ed4a["endsWith"](_0xfb973b["rtuVS"]) && _0xfb973b["DrEoC"](_0x223f15, _0x37ed4a)) return await _0x313822["updateBlockStatus"](_0x37ed4a, _0xfb973b["CQMLz"]), _0xfb973b["JsCjd"](_0x5cb1f9, _0xfb973b["hsCtc"]);
    } catch (_0x5e3c4f) {}
    return _0xfb973b["GXQec"](_0x5cb1f9, _0xfb973b["ZuUtR"](_0xfb973b["bZhhY"], _0x556221["message"]));
  }
};
