const axios = require("axios");
module["exports"] = async _0x18bb11 => {
  const _0xfd25e7 = {
      'kzMWZ': function (_0xeaf4c9, _0x44f2df) {
        return _0xeaf4c9(_0x44f2df);
      },
      'elMZR': function (_0x244136, _0x2ee1c7) {
        return _0x244136 + _0x2ee1c7;
      },
      'IlayV': function (_0x1ad548, _0x17000e) {
        return _0x1ad548 + _0x17000e;
      },
      'SIfxK': function (_0x541542, _0x1d1e16) {
        return _0x541542 + _0x1d1e16;
      },
      'PNvNu': "\uD83D\uDCD6 *Opening the Scriptures...*",
      'ZcVbW': function (_0x26cb1c, _0x3f6e2e) {
        return _0x26cb1c(_0x3f6e2e);
      },
      'YCiKY': function (_0x2ce463, _0x2b1138) {
        return _0x2ce463 + _0x2b1138;
      },
      'PVkVQ': function (_0x2d0f43, _0x2ab2d0) {
        return _0x2d0f43 + _0x2ab2d0;
      },
      'YVvoi': function (_0x1f9bdf, _0x596852) {
        return _0x1f9bdf + _0x596852;
      },
      'TpouE': function (_0x161f4c, _0x5c9c4c) {
        return _0x161f4c + _0x5c9c4c;
      },
      'hjJUm': function (_0x398be7, _0x4dc83a) {
        return _0x398be7 + _0x4dc83a;
      },
      'CVnbI': function (_0x1f6593, _0x439514) {
        return _0x1f6593(_0x439514);
      },
      'vSBtO': "Bible command error:",
      'Ywfxn': "\u274C *Error:* Could not find that reference. Ensure it is correct (e.g., Genesis 1:1)."
    },
    {
      reply: _0x5c5c9,
      args: _0x49cfb4,
      prefix: _0x46502,
      command: _0x24d6ad
    } = _0x18bb11,
    _0x17f413 = _0x49cfb4["join"]('\x20');
  if (!_0x17f413) return _0xfd25e7["kzMWZ"](_0x5c5c9, _0xfd25e7["elMZR"](_0xfd25e7["elMZR"](_0xfd25e7["IlayV"](_0xfd25e7["elMZR"](_0xfd25e7["SIfxK"]('\x0a', "\u271D\uFE0F *VANGUARD BIBLE*\n"), '\x0a'), "*Usage:* `" + _0x46502 + _0x24d6ad + " <book chapter:verse>`\n"), "*Example:* `" + _0x46502 + _0x24d6ad + " John 3:16`\n"), ''));
  await _0xfd25e7["kzMWZ"](_0x5c5c9, _0xfd25e7["PNvNu"]);
  try {
    const _0x4fe0cb = "https://bible-api.com/" + _0xfd25e7["ZcVbW"](encodeURIComponent, _0x17f413),
      _0x20a49e = await axios["get"](_0x4fe0cb),
      _0x268509 = _0x20a49e["data"],
      _0x5027a6 = _0xfd25e7["elMZR"](_0xfd25e7["SIfxK"](_0xfd25e7["IlayV"](_0xfd25e7["SIfxK"](_0xfd25e7["YCiKY"](_0xfd25e7["PVkVQ"](_0xfd25e7["YVvoi"](_0xfd25e7["elMZR"](_0xfd25e7["TpouE"](_0xfd25e7["SIfxK"](_0xfd25e7["hjJUm"]('\x0a', "\uD83D\uDCD6 *THE HOLY BIBLE*\n"), '\x0a'), "\uD83D\uDCCD *Ref:* " + _0x268509["reference"] + '\x0a'), "\uD83D\uDCDC *Ver:* " + _0x268509["verses"]["length"] + " verse(s)\n"), "\uD83C\uDF10 *Trans:* " + _0x268509["translation_name"] + '\x0a'), '\x0a'), '\x0a'), _0x268509["text"]["trim"]() + '\x0a'), '\x0a'), '\x0a'), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Spiritual Core_");
    await _0xfd25e7["CVnbI"](_0x5c5c9, _0x5027a6);
  } catch (_0x3867f6) {
    console["error"](_0xfd25e7["vSBtO"], _0x3867f6), await _0xfd25e7["CVnbI"](_0x5c5c9, _0xfd25e7["Ywfxn"]);
  }
};
