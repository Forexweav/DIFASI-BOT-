const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x24c760 => {
  const _0xb3523f = {
      'DhplH': function (_0x476c4f, _0x488241) {
        return _0x476c4f(_0x488241);
      },
      'HeSIh': "\u274C Only owner/sudo can use this command!",
      'kHdRo': function (_0x359957, _0x49693e) {
        return _0x359957 === _0x49693e;
      },
      'dNYQz': "none",
      'cWvdd': function (_0x41a04a, _0x240940) {
        return _0x41a04a(_0x240940);
      },
      'zzoZm': "\u274C Invalid or expired group link!",
      'boRpJ': "\u274C Reply to an image to tag the group!",
      'iGEPk': function (_0x45dc14, _0x3b388e) {
        return _0x45dc14 !== _0x3b388e;
      },
      'QXsMA': "imageMessage",
      'bwSLh': function (_0x4c008b, _0x4447ad) {
        return _0x4c008b(_0x4447ad);
      },
      'KKPMI': "\u274C The quoted message is not an image!",
      'PHxij': function (_0x99e1af, _0x489279) {
        return _0x99e1af < _0x489279;
      },
      'dUlVY': function (_0x1f8b51, _0x16c7fa) {
        return _0x1f8b51 > _0x16c7fa;
      },
      'OckHd': function (_0x45c338, _0x21489a, _0x1ce1ba) {
        return _0x45c338(_0x21489a, _0x1ce1ba);
      },
      'cWspD': "image",
      'ANOrs': function (_0x168203, _0x14204c) {
        return _0x168203 === _0x14204c;
      },
      'ZRThf': function (_0x27b2dc, _0x5ff0c3) {
        return _0x27b2dc(_0x5ff0c3);
      },
      'mdJwX': "\u274C Failed to download image.",
      'ZBQvI': "image/jpeg",
      'GREgX': function (_0x5dc9d7, _0x4c5391) {
        return _0x5dc9d7 || _0x4c5391;
      },
      'TYpvC': function (_0x335dff, _0x30e034) {
        return _0x335dff(_0x30e034);
      },
      'pPXBa': "[IMAGETAG ERROR]",
      'JTEEs': function (_0x5029af, _0x2eeba6) {
        return _0x5029af + _0x2eeba6;
      },
      'iGBHH': "\u274C Failed: "
    },
    {
      sock: _0x404689,
      msg: _0x1da226,
      jid: _0x1aee8a,
      fromGroup: _0x179a70,
      isSudo: _0x12e9a4,
      quoted: _0x3b1f34,
      reply: _0x20856d,
      args: _0xe8c9eb,
      prefix: _0xaa1161,
      command: _0x237dfd
    } = _0x24c760;
  if (!_0x12e9a4) return _0xb3523f["DhplH"](_0x20856d, _0xb3523f["HeSIh"]);
  const _0x4d8c7f = _0xb3523f["kHdRo"](_0xaa1161, _0xb3523f["dNYQz"]) || _0xb3523f["kHdRo"](_0xaa1161, '') ? '' : _0xaa1161;
  let _0x202645 = _0x179a70 ? _0x1aee8a : null,
    _0x17103c = _0xe8c9eb["join"]('\x20')["trim"]();
  const _0x568fbe = _0x17103c["match"](/\d+@g\.us/);
  if (_0x568fbe) _0x202645 = _0x568fbe[0], _0x17103c = _0x17103c["replace"](_0x202645, '')["trim"]();else {
    const _0x135b34 = _0x17103c["match"](/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x135b34) try {
      _0x202645 = await _0x404689["groupAcceptInvite"](_0x135b34[1]), _0x17103c = _0x17103c["replace"](_0x135b34[0], '')["trim"]();
    } catch (_0x2e2810) {
      return _0xb3523f["cWvdd"](_0x20856d, _0xb3523f["zzoZm"]);
    }
  }
  if (!_0x202645) return _0xb3523f["DhplH"](_0x20856d, "\u274C Provide a group link or JID.\n*Usage:* `" + _0x4d8c7f + _0x237dfd + " [link/jid] [caption]`");
  if (!_0x3b1f34?.["message"]) return _0xb3523f["cWvdd"](_0x20856d, _0xb3523f["boRpJ"]);
  const _0xa936df = _0x3b1f34["message"],
    _0x5f2873 = Object["keys"](_0xa936df)[0];
  if (_0xb3523f["iGEPk"](_0x5f2873, _0xb3523f["QXsMA"])) return _0xb3523f["bwSLh"](_0x20856d, _0xb3523f["KKPMI"]);
  try {
    const _0x4e76ac = /\+?\d[\d\s]{7,18}\d/g,
      _0xed62d1 = _0x17103c["match"](_0x4e76ac) || [];
    let _0x4e2cc0 = _0x17103c,
      _0x3c47b5 = [];
    for (let _0x1dc038 of _0xed62d1) {
      const _0x18ff92 = _0x1dc038["replace"](/\D/g, '');
      if (_0xb3523f["PHxij"](_0x18ff92["length"], 9) || _0xb3523f["dUlVY"](_0x18ff92["length"], 15)) continue;
      _0x3c47b5["push"](_0x18ff92), _0x4e2cc0 = _0x4e2cc0["replace"](_0x1dc038, '@' + _0x18ff92);
    }
    _0x3c47b5 = [...new Set(_0x3c47b5)];
    const _0x3e500d = await _0x404689["groupMetadata"](_0x202645),
      _0x39198d = _0x3e500d["participants"]["map"](_0x5dde7b => _0x5dde7b['id']),
      _0x1dc840 = [..._0x39198d, ..._0x3c47b5["map"](_0x5ecdba => jidNormalizedUser(_0x5ecdba + "@s.whatsapp.net"))],
      _0x3ac73c = await _0xb3523f["OckHd"](downloadContentFromMessage, _0xa936df["imageMessage"], _0xb3523f["cWspD"]),
      _0x4c4ae5 = [];
    for await (const _0x5517b4 of _0x3ac73c) _0x4c4ae5["push"](_0x5517b4);
    const _0x519461 = Buffer["concat"](_0x4c4ae5);
    if (!_0x519461 || _0xb3523f["ANOrs"](_0x519461["length"], 0)) return _0xb3523f["ZRThf"](_0x20856d, _0xb3523f["mdJwX"]);
    await _0x404689["sendMessage"](_0x202645, {
      'image': _0x519461,
      'mimetype': _0xb3523f["ZBQvI"],
      'caption': _0xb3523f["GREgX"](_0x4e2cc0, '‎'),
      'mentions': _0x1dc840
    }), !_0x179a70 && (await _0xb3523f["TYpvC"](_0x20856d, "\u2705 Image sent to group!\n\uD83D\uDC65 Tagged: " + _0x39198d["length"] + " members."));
  } catch (_0x18a1d8) {
    console["error"](_0xb3523f["pPXBa"], _0x18a1d8), await _0xb3523f["DhplH"](_0x20856d, _0xb3523f["JTEEs"](_0xb3523f["iGBHH"], _0x18a1d8["message"]));
  }
};
