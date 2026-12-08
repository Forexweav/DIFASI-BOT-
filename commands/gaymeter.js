'use strict';

module["exports"] = async _0x35dcd1 => {
  const _0x112ca9 = {
      'hPypG': function (_0x406547, _0x287349) {
        return _0x406547 > _0x287349;
      },
      'zTDez': "image",
      'gDDBK': "https://i.imgur.com/2wzGhpF.jpeg",
      'LcaPU': function (_0x2b8e11, _0x98f957) {
        return _0x2b8e11 + _0x98f957;
      },
      'kHPnw': function (_0x157fbd, _0x2faba3) {
        return _0x157fbd * _0x2faba3;
      },
      'cgtRi': function (_0x3831b1, _0x110610) {
        return _0x3831b1 * _0x110610;
      },
      'GmAsQ': function (_0x33235c, _0x3f6548) {
        return _0x33235c / _0x3f6548;
      },
      'UxiSW': function (_0x540e51, _0x51dd19) {
        return _0x540e51 - _0x51dd19;
      },
      'LiPWU': function (_0x5651d5, _0x2bfb97) {
        return _0x5651d5 + _0x2bfb97;
      },
      'PaRFE': function (_0x1c2eb6, _0x4e6223) {
        return _0x1c2eb6 + _0x4e6223;
      },
      'VWvma': function (_0x1999cc, _0x4ffebc) {
        return _0x1999cc + _0x4ffebc;
      },
      'bwmuz': function (_0x21a902, _0x53087e) {
        return _0x21a902 + _0x53087e;
      },
      'jveNw': "[GAYMETER_CMD]",
      'iJKWE': function (_0x183fd9, _0x3dff81) {
        return _0x183fd9(_0x3dff81);
      },
      'qyWxn': "\u274C Failed to run the gay meter. Try again later."
    },
    {
      sock: _0x4bad60,
      jid: _0x29f1c2,
      msg: _0x37a4ff,
      sender: _0x2bbacb,
      quoted: _0x16f15f,
      reply: _0x325535
    } = _0x35dcd1;
  let _0x4137d6 = _0x2bbacb;
  const _0x1960b4 = _0x37a4ff["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["mentionedJid"] || [];
  if (_0x112ca9["hPypG"](_0x1960b4["length"], 0)) _0x4137d6 = _0x1960b4[0];else _0x16f15f?.["sender"] && (_0x4137d6 = _0x16f15f["sender"]);
  try {
    let _0x99ab35;
    try {
      _0x99ab35 = await _0x4bad60["profilePictureUrl"](_0x4137d6, _0x112ca9["zTDez"]);
    } catch {
      _0x99ab35 = _0x112ca9["gDDBK"];
    }
    const _0x5c6899 = _0x112ca9["LcaPU"](Math["floor"](_0x112ca9["kHPnw"](Math["random"](), 16)), 83),
      _0x5c95ce = Math["floor"](_0x112ca9["cgtRi"](_0x112ca9["GmAsQ"](_0x5c6899, 100), 10)),
      _0x4c2b22 = _0x112ca9["UxiSW"](10, _0x5c95ce),
      _0x2ce5cc = _0x112ca9["LiPWU"]('🌈'["repeat"](_0x5c95ce), '⬛'["repeat"](_0x4c2b22)),
      _0x3ac78e = _0x4137d6["split"]('@')[0],
      _0x437875 = _0x112ca9["PaRFE"](_0x112ca9["VWvma"](_0x112ca9["VWvma"](_0x112ca9["bwmuz"]("\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08 *GAY METER* \uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08\n\n", "\uD83D\uDC64 *User:* @" + _0x3ac78e + '\x0a'), "\uD83D\uDCCA *Result:* *" + _0x5c6899 + "%* Gay \uD83E\uDD84\n\n"), '[\x20' + _0x2ce5cc + " ]\n\n"), "\uD83E\uDDD0 _Bruh? Why are you Gay?_");
    await _0x4bad60["sendMessage"](_0x29f1c2, {
      'image': {
        'url': _0x99ab35
      },
      'caption': _0x437875,
      'mentions': [_0x4137d6]
    }, {
      'quoted': _0x37a4ff
    });
  } catch (_0x2546ac) {
    return console["error"](_0x112ca9["jveNw"], _0x2546ac["message"]), _0x112ca9["iJKWE"](_0x325535, _0x112ca9["qyWxn"]);
  }
};
