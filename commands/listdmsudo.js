const {
    getDMSudoEntries
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x3503b8 => {
  const _0x533523 = {
      'VBpwp': function (_0x59f052, _0x54a2ba) {
        return _0x59f052 + _0x54a2ba;
      },
      'sbCUo': function (_0x31491d, _0x14929a) {
        return _0x31491d && _0x14929a;
      },
      'wlKcv': "\u274C *Owner and sudo only*",
      'GVyGy': function (_0x56d79c) {
        return _0x56d79c();
      },
      'aRghC': "No DM sudo users set"
    },
    {
      sock: _0x347c7c,
      jid: _0x30ac75,
      msg: _0x3eb5a6,
      isOwner: _0x55cf91,
      isSudo: _0x4467cf
    } = _0x3503b8;
  if (_0x533523["sbCUo"](!_0x55cf91, !_0x4467cf)) return _0x347c7c["sendMessage"](_0x30ac75, {
    'text': _0x533523["wlKcv"]
  }, {
    'quoted': _0x3eb5a6
  });
  const _0x2f79d5 = _0x533523["GVyGy"](getDMSudoEntries)["filter"](_0x2f7429 => _0x2f7429["num"] !== DEV);
  if (!_0x2f79d5["length"]) return _0x347c7c["sendMessage"](_0x30ac75, {
    'text': _0x533523["aRghC"]
  }, {
    'quoted': _0x3eb5a6
  });
  const _0x1cbef1 = [],
    _0x337f87 = _0x2f79d5["map"]((_0xdbad47, _0x1db3f9) => {
      const _0x3aeee3 = _0xdbad47["aliases"]?.["find"](_0x2d39a7 => _0x2d39a7["endsWith"]("@lid")) || _0xdbad47["aliases"]?.["find"](_0x42de1b => _0x42de1b["endsWith"]("@s.whatsapp.net")) || _0xdbad47["aliases"]?.[0] || _0xdbad47["num"] + "@s.whatsapp.net";
      return _0x1cbef1["push"](_0x3aeee3), _0x533523["VBpwp"](_0x1db3f9, 1) + ". @" + _0xdbad47["num"];
    });
  return _0x347c7c["sendMessage"](_0x30ac75, {
    'text': _0x337f87["join"]('\x0a'),
    'mentions': _0x1cbef1
  }, {
    'quoted': _0x3eb5a6
  });
};
