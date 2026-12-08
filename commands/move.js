const {
    jidToNum
  } = require("../lib/utils"),
  {
    activeGames,
    renderBoard,
    checkWinner
  } = require("./tictactoe");
module["exports"] = async _0x51f785 => {
  const _0x3e2a58 = {
      'aibvC': function (_0x4bdf48, _0x2a247b) {
        return _0x4bdf48(_0x2a247b);
      },
      'anHYh': "\u274C No active Tic Tac Toe game!\nStart one with *.tictactoe @user*",
      'xefXR': function (_0x3cff7b, _0x37b0c0) {
        return _0x3cff7b === _0x37b0c0;
      },
      'aIFlL': function (_0x1a4460, _0x426051) {
        return _0x1a4460 === _0x426051;
      },
      'mRoAH': function (_0x50e256, _0xfd4195) {
        return _0x50e256(_0xfd4195);
      },
      'mrIuH': "\u274C You are not part of this game!",
      'vQDMU': function (_0x389e40, _0x587ad0) {
        return _0x389e40 !== _0x587ad0;
      },
      'sTlpC': function (_0x3083e4, _0x1eb438) {
        return _0x3083e4 + _0x1eb438;
      },
      'oEArz': "\u23F3 It's not your turn!\n\uD83C\uDFAF Waiting for @",
      'GBImH': " to move.",
      'trVxm': function (_0x2d45e7, _0x99b3d8) {
        return _0x2d45e7 < _0x99b3d8;
      },
      'cSItg': function (_0xcd8cd5, _0x460dad) {
        return _0xcd8cd5 > _0x460dad;
      },
      'FwMGE': function (_0x1a7d6b, _0x435282) {
        return _0x1a7d6b(_0x435282);
      },
      'EMFyS': "\u274C Invalid position! Choose between *1-9*\n_Example: .move 5_",
      'tFAaL': function (_0x3d8d4c, _0x5c2f40) {
        return _0x3d8d4c - _0x5c2f40;
      },
      'CJUML': function (_0x5b017d, _0x5e6d65) {
        return _0x5b017d !== _0x5e6d65;
      },
      'WHmbr': "\u274C That position is already taken! Choose another.",
      'UfaaN': function (_0xb73042, _0x252860) {
        return _0xb73042(_0x252860);
      },
      'TdQEM': "draw",
      'RmYeM': function (_0x26eccf, _0x16d657) {
        return _0x26eccf + _0x16d657;
      },
      'QSvkQ': function (_0x49e123, _0x29e957) {
        return _0x49e123 + _0x29e957;
      },
      'bRixl': function (_0x2894be, _0x375680) {
        return _0x2894be + _0x375680;
      },
      'BuncJ': "\uD83E\uDD1D *IT'S A DRAW!*\n",
      'xeOdI': "Well played both! \uD83C\uDFAE\n",
      'wSIhD': function (_0x5b76a7, _0x2398ee) {
        return _0x5b76a7 + _0x2398ee;
      },
      'UfuEt': function (_0x1b002f, _0x77ca40) {
        return _0x1b002f + _0x77ca40;
      },
      'PtmTB': function (_0x2bba9f, _0x4f9fdb) {
        return _0x2bba9f + _0x4f9fdb;
      },
      'WMEuc': function (_0x23f596, _0x3d32a3) {
        return _0x23f596 + _0x3d32a3;
      },
      'bNBeP': function (_0x595353, _0x5edee2) {
        return _0x595353 + _0x5edee2;
      },
      'oIqIX': "\uD83C\uDFC6 *WINNER!*\n",
      'doMHF': "\uD83C\uDF89 @",
      'AcmJT': " wins as ",
      'dLdhd': function (_0x30a228, _0x333934) {
        return _0x30a228 === _0x333934;
      },
      'ZpdeR': "Congratulations! \uD83E\uDD73\n",
      'vWdGK': function (_0x25dbbe, _0x516fff) {
        return _0x25dbbe === _0x516fff;
      },
      'ZJKCC': function (_0x5e0e16, _0x143cf0) {
        return _0x5e0e16 + _0x143cf0;
      },
      'NWBpF': function (_0x4e7f98, _0x2323f6) {
        return _0x4e7f98 + _0x2323f6;
      },
      'EfdsY': function (_0x28ce1c, _0x237b98) {
        return _0x28ce1c + _0x237b98;
      },
      'GBEJg': function (_0x3e1d18, _0x1cb91f) {
        return _0x3e1d18 + _0x1cb91f;
      },
      'YGVPX': function (_0x294061, _0x119de8) {
        return _0x294061 + _0x119de8;
      },
      'sXOUI': function (_0x21376b, _0x40142f) {
        return _0x21376b + _0x40142f;
      },
      'nZQDh': function (_0x5d39cd, _0x570a8c) {
        return _0x5d39cd + _0x570a8c;
      },
      'XzOOy': function (_0x134bc0, _0xc73fc6) {
        return _0x134bc0 + _0xc73fc6;
      },
      'OLRtV': "\uD83C\uDFAE *TIC TAC TOE*\n",
      'sNMPk': " played ",
      'lniuJ': function (_0x500c08, _0x46da1a) {
        return _0x500c08 === _0x46da1a;
      },
      'ydYeK': " at position *",
      'Wgffo': "\u25B6\uFE0F @",
      'AZNMV': "'s turn (",
      'vqGxa': function (_0x37230e, _0x2d5256) {
        return _0x37230e === _0x2d5256;
      },
      'cXPjJ': "\uD83D\uDCAC Use *.move <1-9>* to play!\n"
    },
    {
      reply: _0x44172d,
      jid: _0xa9f492,
      sender: _0x2df123,
      args: _0x32d35
    } = _0x51f785,
    _0x24fe31 = activeGames["get"](_0xa9f492);
  if (!_0x24fe31) return _0x3e2a58["aibvC"](_0x44172d, _0x3e2a58["anHYh"]);
  const _0x3d2810 = _0x3e2a58["xefXR"](_0x24fe31["players"]['X'], _0x2df123) || _0x3e2a58["aIFlL"](_0x24fe31["players"]['O'], _0x2df123);
  if (!_0x3d2810) return _0x3e2a58["mRoAH"](_0x44172d, _0x3e2a58["mrIuH"]);
  if (_0x3e2a58["vQDMU"](_0x24fe31["currentTurn"], _0x2df123)) {
    const _0x4aa5d9 = _0x3e2a58["mRoAH"](jidToNum, _0x24fe31["currentTurn"]);
    return _0x3e2a58["aibvC"](_0x44172d, {
      'text': _0x3e2a58["sTlpC"](_0x3e2a58["sTlpC"](_0x3e2a58["oEArz"], _0x4aa5d9), _0x3e2a58["GBImH"]),
      'mentions': [_0x24fe31["currentTurn"]]
    });
  }
  const _0x38a3e7 = _0x3e2a58["aibvC"](parseInt, _0x32d35[0]);
  if (_0x3e2a58["aibvC"](isNaN, _0x38a3e7) || _0x3e2a58["trVxm"](_0x38a3e7, 1) || _0x3e2a58["cSItg"](_0x38a3e7, 9)) return _0x3e2a58["FwMGE"](_0x44172d, _0x3e2a58["EMFyS"]);
  const _0x313045 = _0x3e2a58["tFAaL"](_0x38a3e7, 1);
  if (_0x3e2a58["CJUML"](_0x24fe31["board"][_0x313045], null)) return _0x3e2a58["FwMGE"](_0x44172d, _0x3e2a58["WHmbr"]);
  const _0x3681c4 = _0x24fe31["symbol"][_0x2df123];
  _0x24fe31["board"][_0x313045] = _0x3681c4;
  const _0x35f645 = _0x3e2a58["UfaaN"](checkWinner, _0x24fe31["board"]),
    _0x50bb11 = _0x3e2a58["FwMGE"](jidToNum, _0x2df123);
  if (_0x3e2a58["aIFlL"](_0x35f645, _0x3e2a58["TdQEM"])) return activeGames["delete"](_0xa9f492), _0x3e2a58["UfaaN"](_0x44172d, _0x3e2a58["RmYeM"](_0x3e2a58["sTlpC"](_0x3e2a58["RmYeM"](_0x3e2a58["QSvkQ"](_0x3e2a58["bRixl"](_0x3e2a58["BuncJ"], ''), _0x3e2a58["mRoAH"](renderBoard, _0x24fe31["board"])["split"]('\x0a')["join"]('\x0a')), '\x0a'), _0x3e2a58["xeOdI"]), ''));
  if (_0x35f645) {
    activeGames["delete"](_0xa9f492);
    const _0x492743 = _0x24fe31["players"][_0x35f645],
      _0x41f18f = _0x3e2a58["aibvC"](jidToNum, _0x492743);
    return _0x3e2a58["FwMGE"](_0x44172d, {
      'text': _0x3e2a58["bRixl"](_0x3e2a58["wSIhD"](_0x3e2a58["UfuEt"](_0x3e2a58["RmYeM"](_0x3e2a58["PtmTB"](_0x3e2a58["bRixl"](_0x3e2a58["WMEuc"](_0x3e2a58["sTlpC"](_0x3e2a58["QSvkQ"](_0x3e2a58["bNBeP"](_0x3e2a58["oIqIX"], ''), _0x3e2a58["aibvC"](renderBoard, _0x24fe31["board"])["split"]('\x0a')["join"]('\x0a')), '\x0a'), _0x3e2a58["doMHF"]), _0x41f18f), _0x3e2a58["AcmJT"]), _0x3e2a58["dLdhd"](_0x35f645, 'X') ? '❌' : '⭕'), '!\x0a'), _0x3e2a58["ZpdeR"]), ''),
      'mentions': [_0x492743]
    });
  }
  const _0x213e9b = _0x3e2a58["vWdGK"](_0x24fe31["currentTurn"], _0x24fe31["players"]['X']) ? _0x24fe31["players"]['O'] : _0x24fe31["players"]['X'];
  _0x24fe31["currentTurn"] = _0x213e9b;
  const _0x20229 = _0x3e2a58["FwMGE"](jidToNum, _0x213e9b),
    _0x49494e = _0x24fe31["symbol"][_0x213e9b];
  await _0x3e2a58["UfaaN"](_0x44172d, {
    'text': _0x3e2a58["ZJKCC"](_0x3e2a58["NWBpF"](_0x3e2a58["EfdsY"](_0x3e2a58["PtmTB"](_0x3e2a58["GBEJg"](_0x3e2a58["GBEJg"](_0x3e2a58["YGVPX"](_0x3e2a58["NWBpF"](_0x3e2a58["YGVPX"](_0x3e2a58["bRixl"](_0x3e2a58["sXOUI"](_0x3e2a58["bRixl"](_0x3e2a58["nZQDh"](_0x3e2a58["EfdsY"](_0x3e2a58["nZQDh"](_0x3e2a58["XzOOy"](_0x3e2a58["bRixl"](_0x3e2a58["OLRtV"], ''), _0x3e2a58["UfaaN"](renderBoard, _0x24fe31["board"])["split"]('\x0a')["join"]('\x0a')), '\x0a'), '@'), _0x50bb11), _0x3e2a58["sNMPk"]), _0x3e2a58["lniuJ"](_0x3681c4, 'X') ? '❌' : '⭕'), _0x3e2a58["ydYeK"]), _0x38a3e7), '*\x0a'), _0x3e2a58["Wgffo"]), _0x20229), _0x3e2a58["AZNMV"]), _0x3e2a58["vqGxa"](_0x49494e, 'X') ? '❌' : '⭕'), ')\x0a'), _0x3e2a58["cXPjJ"]), ''),
    'mentions': [_0x2df123, _0x213e9b]
  });
};
