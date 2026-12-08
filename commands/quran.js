const axios = require("axios");
module["exports"] = async _0x177ed0 => {
  const _0xd42077 = {
      'NtMEv': function (_0xe06786, _0x48e019) {
        return _0xe06786(_0x48e019);
      },
      'oUWHV': function (_0x1d6810, _0x42ad99) {
        return _0x1d6810 + _0x42ad99;
      },
      'GSkZE': function (_0x428e12, _0x34a15b) {
        return _0x428e12 + _0x34a15b;
      },
      'bqmgb': function (_0x130390, _0x5aca3b) {
        return _0x130390 + _0x5aca3b;
      },
      'bHAJi': function (_0x4d7f0f, _0x169d87) {
        return _0x4d7f0f(_0x169d87);
      },
      'zWtLC': "\uD83D\uDD4B *Searching for Surah...*",
      'HSRlS': "https://quran-endpoint.vercel.app/quran",
      'snLfg': "Surah not found.",
      'viNwY': function (_0x28a9b5, _0x18440e) {
        return _0x28a9b5 + _0x18440e;
      },
      'rcGcN': function (_0x58647f, _0x1aed8e) {
        return _0x58647f + _0x1aed8e;
      },
      'Wseuq': function (_0x565572, _0x172b8e) {
        return _0x565572 + _0x172b8e;
      },
      'dFtSx': function (_0x5c7498, _0x518b52) {
        return _0x5c7498 + _0x518b52;
      },
      'IKDCz': function (_0x391816, _0x498932) {
        return _0x391816 + _0x498932;
      },
      'ZpBVS': function (_0x3d83c8, _0x59cf65) {
        return _0x3d83c8 + _0x59cf65;
      },
      'oRpFA': function (_0x42ee0f, _0x398917) {
        return _0x42ee0f + _0x398917;
      },
      'YhbNX': function (_0x39ba30, _0x33ad9b) {
        return _0x39ba30 + _0x33ad9b;
      },
      'sHRhG': function (_0x1f7c45, _0x583c11) {
        return _0x1f7c45 + _0x583c11;
      },
      'SVHiS': function (_0x17c8c7, _0x563209) {
        return _0x17c8c7(_0x563209);
      },
      'YAWjF': "audio/mp4",
      'EXsfE': "Quran command error:",
      'ksJhQ': function (_0x5795de, _0x177d7a) {
        return _0x5795de(_0x177d7a);
      }
    },
    {
      reply: _0x468fb6,
      sock: _0x140380,
      jid: _0x2ae770,
      msg: _0x4e13c3,
      args: _0x4b41c9,
      prefix: _0xe673bf,
      command: _0x193b80
    } = _0x177ed0,
    _0x30294d = _0x4b41c9[0];
  if (!_0x30294d) return _0xd42077["NtMEv"](_0x468fb6, _0xd42077["oUWHV"](_0xd42077["GSkZE"](_0xd42077["oUWHV"](_0xd42077["bqmgb"](_0xd42077["bqmgb"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDD4B *VANGUARD QURAN*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "*Usage:* `" + _0xe673bf + _0x193b80 + " <surah_number/name>`\n"), "*Example:* `" + _0xe673bf + _0x193b80 + " 1` or `" + _0xe673bf + _0x193b80 + " Al-Fatiha`\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"));
  await _0xd42077["bHAJi"](_0x468fb6, _0xd42077["zWtLC"]);
  try {
    const _0x5a5bb1 = await axios["get"](_0xd42077["HSRlS"]),
      _0x503574 = _0x5a5bb1["data"]["data"]["find"](_0x36c96d => _0x36c96d["number"] === Number(_0x30294d) || _0x36c96d["asma"]['en']["short"]["toLowerCase"]() === _0x30294d["toLowerCase"]());
    if (!_0x503574) throw new Error(_0xd42077["snLfg"]);
    const _0x2bad52 = await axios["get"]("https://quran-endpoint.vercel.app/quran/" + _0x503574["number"]),
      _0x3b64fe = _0x2bad52["data"]["data"],
      _0x1f686f = _0xd42077["oUWHV"](_0xd42077["viNwY"](_0xd42077["bqmgb"](_0xd42077["rcGcN"](_0xd42077["Wseuq"](_0xd42077["dFtSx"](_0xd42077["IKDCz"](_0xd42077["IKDCz"](_0xd42077["ZpBVS"](_0xd42077["dFtSx"](_0xd42077["oRpFA"](_0xd42077["YhbNX"](_0xd42077["sHRhG"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDD4B *QURAN: THE HOLY BOOK*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 \uD83D\uDCD6 *Surah " + _0x3b64fe["number"] + ":* " + _0x3b64fe["asma"]['ar']["long"] + '\x0a'), "\u2503 \uD83C\uDF10 *English:* " + _0x3b64fe["asma"]['en']["long"] + '\x0a'), "\u2503 \uD83D\uDCD1 *Verses:* " + _0x3b64fe["ayahCount"] + '\x0a'), "\u2503 \uD83C\uDF0D *Type:* " + _0x3b64fe["type"]['en'] + '\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), '┃\x0a'), "\u2503 \uD83D\uDCDD *Tafsir (Summary):*\n"), "\u2503 _" + _0x3b64fe["tafsir"]['id']["substring"](0, 500) + "..._\n"), '┃\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Spiritual Core_");
    await _0xd42077["SVHiS"](_0x468fb6, _0x1f686f), _0x3b64fe["recitation"]["full"] && (await _0x140380["sendMessage"](_0x2ae770, {
      'audio': {
        'url': _0x3b64fe["recitation"]["full"]
      },
      'mimetype': _0xd42077["YAWjF"],
      'ptt': !![]
    }, {
      'quoted': _0x4e13c3
    }));
  } catch (_0x22c69f) {
    console["error"](_0xd42077["EXsfE"], _0x22c69f), await _0xd42077["ksJhQ"](_0x468fb6, "\u274C *Error:* " + _0x22c69f["message"]);
  }
};
