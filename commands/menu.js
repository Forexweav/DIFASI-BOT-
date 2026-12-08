const {
    buildMenuPayload
  } = require("../lib/menuHelper"),
  config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x5df26b => {
  const _0x14c484 = {
      'jlyQq': function (_0x44cc59, _0x2a1f31, _0x316bcc) {
        return _0x44cc59(_0x2a1f31, _0x316bcc);
      },
      'GLyfW': "\u23F3 _Loading Menu..._",
      'zMNqc': function (_0x21c940, _0x22f469, _0x1f5495, _0x9eae43) {
        return _0x21c940(_0x22f469, _0x1f5495, _0x9eae43);
      },
      'CgYzy': function (_0x2dfaf4, _0x5d6ddd) {
        return _0x2dfaf4 - _0x5d6ddd;
      },
      'fkarq': "_Loading Menu..._",
      'uZdsb': "[MENU]",
      'dEKjL': "\u274C Failed to load menu."
    },
    {
      sock: _0x2cd3dd,
      msg: _0x3cd143,
      jid: _0x2ff5ce,
      args: _0x20a2ff,
      sender: _0x2a704a,
      senderNum: _0x22caea,
      prefix: _0x3969c1,
      isOwner: _0x2b3c09,
      isSudo: _0x4abd37
    } = _0x5df26b,
    _0x2d2d61 = _0x20a2ff[0] ? _0x14c484["jlyQq"](parseInt, _0x20a2ff[0], 10) : null,
    _0x5826a8 = _0x2d2d61 && !Number["isNaN"](_0x2d2d61) ? _0x2d2d61 : config["menuStyle"] ?? defaults["menuStyle"] ?? 1,
    _0x2a13e4 = Date["now"](),
    _0x2a18e5 = await _0x2cd3dd["sendMessage"](_0x2ff5ce, {
      'text': _0x14c484["GLyfW"]
    }, {
      'quoted': _0x3cd143
    });
  try {
    const _0xbfaa01 = _0x14c484["zMNqc"](buildMenuPayload, _0x5826a8, {
      'sock': _0x2cd3dd,
      'msg': _0x3cd143,
      'jid': _0x2ff5ce,
      'sender': _0x2a704a,
      'senderNum': _0x22caea
    }, {
      'ping': _0x14c484["CgYzy"](Date["now"](), _0x2a13e4)
    });
    await _0x2cd3dd["sendMessage"](_0x2ff5ce, {
      'text': _0x14c484["fkarq"],
      'edit': _0x2a18e5["key"]
    })["catch"](() => {}), _0xbfaa01 && _0xbfaa01["content"] ? await _0x2cd3dd["sendMessage"](_0x2ff5ce, _0xbfaa01["content"], {
      'quoted': _0x3cd143,
      ..._0xbfaa01["options"]
    }) : await _0x2cd3dd["sendMessage"](_0x2ff5ce, _0xbfaa01, {
      'quoted': _0x3cd143
    });
  } catch (_0x4a68e0) {
    console["error"](_0x14c484["uZdsb"], _0x4a68e0), await _0x2cd3dd["sendMessage"](_0x2ff5ce, {
      'text': '',
      'edit': _0x2a18e5["key"]
    })["catch"](() => {}), await _0x2cd3dd["sendMessage"](_0x2ff5ce, {
      'text': _0x14c484["dEKjL"]
    }, {
      'quoted': _0x3cd143
    });
  }
};
