const {
    randItem,
    jidToNum
  } = require("../lib/utils"),
  choices = ["rock", "paper", "scissors"],
  emojis = {
    'rock': '🪨',
    'paper': '📄',
    'scissors': '✂️'
  },
  getResult = (_0x51ee3c, _0x662bca) => {
    const _0x52752c = {
      'aSedG': function (_0x2c4242, _0x5428b4) {
        return _0x2c4242 === _0x5428b4;
      },
      'plkVq': "draw",
      'VNnKJ': "rock",
      'cPZuP': function (_0xa5f95e, _0x2aec10) {
        return _0xa5f95e === _0x2aec10;
      },
      'iBAXd': "scissors",
      'DseCq': function (_0x1ca779, _0x4d5209) {
        return _0x1ca779 === _0x4d5209;
      },
      'ZKCPb': "paper",
      'mHuzw': function (_0x143888, _0x296062) {
        return _0x143888 === _0x296062;
      },
      'ZolZz': "win",
      'LWtjA': "lose"
    };
    if (_0x52752c["aSedG"](_0x51ee3c, _0x662bca)) return _0x52752c["plkVq"];
    if (_0x52752c["aSedG"](_0x51ee3c, _0x52752c["VNnKJ"]) && _0x52752c["cPZuP"](_0x662bca, _0x52752c["iBAXd"]) || _0x52752c["DseCq"](_0x51ee3c, _0x52752c["ZKCPb"]) && _0x52752c["aSedG"](_0x662bca, _0x52752c["VNnKJ"]) || _0x52752c["DseCq"](_0x51ee3c, _0x52752c["iBAXd"]) && _0x52752c["mHuzw"](_0x662bca, _0x52752c["ZKCPb"])) return _0x52752c["ZolZz"];
    return _0x52752c["LWtjA"];
  };
