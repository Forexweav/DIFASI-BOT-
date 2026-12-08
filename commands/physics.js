const {
    fetchEduData
  } = require("../lib/eduHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x570b9d => {
  const _0x177432 = {
      'hQUyt': function (_0x4a8f79, _0x5849d1) {
        return _0x4a8f79(_0x5849d1);
      },
      'QdyIK': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'tJcUw': function (_0x4eb635, _0x139e35) {
        return _0x4eb635(_0x139e35);
      },
      'FTwWK': function (_0x469192, _0x360b87, _0x6ffc9) {
        return _0x469192(_0x360b87, _0x6ffc9);
      },
      'EPlVx': "/physics",
      'sqYec': function (_0xbddc02, _0x1f99a2) {
        return _0xbddc02 + _0x1f99a2;
      },
      'TqJYD': function (_0x1815c4, _0x3a9fa8) {
        return _0x1815c4 > _0x3a9fa8;
      },
      'lYgxK': "utf8",
      'jPOUH': "physics_answer.txt",
      'vUZMu': "text/plain",
      'prQMi': "\uD83D\uDCC4 Physics Answer",
      'PyiFC': function (_0x253216, _0x2ba810) {
        return _0x253216(_0x2ba810);
      }
    },
    {
      args: _0x3e99e7,
      reply: _0x5193e6,
      react: _0x462a5d,
      sock: _0x249472,
      msg: _0x41ccbc,
      jid: _0x1c9623,
      prefix: _0x5e9864
    } = _0x570b9d,
    _0xe963e7 = _0x3e99e7["join"]('\x20')["trim"]();
  if (!_0xe963e7) return _0x177432["hQUyt"](_0x5193e6, "\u274C Usage: " + _0x5e9864 + "physics <question>\nExample: " + _0x5e9864 + "physics what is newton law of motion");
  const _0x1ba97f = config["botName"] || defaults["botName"] || _0x177432["QdyIK"];
  await _0x177432["tJcUw"](_0x462a5d, '⚛️');
  try {
    const _0x15bd78 = await _0x177432["FTwWK"](fetchEduData, _0x177432["EPlVx"], _0xe963e7);
    let _0x346299 = _0x177432["sqYec"](_0x15bd78["replace"](/\*\*/g, '*'), "\n> _Powered by " + _0x1ba97f + '_');
    if (_0x177432["TqJYD"](_0x346299["length"], 3500)) {
      const _0x2e062e = Buffer["from"](_0x346299, _0x177432["lYgxK"]);
      await _0x249472["sendMessage"](_0x1c9623, {
        'document': _0x2e062e,
        'fileName': _0x177432["jPOUH"],
        'mimetype': _0x177432["vUZMu"],
        'caption': _0x177432["prQMi"]
      }, {
        'quoted': _0x41ccbc
      });
    } else await _0x177432["hQUyt"](_0x5193e6, _0x346299);
    await _0x177432["tJcUw"](_0x462a5d, '✅');
  } catch (_0x41ca99) {
    await _0x177432["hQUyt"](_0x462a5d, '❌'), await _0x177432["PyiFC"](_0x5193e6, '❌\x20' + _0x41ca99["message"]);
  }
};
