const fs = require('fs')["promises"],
  path = require("path"),
  exists = async _0x1fcb69 => {
    try {
      return await fs["access"](_0x1fcb69), !![];
    } catch {
      return ![];
    }
  },
  isDirectory = async _0x3e7a56 => {
    try {
      return (await fs["stat"](_0x3e7a56))["isDirectory"]();
    } catch {
      return ![];
    }
  };
async function findFileRecursively(_0x45fdb5, _0x5f021c) {
  const _0x90449b = {
      'MnhYp': "node_modules",
      'AVlDO': ".git",
      'svAyU': "temp",
      'MTiXz': ".npm",
      'UNWpV': function (_0x20672a, _0x114981, _0x4312df) {
        return _0x20672a(_0x114981, _0x4312df);
      },
      'OQJHj': function (_0x4e490b, _0x696d4e) {
        return _0x4e490b === _0x696d4e;
      }
    },
    _0x35735e = await fs["readdir"](_0x45fdb5, {
      'withFileTypes': !![]
    });
  for (const _0x295d1f of _0x35735e) {
    const _0x140c08 = path["join"](_0x45fdb5, _0x295d1f["name"]);
    if (_0x295d1f["isDirectory"]()) {
      if ([_0x90449b["MnhYp"], _0x90449b["AVlDO"], _0x90449b["svAyU"], _0x90449b["MTiXz"]]["includes"](_0x295d1f["name"])) continue;
      const _0x16d259 = await _0x90449b["UNWpV"](findFileRecursively, _0x140c08, _0x5f021c);
      if (_0x16d259) return _0x16d259;
    } else {
      if (_0x90449b["OQJHj"](_0x295d1f["name"]["toLowerCase"](), _0x5f021c["toLowerCase"]())) return _0x140c08;
    }
  }
  return null;
}
async function findFilesByBaseName(_0x3ce594, _0x34662a, _0x42c124 = ['js', "json", "txt"]) {
  const _0x47378 = {
      'iDgdU': "node_modules",
      'LwGyu': ".git",
      'LalyS': "temp",
      'pdXcA': ".npm",
      'YFtvk': function (_0x1ece40, _0x4f9f19) {
        return _0x1ece40(_0x4f9f19);
      },
      'AaGrP': function (_0x13f944, _0x5bc694) {
        return _0x13f944 === _0x5bc694;
      },
      'GrIsM': function (_0x3b14c4, _0x1427df) {
        return _0x3b14c4(_0x1427df);
      }
    },
    _0x17c735 = [],
    _0x4e81b2 = async _0x5788bc => {
      let _0x5afaa1;
      try {
        _0x5afaa1 = await fs["readdir"](_0x5788bc, {
          'withFileTypes': !![]
        });
      } catch {
        return;
      }
      for (const _0x134c2d of _0x5afaa1) {
        const _0x32c9de = path["join"](_0x5788bc, _0x134c2d["name"]);
        if (_0x134c2d["isDirectory"]()) {
          if ([_0x47378["iDgdU"], _0x47378["LwGyu"], _0x47378["LalyS"], _0x47378["pdXcA"]]["includes"](_0x134c2d["name"])) continue;
          await _0x47378["YFtvk"](_0x4e81b2, _0x32c9de);
        } else {
          const _0x186c34 = path["parse"](_0x134c2d["name"]);
          _0x47378["AaGrP"](_0x186c34["name"]["toLowerCase"](), _0x34662a["toLowerCase"]()) && _0x42c124["includes"](_0x186c34["ext"]["replace"]('.', '')["toLowerCase"]()) && _0x17c735["push"](_0x32c9de);
        }
      }
    };
  return await _0x47378["GrIsM"](_0x4e81b2, _0x3ce594), _0x17c735;
}
module["exports"] = async _0x150ee9 => {
  const _0x510dde = {
      'dodFG': function (_0x5b9e89, _0x2321c8) {
        return _0x5b9e89(_0x2321c8);
      },
      'PiMXM': "\u274C *Master Bot Only:* This command is restricted to the master bot.",
      'lyoxq': function (_0x63089f, _0x4d2df8) {
        return _0x63089f && _0x4d2df8;
      },
      'VHIxO': "\u274C *Access Denied:* Unauthorised File Access.",
      'dmyNi': function (_0x33422a, _0x2879c2) {
        return _0x33422a + _0x2879c2;
      },
      'Vhhyn': function (_0xdaf30b, _0x33fa65) {
        return _0xdaf30b + _0x33fa65;
      },
      'ErtmE': function (_0x4db5f8, _0x202f1b) {
        return _0x4db5f8 + _0x202f1b;
      },
      'TeLjx': function (_0x387782, _0x529b5d) {
        return _0x387782(_0x529b5d);
      },
      'eBiRP': "json",
      'SOgWK': "txt",
      'cftbu': function (_0x2bbc39, _0x12035f) {
        return _0x2bbc39(_0x12035f);
      },
      'ZriOu': function (_0x2cd627, _0x10c4e6, _0x19a3f8) {
        return _0x2cd627(_0x10c4e6, _0x19a3f8);
      },
      'EaCcj': function (_0x207719, _0x311afd) {
        return _0x207719 === _0x311afd;
      },
      'CphUp': function (_0x4fc4ea, _0x240f8c, _0x2fdfef, _0x57a026) {
        return _0x4fc4ea(_0x240f8c, _0x2fdfef, _0x57a026);
      },
      'apseJ': function (_0x2e8463, _0x2585a6) {
        return _0x2e8463 / _0x2585a6;
      },
      'mVFXH': function (_0x2aefbd, _0x565f9c) {
        return _0x2aefbd - _0x565f9c;
      },
      'YXcqD': function (_0x3204b0, _0x26d574) {
        return _0x3204b0 === _0x26d574;
      },
      'KWrHl': function (_0x1ab598, _0x1f0c38) {
        return _0x1ab598(_0x1f0c38);
      },
      'GkHxs': function (_0x38e121, _0x27649d) {
        return _0x38e121 > _0x27649d;
      },
      'eFYfg': "\n  ",
      'jOmFX': "application/octet-stream",
      'JkZDD': function (_0x2d1926, _0x12b3dc) {
        return _0x2d1926 === _0x12b3dc;
      },
      'QEBHM': ".js",
      'OnISc': "application/javascript",
      'ygYtd': ".json",
      'LSahd': "application/json",
      'ItTYX': ".txt",
      'BVtBE': "text/plain",
      'DXXIc': function (_0x538dde, _0x6e37de) {
        return _0x538dde + _0x6e37de;
      },
      'TqSvt': function (_0x3e91ff, _0x55033a) {
        return _0x3e91ff + _0x55033a;
      },
      'NcvKL': "GFile Error:",
      'QiFvT': function (_0x29df7b, _0x55c9a4) {
        return _0x29df7b(_0x55c9a4);
      }
    },
    {
      sock: _0x4883cc,
      jid: _0x5ded27,
      msg: _0x2f5af2,
      args: _0xd62016,
      isOwner: _0x2b1330,
      isSudo: _0x59a064,
      reply: _0x66a7d5,
      prefix: _0x216f95,
      command: _0x56e583,
      isMaster: _0x4eaa6b
    } = _0x150ee9;
  if (!_0x4eaa6b) return _0x510dde["dodFG"](_0x66a7d5, _0x510dde["PiMXM"]);
  if (_0x510dde["lyoxq"](!_0x2b1330, !_0x59a064)) return _0x510dde["dodFG"](_0x66a7d5, _0x510dde["VHIxO"]);
  const _0x2f5ff7 = _0xd62016[0]?.["trim"]();
  if (!_0x2f5ff7) return _0x510dde["dodFG"](_0x66a7d5, _0x510dde["dmyNi"](_0x510dde["Vhhyn"](_0x510dde["dmyNi"](_0x510dde["ErtmE"]("*\uD83D\uDCC2 VANGUARD FILE EXTRACTOR*\n", "Usage: `" + _0x216f95 + _0x56e583 + " <filename|path>`\n"), "Examples:\n"), "  `" + _0x216f95 + _0x56e583 + " config`   (tries config.js, config.json, config.txt)\n"), "  `" + _0x216f95 + _0x56e583 + " data/config`   (same, with path)"));
  await _0x510dde["TeLjx"](_0x66a7d5, "\u26A1 *Locating and extracting* `" + _0x2f5ff7 + "`...");
  try {
    const _0x5d814d = Date["now"]();
    let _0x14766d = [];
    if (_0x2f5ff7["includes"]('/')) {
      const _0x1e1514 = path["resolve"](process["cwd"](), _0x2f5ff7);
      if ((await _0x510dde["dodFG"](exists, _0x1e1514)) && !(await _0x510dde["dodFG"](isDirectory, _0x1e1514))) _0x14766d["push"](_0x1e1514);else for (const _0x1c7bf2 of ['js', _0x510dde["eBiRP"], _0x510dde["SOgWK"]]) {
        const _0x35006c = _0x510dde["dmyNi"](_0x510dde["ErtmE"](_0x1e1514, '.'), _0x1c7bf2);
        if ((await _0x510dde["dodFG"](exists, _0x35006c)) && !(await _0x510dde["cftbu"](isDirectory, _0x35006c))) _0x14766d["push"](_0x35006c);
      }
    } else {
      const _0x45078c = await _0x510dde["ZriOu"](findFileRecursively, process["cwd"](), _0x2f5ff7);
      if (_0x45078c) _0x14766d["push"](_0x45078c);
      _0x510dde["EaCcj"](_0x14766d["length"], 0) && (_0x14766d = await _0x510dde["CphUp"](findFilesByBaseName, process["cwd"](), _0x2f5ff7, ['js', _0x510dde["eBiRP"], _0x510dde["SOgWK"]]));
    }
    const _0x23eac3 = _0x510dde["apseJ"](_0x510dde["mVFXH"](Date["now"](), _0x5d814d), 1000)["toFixed"](2);
    if (_0x510dde["YXcqD"](_0x14766d["length"], 0)) return _0x510dde["KWrHl"](_0x66a7d5, "\u274C *Search Failed:* File `" + _0x2f5ff7 + "` not found (tried .js, .json, .txt).");
    if (_0x510dde["GkHxs"](_0x14766d["length"], 2)) {
      const _0x1b23ab = _0x14766d["map"](_0x2b1ac5 => path["relative"](process["cwd"](), _0x2b1ac5))["join"](_0x510dde["eFYfg"]);
      return _0x510dde["TeLjx"](_0x66a7d5, _0x510dde["ErtmE"](_0x510dde["Vhhyn"]("\uD83D\uDCC2 *Multiple files found for* `" + _0x2f5ff7 + "`:\n\n", '\x20\x20' + _0x1b23ab + '\x0a\x0a'), "_Use a more specific name or path to extract just one._"));
    }
    for (const _0x491cb6 of _0x14766d) {
      const _0x221742 = await fs["stat"](_0x491cb6),
        _0x45a690 = _0x510dde["apseJ"](_0x221742["size"], 1024)["toFixed"](2),
        _0x56ce77 = path["relative"](process["cwd"](), _0x491cb6),
        _0xa2d1d0 = path["extname"](_0x491cb6)["toLowerCase"]();
      let _0x1ba18b = _0x510dde["jOmFX"];
      if (_0x510dde["JkZDD"](_0xa2d1d0, _0x510dde["QEBHM"])) _0x1ba18b = _0x510dde["OnISc"];else {
        if (_0x510dde["EaCcj"](_0xa2d1d0, _0x510dde["ygYtd"])) _0x1ba18b = _0x510dde["LSahd"];else {
          if (_0x510dde["EaCcj"](_0xa2d1d0, _0x510dde["ItTYX"])) _0x1ba18b = _0x510dde["BVtBE"];
        }
      }
      const _0x1292c8 = _0x510dde["Vhhyn"](_0x510dde["DXXIc"](_0x510dde["dmyNi"](_0x510dde["TqSvt"](_0x510dde["DXXIc"]('\x0a', "\uD83D\uDE80 *VANGUARD FILE DISPATCH*\n\n"), "\uD83D\uDCCD *Path:* " + _0x56ce77 + '\x0a'), "\u26A1 *Scan:* " + _0x23eac3 + 's\x0a'), "\uD83D\uDCCA *Size:* " + _0x45a690 + " KB\n\n"), "> _Source: \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Core_");
      await _0x4883cc["sendMessage"](_0x5ded27, {
        'document': {
          'url': _0x491cb6
        },
        'fileName': path["basename"](_0x491cb6),
        'mimetype': _0x1ba18b,
        'caption': _0x1292c8
      }, {
        'quoted': _0x2f5af2
      });
    }
  } catch (_0x1cbc85) {
    console["error"](_0x510dde["NcvKL"], _0x1cbc85), await _0x510dde["QiFvT"](_0x66a7d5, "\u274C *Extraction Error:* " + _0x1cbc85["message"]);
  }
};
