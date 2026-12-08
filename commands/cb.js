const fs = require('fs'),
  path = require("path"),
  CLIPBOARD_DIR = path["join"](__dirname, '..', "data", "clipboard"),
  PIN_FILE = path["join"](CLIPBOARD_DIR, "pin.json");
!fs["existsSync"](CLIPBOARD_DIR) && fs["mkdirSync"](CLIPBOARD_DIR, {
  'recursive': !![]
});
const getNextId = () => {
    const _0x1a0854 = {
      'hBcSY': function (_0x11b21e, _0x364e04) {
        return _0x11b21e > _0x364e04;
      },
      'yUsFG': function (_0x3fbc46, _0x5b54e7) {
        return _0x3fbc46 + _0x5b54e7;
      }
    };
    try {
      const _0x3f0459 = fs["readdirSync"](CLIPBOARD_DIR)["filter"](_0x2f4bbc => _0x2f4bbc["endsWith"](".json") && !_0x2f4bbc["includes"]("pin"))["map"](_0x2de975 => parseInt(_0x2de975["replace"](".json", '')))["filter"](_0x230b40 => !isNaN(_0x230b40));
      return _0x1a0854["hBcSY"](_0x3f0459["length"], 0) ? _0x1a0854["yUsFG"](Math["max"](..._0x3f0459), 1) : 1;
    } catch {
      return 1;
    }
  },
  getAllClips = () => {
    const _0x39eae9 = {
      'wMTqJ': function (_0x2bc19c, _0x5c82a1) {
        return _0x2bc19c(_0x5c82a1);
      },
      'QntwZ': ".json",
      'pbUSY': "utf8"
    };
    try {
      return fs["readdirSync"](CLIPBOARD_DIR)["filter"](_0x54efc8 => _0x54efc8["endsWith"](".json") && !_0x54efc8["includes"]("pin"))["map"](_0x2def01 => {
        const _0x71e968 = _0x39eae9["wMTqJ"](parseInt, _0x2def01["replace"](_0x39eae9["QntwZ"], '')),
          _0x450d8e = JSON["parse"](fs["readFileSync"](path["join"](CLIPBOARD_DIR, _0x2def01), _0x39eae9["pbUSY"]));
        return {
          'num': _0x71e968,
          'content': _0x450d8e["text"] || _0x450d8e
        };
      })["sort"]((_0x16ee61, _0x385947) => _0x16ee61["num"] - _0x385947["num"]);
    } catch {
      return [];
    }
  };
