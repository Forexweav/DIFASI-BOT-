const fs = require('fs'),
  path = require("path"),
  {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    jidToNum
  } = require("../lib/utils"),
  getConfig = () => {
    const _0x328fa5 = {
      'Ndzai': "data",
      'kmeSo': "config.json",
      'MEeWm': "utf8"
    };
    try {
      const _0x4711cf = path["join"](__dirname, '..', _0x328fa5["Ndzai"], _0x328fa5["kmeSo"]),
        _0x183e4a = fs["readFileSync"](_0x4711cf, _0x328fa5["MEeWm"]);
      return JSON["parse"](_0x183e4a);
    } catch {
      return {};
    }
  },
  getBotName = () => {
    const _0x57560d = {
        'zpVKZ': function (_0x4e7e10) {
          return _0x4e7e10();
        },
        'wEyFS': function (_0x3088c8, _0x333e72) {
          return _0x3088c8(_0x333e72);
        },
        'nuDEt': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16"
      },
      _0xb9a624 = _0x57560d["zpVKZ"](getConfig);
    return _0xb9a624["botName"] && _0x57560d["wEyFS"](String, _0xb9a624["botName"])["trim"]() || _0x57560d["nuDEt"];
  },
  getOwner = () => {
    const _0x2aa9f7 = {
        'rpGhT': function (_0x31e329) {
          return _0x31e329();
        },
        'vsYfx': function (_0x24d729, _0x24521c) {
          return _0x24d729(_0x24521c);
        }
      },
      _0x5246d0 = _0x2aa9f7["rpGhT"](getConfig);
    return _0x5246d0["ownerNumber"] && _0x2aa9f7["vsYfx"](String, _0x5246d0["ownerNumber"])["trim"]() || '';
  },
  downloadVO = async (_0x567094, _0x10e311) => {
    const _0x8fa4b8 = {
        'bdBLB': function (_0x2d1f96, _0x251986, _0x4e39e0) {
          return _0x2d1f96(_0x251986, _0x4e39e0);
        }
      },
      _0x516fe9 = await _0x8fa4b8["bdBLB"](downloadContentFromMessage, _0x567094, _0x10e311);
    let _0x7f373e = Buffer["from"]([]);
    for await (const _0xc5e638 of _0x516fe9) {
      _0x7f373e = Buffer["concat"]([_0x7f373e, _0xc5e638]);
    }
    return _0x7f373e;
  };
