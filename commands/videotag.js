const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module["exports"] = async _0xcb1775 => {
  const _0x5a01fe = {
      'tKeYh': function (_0x5a721b, _0x1010ba) {
        return _0x5a721b(_0x1010ba);
      },
      'kBsEx': "\u274C Only owner/sudo can use this command!",
      'ReRbe': function (_0x2de419, _0x31ff98) {
        return _0x2de419 === _0x31ff98;
      },
      'WGSVX': "none",
      'YaxGt': function (_0xeecf4b, _0x57b115) {
        return _0xeecf4b === _0x57b115;
      },
      'HJqQC': "\u274C Invalid or expired group link!",
      'gHoCB': function (_0x14af14, _0x48b813) {
        return _0x14af14(_0x48b813);
      },
      'ZXiwX': function (_0x514a29, _0x273e97) {
        return _0x514a29(_0x273e97);
      },
      'fSymR': "\u274C Reply to a video to tag the group!",
      'SUmtK': function (_0x1a79ee, _0x43bd31) {
        return _0x1a79ee !== _0x43bd31;
      },
      'VvCaC': "videoMessage",
      'yzHgq': "\u274C The quoted message is not a video!",
      'oYCql': function (_0x936ade, _0x343386) {
        return _0x936ade < _0x343386;
      },
      'llrUx': function (_0x247117, _0x308835) {
        return _0x247117 > _0x308835;
      },
      'NPvnZ': function (_0xf8ebf1, _0x27b80e, _0x4d0ec8) {
        return _0xf8ebf1(_0x27b80e, _0x4d0ec8);
      },
      'pTqsT': "video",
      'rFquj': function (_0x23089f, _0x3fe5fd) {
        return _0x23089f === _0x3fe5fd;
      },
      'HrkQN': function (_0xb55163, _0x2fdaa5) {
        return _0xb55163(_0x2fdaa5);
      },
      'XiBml': "\u274C Failed to download video.",
      'HVJrK': "video/mp4",
      'XWaqH': function (_0x4af70d, _0x441d7f) {
        return _0x4af70d || _0x441d7f;
      },
      'WhODo': function (_0x37a90b, _0x2afbee) {
        return _0x37a90b(_0x2afbee);
      },
      'TDryj': "[VIDEOTAG ERROR]",
      'zkwbP': function (_0x425d50, _0x274216) {
        return _0x425d50(_0x274216);
      },
      'dFhbP': function (_0x1e2a0b, _0x462f25) {
        return _0x1e2a0b + _0x462f25;
      },
      'KUCJr': "\u274C Failed: "
    },
    {
      sock: _0x242bc0,
      msg: _0x2da67b,
      jid: _0x370027,
      fromGroup: _0x2d8744,
      isSudo: _0x58bac4,
      quoted: _0x2ca1e1,
      reply: _0x1bf1c6,
      args: _0xad84d,
      prefix: _0x2c6f25,
      command: _0x5894cc
    } = _0xcb1775;
  if (!_0x58bac4) return _0x5a01fe["tKeYh"](_0x1bf1c6, _0x5a01fe["kBsEx"]);
  const _0x9e7109 = _0x5a01fe["ReRbe"](_0x2c6f25, _0x5a01fe["WGSVX"]) || _0x5a01fe["YaxGt"](_0x2c6f25, '') ? '' : _0x2c6f25;
  let _0x3e5bc7 = _0x2d8744 ? _0x370027 : null,
    _0x1a87f8 = _0xad84d["join"]('\x20')["trim"]();
  const _0x27d55a = _0x1a87f8["match"](/\d+@g\.us/);
  if (_0x27d55a) _0x3e5bc7 = _0x27d55a[0], _0x1a87f8 = _0x1a87f8["replace"](_0x3e5bc7, '')["trim"]();else {
    const _0x20cdb9 = _0x1a87f8["match"](/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x20cdb9) try {
      _0x3e5bc7 = await _0x242bc0["groupAcceptInvite"](_0x20cdb9[1]), _0x1a87f8 = _0x1a87f8["replace"](_0x20cdb9[0], '')["trim"]();
    } catch (_0x52942f) {
      return _0x5a01fe["tKeYh"](_0x1bf1c6, _0x5a01fe["HJqQC"]);
    }
  }
  if (!_0x3e5bc7) return _0x5a01fe["gHoCB"](_0x1bf1c6, "\u274C Provide a group link or JID.\n*Usage:* `" + _0x9e7109 + _0x5894cc + " [link/jid] [caption]`");
  if (!_0x2ca1e1?.["message"]) return _0x5a01fe["ZXiwX"](_0x1bf1c6, _0x5a01fe["fSymR"]);
  const _0x10f33a = _0x2ca1e1["message"],
    _0x44d99f = Object["keys"](_0x10f33a)[0];
  if (_0x5a01fe["SUmtK"](_0x44d99f, _0x5a01fe["VvCaC"])) return _0x5a01fe["ZXiwX"](_0x1bf1c6, _0x5a01fe["yzHgq"]);
  try {
    const _0x3d1d2a = /\+?\d[\d\s]{7,18}\d/g,
      _0x25d487 = _0x1a87f8["match"](_0x3d1d2a) || [];
    let _0x28e94e = _0x1a87f8,
      _0x5538fc = [];
    for (let _0x387894 of _0x25d487) {
      const _0x4a49bd = _0x387894["replace"](/\D/g, '');
      if (_0x5a01fe["oYCql"](_0x4a49bd["length"], 9) || _0x5a01fe["llrUx"](_0x4a49bd["length"], 15)) continue;
      _0x5538fc["push"](_0x4a49bd), _0x28e94e = _0x28e94e["replace"](_0x387894, '@' + _0x4a49bd);
    }
    _0x5538fc = [...new Set(_0x5538fc)];
    const _0x35e74f = await _0x242bc0["groupMetadata"](_0x3e5bc7),
      _0x5a3bec = _0x35e74f["participants"]["map"](_0x585edc => _0x585edc['id']),
      _0x9724a0 = [..._0x5a3bec, ..._0x5538fc["map"](_0x52fc7b => jidNormalizedUser(_0x52fc7b + "@s.whatsapp.net"))],
      _0x47446c = await _0x5a01fe["NPvnZ"](downloadContentFromMessage, _0x10f33a["videoMessage"], _0x5a01fe["pTqsT"]),
      _0x2d3908 = [];
    for await (const _0x1c5328 of _0x47446c) _0x2d3908["push"](_0x1c5328);
    const _0xff344f = Buffer["concat"](_0x2d3908);
    if (!_0xff344f || _0x5a01fe["rFquj"](_0xff344f["length"], 0)) return _0x5a01fe["HrkQN"](_0x1bf1c6, _0x5a01fe["XiBml"]);
    await _0x242bc0["sendMessage"](_0x3e5bc7, {
      'video': _0xff344f,
      'mimetype': _0x5a01fe["HVJrK"],
      'caption': _0x5a01fe["XWaqH"](_0x28e94e, '‎'),
      'mentions': _0x9724a0
    }), !_0x2d8744 && (await _0x5a01fe["WhODo"](_0x1bf1c6, "\u2705 Video sent to group!\n\uD83D\uDC65 Tagged: " + _0x5a3bec["length"] + " members."));
  } catch (_0x5509fe) {
    console["error"](_0x5a01fe["TDryj"], _0x5509fe), await _0x5a01fe["zkwbP"](_0x1bf1c6, _0x5a01fe["dFhbP"](_0x5a01fe["KUCJr"], _0x5509fe["message"]));
  }
};
