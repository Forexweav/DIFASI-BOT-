const {
    jidToNum
  } = require("../lib/utils"),
  activeGames = new Map(),
  renderBoard = _0x265750 => {
    const _0x9b9834 = {
        'sbazO': function (_0x4bc7c1, _0x37a4b8) {
          return _0x4bc7c1 + _0x37a4b8;
        },
        'TFrry': function (_0x21ba5c, _0x1a9cf4) {
          return _0x21ba5c + _0x1a9cf4;
        },
        'ftmGs': function (_0x43b31e, _0x5649f8) {
          return _0x43b31e + _0x5649f8;
        }
      },
      _0x56b9ad = {
        'X': '❌',
        'O': '⭕',
        'null': '⬜'
      };
    return [_0x9b9834["sbazO"](_0x9b9834["sbazO"](_0x56b9ad[_0x265750[0]], _0x56b9ad[_0x265750[1]]), _0x56b9ad[_0x265750[2]]), _0x9b9834["sbazO"](_0x9b9834["TFrry"](_0x56b9ad[_0x265750[3]], _0x56b9ad[_0x265750[4]]), _0x56b9ad[_0x265750[5]]), _0x9b9834["sbazO"](_0x9b9834["ftmGs"](_0x56b9ad[_0x265750[6]], _0x56b9ad[_0x265750[7]]), _0x56b9ad[_0x265750[8]])]["join"]('\x0a');
  },
  checkWinner = _0x2fbeeb => {
    const _0x51e8f5 = {
        'dncSn': function (_0x278812, _0x386d75) {
          return _0x278812 === _0x386d75;
        },
        'WNSVT': function (_0x4f9151, _0x2781c3) {
          return _0x4f9151 === _0x2781c3;
        },
        'EsVcC': "draw"
      },
      _0x57df9c = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    for (const [_0x341046, _0x1d39d3, _0x5ce63f] of _0x57df9c) {
      if (_0x2fbeeb[_0x341046] && _0x51e8f5["dncSn"](_0x2fbeeb[_0x341046], _0x2fbeeb[_0x1d39d3]) && _0x51e8f5["WNSVT"](_0x2fbeeb[_0x341046], _0x2fbeeb[_0x5ce63f])) return _0x2fbeeb[_0x341046];
    }
    if (_0x2fbeeb["every"](_0x1ecaf1 => _0x1ecaf1 !== null)) return _0x51e8f5["EsVcC"];
    return null;
  };
