const path = require("path"),
  fs = require('fs');
module["exports"] = async _0x50e4f0 => {
  const _0x4fbe66 = {
      'ZswRV': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'OxQrX': "\u2503 \uD83D\uDD17 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 PAIR*\n",
      'fZYHC': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'FAyQE': "\u2503 _Get your session ID to deploy the bot_\n",
      'ZetkI': "\u2503 \uD83D\uDD39 *Pair Code 1*\n",
      'ErnNC': "\u2503 https://vanguardmdpair.up.railway.app/\n",
      'BzNeT': "\u2503 \uD83D\uDD38 *Pair Code 2*\n",
      'KGzDb': "\u2503 https://vanguardmdpair.onrender.com/\n",
      'Qfall': "\u2503 \u26A0\uFE0FKeep Your Credentials Secure!!\n",
      'PLZQy': "\uD83D\uDCA5 *\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16* \uD83D\uDCA5",
      'NvLVK': "assets",
      'rzcZE': "backup",
      'oZrrC': "botimage.jpg",
      'AZKQt': function (_0x41391d, _0x1fee23) {
        return _0x41391d(_0x1fee23);
      },
      'FrJxz': function (_0x28bf53, _0x4d55ba) {
        return _0x28bf53(_0x4d55ba);
      },
      'TTPDO': function (_0xa8fb2c, _0x202fcb) {
        return _0xa8fb2c(_0x202fcb);
      },
      'zrNUT': function (_0x357699, _0x7212a0) {
        return _0x357699 + _0x7212a0;
      },
      'Rzzdl': function (_0x43c8a9, _0x213ee9) {
        return _0x43c8a9 + _0x213ee9;
      },
      'HFZPk': function (_0xa78b65, _0x53e074) {
        return _0xa78b65 + _0x53e074;
      },
      'awWoe': "\u2503 \u274C *PAIR LINKS*\n",
      'ppgSw': "\u2503 \uD83D\uDD39 https://vanguardmdpair.up.railway.app/\n",
      'McuJk': "\u2503 \uD83D\uDD38 https://vanguardmdpair.onrender.com/\n",
      'kAewg': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"
    },
    {
      sock: _0x476605,
      msg: _0x5db839,
      jid: _0x564d73,
      reply: _0x27f642
    } = _0x50e4f0;
  try {
    let _0x485625 = _0x4fbe66["ZswRV"];
    _0x485625 += _0x4fbe66["OxQrX"], _0x485625 += _0x4fbe66["fZYHC"], _0x485625 += _0x4fbe66["ZswRV"], _0x485625 += _0x4fbe66["FAyQE"], _0x485625 += _0x4fbe66["fZYHC"], _0x485625 += _0x4fbe66["ZswRV"], _0x485625 += _0x4fbe66["ZetkI"], _0x485625 += _0x4fbe66["ErnNC"], _0x485625 += '┃\x0a', _0x485625 += _0x4fbe66["BzNeT"], _0x485625 += _0x4fbe66["KGzDb"], _0x485625 += _0x4fbe66["fZYHC"], _0x485625 += _0x4fbe66["ZswRV"], _0x485625 += _0x4fbe66["Qfall"], _0x485625 += _0x4fbe66["fZYHC"], _0x485625 += _0x4fbe66["PLZQy"];
    try {
      const _0x274967 = path["join"](__dirname, '..', _0x4fbe66["NvLVK"], _0x4fbe66["rzcZE"], _0x4fbe66["oZrrC"]);
      if (fs["existsSync"](_0x274967)) {
        const _0x51264f = fs["readFileSync"](_0x274967);
        await _0x476605["sendMessage"](_0x564d73, {
          'image': _0x51264f,
          'caption': _0x485625
        }, {
          'quoted': _0x5db839
        });
      } else await _0x4fbe66["AZKQt"](_0x27f642, _0x485625);
    } catch (_0x20956d) {
      await _0x4fbe66["FrJxz"](_0x27f642, _0x485625);
    }
  } catch (_0x361035) {
    await _0x4fbe66["TTPDO"](_0x27f642, _0x4fbe66["zrNUT"](_0x4fbe66["Rzzdl"](_0x4fbe66["Rzzdl"](_0x4fbe66["zrNUT"](_0x4fbe66["HFZPk"](_0x4fbe66["HFZPk"](_0x4fbe66["ZswRV"], _0x4fbe66["awWoe"]), _0x4fbe66["fZYHC"]), _0x4fbe66["ZswRV"]), _0x4fbe66["ppgSw"]), _0x4fbe66["McuJk"]), _0x4fbe66["kAewg"]));
  }
};
