const axios = require("axios");
module["exports"] = async _0x460e0d => {
  const _0x1cb6fc = {
      'QZkzR': "https://shizoapi.onrender.com/api/texts/flirt?apikey=shizo",
      'vSHBF': function (_0x57f312, _0x2a0ba3) {
        return _0x57f312(_0x2a0ba3);
      },
      'lZouD': "\u274C Failed to get flirt message. Try again!"
    },
    {
      msg: _0x358c92,
      jid: _0x5127d1,
      sock: _0x3b07ff,
      reply: _0x50056d
    } = _0x460e0d;
  try {
    const {
      data: _0x435887
    } = await axios["get"](_0x1cb6fc["QZkzR"], {
      'timeout': 0x2710
    });
    await _0x3b07ff["sendMessage"](_0x5127d1, {
      'text': _0x435887["result"]
    }, {
      'quoted': _0x358c92
    });
  } catch (_0x2f08ed) {
    await _0x1cb6fc["vSHBF"](_0x50056d, _0x1cb6fc["lZouD"]);
  }
};
