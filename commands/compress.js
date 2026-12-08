const {
    processMedia
  } = require("../lib/convertStudio"),
  exec = async _0x117ce2 => {
    const _0x242e28 = {
        'tepCK': function (_0x53898d, _0x41feef, _0x2f1257) {
          return _0x53898d(_0x41feef, _0x2f1257);
        },
        'qeoja': "compress",
        'RSROM': "\u2705 Compressed"
      },
      _0x552f76 = await _0x242e28["tepCK"](processMedia, _0x117ce2, _0x242e28["qeoja"]);
    if (!_0x552f76) return;
    await _0x117ce2["sock"]["sendMessage"](_0x117ce2["jid"], {
      'video': _0x552f76["buffer"],
      'caption': _0x242e28["RSROM"]
    }, {
      'quoted': _0x117ce2["msg"]
    });
  };
exec["name"] = "compress", exec["category"] = "tools", module["exports"] = exec;
