const {
    randInt,
    jidToNum
  } = require("../lib/utils"),
  activeGames = new Map();
module["exports"] = async _0x40095a => {
  const _0x5eb5a8 = {
      'dfPHH': function (_0x25f0f3, _0x2fc41e) {
        return _0x25f0f3(_0x2fc41e);
      },
      'oBlCT': function (_0x4bdaff, _0x1997fd) {
        return _0x4bdaff(_0x1997fd);
      },
      'UgPIK': "\u274C No active game! Start one with *.guess*",
      'iNCkz': function (_0x1bde40, _0xe45230) {
        return _0x1bde40 - _0xe45230;
      },
      'VHtzy': function (_0x290ba6, _0x2f9ae9) {
        return _0x290ba6 === _0x2f9ae9;
      },
      'fNLnJ': function (_0x2f7a8b, _0x3052b7) {
        return _0x2f7a8b + _0x3052b7;
      },
      'rBbMb': function (_0x7116d0, _0x589b0b) {
        return _0x7116d0 + _0x589b0b;
      },
      'cgJyR': function (_0x10f1b4, _0x37d236) {
        return _0x10f1b4 + _0x37d236;
      },
      'qZsgj': function (_0x4e8b7f, _0x5c5a81) {
        return _0x4e8b7f + _0x5c5a81;
      },
      'NpzNp': "\uD83C\uDF89 *Correct!* @",
      'eUcni': " got it in *",
      'uEbSS': "* attempt",
      'Gpxkr': function (_0x212b6b, _0x550807) {
        return _0x212b6b > _0x550807;
      },
      'mRjRB': "!\n\uD83D\uDD22 The number was *",
      'XUFwu': function (_0x4fcc8c, _0x3620f7) {
        return _0x4fcc8c >= _0x3620f7;
      },
      'PDIZW': function (_0x52b1fd, _0x104c22) {
        return _0x52b1fd(_0x104c22);
      },
      'HYWWP': function (_0xac10e0, _0x2d6900) {
        return _0xac10e0 + _0x2d6900;
      },
      'tUGEK': "\uD83D\uDC80 *Game Over!*\nThe number was *",
      'hKtGS': "*\nBetter luck next time! Try *.guess* again.",
      'dQbjL': function (_0x402169, _0x21ab1f) {
        return _0x402169 < _0x21ab1f;
      },
      'vRwqF': "\uD83D\uDCC8 Too LOW! Go higher!",
      'lErfa': "\uD83D\uDCC9 Too HIGH! Go lower!",
      'vwHLQ': function (_0x10691b, _0x5ed55d) {
        return _0x10691b(_0x5ed55d);
      },
      'ObiAz': function (_0x5e103a, _0x16f191) {
        return _0x5e103a + _0x16f191;
      },
      'TxYSP': function (_0x1ed7fd, _0x3e2c03) {
        return _0x1ed7fd + _0x3e2c03;
      },
      'oqllW': "\n\uD83C\uDFAF Attempts left: *",
      'pUuvu': function (_0xcff829, _0x472502) {
        return _0xcff829(_0x472502);
      },
      'KFslF': function (_0x5e9113, _0x400346) {
        return _0x5e9113 + _0x400346;
      },
      'AiPFD': "\uD83C\uDFAE A game is already active!\n\uD83D\uDD22 Guess a number between *1\u2013100*\n\uD83C\uDFAF Attempts left: *",
      'YmEiy': function (_0x569559, _0x3fd288, _0xe1aa45) {
        return _0x569559(_0x3fd288, _0xe1aa45);
      },
      'tAcFj': function (_0x525355, _0x5cb723) {
        return _0x525355 + _0x5cb723;
      },
      'uwKNE': function (_0x3831e4, _0x36b0fd) {
        return _0x3831e4 + _0x36b0fd;
      },
      'MLbMl': function (_0x35a9cd, _0x35f176) {
        return _0x35a9cd + _0x35f176;
      },
      'ioJKW': function (_0x2468fa, _0x3e77cd) {
        return _0x2468fa + _0x3e77cd;
      },
      'cVktZ': "\uD83C\uDFAE *GUESS THE NUMBER*\n",
      'togPw': " started a game!\n",
      'qoKhH': "\uD83D\uDD22 Guess a number between *1 and 100*\n",
      'GLTeC': "\uD83C\uDFAF You have *7 attempts*\n",
      'rzPuc': "\uD83D\uDCAC Type *.guess <number>* to guess!\n",
      'OMSgb': "_Example: .guess 50_\n"
    },
    {
      reply: _0x1052b0,
      jid: _0x5dbad2,
      sender: _0x24d834,
      args: _0x51096c
    } = _0x40095a,
    _0x34b182 = _0x5eb5a8["dfPHH"](jidToNum, _0x24d834),
    _0x267034 = _0x5eb5a8["oBlCT"](parseInt, _0x51096c[0]);
  if (!_0x5eb5a8["oBlCT"](isNaN, _0x267034)) {
    const _0x29d12a = activeGames["get"](_0x5dbad2);
    if (!_0x29d12a) return _0x5eb5a8["dfPHH"](_0x1052b0, _0x5eb5a8["UgPIK"]);
    _0x29d12a["attempts"]++;
    const {
        number: _0x54eb0f,
        attempts: _0x3977eb,
        maxAttempts: _0x39adc3
      } = _0x29d12a,
      _0x5f0b51 = _0x5eb5a8["iNCkz"](_0x39adc3, _0x3977eb);
    if (_0x5eb5a8["VHtzy"](_0x267034, _0x54eb0f)) return activeGames["delete"](_0x5dbad2), _0x5eb5a8["oBlCT"](_0x1052b0, {
      'text': _0x5eb5a8["fNLnJ"](_0x5eb5a8["rBbMb"](_0x5eb5a8["cgJyR"](_0x5eb5a8["qZsgj"](_0x5eb5a8["cgJyR"](_0x5eb5a8["qZsgj"](_0x5eb5a8["fNLnJ"](_0x5eb5a8["fNLnJ"](_0x5eb5a8["NpzNp"], _0x34b182), _0x5eb5a8["eUcni"]), _0x3977eb), _0x5eb5a8["uEbSS"]), _0x5eb5a8["Gpxkr"](_0x3977eb, 1) ? 's' : ''), _0x5eb5a8["mRjRB"]), _0x54eb0f), '*'),
      'mentions': [_0x24d834]
    });
    if (_0x5eb5a8["XUFwu"](_0x3977eb, _0x39adc3)) return activeGames["delete"](_0x5dbad2), _0x5eb5a8["PDIZW"](_0x1052b0, _0x5eb5a8["rBbMb"](_0x5eb5a8["HYWWP"](_0x5eb5a8["tUGEK"], _0x54eb0f), _0x5eb5a8["hKtGS"]));
    const _0x98036b = _0x5eb5a8["dQbjL"](_0x267034, _0x54eb0f) ? _0x5eb5a8["vRwqF"] : _0x5eb5a8["lErfa"];
    return _0x5eb5a8["vwHLQ"](_0x1052b0, _0x5eb5a8["HYWWP"](_0x5eb5a8["ObiAz"](_0x5eb5a8["TxYSP"](_0x98036b, _0x5eb5a8["oqllW"]), _0x5f0b51), '*'));
  }
  if (activeGames["has"](_0x5dbad2)) {
    const _0x4ea811 = activeGames["get"](_0x5dbad2);
    return _0x5eb5a8["pUuvu"](_0x1052b0, _0x5eb5a8["KFslF"](_0x5eb5a8["cgJyR"](_0x5eb5a8["AiPFD"], _0x5eb5a8["iNCkz"](_0x4ea811["maxAttempts"], _0x4ea811["attempts"])), '*'));
  }
  const _0x3bb214 = _0x5eb5a8["YmEiy"](randInt, 1, 100);
  activeGames["set"](_0x5dbad2, {
    'number': _0x3bb214,
    'attempts': 0x0,
    'maxAttempts': 0x7,
    'startedBy': _0x24d834
  }), await _0x5eb5a8["dfPHH"](_0x1052b0, {
    'text': _0x5eb5a8["rBbMb"](_0x5eb5a8["tAcFj"](_0x5eb5a8["uwKNE"](_0x5eb5a8["ObiAz"](_0x5eb5a8["ObiAz"](_0x5eb5a8["MLbMl"](_0x5eb5a8["ObiAz"](_0x5eb5a8["ioJKW"](_0x5eb5a8["cVktZ"], '@'), _0x34b182), _0x5eb5a8["togPw"]), _0x5eb5a8["qoKhH"]), _0x5eb5a8["GLTeC"]), _0x5eb5a8["rzPuc"]), _0x5eb5a8["OMSgb"]), ''),
    'mentions': [_0x24d834]
  });
};
