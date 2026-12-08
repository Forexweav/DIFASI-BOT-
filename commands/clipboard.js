const fs = require('fs'),
  path = require("path"),
  CLIPBOARD_DIR = path["join"](__dirname, '..', "data", "clipboard"),
  PIN_FILE = path["join"](CLIPBOARD_DIR, "pin.json");
!fs["existsSync"](CLIPBOARD_DIR) && fs["mkdirSync"](CLIPBOARD_DIR, {
  'recursive': !![]
});
const getNextId = () => {
    const _0x14f4f6 = {
      'PgxLu': function (_0x3ffc83, _0x2d52f7) {
        return _0x3ffc83 > _0x2d52f7;
      },
      'rTheE': function (_0x3bc3b2, _0x1bfd84) {
        return _0x3bc3b2 + _0x1bfd84;
      }
    };
    try {
      const _0x975d86 = fs["readdirSync"](CLIPBOARD_DIR)["filter"](_0x4c2147 => _0x4c2147["endsWith"](".json") && !_0x4c2147["includes"]("pin"))["map"](_0x50c085 => parseInt(_0x50c085["replace"](".json", '')))["filter"](_0x48ecc0 => !isNaN(_0x48ecc0));
      return _0x14f4f6["PgxLu"](_0x975d86["length"], 0) ? _0x14f4f6["rTheE"](Math["max"](..._0x975d86), 1) : 1;
    } catch {
      return 1;
    }
  },
  getAllClips = () => {
    const _0x5f0339 = {
      'Jpedz': function (_0x19145e, _0x213991) {
        return _0x19145e(_0x213991);
      },
      'cGOyZ': ".json",
      'LiDUk': "utf8"
    };
    try {
      return fs["readdirSync"](CLIPBOARD_DIR)["filter"](_0x556c46 => _0x556c46["endsWith"](".json") && !_0x556c46["includes"]("pin"))["map"](_0x37eea6 => {
        const _0x57134b = _0x5f0339["Jpedz"](parseInt, _0x37eea6["replace"](_0x5f0339["cGOyZ"], '')),
          _0x237a81 = JSON["parse"](fs["readFileSync"](path["join"](CLIPBOARD_DIR, _0x37eea6), _0x5f0339["LiDUk"]));
        return {
          'num': _0x57134b,
          'content': _0x237a81["text"] || _0x237a81
        };
      })["sort"]((_0x26ec45, _0xaef166) => _0x26ec45["num"] - _0xaef166["num"]);
    } catch {
      return [];
    }
  };
