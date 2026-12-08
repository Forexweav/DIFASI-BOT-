const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x21a149 => {
    const _0x4b3ced = {
        'Hunbw': function (_0x57c660, _0x2cecd1, _0x33adba) {
          return _0x57c660(_0x2cecd1, _0x33adba);
        },
        'nEytA': "webp-to-jpeg",
        'mpHKl': "\u2705 Converted to Image"
      },
      _0x383f95 = await _0x4b3ced["Hunbw"](processMedia, _0x21a149, _0x4b3ced["nEytA"]);
    if (!_0x383f95) return;
    await _0x21a149["sock"]["sendMessage"](_0x21a149["jid"], {
      'image': _0x383f95["buffer"],
      'caption': _0x4b3ced["mpHKl"]
    }, {
      'quoted': _0x21a149["msg"]
    });
  };
exec["name"] = "toimg", exec["aliases"] = ["toimage"], exec["category"] = "tools", module["exports"] = exec;
