'use strict';

const fs = require('fs'),
  path = require("path"),
  STICKER_DIR = path["join"](__dirname, '..', "assets", "stickers"),
  DELAY_MS = 800;
module["exports"] = async _0x542b70 => {
  const _0x1da458 = {
      'ObbJL': function (_0x3613e1, _0xe2f91b) {
        return _0x3613e1(_0xe2f91b);
      },
      'mTINY': function (_0x551e60, _0x13507c) {
        return _0x551e60 + _0x13507c;
      },
      'fyCci': "\u274C Cannot read assets/stickers/\n",
      'ujqVb': function (_0x338242, _0x3bcaad) {
        return _0x338242 === _0x3bcaad;
      },
      'labmc': function (_0xdb3cb1, _0x585a62) {
        return _0xdb3cb1(_0x585a62);
      },
      'fCUGs': "\u274C No .webp stickers found in assets/stickers/",
      'RuGyq': function (_0x2d76f4, _0x42f52a, _0x4811da) {
        return _0x2d76f4(_0x42f52a, _0x4811da);
      },
      'JVMfP': function (_0x418960, _0x2c65cf) {
        return _0x418960 > _0x2c65cf;
      },
      'pqEHu': function (_0x4f2446, _0x1b8e04) {
        return _0x4f2446 < _0x1b8e04;
      },
      'sYpfo': function (_0x30a98e, _0x5a6a2c) {
        return _0x30a98e === _0x5a6a2c;
      },
      'vrfcm': function (_0x1b8e6b, _0x25f69b) {
        return _0x1b8e6b - _0x25f69b;
      },
      'AArZs': function (_0x594cbc, _0x409ae4) {
        return _0x594cbc(_0x409ae4);
      },
      'ygzdu': function (_0x37b569, _0x376437) {
        return _0x37b569 === _0x376437;
      },
      'JWOxj': function (_0x58affc, _0x2a7f0c) {
        return _0x58affc < _0x2a7f0c;
      }
    },
    {
      sock: _0x51abb1,
      jid: _0x339800,
      msg: _0x3b7d2a,
      reply: _0x2336ed,
      react: _0x4e8935,
      args = []
    } = _0x542b70;
  let _0x481de0;
  try {
    _0x481de0 = fs["readdirSync"](STICKER_DIR)["filter"](_0x123587 => _0x123587["toLowerCase"]()["endsWith"](".webp"))["sort"]();
  } catch (_0x13fa6d) {
    return _0x1da458["ObbJL"](_0x2336ed, _0x1da458["mTINY"](_0x1da458["fyCci"], _0x13fa6d["message"]));
  }
  if (_0x1da458["ujqVb"](_0x481de0["length"], 0)) return _0x1da458["labmc"](_0x2336ed, _0x1da458["fCUGs"]);
  const _0x30c448 = _0x1da458["RuGyq"](parseInt, args[0], 10),
    _0x34550d = Number["isFinite"](_0x30c448) && _0x1da458["JVMfP"](_0x30c448, 0) ? Math["min"](_0x30c448, _0x481de0["length"]) : _0x481de0["length"],
    _0x405006 = _0x481de0["slice"](0, _0x34550d);
  console["log"]("[STKALL] Sending " + _0x405006["length"] + '/' + _0x481de0["length"] + " stickers to " + _0x339800), await _0x1da458["labmc"](_0x4e8935, '⏳');
  let _0x56aacd = 0,
    _0x6712ff = 0;
  const _0x1064b2 = [];
  for (let _0x4dcdab = 0; _0x1da458["pqEHu"](_0x4dcdab, _0x405006["length"]); _0x4dcdab++) {
    const _0x3d32b1 = _0x405006[_0x4dcdab];
    try {
      const _0x18641a = path["join"](STICKER_DIR, _0x3d32b1),
        _0x356b22 = fs["readFileSync"](_0x18641a);
      if (!_0x356b22 || _0x1da458["sYpfo"](_0x356b22["length"], 0)) {
        _0x6712ff++, _0x1064b2["push"](_0x3d32b1);
        continue;
      }
      await _0x51abb1["sendMessage"](_0x339800, {
        'sticker': _0x356b22
      }, {
        'quoted': _0x3b7d2a
      }), _0x56aacd++;
    } catch (_0x3daee2) {
      console["error"]("[STKALL] " + _0x3d32b1 + ':', _0x3daee2["message"]), _0x6712ff++, _0x1064b2["push"](_0x3d32b1);
    }
    _0x1da458["pqEHu"](_0x4dcdab, _0x1da458["vrfcm"](_0x405006["length"], 1)) && (await new Promise(_0x4a7eb4 => setTimeout(_0x4a7eb4, DELAY_MS)));
  }
  await _0x1da458["AArZs"](_0x4e8935, _0x1da458["JVMfP"](_0x56aacd, 0) ? '✅' : '❌');
  let _0x5d1477 = "\u2705 Sent *0* sticker" + (_0x1da458["ygzdu"](_0x56aacd, 1) ? '' : 's');
  if (_0x1da458["JVMfP"](_0x6712ff, 0)) _0x5d1477 += "\n\u26A0\uFE0F Failed: *0*";
  if (_0x1da458["JWOxj"](_0x405006["length"], _0x481de0["length"])) _0x5d1477 += "\n_(" + _0x481de0["length"] + " total available)_";
  return _0x1da458["AArZs"](_0x2336ed, _0x5d1477);
};
