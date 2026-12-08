const fs = require('fs'),
  path = require("path"),
  IMAGE_PATH = path["join"](__dirname, '..', "assets", "botimage.jpg"),
  BACKUP_PATH = path["join"](__dirname, '..', "assets", "backup", "botimage.jpg");
module["exports"] = async _0xbd90a1 => {
  const _0x5a33fe = {
      'EUCuP': "\u274C *Owner/Sudo only!*",
      'OeIgx': function (_0x39ac83, _0x216114) {
        return _0x39ac83 + _0x216114;
      },
      'yGNsn': function (_0x4e7a8a, _0x86d2b5) {
        return _0x4e7a8a + _0x86d2b5;
      },
      'IZODC': "\u274C *BACKUP NOT FOUND*\n",
      'dHTEL': "*Current Menu Image Mantained:*\n",
      'mvWQJ': "`Try again Later`",
      'kAaPZ': "Initialising \u23F3\u2026",
      'WMORZ': "File copy failed \u2014 image not found after write",
      'FAnpk': function (_0x594cb4, _0x395b8e) {
        return _0x594cb4 + _0x395b8e;
      },
      'kARmG': function (_0x377b4f, _0x56f71c) {
        return _0x377b4f + _0x56f71c;
      },
      'wUKaE': "\u2705 *Operation successful!*\n_Menu image restored to default. Send_ `",
      'JDBlP': "menu` _to preview._",
      'gBRFt': "\u2705 *Menu image restored to default!*",
      'IeLWU': function (_0xf45e65, _0x2d431f) {
        return _0xf45e65 + _0x2d431f;
      },
      'SRrnZ': function (_0x1c6f46, _0x48b540) {
        return _0x1c6f46 + _0x48b540;
      },
      'kXJPF': "\u274C *Failed:* *",
      'MPdDL': function (_0x56a901, _0x3f2aa6) {
        return _0x56a901 + _0x3f2aa6;
      },
      'VmJQb': function (_0x18003d, _0x2f7a98) {
        return _0x18003d + _0x2f7a98;
      }
    },
    {
      sock: _0x380622,
      msg: _0x180572,
      jid: _0x34125d,
      isSudo: _0x4292f4
    } = _0xbd90a1;
  if (!_0x4292f4) return _0xbd90a1["reply"](_0x5a33fe["EUCuP"]);
  if (!fs["existsSync"](BACKUP_PATH)) return _0xbd90a1["reply"](_0x5a33fe["OeIgx"](_0x5a33fe["yGNsn"](_0x5a33fe["IZODC"], _0x5a33fe["dHTEL"]), _0x5a33fe["mvWQJ"]));
  let _0x3f167;
  try {
    _0x3f167 = await _0x380622["sendMessage"](_0x34125d, {
      'text': _0x5a33fe["kAaPZ"]
    }, {
      'quoted': _0x180572
    });
  } catch (_0x6d2969) {}
  try {
    fs["existsSync"](IMAGE_PATH) && fs["unlinkSync"](IMAGE_PATH);
    fs["copyFileSync"](BACKUP_PATH, IMAGE_PATH);
    if (!fs["existsSync"](IMAGE_PATH)) throw new Error(_0x5a33fe["WMORZ"]);
    if (_0x3f167?.["key"]) try {
      await _0x380622["sendMessage"](_0x34125d, {
        'text': _0x5a33fe["FAnpk"](_0x5a33fe["kARmG"](_0x5a33fe["wUKaE"], _0xbd90a1["prefix"] || '.'), _0x5a33fe["JDBlP"]),
        'edit': _0x3f167["key"]
      });
    } catch (_0x49c3d1) {
      await _0xbd90a1["reply"](_0x5a33fe["gBRFt"]);
    } else await _0xbd90a1["reply"](_0x5a33fe["gBRFt"]);
  } catch (_0x349d5e) {
    if (_0x3f167?.["key"]) try {
      await _0x380622["sendMessage"](_0x34125d, {
        'text': _0x5a33fe["IeLWU"](_0x5a33fe["SRrnZ"](_0x5a33fe["kXJPF"], _0x349d5e["message"]), '*'),
        'edit': _0x3f167["key"]
      });
    } catch (_0x2bce66) {
      await _0xbd90a1["reply"](_0x5a33fe["MPdDL"](_0x5a33fe["MPdDL"](_0x5a33fe["kXJPF"], _0x349d5e["message"]), '*'));
    } else await _0xbd90a1["reply"](_0x5a33fe["SRrnZ"](_0x5a33fe["VmJQb"](_0x5a33fe["kXJPF"], _0x349d5e["message"]), '*'));
  }
};
