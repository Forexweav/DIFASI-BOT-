'use strict';

const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  sharp = require("sharp");
module["exports"] = async function applyImageEffect(_0x224e69, _0x3ece8b) {
  const _0x4bc9cb = {
      'DxvSu': function (_0x83d5e5, _0x5b7146) {
        return _0x83d5e5 && _0x5b7146;
      },
      'tqQwu': function (_0x56ce83, _0x59cebe) {
        return _0x56ce83 === _0x59cebe;
      },
      'vBpCU': "none",
      'giAAc': function (_0x360096, _0x184be2) {
        return _0x360096 == _0x184be2;
      },
      'OIsHb': function (_0x3d4ec0, _0x180e45) {
        return _0x3d4ec0(_0x180e45);
      },
      'NWGUW': function (_0x2762ed, _0x53ce2e, _0x22e3b2, _0x3393b2, _0x50f6ea) {
        return _0x2762ed(_0x53ce2e, _0x22e3b2, _0x3393b2, _0x50f6ea);
      },
      'zcIQi': "buffer",
      'zBBoL': "Failed to download media",
      'SyfdI': function (_0x19a04c, _0x338cc2) {
        return _0x19a04c(_0x338cc2);
      },
      'yZANb': function (_0x5114ce, _0x56c4ed) {
        return _0x5114ce(_0x56c4ed);
      }
    },
    {
      sock: _0x38157a,
      msg: _0x32a7b4,
      jid: _0x2b1831,
      reply: _0x1d0535,
      quoted: _0x6fc1e9,
      prefix: _0x472e20,
      command: _0x30c2ba
    } = _0x224e69,
    _0x7be920 = _0x6fc1e9 && _0x6fc1e9["message"] && (_0x6fc1e9["message"]["imageMessage"] || _0x6fc1e9["message"]["stickerMessage"]),
    _0x1c5fac = _0x32a7b4["message"] && (_0x32a7b4["message"]["imageMessage"] || _0x32a7b4["message"]["stickerMessage"]);
  if (_0x4bc9cb["DxvSu"](!_0x7be920, !_0x1c5fac)) {
    const _0x33946d = _0x4bc9cb["tqQwu"](_0x472e20, _0x4bc9cb["vBpCU"]) || _0x4bc9cb["tqQwu"](_0x472e20, '') || _0x4bc9cb["giAAc"](_0x472e20, null) ? '' : _0x472e20,
      _0xc28f70 = '' + _0x33946d + _0x30c2ba;
    return _0x4bc9cb["OIsHb"](_0x1d0535, "\uD83D\uDDBC\uFE0F *Usage:* Reply to an image/sticker with `" + _0xc28f70 + '`');
  }
  const _0xc65c68 = _0x7be920 ? _0x6fc1e9 : _0x32a7b4;
  try {
    const _0x16e2cc = await _0x4bc9cb["NWGUW"](downloadMediaMessage, _0xc65c68, _0x4bc9cb["zcIQi"], {}, {
      'logger': console
    });
    if (!_0x16e2cc) throw new Error(_0x4bc9cb["zBBoL"]);
    let _0x31326d = await _0x4bc9cb["SyfdI"](_0x3ece8b, _0x4bc9cb["OIsHb"](sharp, _0x16e2cc));
    _0x31326d = await _0x31326d["jpeg"]({
      'quality': 0x5a
    })["toBuffer"](), await _0x38157a["sendMessage"](_0x2b1831, {
      'image': _0x31326d,
      'caption': "\u2728 *" + _0x30c2ba["toUpperCase"]() + "* applied."
    }, {
      'quoted': _0x32a7b4
    });
  } catch (_0x28c3ae) {
    return console["error"]("[IMG_" + _0x30c2ba["toUpperCase"]() + ']', _0x28c3ae["message"]), _0x4bc9cb["yZANb"](_0x1d0535, "\u274C Failed to process image.\n_Reason: " + _0x28c3ae["message"] + '_');
  }
};