module["exports"] = async _0x2aec34 => {
  const _0x53d85a = {
      'rRSKz': function (_0x54c35c, _0x110ce8) {
        return _0x54c35c > _0x110ce8;
      },
      'yvDem': function (_0x1d35c9, _0x388e8a) {
        return _0x1d35c9 + _0x388e8a;
      },
      'tmKQO': "...",
      'Tanke': function (_0x3a1fa8, _0x53fbab) {
        return _0x3a1fa8 && _0x53fbab;
      },
      'yklAB': function (_0x4c194d, _0x115bbf) {
        return _0x4c194d(_0x115bbf);
      },
      'SigiJ': "\u274C This command is reserved for Owner and Sudo users only.",
      'XmvNV': function (_0x45fbee, _0x29f770) {
        return _0x45fbee(_0x29f770);
      },
      'OCTFo': function (_0x299c14, _0x22c8c6) {
        return _0x299c14 + _0x22c8c6;
      },
      'PjCJw': function (_0x16fc4d, _0x3a877c) {
        return _0x16fc4d + _0x3a877c;
      },
      'YIrvm': function (_0x5e7f8f, _0x222b6b) {
        return _0x5e7f8f + _0x222b6b;
      },
      'AUMeH': function (_0x26aec2, _0x42a8e8) {
        return _0x26aec2 + _0x42a8e8;
      },
      'MypSs': function (_0x322366, _0xcb997f) {
        return _0x322366 + _0xcb997f;
      },
      'cmWyk': "*\uD83D\uDCCB CB Commands (Clipboard Alias)*\n",
      'ufFgU': "`cb add <text>` - Save text (auto-numbered)\n",
      'znDuP': "`cb del <num>` - Delete specific clip\n",
      'sDEyy': "`cb view <num>` - Show clip content (copy-friendly)\n",
      'VMxbp': "`cb list` - Show all clips (first 15 chars)\n",
      'PnonL': "`cb pin <num>` - Pin a clip for quick access\n",
      'LgzQV': "`cb pv` - View pinned clip\n",
      'WUrmq': "`cb clear` - Delete all clips\n",
      'NryKj': "_Example: `cb add Meeting at 5pm`_",
      'xrzfd': function (_0x54902b, _0x4f070c) {
        return _0x54902b === _0x4f070c;
      },
      'ylVZi': "add",
      'NqXQj': "\u274C Provide text to save.\nExample: `cb add Hello World`",
      'dZIbv': function (_0x43dc02) {
        return _0x43dc02();
      },
      'xFKSf': function (_0x6c6b0a, _0x38e660) {
        return _0x6c6b0a(_0x38e660);
      },
      'JSoql': "del",
      'rnfFO': function (_0x513381, _0x51780a) {
        return _0x513381 === _0x51780a;
      },
      'PbvXV': "delete",
      'vJtQj': function (_0x3ceceb, _0x575dad) {
        return _0x3ceceb(_0x575dad);
      },
      'HgRyP': function (_0x8eca7b, _0xd1d7a6) {
        return _0x8eca7b(_0xd1d7a6);
      },
      'wkHvZ': function (_0x4941b9, _0x3e8678) {
        return _0x4941b9(_0x3e8678);
      },
      'tCRpG': "\u274C Provide a valid number.\nExample: `cb del 3`",
      'JTXzv': function (_0x2a9a0e, _0x47c42b) {
        return _0x2a9a0e(_0x47c42b);
      },
      'IsxzS': "view",
      'unpDR': "show",
      'xefbf': function (_0x3a414a, _0x569463) {
        return _0x3a414a(_0x569463);
      },
      'OGQxP': "\u274C Provide a valid number.\nExample: `cb view 3`",
      'CpIoY': "utf8",
      'YvXMZ': function (_0x1075aa, _0xa656aa) {
        return _0x1075aa(_0xa656aa);
      },
      'kXTTH': function (_0x1500aa, _0x2b229a) {
        return _0x1500aa(_0x2b229a);
      },
      'nGyBG': "\u2705 Delivered",
      'oHAgk': function (_0x17ece2, _0x44cc9e) {
        return _0x17ece2 === _0x44cc9e;
      },
      'NloUa': "list",
      'uCUzF': function (_0x137915, _0x2c6937) {
        return _0x137915 === _0x2c6937;
      },
      'SMois': function (_0x2a019a) {
        return _0x2a019a();
      },
      'esbyT': function (_0x53c793, _0x3d9fde) {
        return _0x53c793 === _0x3d9fde;
      },
      'kdgBZ': function (_0x217aee, _0x132c63) {
        return _0x217aee(_0x132c63);
      },
      'zAxZH': "\uD83D\uDCCB Clipboard is empty.\nAdd something with `cb add <text>`",
      'kAwPk': function (_0x3a0c61, _0x32cd6f) {
        return _0x3a0c61 > _0x32cd6f;
      },
      'vDVLt': function (_0x2aee64, _0x2b82dc) {
        return _0x2aee64 > _0x2b82dc;
      },
      'SRvWL': function (_0x3a60e9, _0x26db94) {
        return _0x3a60e9 + _0x26db94;
      },
      'Gaixt': function (_0x48dfae, _0x3e3031) {
        return _0x48dfae + _0x3e3031;
      },
      'CfUfu': function (_0x1fe109, _0x8472ea) {
        return _0x1fe109 < _0x8472ea;
      },
      'bDUMS': function (_0x581313, _0x935cf1) {
        return _0x581313(_0x935cf1);
      },
      'vkpPx': "pin",
      'UMZJh': function (_0x43b48f, _0x30d926) {
        return _0x43b48f(_0x30d926);
      },
      'kqnUH': function (_0x55f449, _0xdb451) {
        return _0x55f449(_0xdb451);
      },
      'ZCzWC': function (_0x5bc9ae, _0xc4a182) {
        return _0x5bc9ae(_0xc4a182);
      },
      'xHHOg': "\u274C Provide a valid number to pin.\nExample: `cb pin 3`",
      'zwUCI': function (_0x499867, _0x18da36) {
        return _0x499867(_0x18da36);
      },
      'ANGlo': function (_0x59ce07, _0x34283c) {
        return _0x59ce07 === _0x34283c;
      },
      'SUlAy': "pinview",
      'idTEJ': "\u274C No clip pinned yet.\nPin one with `cb pin <num>`",
      'VoSLo': "clear",
      'VhayC': function (_0x30cf44, _0x2b014a) {
        return _0x30cf44 === _0x2b014a;
      },
      'icikm': "clr",
      'sywOS': function (_0x2fcd93, _0x14aa1) {
        return _0x2fcd93(_0x14aa1);
      },
      'huKwE': "\uD83D\uDCCB Clipboard is already empty.",
      'YdcNI': function (_0x28582f, _0x54d0cd) {
        return _0x28582f(_0x54d0cd);
      },
      'dHZEM': "\uD83D\uDDD1\uFE0F Clipboard cleared. All clips deleted.",
      'ZNDoZ': "\u274C Error clearing clipboard: ",
      'QTKcR': function (_0x2a9744, _0x107cf4) {
        return _0x2a9744(_0x107cf4);
      },
      'DBYSI': "\u274C Unknown action. Use `cb` alone to see available commands."
    },
    {
      sock: _0x163dee,
      msg: _0x261fab,
      jid: _0x3265d0,
      reply: _0x5df0e4,
      args: _0x486d7a,
      isOwner: _0x4a53c1,
      isSudo: _0x3c6e2d
    } = _0x2aec34;
  if (_0x53d85a["Tanke"](!_0x4a53c1, !_0x3c6e2d)) return _0x53d85a["yklAB"](_0x5df0e4, _0x53d85a["SigiJ"]);
  const _0x1c5825 = _0x486d7a[0]?.["toLowerCase"]();
  if (!_0x1c5825) return _0x53d85a["XmvNV"](_0x5df0e4, _0x53d85a["OCTFo"](_0x53d85a["OCTFo"](_0x53d85a["yvDem"](_0x53d85a["OCTFo"](_0x53d85a["PjCJw"](_0x53d85a["YIrvm"](_0x53d85a["AUMeH"](_0x53d85a["MypSs"](_0x53d85a["cmWyk"], _0x53d85a["ufFgU"]), _0x53d85a["znDuP"]), _0x53d85a["sDEyy"]), _0x53d85a["VMxbp"]), _0x53d85a["PnonL"]), _0x53d85a["LgzQV"]), _0x53d85a["WUrmq"]), _0x53d85a["NryKj"]));
  if (_0x53d85a["xrzfd"](_0x1c5825, _0x53d85a["ylVZi"])) {
    const _0x26db62 = _0x486d7a["slice"](1)["join"]('\x20');
    if (!_0x26db62) return _0x53d85a["yklAB"](_0x5df0e4, _0x53d85a["NqXQj"]);
    const _0x4c9085 = _0x53d85a["dZIbv"](getNextId),
      _0x21b7e0 = path["join"](CLIPBOARD_DIR, _0x4c9085 + ".json");
    return fs["writeFileSync"](_0x21b7e0, JSON["stringify"]({
      'text': _0x26db62,
      'savedAt': new Date()["toISOString"]()
    })), _0x53d85a["xFKSf"](_0x5df0e4, "\u2705 Added: Successfully \nCode Number is " + _0x4c9085);
  }
  if (_0x53d85a["xrzfd"](_0x1c5825, _0x53d85a["JSoql"]) || _0x53d85a["rnfFO"](_0x1c5825, _0x53d85a["PbvXV"])) {
    const _0x401a03 = _0x53d85a["vJtQj"](parseInt, _0x486d7a[1]);
    if (!_0x401a03 || _0x53d85a["HgRyP"](isNaN, _0x401a03)) return _0x53d85a["wkHvZ"](_0x5df0e4, _0x53d85a["tCRpG"]);
    const _0x27f69a = path["join"](CLIPBOARD_DIR, _0x401a03 + ".json");
    if (!fs["existsSync"](_0x27f69a)) return _0x53d85a["HgRyP"](_0x5df0e4, "\u274C No clip found with number " + _0x401a03);
    return fs["unlinkSync"](_0x27f69a), _0x53d85a["JTXzv"](_0x5df0e4, "\u2705 Deleted clip " + _0x401a03);
  }
  if (_0x53d85a["rnfFO"](_0x1c5825, _0x53d85a["IsxzS"]) || _0x53d85a["rnfFO"](_0x1c5825, _0x53d85a["unpDR"])) {
    const _0x472a27 = _0x53d85a["XmvNV"](parseInt, _0x486d7a[1]);
    if (!_0x472a27 || _0x53d85a["xefbf"](isNaN, _0x472a27)) return _0x53d85a["yklAB"](_0x5df0e4, _0x53d85a["OGQxP"]);
    const _0x5066ae = path["join"](CLIPBOARD_DIR, _0x472a27 + ".json");
    if (!fs["existsSync"](_0x5066ae)) return _0x53d85a["JTXzv"](_0x5df0e4, "\u274C No clip found with number " + _0x472a27);
    const _0x1cb651 = JSON["parse"](fs["readFileSync"](_0x5066ae, _0x53d85a["CpIoY"]));
    return await _0x53d85a["YvXMZ"](_0x5df0e4, _0x1cb651["text"] || _0x1cb651), _0x53d85a["kXTTH"](_0x5df0e4, _0x53d85a["nGyBG"]);
  }
  if (_0x53d85a["oHAgk"](_0x1c5825, _0x53d85a["NloUa"]) || _0x53d85a["uCUzF"](_0x1c5825, 'ls')) {
    const _0x5131e7 = _0x53d85a["SMois"](getAllClips);
    if (_0x53d85a["esbyT"](_0x5131e7["length"], 0)) return _0x53d85a["kdgBZ"](_0x5df0e4, _0x53d85a["zAxZH"]);
    let _0x1d9501 = _0x5131e7["map"](_0x31bc02 => {
      const _0x2a377e = _0x53d85a["rRSKz"](_0x31bc02["content"]["length"], 15) ? _0x53d85a["yvDem"](_0x31bc02["content"]["substring"](0, 15), _0x53d85a["tmKQO"]) : _0x31bc02["content"];
      return _0x31bc02["num"] + '.\x20' + _0x2a377e;
    });
    const _0x206b93 = _0x1d9501["join"]('\x0a');
    if (_0x53d85a["kAwPk"](_0x206b93["length"], 3500)) {
      const _0x1fd0aa = [];
      let _0x945bec = '';
      for (const _0x3ad1ef of _0x1d9501) {
        _0x53d85a["vDVLt"](_0x53d85a["SRvWL"](_0x53d85a["OCTFo"](_0x945bec, _0x3ad1ef), '\x0a')["length"], 3500) ? (_0x1fd0aa["push"](_0x945bec), _0x945bec = _0x53d85a["Gaixt"](_0x3ad1ef, '\x0a')) : _0x945bec += _0x53d85a["OCTFo"](_0x3ad1ef, '\x0a');
      }
      if (_0x945bec) _0x1fd0aa["push"](_0x945bec);
      for (let _0x31fff9 = 0; _0x53d85a["CfUfu"](_0x31fff9, _0x1fd0aa["length"]); _0x31fff9++) {
        await _0x53d85a["bDUMS"](_0x5df0e4, "\uD83D\uDCCB Clipboard (" + _0x53d85a["Gaixt"](_0x31fff9, 1) + '/' + _0x1fd0aa["length"] + "):\n" + _0x1fd0aa[_0x31fff9]);
      }
      return;
    }
    return _0x53d85a["XmvNV"](_0x5df0e4, "\uD83D\uDCCB Saved Clips:\n" + _0x206b93 + "\n_View with: cb view <number>_");
  }
  if (_0x53d85a["esbyT"](_0x1c5825, _0x53d85a["vkpPx"])) {
    const _0x158636 = _0x53d85a["UMZJh"](parseInt, _0x486d7a[1]);
    if (!_0x158636 || _0x53d85a["kqnUH"](isNaN, _0x158636)) return _0x53d85a["ZCzWC"](_0x5df0e4, _0x53d85a["xHHOg"]);
    const _0x5b8d1d = path["join"](CLIPBOARD_DIR, _0x158636 + ".json");
    if (!fs["existsSync"](_0x5b8d1d)) return _0x53d85a["zwUCI"](_0x5df0e4, "\u274C No clip found with number " + _0x158636);
    return fs["writeFileSync"](PIN_FILE, JSON["stringify"]({
      'pinned': _0x158636
    })), _0x53d85a["HgRyP"](_0x5df0e4, "\uD83D\uDCCC Pinned clip " + _0x158636 + ". Use `cb pv` to view it anytime.");
  }
  if (_0x53d85a["ANGlo"](_0x1c5825, 'pv') || _0x53d85a["ANGlo"](_0x1c5825, _0x53d85a["SUlAy"])) {
    if (!fs["existsSync"](PIN_FILE)) return _0x53d85a["YvXMZ"](_0x5df0e4, _0x53d85a["idTEJ"]);
    const _0x5d7bb4 = JSON["parse"](fs["readFileSync"](PIN_FILE, _0x53d85a["CpIoY"])),
      _0x347a97 = path["join"](CLIPBOARD_DIR, _0x5d7bb4["pinned"] + ".json");
    if (!fs["existsSync"](_0x347a97)) return _0x53d85a["yklAB"](_0x5df0e4, "\u274C Pinned clip " + _0x5d7bb4["pinned"] + " no longer exists.");
    const _0x31eb19 = JSON["parse"](fs["readFileSync"](_0x347a97, _0x53d85a["CpIoY"]));
    return await _0x53d85a["XmvNV"](_0x5df0e4, _0x31eb19["text"] || _0x31eb19), _0x53d85a["HgRyP"](_0x5df0e4, _0x53d85a["nGyBG"]);
  }
  if (_0x53d85a["ANGlo"](_0x1c5825, _0x53d85a["VoSLo"]) || _0x53d85a["VhayC"](_0x1c5825, _0x53d85a["icikm"])) try {
    const _0x3fec05 = fs["readdirSync"](CLIPBOARD_DIR)["filter"](_0x48a30f => _0x48a30f["endsWith"](".json"));
    if (_0x53d85a["xrzfd"](_0x3fec05["length"], 0)) return _0x53d85a["sywOS"](_0x5df0e4, _0x53d85a["huKwE"]);
    for (const _0x28fa6e of _0x3fec05) {
      fs["unlinkSync"](path["join"](CLIPBOARD_DIR, _0x28fa6e));
    }
    return _0x53d85a["YdcNI"](_0x5df0e4, _0x53d85a["dHZEM"]);
  } catch (_0xcc1851) {
    return _0x53d85a["kdgBZ"](_0x5df0e4, _0x53d85a["OCTFo"](_0x53d85a["ZNDoZ"], _0xcc1851["message"]));
  }
  return _0x53d85a["QTKcR"](_0x5df0e4, _0x53d85a["DBYSI"]);
};
