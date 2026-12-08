const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x5bdf0f => {
    const _0x299b1c = {
        'zHmun': function (_0xb8929d, _0x3fe013, _0x6a661e) {
          return _0xb8929d(_0x3fe013, _0x6a661e);
        },
        'uXsNx': "mp4-to-webp"
      },
      _0x3294c5 = await _0x299b1c["zHmun"](processMedia, _0x5bdf0f, _0x299b1c["uXsNx"]);
    if (!_0x3294c5) return;
    await _0x5bdf0f["sock"]["sendMessage"](_0x5bdf0f["jid"], {
      'sticker': _0x3294c5["buffer"]
    }, {
      'quoted': _0x5bdf0f["msg"]
    });
  };
exec["name"] = "tomp4webp", exec["aliases"] = ["togif"], exec["category"] = "tools", module["exports"] = exec;