module["exports"] = async _0x2f6e6b => {
  const _0x5231c2 = {
      'daLrL': function (_0x15e181, _0x420262) {
        return _0x15e181(_0x420262);
      },
      'SOgkU': "\u274C Only owner/sudo can use this command!",
      'kztDW': function (_0x41c29b, _0xf1ebb4) {
        return _0x41c29b === _0xf1ebb4;
      },
      'GTBHk': "vv2",
      'IQgNk': "\u274C Reply to a view-once message!\nUsage: .vv2 (reply to view-once)",
      'BVVOv': "\u274C Reply to a view-once message!\nUsage: .vv (reply to view-once)",
      'PMohw': "\u274C The replied message is not a view-once message!",
      'UdICb': function (_0xb244c1, _0xb7665c) {
        return _0xb244c1 === _0xb7665c;
      },
      'Cfagx': "\u23F3 Revealing view-once...",
      'IBqpy': function (_0x550ba3) {
        return _0x550ba3();
      },
      'xpDTC': function (_0x43d23d, _0x5d5021) {
        return _0x43d23d + _0x5d5021;
      },
      'SyBvu': function (_0x2f2a3c) {
        return _0x2f2a3c();
      },
      'LbgwJ': "@s.whatsapp.net",
      'TinNA': function (_0x2d80e2, _0x360bb4) {
        return _0x2d80e2 === _0x360bb4;
      },
      'bJVGb': function (_0x444a2d, _0x1d2b28, _0x14bc5f) {
        return _0x444a2d(_0x1d2b28, _0x14bc5f);
      },
      'pvlqV': "image",
      'LwEvn': function (_0x55b538, _0x504d18) {
        return _0x55b538 + _0x504d18;
      },
      'EYbAU': "VIEW ONCE FORWARDED\n",
      'jhkOn': "From: +",
      'QRWhl': "Chat: ",
      'qWOLn': "Powered by ",
      'qjlvv': " \uD83D\uDD25",
      'TPIHx': "image/jpeg",
      'iPWaz': function (_0x3ed887, _0x3bb56a) {
        return _0x3ed887 === _0x3bb56a;
      },
      'uYqUJ': "video",
      'CRytQ': function (_0x465b92, _0x1d87d7) {
        return _0x465b92 + _0x1d87d7;
      },
      'iWkVY': function (_0x13aa1b, _0x55626d) {
        return _0x13aa1b + _0x55626d;
      },
      'VqMjA': function (_0x6b399c, _0xe86b29) {
        return _0x6b399c(_0xe86b29);
      },
      'uNXev': function (_0x416035, _0x2aa989) {
        return _0x416035 + _0x2aa989;
      },
      'ymCrY': "video/mp4",
      'jTAfA': function (_0x3244bc, _0x8c6a9b) {
        return _0x3244bc(_0x8c6a9b);
      },
      'SKjhm': "\u274C Could not extract media from view-once message!",
      'SUogy': function (_0xb5cee, _0x4f8d37) {
        return _0xb5cee + _0x4f8d37;
      },
      'CiUEx': "\u274C Failed to reveal: "
    },
    {
      reply: _0x38041a,
      sock: _0x4f7ec1,
      jid: _0x3f4fe4,
      msg: _0x3e5b87,
      quoted: _0x2d930d,
      command: _0x5a2e79,
      isSudo: _0x644b80,
      sender: _0x4a1595
    } = _0x2f6e6b;
  if (!_0x644b80) return _0x5231c2["daLrL"](_0x38041a, _0x5231c2["SOgkU"]);
  if (!_0x2d930d) return _0x5231c2["daLrL"](_0x38041a, _0x5231c2["kztDW"](_0x5a2e79, _0x5231c2["GTBHk"]) ? _0x5231c2["IQgNk"] : _0x5231c2["BVVOv"]);
  const _0x2ff7d4 = _0x2d930d["message"],
    _0x20f01b = _0x2ff7d4?.["viewOnceMessage"]?.["message"] || _0x2ff7d4?.["viewOnceMessageV2"]?.["message"] || _0x2ff7d4?.["viewOnceMessageV2Extension"]?.["message"] || _0x2ff7d4,
    _0x4ea7a3 = _0x20f01b?.["imageMessage"],
    _0x4a034a = _0x20f01b?.["videoMessage"],
    _0x4f0838 = _0x2ff7d4?.["viewOnceMessage"] || _0x2ff7d4?.["viewOnceMessageV2"] || _0x2ff7d4?.["viewOnceMessageV2Extension"] || _0x4ea7a3?.["viewOnce"] || _0x4a034a?.["viewOnce"];
  if (!_0x4f0838) return _0x5231c2["daLrL"](_0x38041a, _0x5231c2["PMohw"]);
  _0x5231c2["UdICb"](_0x5a2e79, 'vv') && (await _0x5231c2["daLrL"](_0x38041a, _0x5231c2["Cfagx"]));
  const _0x3d63bd = _0x5231c2["IBqpy"](getBotName),
    _0x1d4a9a = _0x5231c2["xpDTC"](_0x5231c2["SyBvu"](getOwner), _0x5231c2["LbgwJ"]),
    _0x2d61d7 = _0x5231c2["TinNA"](_0x5a2e79, _0x5231c2["GTBHk"]) ? _0x1d4a9a : _0x3f4fe4;
  try {
    if (_0x4ea7a3) {
      const _0x80026e = await _0x5231c2["bJVGb"](downloadVO, _0x4ea7a3, _0x5231c2["pvlqV"]);
      _0x5231c2["kztDW"](_0x5a2e79, _0x5231c2["GTBHk"]) && (await _0x4f7ec1["sendMessage"](_0x2d61d7, {
        'text': _0x5231c2["xpDTC"](_0x5231c2["xpDTC"](_0x5231c2["xpDTC"](_0x5231c2["xpDTC"](_0x5231c2["LwEvn"](_0x5231c2["EYbAU"], _0x5231c2["jhkOn"]), _0x5231c2["daLrL"](jidToNum, _0x4a1595)), '\x0a'), _0x5231c2["QRWhl"]), _0x3f4fe4)
      })), await _0x4f7ec1["sendMessage"](_0x2d61d7, {
        'image': _0x80026e,
        'caption': _0x4ea7a3["caption"] || _0x5231c2["xpDTC"](_0x5231c2["LwEvn"](_0x5231c2["qWOLn"], _0x3d63bd), _0x5231c2["qjlvv"]),
        'mimetype': _0x5231c2["TPIHx"]
      }, {
        'quoted': _0x5231c2["iPWaz"](_0x5a2e79, 'vv') ? _0x3e5b87 : undefined
      });
    } else {
      if (_0x4a034a) {
        const _0x1df708 = await _0x5231c2["bJVGb"](downloadVO, _0x4a034a, _0x5231c2["uYqUJ"]);
        _0x5231c2["iPWaz"](_0x5a2e79, _0x5231c2["GTBHk"]) && (await _0x4f7ec1["sendMessage"](_0x2d61d7, {
          'text': _0x5231c2["LwEvn"](_0x5231c2["xpDTC"](_0x5231c2["CRytQ"](_0x5231c2["CRytQ"](_0x5231c2["iWkVY"](_0x5231c2["EYbAU"], _0x5231c2["jhkOn"]), _0x5231c2["VqMjA"](jidToNum, _0x4a1595)), '\x0a'), _0x5231c2["QRWhl"]), _0x3f4fe4)
        })), await _0x4f7ec1["sendMessage"](_0x2d61d7, {
          'video': _0x1df708,
          'caption': _0x4a034a["caption"] || _0x5231c2["uNXev"](_0x5231c2["xpDTC"](_0x5231c2["qWOLn"], _0x3d63bd), _0x5231c2["qjlvv"]),
          'mimetype': _0x5231c2["ymCrY"]
        }, {
          'quoted': _0x5231c2["kztDW"](_0x5a2e79, 'vv') ? _0x3e5b87 : undefined
        });
      } else await _0x5231c2["jTAfA"](_0x38041a, _0x5231c2["SKjhm"]);
    }
  } catch (_0x109439) {
    await _0x5231c2["jTAfA"](_0x38041a, _0x5231c2["SUogy"](_0x5231c2["CiUEx"], _0x109439["message"]));
  }
};
