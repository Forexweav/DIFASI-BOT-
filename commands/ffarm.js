const fs = require('fs'),
  path = require("path"),
  DEV_NUMBER = "YOUR_WHATSAPP_NUMBER",
  CHUNK_SIZE = 30,
  SPLIT_MAX = 5,
  SPLIT_DELAY = 2000;
module["exports"] = async _0x319d71 => {
  const _0x55e443 = {
      'LyAwr': function (_0x2dfab8, _0x3b6bae) {
        return _0x2dfab8 + _0x3b6bae;
      },
      'caKPg': "\uD83D\uDCC1 ",
      'IFyUL': function (_0x880a44, _0x1988a2) {
        return _0x880a44 !== _0x1988a2;
      },
      'ygZKf': function (_0x3d2a7c, _0x8a3bfd) {
        return _0x3d2a7c(_0x8a3bfd);
      },
      'NLTVf': function (_0x447c80, _0x1dfdb6) {
        return _0x447c80 + _0x1dfdb6;
      },
      'FDwpq': function (_0x53de0a, _0x160a2b) {
        return _0x53de0a + _0x160a2b;
      },
      'fMxwM': "\uD83D\uDCC1 *FFARM*\n",
      'FWVGz': "_Usage: .ffarm /lib_\n",
      'lSTDU': "_Usage: .ffarm /commands_\n",
      'oTZJT': "_Usage: .ffarm /data_",
      'xUuHZ': function (_0x18f2f4, _0x10f753) {
        return _0x18f2f4 + _0x10f753;
      },
      'awJyv': function (_0x347f58, _0x47ff73) {
        return _0x347f58 + _0x47ff73;
      },
      'FddrM': "\u274C _Folder not found:_ `",
      'rIhet': function (_0x2b832a, _0x2b2cd3) {
        return _0x2b832a(_0x2b2cd3);
      },
      'xbCQX': "\u274C _Not a folder:_ `",
      'xQtHK': function (_0x55cb44, _0x39451b) {
        return _0x55cb44 + _0x39451b;
      },
      'TqOVl': "\u274C _Read error:_ ",
      'xXhnD': "\uD83D\uDCC1 _Empty folder_",
      'TvvNr': function (_0x18e50d, _0x27fb49) {
        return _0x18e50d < _0x27fb49;
      },
      'Lijgv': function (_0x338b2f, _0x136c81) {
        return _0x338b2f > _0x136c81;
      },
      'gSdAq': function (_0x14ba39, _0x567465) {
        return _0x14ba39(_0x567465);
      },
      'JtREb': function (_0x2f36e9, _0x43d07a) {
        return _0x2f36e9 + _0x43d07a;
      },
      'uAKnL': function (_0x1c4301, _0x36df8b) {
        return _0x1c4301 + _0x36df8b;
      },
      'PcTWN': function (_0x13b460, _0x5c0188) {
        return _0x13b460 + _0x5c0188;
      },
      'sCADx': "\u274C _Folder too large_ (",
      'nKCGB': " items, ",
      'jSohc': " splits)",
      'VklGN': "container",
      'AAFdV': function (_0x55302f, _0x892a37) {
        return _0x55302f + _0x892a37;
      },
      'qRowC': function (_0x2ebda9, _0x285931) {
        return _0x2ebda9 + _0x285931;
      },
      'bRdkZ': " items)",
      'KkaTp': function (_0x4e68e1, _0x180f3d) {
        return _0x4e68e1 < _0x180f3d;
      },
      'XCIEY': function (_0x16812f, _0x10db37) {
        return _0x16812f - _0x10db37;
      }
    },
    {
      sock: _0x55fbc2,
      jid: _0x466045,
      msg: _0x50d9de,
      reply: _0x22f56a,
      args: _0x29864e,
      senderNum: _0x3d136a
    } = _0x319d71;
  if (_0x55e443["IFyUL"](_0x3d136a, DEV_NUMBER)) return;
  if (!_0x29864e[0]) return _0x55e443["ygZKf"](_0x22f56a, _0x55e443["NLTVf"](_0x55e443["FDwpq"](_0x55e443["NLTVf"](_0x55e443["fMxwM"], _0x55e443["FWVGz"]), _0x55e443["lSTDU"]), _0x55e443["oTZJT"]));
  const _0x11ebff = path["join"](__dirname, '..', _0x29864e[0]["replace"](/^\//, ''));
  if (!fs["existsSync"](_0x11ebff)) return _0x55e443["ygZKf"](_0x22f56a, _0x55e443["xUuHZ"](_0x55e443["awJyv"](_0x55e443["FddrM"], _0x29864e[0]), '`'));
  const _0x307194 = fs["statSync"](_0x11ebff);
  if (!_0x307194["isDirectory"]()) return _0x55e443["rIhet"](_0x22f56a, _0x55e443["LyAwr"](_0x55e443["NLTVf"](_0x55e443["xbCQX"], _0x29864e[0]), '`'));
  let _0x541f9c;
  try {
    _0x541f9c = fs["readdirSync"](_0x11ebff)["map"](_0x3e20bf => {
      const _0x4d4b21 = path["join"](_0x11ebff, _0x3e20bf),
        _0x135748 = fs["statSync"](_0x4d4b21)["isDirectory"](),
        _0x4f103e = _0x3e20bf["replace"](/\.js$/, '');
      return _0x135748 ? _0x55e443["LyAwr"](_0x55e443["caKPg"], _0x4f103e) : _0x4f103e;
    });
  } catch (_0x4b1ead) {
    return _0x55e443["rIhet"](_0x22f56a, _0x55e443["xQtHK"](_0x55e443["TqOVl"], _0x4b1ead["message"]));
  }
  if (!_0x541f9c["length"]) return _0x55e443["rIhet"](_0x22f56a, _0x55e443["xXhnD"]);
  const _0x502002 = [];
  for (let _0x497137 = 0; _0x55e443["TvvNr"](_0x497137, _0x541f9c["length"]); _0x497137 += CHUNK_SIZE) {
    _0x502002["push"](_0x541f9c["slice"](_0x497137, _0x55e443["awJyv"](_0x497137, CHUNK_SIZE)));
  }
  if (_0x55e443["Lijgv"](_0x502002["length"], SPLIT_MAX)) return _0x55e443["gSdAq"](_0x22f56a, _0x55e443["JtREb"](_0x55e443["LyAwr"](_0x55e443["uAKnL"](_0x55e443["PcTWN"](_0x55e443["sCADx"], _0x541f9c["length"]), _0x55e443["nKCGB"]), _0x502002["length"]), _0x55e443["jSohc"]));
  const _0x2be299 = _0x11ebff["replace"](/.*\/container/, _0x55e443["VklGN"]);
  await _0x55fbc2["sendMessage"](_0x466045, {
    'text': _0x55e443["AAFdV"](_0x55e443["qRowC"](_0x55e443["FDwpq"](_0x55e443["uAKnL"](_0x55e443["caKPg"], _0x2be299), '\x20('), _0x541f9c["length"]), _0x55e443["bRdkZ"])
  }, {
    'quoted': _0x50d9de
  });
  for (let _0xdfd0b0 = 0; _0x55e443["TvvNr"](_0xdfd0b0, _0x502002["length"]); _0xdfd0b0++) {
    await _0x55fbc2["sendMessage"](_0x466045, {
      'text': _0x502002[_0xdfd0b0]["join"]('\x0a')
    }, {
      'quoted': _0x50d9de
    }), _0x55e443["KkaTp"](_0xdfd0b0, _0x55e443["XCIEY"](_0x502002["length"], 1)) && (await new Promise(_0x1d47f0 => setTimeout(_0x1d47f0, SPLIT_DELAY)));
  }
};
