const axios = require("axios"),
  AI_APIS = [_0x41cd40 => "https://mistral.stacktoy.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x41cd40), _0x37613a => "https://llama.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x37613a), _0x24f60c => "https://mistral.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x24f60c)],
  askAI = async _0x26ac17 => {
    const _0x9266aa = {
      'VQfdE': function (_0x3d119a, _0xa7a3df) {
        return _0x3d119a(_0xa7a3df);
      },
      'zehfY': function (_0x464ac4, _0x48c7ed) {
        return _0x464ac4 === _0x48c7ed;
      },
      'BzIjR': "string",
      'mHRYp': "All AI APIs failed"
    };
    for (const _0x3dc651 of AI_APIS) {
      try {
        const {
            data: _0x48417e
          } = await axios["get"](_0x9266aa["VQfdE"](_0x3dc651, _0x26ac17), {
            'timeout': 0x3a98
          }),
          _0x4dced9 = _0x48417e?.["data"]?.["response"] || _0x48417e?.["response"];
        if (_0x4dced9 && _0x9266aa["zehfY"](typeof _0x4dced9, _0x9266aa["BzIjR"]) && _0x4dced9["trim"]()) return _0x4dced9["trim"]();
      } catch (_0x222093) {
        continue;
      }
    }
    throw new Error(_0x9266aa["mHRYp"]);
  };
module["exports"] = async _0x25b092 => {
  const _0x53c55a = {
      'XclUR': function (_0x3fe9b0, _0xe00957) {
        return _0x3fe9b0(_0xe00957);
      },
      'ckOed': "\u23F3 Writing ...",
      'heoEc': "Write a short, fun, and engaging original story. Make it interesting and creative.",
      'fQrnJ': "Story Error:",
      'vGyax': function (_0x45b39d, _0x4cb3c2) {
        return _0x45b39d(_0x4cb3c2);
      },
      'zZmuZ': "\u274C Failed to generate story. Please try again later."
    },
    {
      sock: _0x254932,
      jid: _0x2813a3,
      msg: _0x2239f2,
      reply: _0x3a6391,
      args: _0x24b1bc
    } = _0x25b092,
    _0xe541b8 = _0x24b1bc["join"]('\x20')["trim"]();
  await _0x53c55a["XclUR"](_0x3a6391, _0x53c55a["ckOed"]);
  const _0x33c281 = !_0xe541b8 ? _0x53c55a["heoEc"] : "Write a short, fun, and engaging story about: " + _0xe541b8;
  try {
    const _0x7fc118 = await _0x53c55a["XclUR"](askAI, _0x33c281);
    await _0x254932["sendMessage"](_0x2813a3, {
      'text': "\uD83D\uDCD6 *Story Time* \uD83D\uDCD6\n\n" + _0x7fc118 + "\n\n> Powered By \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16"
    }, {
      'quoted': _0x2239f2
    });
  } catch (_0x1f8ce7) {
    console["error"](_0x53c55a["fQrnJ"], _0x1f8ce7["message"]), await _0x53c55a["vGyax"](_0x3a6391, _0x53c55a["zZmuZ"]);
  }
};
