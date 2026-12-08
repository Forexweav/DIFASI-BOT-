const config = require("../config"),
  defaults = require("../defaults"),
  splitGraphemes = _0x2696d1 => {
    const _0x3fce33 = {
      'JlZRp': function (_0x3bb0a8, _0xcdab32) {
        return _0x3bb0a8 !== _0xcdab32;
      },
      'ePImk': "undefined",
      'JPvzi': "grapheme"
    };
    if (!_0x2696d1) return [];
    try {
      if (_0x3fce33["JlZRp"](typeof Intl, _0x3fce33["ePImk"]) && Intl["Segmenter"]) {
        const _0x12303d = new Intl["Segmenter"]('en', {
          'granularity': _0x3fce33["JPvzi"]
        });
        return [..._0x12303d["segment"](_0x2696d1)]["map"](_0x6e95a => _0x6e95a["segment"]);
      }
    } catch (_0x412917) {}
    return [..._0x2696d1];
  },
  hasEmojiProperty = _0x3cdd68 => {
    try {
      return /\p{Extended_Pictographic}/u["test"](_0x3cdd68) || /\p{Emoji_Presentation}/u["test"](_0x3cdd68) || /\p{Emoji}/u["test"](_0x3cdd68);
    } catch (_0x45f3bc) {
      return ![];
    }
  },
  analyzeEmoji = _0x35ca3e => {
    const _0xba3f0 = {
      'DhxJx': function (_0xb89231, _0x4f8b71) {
        return _0xb89231 !== _0x4f8b71;
      },
      'fLqFe': "string",
      'pHsgh': "empty input",
      'QNAeL': function (_0x40ceb6, _0x35b2d4) {
        return _0x40ceb6(_0x35b2d4);
      },
      'dIwkx': "multiple characters or emojis",
      'fMTgT': "ZWJ sequence",
      'tSskR': "skin tone modifier",
      'YTptl': "keycap sequence",
      'pqxHV': "flag sequence",
      'qZhHa': function (_0x30620a, _0x53f92f) {
        return _0x30620a(_0x53f92f);
      },
      'IzcFK': "not a valid emoji"
    };
    if (!_0x35ca3e || _0xba3f0["DhxJx"](typeof _0x35ca3e, _0xba3f0["fLqFe"])) return {
      'valid': ![],
      'reason': _0xba3f0["pHsgh"]
    };
    const _0x53c0bd = _0x35ca3e["trim"]();
    if (!_0x53c0bd) return {
      'valid': ![],
      'reason': _0xba3f0["pHsgh"]
    };
    const _0x494d0a = _0xba3f0["QNAeL"](splitGraphemes, _0x53c0bd)["filter"](_0xd11df6 => !/^\s+$/["test"](_0xd11df6));
    if (_0xba3f0["DhxJx"](_0x494d0a["length"], 1)) return {
      'valid': ![],
      'reason': _0xba3f0["dIwkx"]
    };
    const _0x1e8e52 = _0x494d0a[0],
      _0x2694c0 = [..._0x1e8e52]["map"](_0x11dad2 => _0x11dad2["codePointAt"](0));
    if (_0x2694c0["includes"](8205)) return {
      'valid': ![],
      'reason': _0xba3f0["fMTgT"]
    };
    if (_0x2694c0["some"](_0x131ca8 => _0x131ca8 >= 127995 && _0x131ca8 <= 127999)) return {
      'valid': ![],
      'reason': _0xba3f0["tSskR"]
    };
    if (_0x2694c0["includes"](8419)) return {
      'valid': ![],
      'reason': _0xba3f0["YTptl"]
    };
    if (_0x2694c0["some"](_0x38d34b => _0x38d34b >= 127462 && _0x38d34b <= 127487)) return {
      'valid': ![],
      'reason': _0xba3f0["pqxHV"]
    };
    if (!_0xba3f0["qZhHa"](hasEmojiProperty, _0x1e8e52)) return {
      'valid': ![],
      'reason': _0xba3f0["IzcFK"]
    };
    return {
      'valid': !![],
      'emoji': _0x1e8e52
    };
  };
