const {
  registerSticker,
  removeMapping,
  listMappings,
  getStickerSha,
  findCommandBySha,
  commandExists
} = require("../lib/stickerCmdHelper");
module["exports"] = async _0x435387 => {
  const _0x2093dc = {
      'vdNWW': function (_0x5ecc31, _0x22ef69) {
        return _0x5ecc31(_0x22ef69);
      },
      'TIDka': "\u274C Only sudo/owner can manage sticker commands.",
      'ZCOau': "set",
      'DvUOH': "del",
      'zgmte': "list",
      'WLgQB': function (_0x4f5c7a, _0x16b2aa) {
        return _0x4f5c7a(_0x16b2aa);
      },
      'iYEyM': function (_0x5190e7, _0x1a1b27) {
        return _0x5190e7 + _0x1a1b27;
      },
      'Bepzu': function (_0x2c7f3d, _0x3bb55b) {
        return _0x2c7f3d + _0x3bb55b;
      },
      'qGdkX': function (_0x2effa3, _0x5723c1) {
        return _0x2effa3 + _0x5723c1;
      },
      'izzxq': function (_0x59b3b6, _0x352683) {
        return _0x59b3b6 + _0x352683;
      },
      'cIJZD': function (_0x53ae5f, _0x58d20b) {
        return _0x53ae5f + _0x58d20b;
      },
      'HhZZb': "\uD83C\uDFAF *Sticker Command Manager*\n\n",
      'IikPU': function (_0x642014, _0x3883d3) {
        return _0x642014 === _0x3883d3;
      },
      'RVTrD': function (_0x1c63e9) {
        return _0x1c63e9();
      },
      'vBGIL': "\uD83D\uDCCB No sticker commands registered.",
      'dUDuF': function (_0x189dd2, _0x4b1614) {
        return _0x189dd2 + _0x4b1614;
      },
      'NnzlF': "\uD83D\uDCCB *Registered Sticker Commands:*\n\n",
      'mJZQa': function (_0xb46aa7, _0x1101bb) {
        return _0xb46aa7(_0x1101bb);
      },
      'Dyrpj': "\u274C Provide a command name to map the sticker to.",
      'CZQkb': function (_0x5562f7, _0x12eaaf) {
        return _0x5562f7(_0x12eaaf);
      },
      'yowUz': function (_0x33ca17, _0x4e9954) {
        return _0x33ca17(_0x4e9954);
      },
      'MyJNZ': "\u274C Please reply to a sticker message to map it.",
      'FAzUk': function (_0x49c943, _0x534b2a, _0x49bebb, _0x644f4f) {
        return _0x49c943(_0x534b2a, _0x49bebb, _0x644f4f);
      },
      'wMYbD': function (_0x2c7e38, _0x5e5129) {
        return _0x2c7e38 + _0x5e5129;
      },
      'yPwNF': function (_0x161e54, _0x498a28) {
        return _0x161e54(_0x498a28);
      },
      'sRBFW': function (_0x2aef50, _0x9f67f4) {
        return _0x2aef50(_0x9f67f4);
      },
      'Kobmf': "\u274C That sticker is not mapped to any command.",
      'Rfyto': function (_0x586a05, _0x232c4a) {
        return _0x586a05(_0x232c4a);
      },
      'pDvRR': "\u274C Provide a command name to delete, or reply to a sticker.",
      'GIirr': function (_0x4341fc, _0x1e358d) {
        return _0x4341fc(_0x1e358d);
      },
      'NoITG': "\u274C Failed to remove mapping.",
      'ZvIAx': "\u2705 Sticker mapping removed."
    },
    {
      reply: _0x28eaee,
      isSudo: _0x5e55ce,
      args: _0x3d35a6,
      msg: _0x1ba3e3,
      sock: _0x45de9d,
      prefix: _0x5c06ec
    } = _0x435387;
  if (!_0x5e55ce) return _0x2093dc["vdNWW"](_0x28eaee, _0x2093dc["TIDka"]);
  const _0xb8c0de = _0x3d35a6[0]?.["toLowerCase"](),
    _0x4c165a = _0x3d35a6["slice"](1)["join"]('\x20')["trim"]();
  if (!_0xb8c0de || ![_0x2093dc["ZCOau"], _0x2093dc["DvUOH"], _0x2093dc["zgmte"]]["includes"](_0xb8c0de)) return _0x2093dc["WLgQB"](_0x28eaee, _0x2093dc["iYEyM"](_0x2093dc["Bepzu"](_0x2093dc["qGdkX"](_0x2093dc["izzxq"](_0x2093dc["cIJZD"](_0x2093dc["cIJZD"](_0x2093dc["HhZZb"], "Usage:\n"), "\u2022 `" + _0x5c06ec + "stickercmd set <command>` \u2014 map a quoted sticker to a command\n"), "\u2022 `" + _0x5c06ec + "stickercmd del <command>` \u2014 remove a mapping\n"), "  (or reply to a sticker to delete its mapping)\n"), "\u2022 `" + _0x5c06ec + "stickercmd list` \u2014 show all mapped commands\n\n"), "\u26A0\uFE0F Stickers don't support arguments \u2014 they run the command directly."));
  if (_0x2093dc["IikPU"](_0xb8c0de, _0x2093dc["zgmte"])) {
    const _0x294f93 = _0x2093dc["RVTrD"](listMappings);
    if (!_0x294f93["length"]) return _0x2093dc["WLgQB"](_0x28eaee, _0x2093dc["vBGIL"]);
    const _0x5c1f55 = _0x294f93["map"](_0x566e5e => "\u2022 *" + _0x566e5e["command"] + '*')["join"]('\x0a');
    return _0x2093dc["vdNWW"](_0x28eaee, _0x2093dc["dUDuF"](_0x2093dc["NnzlF"], _0x5c1f55));
  }
  if (_0x2093dc["IikPU"](_0xb8c0de, _0x2093dc["ZCOau"])) {
    if (!_0x4c165a) return _0x2093dc["mJZQa"](_0x28eaee, _0x2093dc["Dyrpj"]);
    const _0x5f3d20 = _0x4c165a["toLowerCase"]();
    if (!_0x2093dc["WLgQB"](commandExists, _0x5f3d20)) return _0x2093dc["CZQkb"](_0x28eaee, "\u274C Command *" + _0x5f3d20 + "* does not exist.");
    const _0xb3b062 = _0x1ba3e3["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["quotedMessage"];
    if (!_0xb3b062 || !_0xb3b062["stickerMessage"]) return _0x2093dc["yowUz"](_0x28eaee, _0x2093dc["MyJNZ"]);
    const _0x1eca4b = await _0x2093dc["FAzUk"](registerSticker, _0x45de9d, {
      'message': _0xb3b062
    }, _0x5f3d20);
    if (_0x1eca4b["error"]) return _0x2093dc["yowUz"](_0x28eaee, _0x2093dc["wMYbD"]('❌\x20', _0x1eca4b["error"]));
    return _0x2093dc["mJZQa"](_0x28eaee, "\u2705 Sticker registered!\nCommand: *" + _0x1eca4b["command"] + '*');
  }
  if (_0x2093dc["IikPU"](_0xb8c0de, _0x2093dc["DvUOH"])) {
    let _0x256d95 = null,
      _0x55b715 = ![];
    if (_0x4c165a) {
      const _0x9550a1 = _0x4c165a["toLowerCase"](),
        _0x5bb490 = _0x2093dc["RVTrD"](listMappings),
        _0x1495ed = _0x5bb490["find"](_0x925595 => _0x925595["command"] === _0x9550a1);
      if (!_0x1495ed) return _0x2093dc["yPwNF"](_0x28eaee, "\u274C No sticker command named *" + _0x9550a1 + "* found.");
      _0x256d95 = _0x9550a1;
    } else {
      const _0x402f9e = _0x1ba3e3["message"]?.["extendedTextMessage"]?.["contextInfo"]?.["quotedMessage"];
      if (_0x402f9e && _0x402f9e["stickerMessage"]) {
        const _0x2257fb = _0x2093dc["sRBFW"](getStickerSha, {
            'message': _0x402f9e
          }),
          _0x389ad8 = _0x2093dc["CZQkb"](findCommandBySha, _0x2257fb);
        if (!_0x389ad8) return _0x2093dc["CZQkb"](_0x28eaee, _0x2093dc["Kobmf"]);
        _0x256d95 = _0x2257fb, _0x55b715 = !![];
      } else return _0x2093dc["Rfyto"](_0x28eaee, _0x2093dc["pDvRR"]);
    }
    const _0x4efba7 = _0x2093dc["GIirr"](removeMapping, _0x256d95);
    if (!_0x4efba7) return _0x2093dc["CZQkb"](_0x28eaee, _0x2093dc["NoITG"]);
    return _0x2093dc["vdNWW"](_0x28eaee, _0x2093dc["ZvIAx"]);
  }
};