module["exports"] = async _0x55c6a5 => {
  const _0x2d75be = {
      'SeHYr': function (_0x3683bf, _0x56028f) {
        return _0x3683bf > _0x56028f;
      },
      'hpLkM': function (_0x92805b, _0x1d2b76) {
        return _0x92805b + _0x1d2b76;
      },
      'TtiFp': "...",
      'WtUYn': function (_0x25d3c9, _0x31a42f) {
        return _0x25d3c9 && _0x31a42f;
      },
      'AsqZc': function (_0x37a859, _0x5a4e1e) {
        return _0x37a859(_0x5a4e1e);
      },
      'KtYnb': "\u274C This command is reserved for Owner and Sudo users only.",
      'TdGmw': function (_0x138604, _0x6d8ec4) {
        return _0x138604(_0x6d8ec4);
      },
      'rGBaN': function (_0x435a09, _0x501433) {
        return _0x435a09 + _0x501433;
      },
      'vBhpy': function (_0x330c48, _0x1cbc39) {
        return _0x330c48 + _0x1cbc39;
      },
      'eYmiX': function (_0x3d53b9, _0x10b31d) {
        return _0x3d53b9 + _0x10b31d;
      },
      'LHTYM': function (_0x41ae3e, _0x1f5d18) {
        return _0x41ae3e + _0x1f5d18;
      },
      'vhhCy': function (_0x169575, _0x37482d) {
        return _0x169575 + _0x37482d;
      },
      'ksraW': function (_0x4c9ced, _0x1f2a03) {
        return _0x4c9ced + _0x1f2a03;
      },
      'tgEDU': "*\uD83D\uDCCB Clipboard Commands*\n",
      'cirwR': "`clipboard add <text>` - Save text (auto-numbered)\n",
      'dxMCo': "`clipboard del <num>` - Delete specific clip\n",
      'UIUVG': "`clipboard view <num>` - Show clip content (copy-friendly)\n",
      'OHMtJ': "`clipboard list` - Show all clips (first 15 chars)\n",
      'VdPAG': "`clipboard pin <num>` - Pin a clip for quick access\n",
      'STzIf': "`clipboard pv` - View pinned clip\n",
      'yVvSb': "`clipboard clear` - Delete all clips\n",
      'vcYii': "_Example: `clipboard add Meeting at 5pm`_",
      'xhHZv': function (_0x309a86, _0xd75a43) {
        return _0x309a86 === _0xd75a43;
      },
      'MRtWJ': "add",
      'ZfzgB': "\u274C Provide text to save.\nExample: `clipboard add Hello World`",
      'SOkqv': function (_0x2f18eb) {
        return _0x2f18eb();
      },
      'EqnZZ': function (_0x19dd31, _0x18a4c2) {
        return _0x19dd31 === _0x18a4c2;
      },
      'WlXyl': "del",
      'mDvNZ': function (_0x24c067, _0x35703b) {
        return _0x24c067 === _0x35703b;
      },
      'ICiry': "delete",
      'EGuYE': "\u274C Provide a valid number.\nExample: `clipboard del 3`",
      'lKCCm': "view",
      'DRHjO': "show",
      'swzqn': function (_0x26ef2e, _0x248edb) {
        return _0x26ef2e(_0x248edb);
      },
      'OqKdi': function (_0x5d5401, _0x5d2941) {
        return _0x5d5401(_0x5d2941);
      },
      'zjWKU': "\u274C Provide a valid number.\nExample: `clipboard view 3`",
      'nkuhE': function (_0x126522, _0x1ab6fe) {
        return _0x126522(_0x1ab6fe);
      },
      'nYdna': "utf8",
      'ltQWI': function (_0x42e003, _0x3f08f5) {
        return _0x42e003(_0x3f08f5);
      },
      'EROMx': "\u2705 Delivered",
      'AXZAW': function (_0x585913, _0xaa3a50) {
        return _0x585913 === _0xaa3a50;
      },
      'ckeCl': "list",
      'hMdwz': function (_0xc87ab8, _0x20c614) {
        return _0xc87ab8(_0x20c614);
      },
      'BCbXN': "\uD83D\uDCCB Clipboard is empty.\nAdd something with `clipboard add <text>`",
      'EDvTZ': function (_0x1f3adc, _0x287bb4) {
        return _0x1f3adc > _0x287bb4;
      },
      'fdpIU': function (_0x1c1e7f, _0xb06bb0) {
        return _0x1c1e7f > _0xb06bb0;
      },
      'kMcsA': function (_0x4963ae, _0x25e0df) {
        return _0x4963ae + _0x25e0df;
      },
      'wJZnu': function (_0x30ed58, _0x4ecb1f) {
        return _0x30ed58 + _0x4ecb1f;
      },
      'QwtWK': function (_0xb2ce9c, _0x3aa439) {
        return _0xb2ce9c < _0x3aa439;
      },
      'tknHl': "pin",
      'SOqgo': function (_0x176f36, _0x1fa099) {
        return _0x176f36(_0x1fa099);
      },
      'NhvMp': "\u274C Provide a valid number to pin.\nExample: `clipboard pin 3`",
      'XQWdp': function (_0x283b75, _0x496138) {
        return _0x283b75 === _0x496138;
      },
      'HJCuE': "pinview",
      'CoPkU': "\u274C No clip pinned yet.\nPin one with `clipboard pin <num>`",
      'uZGMP': function (_0x14e807, _0x28858a) {
        return _0x14e807(_0x28858a);
      },
      'OAGyH': function (_0x28f93d, _0x44dd61) {
        return _0x28f93d === _0x44dd61;
      },
      'QJiMP': "clear",
      'Icvfu': function (_0x49c4fc, _0x20fa25) {
        return _0x49c4fc === _0x20fa25;
      },
      'CyQdi': "clr",
      'VcSpB': function (_0x14da3e, _0x9a1693) {
        return _0x14da3e(_0x9a1693);
      },
      'RSSzd': "\uD83D\uDCCB Clipboard is already empty.",
      'AhcKd': "\uD83D\uDDD1\uFE0F Clipboard cleared. All clips deleted.",
      'yXOtu': "\u274C Error clearing clipboard: ",
      'sqFlG': "\u274C Unknown action. Use `clipboard` alone to see available commands."
    },
    {
      sock: _0x30039c,
      msg: _0xbf8acd,
      jid: _0x123459,
      reply: _0x44250c,
      args: _0x6109a8,
      isOwner: _0x29aa86,
      isSudo: _0x24cca4
    } = _0x55c6a5;
  if (_0x2d75be["WtUYn"](!_0x29aa86, !_0x24cca4)) return _0x2d75be["AsqZc"](_0x44250c, _0x2d75be["KtYnb"]);
  const _0x1745ce = _0x6109a8[0]?.["toLowerCase"]();
  if (!_0x1745ce) return _0x2d75be["TdGmw"](_0x44250c, _0x2d75be["rGBaN"](_0x2d75be["vBhpy"](_0x2d75be["eYmiX"](_0x2d75be["eYmiX"](_0x2d75be["LHTYM"](_0x2d75be["vhhCy"](_0x2d75be["hpLkM"](_0x2d75be["ksraW"](_0x2d75be["tgEDU"], _0x2d75be["cirwR"]), _0x2d75be["dxMCo"]), _0x2d75be["UIUVG"]), _0x2d75be["OHMtJ"]), _0x2d75be["VdPAG"]), _0x2d75be["STzIf"]), _0x2d75be["yVvSb"]), _0x2d75be["vcYii"]));
  if (_0x2d75be["xhHZv"](_0x1745ce, _0x2d75be["MRtWJ"])) {
    const _0x68eab = _0x6109a8["slice"](1)["join"]('\x20');
    if (!_0x68eab) return _0x2d75be["AsqZc"](_0x44250c, _0x2d75be["ZfzgB"]);
    const _0x1775df = _0x2d75be["SOkqv"](getNextId),
      _0x54e3f1 = path["join"](CLIPBOARD_DIR, _0x1775df + ".json");
    return fs["writeFileSync"](_0x54e3f1, JSON["stringify"]({
      'text': _0x68eab,
      'savedAt': new Date()["toISOString"]()
    })), _0x2d75be["TdGmw"](_0x44250c, "\u2705 Added: Successfully \nCode Number is " + _0x1775df);
  }
  if (_0x2d75be["EqnZZ"](_0x1745ce, _0x2d75be["WlXyl"]) || _0x2d75be["mDvNZ"](_0x1745ce, _0x2d75be["ICiry"])) {
    const _0x3e70a5 = _0x2d75be["TdGmw"](parseInt, _0x6109a8[1]);
    if (!_0x3e70a5 || _0x2d75be["AsqZc"](isNaN, _0x3e70a5)) return _0x2d75be["TdGmw"](_0x44250c, _0x2d75be["EGuYE"]);
    const _0x2759c3 = path["join"](CLIPBOARD_DIR, _0x3e70a5 + ".json");
    if (!fs["existsSync"](_0x2759c3)) return _0x2d75be["TdGmw"](_0x44250c, "\u274C No clip found with number " + _0x3e70a5);
    return fs["unlinkSync"](_0x2759c3), _0x2d75be["TdGmw"](_0x44250c, "\u2705 Deleted clip " + _0x3e70a5);
  }
  if (_0x2d75be["EqnZZ"](_0x1745ce, _0x2d75be["lKCCm"]) || _0x2d75be["mDvNZ"](_0x1745ce, _0x2d75be["DRHjO"])) {
    const _0x4aa574 = _0x2d75be["swzqn"](parseInt, _0x6109a8[1]);
    if (!_0x4aa574 || _0x2d75be["OqKdi"](isNaN, _0x4aa574)) return _0x2d75be["swzqn"](_0x44250c, _0x2d75be["zjWKU"]);
    const _0xf7fdfc = path["join"](CLIPBOARD_DIR, _0x4aa574 + ".json");
    if (!fs["existsSync"](_0xf7fdfc)) return _0x2d75be["nkuhE"](_0x44250c, "\u274C No clip found with number " + _0x4aa574);
    const _0x1f9d1a = JSON["parse"](fs["readFileSync"](_0xf7fdfc, _0x2d75be["nYdna"]));
    return await _0x2d75be["swzqn"](_0x44250c, _0x1f9d1a["text"] || _0x1f9d1a), _0x2d75be["ltQWI"](_0x44250c, _0x2d75be["EROMx"]);
  }
  if (_0x2d75be["AXZAW"](_0x1745ce, _0x2d75be["ckeCl"]) || _0x2d75be["EqnZZ"](_0x1745ce, 'ls')) {
    const _0x3eb38c = _0x2d75be["SOkqv"](getAllClips);
    if (_0x2d75be["mDvNZ"](_0x3eb38c["length"], 0)) return _0x2d75be["hMdwz"](_0x44250c, _0x2d75be["BCbXN"]);
    let _0x4cf78f = _0x3eb38c["map"](_0x750bad => {
      const _0x4da8a6 = _0x2d75be["SeHYr"](_0x750bad["content"]["length"], 15) ? _0x2d75be["hpLkM"](_0x750bad["content"]["substring"](0, 15), _0x2d75be["TtiFp"]) : _0x750bad["content"];
      return _0x750bad["num"] + '.\x20' + _0x4da8a6;
    });
    const _0x1f5677 = _0x4cf78f["join"]('\x0a');
    if (_0x2d75be["EDvTZ"](_0x1f5677["length"], 3500)) {
      const _0x3a9063 = [];
      let _0x428d0e = '';
      for (const _0xaa115a of _0x4cf78f) {
        _0x2d75be["fdpIU"](_0x2d75be["LHTYM"](_0x2d75be["kMcsA"](_0x428d0e, _0xaa115a), '\x0a')["length"], 3500) ? (_0x3a9063["push"](_0x428d0e), _0x428d0e = _0x2d75be["LHTYM"](_0xaa115a, '\x0a')) : _0x428d0e += _0x2d75be["wJZnu"](_0xaa115a, '\x0a');
      }
      if (_0x428d0e) _0x3a9063["push"](_0x428d0e);
      for (let _0x1e3b17 = 0; _0x2d75be["QwtWK"](_0x1e3b17, _0x3a9063["length"]); _0x1e3b17++) {
        await _0x2d75be["ltQWI"](_0x44250c, "\uD83D\uDCCB Clipboard (" + _0x2d75be["vhhCy"](_0x1e3b17, 1) + '/' + _0x3a9063["length"] + "):\n" + _0x3a9063[_0x1e3b17]);
      }
      return;
    }
    return _0x2d75be["hMdwz"](_0x44250c, "\uD83D\uDCCB Saved Clips:\n" + _0x1f5677 + "\n_View with: clipboard view <number>_");
  }
  if (_0x2d75be["EqnZZ"](_0x1745ce, _0x2d75be["tknHl"])) {
    const _0x3faec1 = _0x2d75be["swzqn"](parseInt, _0x6109a8[1]);
    if (!_0x3faec1 || _0x2d75be["hMdwz"](isNaN, _0x3faec1)) return _0x2d75be["SOqgo"](_0x44250c, _0x2d75be["NhvMp"]);
    const _0xc3716d = path["join"](CLIPBOARD_DIR, _0x3faec1 + ".json");
    if (!fs["existsSync"](_0xc3716d)) return _0x2d75be["TdGmw"](_0x44250c, "\u274C No clip found with number " + _0x3faec1);
    return fs["writeFileSync"](PIN_FILE, JSON["stringify"]({
      'pinned': _0x3faec1
    })), _0x2d75be["AsqZc"](_0x44250c, "\uD83D\uDCCC Pinned clip " + _0x3faec1 + ". Use `clipboard pv` to view it anytime.");
  }
  if (_0x2d75be["XQWdp"](_0x1745ce, 'pv') || _0x2d75be["mDvNZ"](_0x1745ce, _0x2d75be["HJCuE"])) {
    if (!fs["existsSync"](PIN_FILE)) return _0x2d75be["ltQWI"](_0x44250c, _0x2d75be["CoPkU"]);
    const _0x52ca5e = JSON["parse"](fs["readFileSync"](PIN_FILE, _0x2d75be["nYdna"])),
      _0x1a9f9e = path["join"](CLIPBOARD_DIR, _0x52ca5e["pinned"] + ".json");
    if (!fs["existsSync"](_0x1a9f9e)) return _0x2d75be["uZGMP"](_0x44250c, "\u274C Pinned clip " + _0x52ca5e["pinned"] + " no longer exists.");
    const _0x356da9 = JSON["parse"](fs["readFileSync"](_0x1a9f9e, _0x2d75be["nYdna"]));
    return await _0x2d75be["SOqgo"](_0x44250c, _0x356da9["text"] || _0x356da9), _0x2d75be["SOqgo"](_0x44250c, _0x2d75be["EROMx"]);
  }
  if (_0x2d75be["OAGyH"](_0x1745ce, _0x2d75be["QJiMP"]) || _0x2d75be["Icvfu"](_0x1745ce, _0x2d75be["CyQdi"])) try {
    const _0x57a226 = fs["readdirSync"](CLIPBOARD_DIR)["filter"](_0x264249 => _0x264249["endsWith"](".json"));
    if (_0x2d75be["OAGyH"](_0x57a226["length"], 0)) return _0x2d75be["VcSpB"](_0x44250c, _0x2d75be["RSSzd"]);
    for (const _0x5a1da0 of _0x57a226) {
      fs["unlinkSync"](path["join"](CLIPBOARD_DIR, _0x5a1da0));
    }
    return _0x2d75be["SOqgo"](_0x44250c, _0x2d75be["AhcKd"]);
  } catch (_0x4a487d) {
    return _0x2d75be["swzqn"](_0x44250c, _0x2d75be["hpLkM"](_0x2d75be["yXOtu"], _0x4a487d["message"]));
  }
  return _0x2d75be["SOqgo"](_0x44250c, _0x2d75be["sqFlG"]);
};