module["exports"] = async _0x4ab9b1 => {
  const _0x3aca82 = {
      'kvpTg': function (_0x267c2b, _0x8093d4) {
        return _0x267c2b(_0x8093d4);
      },
      'KVrWb': "\u274C Choose one: *rock*, *paper*, or *scissors*\n_Example: .rps rock_",
      'qAXpw': function (_0x26eb43, _0x4fee29, _0x96fc8d) {
        return _0x26eb43(_0x4fee29, _0x96fc8d);
      },
      'QgQRp': function (_0x55189b, _0xf42f2b) {
        return _0x55189b === _0xf42f2b;
      },
      'MWooL': "win",
      'bTdFJ': function (_0xce7bf7, _0x20ff1b) {
        return _0xce7bf7 + _0x20ff1b;
      },
      'iGSnK': function (_0x1412b6, _0x399429) {
        return _0x1412b6 + _0x399429;
      },
      'GIezt': "\uD83C\uDF89 *You Win!* Congrats @",
      'egJVp': function (_0x25c656, _0x34de08) {
        return _0x25c656 === _0x34de08;
      },
      'iNncK': "lose",
      'QvxtN': "\uD83D\uDE08 *Bot Wins!* Better luck next time @",
      'ZHXWS': function (_0x45aef5, _0x17bb8f) {
        return _0x45aef5 + _0x17bb8f;
      },
      'cYXNc': function (_0x1eb9ca, _0xb7e055) {
        return _0x1eb9ca + _0xb7e055;
      },
      'LoOtR': "\uD83E\uDD1D *It's a Draw!* Try again @",
      'XEkph': function (_0x136814, _0x3a226b) {
        return _0x136814(_0x3a226b);
      },
      'SCOWc': function (_0x52a75, _0xf4d5a4) {
        return _0x52a75 + _0xf4d5a4;
      },
      'sRmGM': function (_0x19bd5f, _0x531d75) {
        return _0x19bd5f + _0x531d75;
      },
      'kiOUK': function (_0x5d6454, _0x1b37da) {
        return _0x5d6454 + _0x1b37da;
      },
      'tpKVV': function (_0x370f47, _0x270174) {
        return _0x370f47 + _0x270174;
      },
      'Gixkb': function (_0x19538b, _0x4578c8) {
        return _0x19538b + _0x4578c8;
      },
      'RpMfl': function (_0x42f549, _0xa2fcd6) {
        return _0x42f549 + _0xa2fcd6;
      },
      'njQDs': function (_0x41c94b, _0x54e8ae) {
        return _0x41c94b + _0x54e8ae;
      },
      'PFatp': function (_0x307566, _0x51dc37) {
        return _0x307566 + _0x51dc37;
      },
      'HrJOQ': function (_0xcc0188, _0x16f2f2) {
        return _0xcc0188 + _0x16f2f2;
      },
      'fOMZW': function (_0x4d50ee, _0x442b7c) {
        return _0x4d50ee + _0x442b7c;
      },
      'QOODZ': function (_0x541578, _0x1145b7) {
        return _0x541578 + _0x1145b7;
      },
      'gkoSw': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'BPcdT': " *ROCK PAPER SCISSORS*\n",
      'IDLDe': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'xKYso': "\u2503 \uD83D\uDC64 *You:*  ",
      'UESTE': "\u2503 \uD83E\uDD16 *Bot:*  ",
      'fBpbR': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      reply: _0x5a6e85,
      args: _0x1c985e,
      sender: _0xcdf06f
    } = _0x4ab9b1,
    _0x26091d = _0x1c985e[0]?.["toLowerCase"]();
  if (!_0x26091d || !choices["includes"](_0x26091d)) return _0x3aca82["kvpTg"](_0x5a6e85, _0x3aca82["KVrWb"]);
  const _0x21ccd4 = _0x3aca82["kvpTg"](randItem, choices),
    _0x1e4c62 = _0x3aca82["qAXpw"](getResult, _0x26091d, _0x21ccd4),
    _0x195008 = _0x3aca82["kvpTg"](jidToNum, _0xcdf06f);
  let _0x1f325d = '',
    _0x2a865d = '';
  if (_0x3aca82["QgQRp"](_0x1e4c62, _0x3aca82["MWooL"])) _0x1f325d = _0x3aca82["bTdFJ"](_0x3aca82["iGSnK"](_0x3aca82["GIezt"], _0x195008), '!'), _0x2a865d = '🏆';else _0x3aca82["egJVp"](_0x1e4c62, _0x3aca82["iNncK"]) ? (_0x1f325d = _0x3aca82["bTdFJ"](_0x3aca82["iGSnK"](_0x3aca82["QvxtN"], _0x195008), '!'), _0x2a865d = '🤖') : (_0x1f325d = _0x3aca82["ZHXWS"](_0x3aca82["cYXNc"](_0x3aca82["LoOtR"], _0x195008), '!'), _0x2a865d = '⚖️');
  await _0x3aca82["XEkph"](_0x5a6e85, {
    'text': _0x3aca82["SCOWc"](_0x3aca82["iGSnK"](_0x3aca82["sRmGM"](_0x3aca82["kiOUK"](_0x3aca82["tpKVV"](_0x3aca82["iGSnK"](_0x3aca82["iGSnK"](_0x3aca82["ZHXWS"](_0x3aca82["Gixkb"](_0x3aca82["RpMfl"](_0x3aca82["njQDs"](_0x3aca82["SCOWc"](_0x3aca82["Gixkb"](_0x3aca82["PFatp"](_0x3aca82["HrJOQ"](_0x3aca82["bTdFJ"](_0x3aca82["fOMZW"](_0x3aca82["kiOUK"](_0x3aca82["RpMfl"](_0x3aca82["QOODZ"](_0x3aca82["gkoSw"], '┃\x20'), _0x2a865d), _0x3aca82["BPcdT"]), _0x3aca82["IDLDe"]), _0x3aca82["gkoSw"]), _0x3aca82["xKYso"]), emojis[_0x26091d]), '\x20'), _0x26091d["toUpperCase"]()), '\x0a'), _0x3aca82["UESTE"]), emojis[_0x21ccd4]), '\x20'), _0x21ccd4["toUpperCase"]()), '\x0a'), '┃\x0a'), '┃\x20'), _0x1f325d), '\x0a'), _0x3aca82["fBpbR"]),
    'mentions': [_0xcdf06f]
  });
};
