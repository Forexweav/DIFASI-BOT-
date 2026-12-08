const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x173110 => {
    const _0x44161b = {
        'NowVg': function (_0xa4ee1d, _0x2e29a2, _0x596bcc) {
          return _0xa4ee1d(_0x2e29a2, _0x596bcc);
        },
        'AWuhD': "sticker"
      },
      _0x2ec55d = await _0x44161b["NowVg"](processMedia, _0x173110, _0x44161b["AWuhD"]);
    if (!_0x2ec55d) return;
    await _0x173110["sock"]["sendMessage"](_0x173110["jid"], {
      'sticker': _0x2ec55d["buffer"]
    }, {
      'quoted': _0x173110["msg"]
    });
  };
exec["name"] = "sticker", exec["aliases"] = ['s', "tosticker", "towebp"], exec["category"] = "tools", module["exports"] = exec;
