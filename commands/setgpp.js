const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x424613 => {
  const _0x29a36a = {
      'ZkwJS': function (_0x146133, _0x5839ba) {
        return _0x146133(_0x5839ba);
      },
      'raWKE': "\u274C _Please Use in a group!_",
      'BjrJT': function (_0x5c6de3, _0x288a1e) {
        return _0x5c6de3 + _0x288a1e;
      },
      'vfeER': "@s.whatsapp.net",
      'WpyHg': "\u274C _You must be admin first!_",
      'fYImA': function (_0x2492a7, _0x5649e6) {
        return _0x2492a7 && _0x5649e6;
      },
      'GUzun': "\u274C _You are not an Admin!_",
      'clFVx': "\u274C _Reply to an image!_",
      'QdZAL': function (_0x5aee4d, _0x17a4e3, _0x4360ed) {
        return _0x5aee4d(_0x17a4e3, _0x4360ed);
      },
      'hvZUA': "image",
      'KVhHK': function (_0x5b03e9, _0x36a22d) {
        return _0x5b03e9(_0x36a22d);
      },
      'JsVFZ': "\u2705 _Group icon updated!_",
      'mUgVb': function (_0x3ebe33, _0x4fa9a6) {
        return _0x3ebe33 + _0x4fa9a6;
      },
      'SgbUo': "\u274C Failed: "
    },
    {
      sock: _0x25d1fa,
      jid: _0x15e30c,
      reply: _0x22965b,
      quoted: _0x29a319,
      fromGroup: _0x3b5b0f,
      isOwner: _0x354883,
      isSudo: _0x389371
    } = _0x424613;
  if (!_0x3b5b0f) return _0x29a36a["ZkwJS"](_0x22965b, _0x29a36a["raWKE"]);
  if (!_0x389371) {
    const _0x525529 = await _0x25d1fa["groupMetadata"](_0x15e30c)["catch"](() => null),
      _0x389382 = _0x29a36a["BjrJT"](_0x25d1fa["user"]['id']["split"](':')[0], _0x29a36a["vfeER"]),
      _0x5b73bd = _0x525529?.["participants"]?.["find"](_0x494bda => _0x494bda['id']["includes"](_0x389382["split"]('@')[0]))?.["admin"];
    if (!_0x5b73bd) return _0x29a36a["ZkwJS"](_0x22965b, _0x29a36a["WpyHg"]);
    const _0x576334 = _0x424613["sender"],
      _0x417c38 = _0x525529?.["participants"]?.["find"](_0x5cc630 => _0x5cc630['id']["includes"](_0x424613["senderNum"]))?.["admin"];
    if (_0x29a36a["fYImA"](!_0x417c38, !_0x389371)) return _0x29a36a["ZkwJS"](_0x22965b, _0x29a36a["GUzun"]);
  }
  const _0xee0444 = _0x29a319?.["message"]?.["imageMessage"];
  if (!_0xee0444) return _0x29a36a["ZkwJS"](_0x22965b, _0x29a36a["clFVx"]);
  try {
    const _0x2a8b15 = await _0x29a36a["QdZAL"](downloadContentFromMessage, _0xee0444, _0x29a36a["hvZUA"]),
      _0x3e357d = [];
    for await (const _0xd5d171 of _0x2a8b15) _0x3e357d["push"](_0xd5d171);
    const _0x23f55 = Buffer["concat"](_0x3e357d);
    await _0x25d1fa["updateProfilePicture"](_0x15e30c, _0x23f55), await _0x29a36a["KVhHK"](_0x22965b, _0x29a36a["JsVFZ"]);
  } catch (_0x6abcc7) {
    await _0x29a36a["ZkwJS"](_0x22965b, _0x29a36a["mUgVb"](_0x29a36a["SgbUo"], _0x6abcc7["message"]));
  }
};