module["exports"] = async _0x308547 => {
  const _0x7a0a6a = {
      'bZOgo': function (_0x54eb94, _0x21896a) {
        return _0x54eb94(_0x21896a);
      },
      'mReTn': "\u274C Only sudo/owner can use this command!",
      'SPtEn': function (_0x258fbf, _0x3b6eef) {
        return _0x258fbf + _0x3b6eef;
      },
      'bAtIX': function (_0x42631a, _0xf24376) {
        return _0x42631a + _0xf24376;
      },
      'mpvrV': function (_0x2a5101, _0x4b1b87) {
        return _0x2a5101 + _0x4b1b87;
      },
      'MOXPW': function (_0x4a2e89, _0x53a5c0) {
        return _0x4a2e89 + _0x53a5c0;
      },
      'GNgfX': "\uD83D\uDCCD Current Emojis: ",
      'KDBDz': function (_0x2a511d, _0x13d962) {
        return _0x2a511d || _0x13d962;
      },
      'vvPJe': "None",
      'JbtxG': "\uD83D\uDCA1 Usage: .statusemoji \uD83D\uDC99 \uD83D\uDC9A \uD83D\uDD25\n",
      'gRmBw': "\u26A0\uFE0F Max 30 emojis\n",
      'jIZXO': "\u274C No skin tones, ZWJ, flags or keycaps",
      'tzZuS': function (_0x17dd65, _0x388c10) {
        return _0x17dd65(_0x388c10);
      },
      'ADsbl': function (_0x4a96a4, _0xfe9f90) {
        return _0x4a96a4 + _0xfe9f90;
      },
      'FMGuN': function (_0x29a122, _0x3606de) {
        return _0x29a122 + _0x3606de;
      },
      'YkEcc': function (_0x539686, _0xa4ea5d) {
        return _0x539686 + _0xa4ea5d;
      },
      'zVhdS': "\u274C No valid emojis provided!\n",
      'OHxSi': "\u26A0\uFE0F Rejected: ",
      'PWALX': " | ",
      'IyJrS': "\uD83D\uDCA1 Use solo emojis like: \uD83D\uDC99 \uD83D\uDC9A \uD83D\uDE02 \uD83D\uDD25 \uD83D\uDE0D \u2764\uFE0F\n",
      'tFswH': "\u274C No skin tones, flags, family emojis or keycaps",
      'NQEbU': function (_0x3dc570, _0x3683e2) {
        return _0x3dc570 > _0x3683e2;
      },
      'VSHns': function (_0x1f107a, _0x1222d2) {
        return _0x1f107a + _0x1222d2;
      },
      'SzkFT': function (_0x7bf61b, _0x485e6f) {
        return _0x7bf61b + _0x485e6f;
      },
      'gWRYF': "\u274C Maximum 30 emojis allowed!\n",
      'xoXtq': "\u2705 Valid: ",
      'TWrmT': function (_0x52509d, _0x211251) {
        return _0x52509d + _0x211251;
      },
      'WuUuM': function (_0x43f7ae, _0x49b4ad) {
        return _0x43f7ae(_0x49b4ad);
      },
      'NcNCB': function (_0x1ad9ae, _0x20972d) {
        return _0x1ad9ae + _0x20972d;
      },
      'EEGWh': "\u2705 New Emojis: ",
      'nlboN': function (_0x264edb, _0x411431) {
        return _0x264edb + _0x411431;
      },
      'qtFnO': "Bot will now react to statuses with these emojis"
    },
    {
      reply: _0x3d4899,
      args: _0x3cbb3a,
      isSudo: _0x15fe3d
    } = _0x308547;
  if (!_0x15fe3d) return _0x7a0a6a["bZOgo"](_0x3d4899, _0x7a0a6a["mReTn"]);
  if (!_0x3cbb3a["length"]) {
    const _0x120a9e = (config["statusEmojis"] || defaults["statusEmojis"] || [])["join"]('\x20');
    return _0x7a0a6a["bZOgo"](_0x3d4899, _0x7a0a6a["SPtEn"](_0x7a0a6a["bAtIX"](_0x7a0a6a["mpvrV"](_0x7a0a6a["MOXPW"](_0x7a0a6a["SPtEn"](_0x7a0a6a["GNgfX"], _0x7a0a6a["KDBDz"](_0x120a9e, _0x7a0a6a["vvPJe"])), '\x0a'), _0x7a0a6a["JbtxG"]), _0x7a0a6a["gRmBw"]), _0x7a0a6a["jIZXO"]));
  }
  const _0x430578 = _0x3cbb3a["join"]('\x20')["trim"](),
    _0x2479fd = _0x7a0a6a["bZOgo"](splitGraphemes, _0x430578)["filter"](_0x1de134 => !/^\s+$/["test"](_0x1de134)),
    _0x44770e = [],
    _0x1061f5 = [];
  for (const _0x5e8e28 of _0x2479fd) {
    const _0x1bea72 = _0x7a0a6a["bZOgo"](analyzeEmoji, _0x5e8e28);
    _0x1bea72["valid"] ? !_0x44770e["includes"](_0x1bea72["emoji"]) && _0x44770e["push"](_0x1bea72["emoji"]) : _0x1061f5["push"](_0x5e8e28 + '\x20(' + _0x1bea72["reason"] + ')');
  }
  if (!_0x44770e["length"]) return _0x7a0a6a["tzZuS"](_0x3d4899, _0x7a0a6a["ADsbl"](_0x7a0a6a["FMGuN"](_0x7a0a6a["YkEcc"](_0x7a0a6a["zVhdS"], _0x1061f5["length"] ? _0x7a0a6a["YkEcc"](_0x7a0a6a["YkEcc"](_0x7a0a6a["OHxSi"], _0x1061f5["join"](_0x7a0a6a["PWALX"])), '\x0a') : ''), _0x7a0a6a["IyJrS"]), _0x7a0a6a["tFswH"]));
  if (_0x7a0a6a["NQEbU"](_0x44770e["length"], 30)) return _0x7a0a6a["tzZuS"](_0x3d4899, _0x7a0a6a["VSHns"](_0x7a0a6a["ADsbl"](_0x7a0a6a["SzkFT"](_0x7a0a6a["SPtEn"](_0x7a0a6a["gWRYF"], _0x7a0a6a["xoXtq"]), _0x44770e["join"]('\x20')), '\x0a'), _0x1061f5["length"] ? _0x7a0a6a["TWrmT"](_0x7a0a6a["FMGuN"](_0x7a0a6a["OHxSi"], _0x1061f5["join"](_0x7a0a6a["PWALX"])), '\x0a') : ''));
  config["statusEmojis"] = _0x44770e, await _0x7a0a6a["WuUuM"](_0x3d4899, _0x7a0a6a["SzkFT"](_0x7a0a6a["NcNCB"](_0x7a0a6a["YkEcc"](_0x7a0a6a["VSHns"](_0x7a0a6a["EEGWh"], _0x44770e["join"]('\x20')), '\x0a'), _0x1061f5["length"] ? _0x7a0a6a["MOXPW"](_0x7a0a6a["nlboN"](_0x7a0a6a["OHxSi"], _0x1061f5["join"](_0x7a0a6a["PWALX"])), '\x0a') : ''), _0x7a0a6a["qtFnO"]));
};
