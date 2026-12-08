const path = require("path"),
  fs = require('fs');
module["exports"] = async _0x512b50 => {
  const _0x474bdf = {
      'PlZiM': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'WyWfO': "\u2503 \uD83D\uDD17 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 PAIR*\n",
      'iABQI': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'teGXA': "\u2503 _Get your session ID to deploy the bot_\n",
      'ZJgyV': "\u2503 \uD83D\uDD39 *Pair Code 1*\n",
      'dlcns': "\u2503 https://vanguardmdpair.up.railway.app/\n",
      'vbDap': "\u2503 \uD83D\uDD38 *Pair Code 2*\n",
      'ywjZd': "\u2503 https://vanguardmdpair.onrender.com/\n",
      'RuyNi': "\u2503 \u26A0\uFE0FKeep Your Credentials Secure!!\n",
      'nrsLW': "\uD83D\uDCA5 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16* \uD83D\uDCA5",
      'WXeng': "assets",
      'nOnal': "backup",
      'AnZWN': "botimage.jpg",
      'mHgVV': function (_0x4ea22b, _0x1acc13) {
        return _0x4ea22b(_0x1acc13);
      },
      'LnGUj': function (_0x58f016, _0x5caf3c) {
        return _0x58f016(_0x5caf3c);
      },
      'ILuyA': function (_0x522033, _0x111ff5) {
        return _0x522033 + _0x111ff5;
      },
      'xirlX': function (_0x55d6fc, _0x3689f3) {
        return _0x55d6fc + _0x3689f3;
      },
      'YNirW': function (_0x2153b0, _0x5c693d) {
        return _0x2153b0 + _0x5c693d;
      },
      'DFEAm': function (_0x4e27a4, _0x36c766) {
        return _0x4e27a4 + _0x36c766;
      },
      'PGtuU': "\u2503 \u274C *PAIR LINKS*\n",
      'Relsj': "\u2503 \uD83D\uDD39 https://vanguardmdpair.up.railway.app/\n",
      'gZQIz': "\u2503 \uD83D\uDD38 https://vanguardmdpair.onrender.com/\n",
      'xvZkx': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      sock: _0x1d9a29,
      msg: _0x1d314b,
      jid: _0x1b30a1,
      reply: _0x5c5e90
    } = _0x512b50;
  try {
    let _0x350fc7 = _0x474bdf["PlZiM"];
    _0x350fc7 += _0x474bdf["WyWfO"], _0x350fc7 += _0x474bdf["iABQI"], _0x350fc7 += _0x474bdf["PlZiM"], _0x350fc7 += _0x474bdf["teGXA"], _0x350fc7 += _0x474bdf["iABQI"], _0x350fc7 += _0x474bdf["PlZiM"], _0x350fc7 += _0x474bdf["ZJgyV"], _0x350fc7 += _0x474bdf["dlcns"], _0x350fc7 += '┃\x0a', _0x350fc7 += _0x474bdf["vbDap"], _0x350fc7 += _0x474bdf["ywjZd"], _0x350fc7 += _0x474bdf["iABQI"], _0x350fc7 += _0x474bdf["PlZiM"], _0x350fc7 += _0x474bdf["RuyNi"], _0x350fc7 += _0x474bdf["iABQI"], _0x350fc7 += _0x474bdf["nrsLW"];
    try {
      const _0x2a8e08 = path["join"](__dirname, '..', _0x474bdf["WXeng"], _0x474bdf["nOnal"], _0x474bdf["AnZWN"]);
      if (fs["existsSync"](_0x2a8e08)) {
        const _0x214dc3 = fs["readFileSync"](_0x2a8e08);
        await _0x1d9a29["sendMessage"](_0x1b30a1, {
          'image': _0x214dc3,
          'caption': _0x350fc7
        }, {
          'quoted': _0x1d314b
        });
      } else await _0x474bdf["mHgVV"](_0x5c5e90, _0x350fc7);
    } catch (_0xa4ee8f) {
      await _0x474bdf["mHgVV"](_0x5c5e90, _0x350fc7);
    }
  } catch (_0x5373ed) {
    await _0x474bdf["LnGUj"](_0x5c5e90, _0x474bdf["ILuyA"](_0x474bdf["ILuyA"](_0x474bdf["xirlX"](_0x474bdf["YNirW"](_0x474bdf["ILuyA"](_0x474bdf["DFEAm"](_0x474bdf["PlZiM"], _0x474bdf["PGtuU"]), _0x474bdf["iABQI"]), _0x474bdf["PlZiM"]), _0x474bdf["Relsj"]), _0x474bdf["gZQIz"]), _0x474bdf["xvZkx"]));
  }
};
