const fs = require('fs'),
  path = require("path"),
  STICKER_DIR = path["join"](__dirname, '..', "src", "stickers"),
  DB_FILE = path["join"](STICKER_DIR, "stickers.json");
module["exports"] = async _0x4024ec => {
  const _0x479b5a = {
      'IGIZs': function (_0xde252b, _0xa23641) {
        return _0xde252b(_0xa23641);
      },
      'QAwki': "\u274C Only sudo/owner can clear sticker commands.",
      'DLXZz': ".webp",
      'EBKFW': function (_0x1dbd77, _0x2315f2) {
        return _0x1dbd77(_0x2315f2);
      },
      'wEZME': "\uD83E\uDDF9 All sticker commands have been cleared.",
      'YvMRw': function (_0x2d4af5, _0x5c6332) {
        return _0x2d4af5 + _0x5c6332;
      },
      'qdhGL': "\u274C Failed to clear sticker commands: "
    },
    {
      reply: _0x463465,
      isSudo: _0x5c928d
    } = _0x4024ec;
  if (!_0x5c928d) return _0x479b5a["IGIZs"](_0x463465, _0x479b5a["QAwki"]);
  try {
    fs["writeFileSync"](DB_FILE, '{}');
    if (fs["existsSync"](STICKER_DIR)) for (const _0x540e7f of fs["readdirSync"](STICKER_DIR)) {
      _0x540e7f["endsWith"](_0x479b5a["DLXZz"]) && fs["unlinkSync"](path["join"](STICKER_DIR, _0x540e7f));
    }
    return _0x479b5a["EBKFW"](_0x463465, _0x479b5a["wEZME"]);
  } catch (_0x5dc26e) {
    return _0x479b5a["IGIZs"](_0x463465, _0x479b5a["YvMRw"](_0x479b5a["qdhGL"], _0x5dc26e["message"]));
  }
};
