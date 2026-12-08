const fs = require('fs'),
  path = require("path"),
  IMAGE_PATH = path["join"](__dirname, '..', "assets", "botimage.jpg"),
  BACKUP_PATH = path["join"](__dirname, '..', "assets", "backup", "botimage.jpg");
module["exports"] = async _0xbb1197 => {
  const _0x262c35 = {
      'QpLOV': "\u274C *Owner/Sudo only!*",
      'ZanCY': function (_0x135bd4, _0x3ddd84) {
        return _0x135bd4 + _0x3ddd84;
      },
      'XHUjR': function (_0x3ee5dc, _0x3f242e) {
        return _0x3ee5dc + _0x3f242e;
      },
      'lPAPX': "\u274C *BACKUP NOT FOUND*\n",
      'uUWuq': "*Current Menu Image Mantained:*\n",
      'DVTyz': "`Try again Later`",
      'DDabR': "Initialising \u23F3\u2026",
      'ogpeG': "File copy failed \u2014 image not found after write",
      'HYdaD': function (_0x4ce111, _0xe83e9b) {
        return _0x4ce111 + _0xe83e9b;
      },
      'TaBJA': "\u2705 *Operation successful!*\n_Menu image restored to default. Send_ `",
      'ccrgG': "menu` _to preview._",
      'JzrTh': "\u2705 *Menu image restored to default!*",
      'djdBf': function (_0x18ec4, _0x139e3a) {
        return _0x18ec4 + _0x139e3a;
      },
      'mILek': "\u274C *Failed:* *"
    },
    {
      sock: _0x3b0b75,
      msg: _0x5d737d,
      jid: _0x2b03f8,
      isSudo: _0x4a23d5
    } = _0xbb1197;
  if (!_0x4a23d5) return _0xbb1197["reply"](_0x262c35["QpLOV"]);
  if (!fs["existsSync"](BACKUP_PATH)) return _0xbb1197["reply"](_0x262c35["ZanCY"](_0x262c35["XHUjR"](_0x262c35["lPAPX"], _0x262c35["uUWuq"]), _0x262c35["DVTyz"]));
  let _0x217596;
  try {
    _0x217596 = await _0x3b0b75["sendMessage"](_0x2b03f8, {
      'text': _0x262c35["DDabR"]
    }, {
      'quoted': _0x5d737d
    });
  } catch (_0x153258) {}
  try {
    fs["existsSync"](IMAGE_PATH) && fs["unlinkSync"](IMAGE_PATH);
    fs["copyFileSync"](BACKUP_PATH, IMAGE_PATH);
    if (!fs["existsSync"](IMAGE_PATH)) throw new Error(_0x262c35["ogpeG"]);
    if (_0x217596?.["key"]) try {
      await _0x3b0b75["sendMessage"](_0x2b03f8, {
        'text': _0x262c35["XHUjR"](_0x262c35["HYdaD"](_0x262c35["TaBJA"], _0xbb1197["prefix"] || '.'), _0x262c35["ccrgG"]),
        'edit': _0x217596["key"]
      });
    } catch (_0x2aded4) {
      await _0xbb1197["reply"](_0x262c35["JzrTh"]);
    } else await _0xbb1197["reply"](_0x262c35["JzrTh"]);
  } catch (_0x4c048b) {
    if (_0x217596?.["key"]) try {
      await _0x3b0b75["sendMessage"](_0x2b03f8, {
        'text': _0x262c35["djdBf"](_0x262c35["ZanCY"](_0x262c35["mILek"], _0x4c048b["message"]), '*'),
        'edit': _0x217596["key"]
      });
    } catch (_0xb031ed) {
      await _0xbb1197["reply"](_0x262c35["XHUjR"](_0x262c35["XHUjR"](_0x262c35["mILek"], _0x4c048b["message"]), '*'));
    } else await _0xbb1197["reply"](_0x262c35["djdBf"](_0x262c35["XHUjR"](_0x262c35["mILek"], _0x4c048b["message"]), '*'));
  }
};
