const {
    countContacts
  } = require("../lib/contactsDatabase"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x41feb0 => {
  const _0x5d0a44 = {
      'QQBvr': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'iTJIB': "\uD83D\uDD0D *Scanning contact list\u2026*",
      'kisbv': function (_0x274d6d) {
        return _0x274d6d();
      },
      'XRadt': function (_0x434279, _0xb5d29a) {
        return _0x434279 + _0xb5d29a;
      },
      'eIKba': function (_0x175da9, _0x581dc4) {
        return _0x175da9 + _0x581dc4;
      },
      'sDnIv': "\u2705 *Scan Populated* (",
      'eIQEu': ") Valid Contacts For Recent *",
      'yhXfv': "* Interactions \uD83D\uDCC7"
    },
    {
      sock: _0x30d045,
      jid: _0x1e10f8,
      msg: _0x213737,
      reply: _0xceffbd
    } = _0x41feb0,
    _0x69435e = config["botName"] || defaults["botName"] || _0x5d0a44["QQBvr"],
    _0x5c46bd = await _0x30d045["sendMessage"](_0x1e10f8, {
      'text': _0x5d0a44["iTJIB"]
    }, {
      'quoted': _0x213737
    });
  await new Promise(_0x2ed4bf => setTimeout(_0x2ed4bf, 1500));
  const _0x49a2ce = _0x5d0a44["kisbv"](countContacts);
  await _0x30d045["sendMessage"](_0x1e10f8, {
    'text': _0x5d0a44["XRadt"](_0x5d0a44["eIKba"](_0x5d0a44["XRadt"](_0x5d0a44["XRadt"](_0x5d0a44["sDnIv"], _0x49a2ce), _0x5d0a44["eIQEu"]), _0x69435e), _0x5d0a44["yhXfv"]),
    'edit': _0x5c46bd["key"]
  });
};
