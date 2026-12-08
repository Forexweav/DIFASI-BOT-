const fs = require('fs'),
  path = require("path"),
  {
    listMappings
  } = require("../lib/stickerCmdHelper"),
  STICKER_DIR = path["join"](__dirname, '..', "src", "stickers");
module["exports"] = async _0x50be88 => {
  const _0x5a77d9 = {
      'eTtYp': function (_0x492a5f) {
        return _0x492a5f();
      },
      'dfugB': function (_0x1fc776, _0x56cf51) {
        return _0x1fc776(_0x56cf51);
      },
      'tAmhm': "\uD83D\uDCCB No sticker commands registered."
    },
    {
      sock: _0x2599fc,
      jid: _0x36558a,
      msg: _0x1e435a,
      reply: _0x5193fe
    } = _0x50be88,
    _0x2f7f5c = _0x5a77d9["eTtYp"](listMappings);
  if (!_0x2f7f5c["length"]) return _0x5a77d9["dfugB"](_0x5193fe, _0x5a77d9["tAmhm"]);
  for (const _0x1389f2 of _0x2f7f5c) {
    const _0x2b43b8 = path["join"](STICKER_DIR, _0x1389f2["file"]);
    if (!fs["existsSync"](_0x2b43b8)) continue;
    const _0x512029 = fs["readFileSync"](_0x2b43b8);
    await _0x2599fc["sendMessage"](_0x36558a, {
      'sticker': _0x512029,
      'caption': "\uD83E\uDDF7 Command: *." + _0x1389f2["command"] + '*'
    }, {
      'quoted': _0x1e435a
    });
  }
};
