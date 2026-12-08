const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x42df65 => {
  const _0x38e838 = {
      'sTAMF': function (_0xcfd25f, _0x3c53cf) {
        return _0xcfd25f(_0x3c53cf);
      },
      'RjiZl': "\u274C Only owner/sudo can use this command!",
      'RPrYp': function (_0x3aaa49, _0x36178e) {
        return _0x3aaa49 === _0x36178e;
      },
      'MxoCw': "none",
      'OPiFT': "\u274C Invalid or expired group link!",
      'EZUdB': "\u274C Reply to a sticker to tag the group!",
      'LTElw': function (_0x5872cd, _0x3c4d44) {
        return _0x5872cd !== _0x3c4d44;
      },
      'imlmv': "stickerMessage",
      'Qvhqq': "\u274C The quoted message is not a sticker!",
      'yYCYY': function (_0x9c7617, _0x4da4f0) {
        return _0x9c7617 < _0x4da4f0;
      },
      'CceXN': function (_0xd9322a, _0x2e03c2) {
        return _0xd9322a > _0x2e03c2;
      },
      'pbPyw': function (_0x10294c, _0x50a953, _0x295673) {
        return _0x10294c(_0x50a953, _0x295673);
      },
      'NbWcF': "sticker",
      'jFpgR': function (_0x1e1cb7, _0x5aca37) {
        return _0x1e1cb7(_0x5aca37);
      },
      'wbcXK': "\u274C Failed to download sticker.",
      'GFgrg': "[STICKERTAG ERROR]",
      'nsbtr': function (_0x48c1f3, _0x2ce074) {
        return _0x48c1f3 + _0x2ce074;
      },
      'rtffA': "\u274C Failed: "
    },
    {
      sock: _0x42f216,
      msg: _0x2e3f3c,
      jid: _0x4b97d4,
      fromGroup: _0x41c5c0,
      isSudo: _0x5383bd,
      quoted: _0x52a20c,
      reply: _0x2f95cd,
      args: _0x11e373,
      prefix: _0x5b50d7,
      command: _0x410d4c
    } = _0x42df65;
  if (!_0x5383bd) return _0x38e838["sTAMF"](_0x2f95cd, _0x38e838["RjiZl"]);
  const _0x425375 = _0x38e838["RPrYp"](_0x5b50d7, _0x38e838["MxoCw"]) || _0x38e838["RPrYp"](_0x5b50d7, '') ? '' : _0x5b50d7;
  let _0x55286b = _0x41c5c0 ? _0x4b97d4 : null,
    _0x153349 = _0x11e373["join"]('\x20')["trim"]();
  const _0x4953fa = _0x153349["match"](/\d+@g\.us/);
  if (_0x4953fa) _0x55286b = _0x4953fa[0], _0x153349 = _0x153349["replace"](_0x55286b, '')["trim"]();else {
    const _0x7b3fd0 = _0x153349["match"](/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x7b3fd0) try {
      _0x55286b = await _0x42f216["groupAcceptInvite"](_0x7b3fd0[1]), _0x153349 = _0x153349["replace"](_0x7b3fd0[0], '')["trim"]();
    } catch (_0x375f1f) {
      return _0x38e838["sTAMF"](_0x2f95cd, _0x38e838["OPiFT"]);
    }
  }
  if (!_0x55286b) return _0x38e838["sTAMF"](_0x2f95cd, "\u274C Provide a group link or JID since you are in DM.\n*Usage:* `" + _0x425375 + _0x410d4c + " [link/jid] [text]`");
  if (!_0x52a20c?.["message"]) return _0x38e838["sTAMF"](_0x2f95cd, _0x38e838["EZUdB"]);
  const _0x4d0663 = _0x52a20c["message"],
    _0x180b59 = Object["keys"](_0x4d0663)[0];
  if (_0x38e838["LTElw"](_0x180b59, _0x38e838["imlmv"])) return _0x38e838["sTAMF"](_0x2f95cd, _0x38e838["Qvhqq"]);
  try {
    const _0x18c7c7 = /\+?\d[\d\s]{7,18}\d/g,
      _0x32f9fb = _0x153349["match"](_0x18c7c7) || [];
    let _0x137d1f = _0x153349,
      _0x2eb7a6 = [];
    for (let _0x460ae3 of _0x32f9fb) {
      const _0x14188a = _0x460ae3["replace"](/\D/g, '');
      if (_0x38e838["yYCYY"](_0x14188a["length"], 9) || _0x38e838["CceXN"](_0x14188a["length"], 15)) continue;
      _0x2eb7a6["push"](_0x14188a), _0x137d1f = _0x137d1f["replace"](_0x460ae3, '@' + _0x14188a);
    }
    _0x2eb7a6 = [...new Set(_0x2eb7a6)];
    const _0x3a9a4d = await _0x42f216["groupMetadata"](_0x55286b),
      _0x109f15 = _0x3a9a4d["participants"]["map"](_0x4f8244 => _0x4f8244['id']),
      _0x28f160 = [..._0x109f15, ..._0x2eb7a6["map"](_0x472853 => jidNormalizedUser(_0x472853 + "@s.whatsapp.net"))],
      _0x508f13 = await _0x38e838["pbPyw"](downloadContentFromMessage, _0x4d0663["stickerMessage"], _0x38e838["NbWcF"]),
      _0xaa1c72 = [];
    for await (const _0x17ca29 of _0x508f13) _0xaa1c72["push"](_0x17ca29);
    const _0x58a4b9 = Buffer["concat"](_0xaa1c72);
    if (!_0x58a4b9 || _0x38e838["RPrYp"](_0x58a4b9["length"], 0)) return _0x38e838["jFpgR"](_0x2f95cd, _0x38e838["wbcXK"]);
    await _0x42f216["sendMessage"](_0x55286b, {
      'sticker': _0x58a4b9,
      'mentions': _0x28f160
    }), _0x137d1f && (await _0x42f216["sendMessage"](_0x55286b, {
      'text': _0x137d1f,
      'mentions': _0x28f160
    })), !_0x41c5c0 && (await _0x38e838["sTAMF"](_0x2f95cd, "\u2705 Sticker sent to group!\n\uD83D\uDC65 Tagged: " + _0x109f15["length"] + " members."));
  } catch (_0x3ab252) {
    console["error"](_0x38e838["GFgrg"], _0x3ab252), await _0x38e838["jFpgR"](_0x2f95cd, _0x38e838["nsbtr"](_0x38e838["rtffA"], _0x3ab252["message"]));
  }
};
