const QRCode = require("qrcode"),
  path = require("path"),
  fs = require('fs'),
  {
    tmpdir
  } = require('os');
module["exports"] = async _0x440187 => {
  const _0x1832d4 = {
      'ZRrcj': function (_0x1a1ab5, _0x960b51) {
        return _0x1a1ab5(_0x960b51);
      },
      'zBJkh': "\u274C Provide text to generate QR code!\n_Example: .qrcode Hello World_",
      'eHnmT': function (_0x25555a, _0x10d168) {
        return _0x25555a > _0x10d168;
      },
      'vvVkW': "\u274C Text too long! Maximum 500 characters.",
      'CbaiL': "\u23F3 *Generating QR code...*",
      'EXZAO': function (_0xb3d2b6) {
        return _0xb3d2b6();
      },
      'OPLuy': "#000000",
      'BDqPz': "#ffffff",
      'FTyHf': function (_0x255951, _0x201112) {
        return _0x255951 > _0x201112;
      },
      'gRUDZ': function (_0x14dbd5, _0x4c065a) {
        return _0x14dbd5 + _0x4c065a;
      },
      'xDVfC': "...",
      'qWfNc': "image/png",
      'TXaOP': function (_0x5f1b8f, _0x326053) {
        return _0x5f1b8f(_0x326053);
      }
    },
    {
      reply: _0x42bd6b,
      sock: _0x4c3b96,
      jid: _0x5ef00d,
      msg: _0x3246ad,
      args: _0x3889fd
    } = _0x440187;
  if (!_0x3889fd["length"]) return _0x1832d4["ZRrcj"](_0x42bd6b, _0x1832d4["zBJkh"]);
  const _0x33d7f8 = _0x3889fd["join"]('\x20');
  if (_0x1832d4["eHnmT"](_0x33d7f8["length"], 500)) return _0x1832d4["ZRrcj"](_0x42bd6b, _0x1832d4["vvVkW"]);
  await _0x1832d4["ZRrcj"](_0x42bd6b, _0x1832d4["CbaiL"]);
  try {
    const _0x17fbe6 = path["join"](_0x1832d4["EXZAO"](tmpdir), "vanguard_qr_" + Date["now"]() + ".png");
    await QRCode["toFile"](_0x17fbe6, _0x33d7f8, {
      'width': 0x200,
      'margin': 0x2,
      'color': {
        'dark': _0x1832d4["OPLuy"],
        'light': _0x1832d4["BDqPz"]
      }
    });
    const _0x753fe5 = fs["readFileSync"](_0x17fbe6);
    await _0x4c3b96["sendMessage"](_0x5ef00d, {
      'image': _0x753fe5,
      'caption': "\u2705 *QR Code Generated!*\n\uD83D\uDCDD Content: _" + (_0x1832d4["FTyHf"](_0x33d7f8["length"], 50) ? _0x1832d4["gRUDZ"](_0x33d7f8["slice"](0, 50), _0x1832d4["xDVfC"]) : _0x33d7f8) + '_',
      'mimetype': _0x1832d4["qWfNc"]
    }, {
      'quoted': _0x3246ad
    }), fs["unlinkSync"](_0x17fbe6);
  } catch (_0x4f09d7) {
    await _0x1832d4["TXaOP"](_0x42bd6b, "\u274C Failed to generate QR code: " + _0x4f09d7["message"]);
  }
};
