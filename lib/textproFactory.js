'use strict';

const {
  fetchTextPro
} = require("./textpro");
module["exports"] = function makeTextProCommand(_0x20e402, _0x2d153e = '🎨', _0x3a2e94 = null, _0x3e8f8f = {}) {
  const _0x2dadcd = {
      'rKmgb': function (_0x434ba9, _0x487ca2) {
        return _0x434ba9 === _0x487ca2;
      },
      'uYZJQ': "none",
      'LqEOG': function (_0x299c28, _0x5bb20c) {
        return _0x299c28 === _0x5bb20c;
      },
      'IzoAI': function (_0xd175cd, _0x17c497) {
        return _0xd175cd == _0x17c497;
      },
      'mVDAv': function (_0xd846fa, _0x27cbe6) {
        return _0xd846fa(_0x27cbe6);
      },
      'imKel': function (_0x311fb7, _0xa7740a) {
        return _0x311fb7 > _0xa7740a;
      },
      'evFJn': function (_0x1dfbd4, _0xc7eba3) {
        return _0x1dfbd4(_0xc7eba3);
      },
      'JHfWi': function (_0x383146, _0x12b616, _0x540a47, _0x50f502) {
        return _0x383146(_0x12b616, _0x540a47, _0x50f502);
      },
      'jkMFb': function (_0x4e476a, _0x24a401) {
        return _0x4e476a < _0x24a401;
      },
      'MYzKn': "Downloaded image is empty or too small",
      'aRcrC': function (_0x41f06e, _0x5b6818, _0x4217a8) {
        return _0x41f06e(_0x5b6818, _0x4217a8);
      },
      'YxgSS': function (_0x3b43a1, _0x2875ff, _0x1d2a9f) {
        return _0x3b43a1(_0x2875ff, _0x1d2a9f);
      },
      'RtxnW': function (_0x5bb1e1, _0x1ed7fb) {
        return _0x5bb1e1(_0x1ed7fb);
      },
      'LfpeC': "ECONNABORTED",
      'JNVrs': "The API took too long to respond.",
      'fWdJS': function (_0x562b73, _0x41b629) {
        return _0x562b73 === _0x41b629;
      },
      'IwaRg': "Rate limit hit. Wait a minute.",
      'fzfHI': function (_0x4eaecb, _0x4e88d2) {
        return _0x4eaecb >= _0x4e88d2;
      },
      'moKDh': "The image server is down.",
      'oUpHM': function (_0x262622, _0x4e7a92) {
        return _0x262622(_0x4e7a92);
      },
      'IDLjV': function (_0x117285, _0x481cf2) {
        return _0x117285 + _0x481cf2;
      }
    },
    _0x3fdb14 = _0x3a2e94 || _0x2dadcd["IDLjV"](_0x20e402["charAt"](0)["toUpperCase"](), _0x20e402["slice"](1)),
    _0x28d062 = _0x3e8f8f["maxLength"] || 100,
    _0x20cbf1 = _0x3e8f8f["caption"] || ((_0x4f160d, _0x236e33) => _0x236e33 + '\x20*' + _0x4f160d + '*');
  return async function _0x18f923(_0x54fcdf) {
    const {
        sock: _0x36bf5b,
        msg: _0x2539e2,
        jid: _0x4f69af,
        reply: _0x324669,
        react: _0x34ce11,
        args = [],
        prefix: _0x2b7a16,
        command: _0x421c10
      } = _0x54fcdf,
      _0x32a2ed = _0x2dadcd["rKmgb"](_0x2b7a16, _0x2dadcd["uYZJQ"]) || _0x2dadcd["LqEOG"](_0x2b7a16, '') || _0x2dadcd["IzoAI"](_0x2b7a16, null) ? '' : _0x2b7a16,
      _0x2e33cf = '' + _0x32a2ed + _0x421c10,
      _0x595ef6 = args["join"]('\x20')["trim"]();
    if (!_0x595ef6) return _0x2dadcd["mVDAv"](_0x324669, _0x2d153e + '\x20*' + _0x3fdb14 + "*\n\nUsage: `" + _0x2e33cf + " <text>`\nExample: `" + _0x2e33cf + " Mr Blue`");
    if (_0x2dadcd["imKel"](_0x595ef6["length"], _0x28d062)) return _0x2dadcd["mVDAv"](_0x324669, "\u274C Text is too long. Keep it under " + _0x28d062 + " characters.");
    await _0x2dadcd["evFJn"](_0x34ce11, '⏳');
    try {
      const _0x57743c = await _0x2dadcd["JHfWi"](fetchTextPro, _0x20e402, _0x595ef6, {
        'timeout': _0x3e8f8f["timeout"],
        'params': _0x3e8f8f["params"]
      });
      if (!_0x57743c || _0x2dadcd["jkMFb"](_0x57743c["length"], 100)) throw new Error(_0x2dadcd["MYzKn"]);
      await _0x36bf5b["sendMessage"](_0x4f69af, {
        'image': _0x57743c,
        'caption': _0x2dadcd["aRcrC"](_0x20cbf1, _0x595ef6, _0x2d153e)
      }, {
        'quoted': _0x2539e2
      }), await _0x2dadcd["mVDAv"](_0x34ce11, '✅'), _0x2dadcd["YxgSS"](setTimeout, () => {
        _0x36bf5b["sendMessage"](_0x4f69af, {
          'react': {
            'text': '',
            'key': _0x2539e2["key"]
          }
        })["catch"](() => {});
      }, 3000);
    } catch (_0x35465a) {
      console["error"]("[TEXTPRO:" + _0x20e402 + ']', _0x35465a["message"]), await _0x2dadcd["RtxnW"](_0x34ce11, '❌');
      let _0x175249 = _0x35465a["message"];
      if (_0x2dadcd["rKmgb"](_0x35465a["code"], _0x2dadcd["LfpeC"]) || /timeout/i["test"](_0x35465a["message"])) _0x175249 = _0x2dadcd["JNVrs"];else {
        if (_0x2dadcd["fWdJS"](_0x35465a["response"]?.["status"], 429)) _0x175249 = _0x2dadcd["IwaRg"];else {
          if (_0x2dadcd["fzfHI"](_0x35465a["response"]?.["status"], 500)) _0x175249 = _0x2dadcd["moKDh"];
        }
      }
      return _0x2dadcd["oUpHM"](_0x324669, "\u274C Failed to generate *" + _0x3fdb14 + "* image.\n\n_" + _0x175249 + '_');
    }
  };
};
