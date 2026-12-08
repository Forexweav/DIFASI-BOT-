const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x46e0e8 => {
    const _0x24b105 = {
        'ZuRVI': function (_0x394e93, _0x2647ab, _0x15cb85) {
          return _0x394e93(_0x2647ab, _0x15cb85);
        },
        'RgVcb': "webp-to-mp4",
        'ctmgc': "\u2705 Converted to Video"
      },
      _0x5bb70f = await _0x24b105["ZuRVI"](processMedia, _0x46e0e8, _0x24b105["RgVcb"]);
    if (!_0x5bb70f) return;
    await _0x46e0e8["sock"]["sendMessage"](_0x46e0e8["jid"], {
      'video': _0x5bb70f["buffer"],
      'caption': _0x24b105["ctmgc"]
    }, {
      'quoted': _0x46e0e8["msg"]
    });
  };
exec["name"] = "tovideo", exec["aliases"] = ["tomp4"], exec["category"] = "tools", module["exports"] = exec;
