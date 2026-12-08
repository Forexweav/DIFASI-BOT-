const axios = require("axios");
module["exports"] = async _0x391f92 => {
  const _0x33a49b = {
      'vesRw': "https://shizoapi.onrender.com/api/texts/lovenight?apikey=shizo",
      'RwKSe': function (_0x27bfb7, _0x16aed2) {
        return _0x27bfb7(_0x16aed2);
      },
      'VVSFS': "\u274C Failed to get goodnight message. Try again!"
    },
    {
      sock: _0x26e98f,
      msg: _0x109f2d,
      jid: _0xdb825c,
      reply: _0x27da65
    } = _0x391f92;
  try {
    const {
      data: _0xfa02a2
    } = await axios["get"](_0x33a49b["vesRw"], {
      'timeout': 0x2710
    });
    await _0x26e98f["sendMessage"](_0xdb825c, {
      'text': _0xfa02a2["result"]
    }, {
      'quoted': _0x109f2d
    });
  } catch (_0x3b658a) {
    await _0x33a49b["RwKSe"](_0x27da65, _0x33a49b["VVSFS"]);
  }
};