module["exports"] = async _0x3c3988 => {
  const _0x5273fb = {
      'PLspX': function (_0x1be4b3, _0x2fbed2) {
        return _0x1be4b3(_0x2fbed2);
      },
      'qObFw': "\u274C Mention someone to challenge!\n_Example: .tictactoe @user_",
      'PfZTQ': function (_0x5e4abd, _0x2cdd83) {
        return _0x5e4abd === _0x2cdd83;
      },
      'HEvQx': function (_0x94136c, _0x2de00c) {
        return _0x94136c(_0x2de00c);
      },
      'bTGyR': "\u274C You cannot play against yourself!",
      'dlxYG': "\u274C A game is already active in this chat!\nFinish it first or wait.",
      'mwmyA': function (_0x2d6cfa, _0x101962) {
        return _0x2d6cfa(_0x101962);
      },
      'OGVUi': function (_0x13ed53, _0x21f484) {
        return _0x13ed53(_0x21f484);
      },
      'umqXO': function (_0x170cc4, _0x32ec2e) {
        return _0x170cc4 + _0x32ec2e;
      },
      'EDwNI': function (_0x5c2cf5, _0x3819eb) {
        return _0x5c2cf5 + _0x3819eb;
      },
      'ozwja': function (_0xe793d3, _0x3f0b96) {
        return _0xe793d3 + _0x3f0b96;
      },
      'kCneB': function (_0x8987f3, _0x234a4f) {
        return _0x8987f3 + _0x234a4f;
      },
      'Lxmpx': function (_0xd62a4d, _0x5602e0) {
        return _0xd62a4d + _0x5602e0;
      },
      'JYehj': function (_0x3d425a, _0x5b21de) {
        return _0x3d425a + _0x5b21de;
      },
      'yQiyu': function (_0x1b71d6, _0x2b2041) {
        return _0x1b71d6 + _0x2b2041;
      },
      'QQUeG': function (_0x1ac3cb, _0x3ac0d9) {
        return _0x1ac3cb + _0x3ac0d9;
      },
      'jMJzB': function (_0x4fb1a9, _0x1da6fa) {
        return _0x4fb1a9 + _0x1da6fa;
      },
      'bKxhz': function (_0x4967aa, _0x3a6ef5) {
        return _0x4967aa + _0x3a6ef5;
      },
      'dgBKo': function (_0x2b4ea7, _0x2d2932) {
        return _0x2b4ea7 + _0x2d2932;
      },
      'jeeuu': function (_0xe93714, _0x1411bf) {
        return _0xe93714 + _0x1411bf;
      },
      'goSWD': function (_0x22631a, _0x59d8c1) {
        return _0x22631a + _0x59d8c1;
      },
      'GpOtp': function (_0x34e828, _0xf01f2d) {
        return _0x34e828 + _0xf01f2d;
      },
      'qrGzf': function (_0x417cc8, _0x2ebc24) {
        return _0x417cc8 + _0x2ebc24;
      },
      'cxEzm': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'KnQRS': "\u2503 \uD83C\uDFAE *TIC TAC TOE*\n",
      'wIWlM': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'zJxbx': "\u2503 \u274C @",
      'DwExv': "\u2503    vs\n",
      'wfxTN': "\u2503 \u2B55 @",
      'RXZrp': function (_0xd215de, _0x287c59) {
        return _0xd215de(_0x287c59);
      },
      'dCvNI': "\n\u2503 ",
      'VSbeN': "\u2503 \uD83C\uDFAF *Positions:*\n",
      'Namrp': "\u2503 1\uFE0F\u20E32\uFE0F\u20E33\uFE0F\u20E3\n",
      'QClPU': "\u2503 4\uFE0F\u20E35\uFE0F\u20E36\uFE0F\u20E3\n",
      'tCHyl': "\u2503 7\uFE0F\u20E38\uFE0F\u20E39\uFE0F\u20E3\n",
      'NrTXg': "\u2503 \u25B6\uFE0F @",
      'PzgyX': "'s turn (\u274C)\n",
      'tIAqH': "\u2503 \uD83D\uDCAC Use *.move <1-9>* to play!\n",
      'ENkaw': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      reply: _0x411f13,
      jid: _0x64e9a8,
      sender: _0x3f2735,
      mentions: _0xb76194,
      quoted: _0x2bd564
    } = _0x3c3988;
  let _0x3151b8 = _0xb76194?.[0] || null;
  if (!_0x3151b8 && _0x2bd564?.["sender"]) _0x3151b8 = _0x2bd564["sender"];
  if (!_0x3151b8) return _0x5273fb["PLspX"](_0x411f13, _0x5273fb["qObFw"]);
  if (_0x5273fb["PfZTQ"](_0x3151b8, _0x3f2735)) return _0x5273fb["HEvQx"](_0x411f13, _0x5273fb["bTGyR"]);
  if (activeGames["has"](_0x64e9a8)) return _0x5273fb["PLspX"](_0x411f13, _0x5273fb["dlxYG"]);
  const _0x5dbc31 = {
    'board': _0x5273fb["PLspX"](Array, 9)["fill"](null),
    'players': {
      'X': _0x3f2735,
      'O': _0x3151b8
    },
    'currentTurn': _0x3f2735,
    'symbol': {
      [_0x3f2735]: 'X',
      [_0x3151b8]: 'O'
    }
  };
  activeGames["set"](_0x64e9a8, _0x5dbc31);
  const _0x464861 = _0x5273fb["mwmyA"](jidToNum, _0x3f2735),
    _0x152a62 = _0x5273fb["OGVUi"](jidToNum, _0x3151b8);
  await _0x5273fb["OGVUi"](_0x411f13, {
    'text': _0x5273fb["umqXO"](_0x5273fb["EDwNI"](_0x5273fb["EDwNI"](_0x5273fb["EDwNI"](_0x5273fb["EDwNI"](_0x5273fb["EDwNI"](_0x5273fb["ozwja"](_0x5273fb["kCneB"](_0x5273fb["ozwja"](_0x5273fb["Lxmpx"](_0x5273fb["JYehj"](_0x5273fb["yQiyu"](_0x5273fb["EDwNI"](_0x5273fb["QQUeG"](_0x5273fb["jMJzB"](_0x5273fb["bKxhz"](_0x5273fb["dgBKo"](_0x5273fb["dgBKo"](_0x5273fb["umqXO"](_0x5273fb["jeeuu"](_0x5273fb["goSWD"](_0x5273fb["GpOtp"](_0x5273fb["qrGzf"](_0x5273fb["JYehj"](_0x5273fb["EDwNI"](_0x5273fb["cxEzm"], _0x5273fb["KnQRS"]), _0x5273fb["wIWlM"]), _0x5273fb["cxEzm"]), _0x5273fb["zJxbx"]), _0x464861), '\x0a'), _0x5273fb["DwExv"]), _0x5273fb["wfxTN"]), _0x152a62), '\x0a'), '┃\x0a'), '┃\x20'), _0x5273fb["RXZrp"](renderBoard, _0x5dbc31["board"])["split"]('\x0a')["join"](_0x5273fb["dCvNI"])), '\x0a'), '┃\x0a'), _0x5273fb["VSbeN"]), _0x5273fb["Namrp"]), _0x5273fb["QClPU"]), _0x5273fb["tCHyl"]), '┃\x0a'), _0x5273fb["NrTXg"]), _0x464861), _0x5273fb["PzgyX"]), _0x5273fb["tIAqH"]), _0x5273fb["ENkaw"]),
    'mentions': [_0x3f2735, _0x3151b8]
  });
}, module["exports"]["activeGames"] = activeGames, module["exports"]["renderBoard"] = renderBoard, module["exports"]["checkWinner"] = checkWinner;
