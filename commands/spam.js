module["exports"] = async _0x527613 => {
  const _0x54956b = {
      'dcVSF': "\u274C Only owner/sudo can use this command!",
      'cxcpu': "imageMessage",
      'AaJkB': "videoMessage",
      'cayRs': "audioMessage",
      'swIdH': "stickerMessage",
      'ZAzoh': "documentMessage",
      'NPMgq': "\u274C Media and stickers are not allowed!\nOnly text messages can be spammed.",
      'RDoPm': "\u274C Quoted message has no text content!",
      'axsCy': function (_0x4b2342, _0x53e2f8) {
        return _0x4b2342 > _0x53e2f8;
      },
      'WHUfg': function (_0x47d177, _0x20f896) {
        return _0x47d177(_0x20f896);
      },
      'qhxGg': function (_0x4a750d, _0x2b48fc) {
        return _0x4a750d > _0x2b48fc;
      },
      'EuqtY': function (_0x3a026f, _0xd08173) {
        return _0x3a026f <= _0xd08173;
      },
      'Hwetn': function (_0x260574, _0x28cab3) {
        return _0x260574 > _0x28cab3;
      },
      'doSSB': function (_0x16bf59, _0x3ab8e8) {
        return _0x16bf59 <= _0x3ab8e8;
      },
      'GnCrY': function (_0xd66261, _0x19ec8f) {
        return _0xd66261 > _0x19ec8f;
      },
      'mJfLz': "\uD83D\uDDFF \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 check",
      'cIdXA': function (_0x2f7d9c, _0x14fda3) {
        return _0x2f7d9c > _0x14fda3;
      },
      'pooyJ': "\u274C Maximum 100 messages allowed!",
      'YrAFw': function (_0x10ab9f, _0x437719) {
        return _0x10ab9f < _0x437719;
      },
      'Yiowa': "\u274C Count must be at least 1!",
      'Vdoni': function (_0x5d0fb0, _0x376e6a) {
        return _0x5d0fb0 > _0x376e6a;
      },
      'QNNcZ': "...",
      'ymwyy': function (_0x5c3aaf, _0x22948e) {
        return _0x5c3aaf + _0x22948e;
      },
      'uhlnY': function (_0x1163fb, _0x2e77fe) {
        return _0x1163fb >= _0x2e77fe;
      },
      'MrGNI': function (_0x12e165, _0x5d8323) {
        return _0x12e165 > _0x5d8323;
      },
      'KwMmK': "[VANGSEND ERROR]",
      'kpirF': function (_0x4d2a7f, _0x54e2fd) {
        return _0x4d2a7f + _0x54e2fd;
      },
      'wTgpC': "\u274C Failed!\n\nError: "
    },
    {
      sock: _0x51dc75,
      jid: _0x2997bc,
      msg: _0x378159,
      quoted: _0x874e16,
      isSudo: _0x31f423,
      args: _0x279099
    } = _0x527613;
  if (!_0x31f423) return _0x51dc75["sendMessage"](_0x2997bc, {
    'text': _0x54956b["dcVSF"]
  }, {
    'quoted': _0x378159
  });
  try {
    let _0x90f487 = _0x279099["join"]('\x20')["trim"](),
      _0x1e4a93 = 3,
      _0x37fab0 = null,
      _0x411a33 = null;
    if (_0x874e16?.["message"]) {
      const _0x1cd7fb = _0x874e16["message"],
        _0x4ab5e0 = [_0x54956b["cxcpu"], _0x54956b["AaJkB"], _0x54956b["cayRs"], _0x54956b["swIdH"], _0x54956b["ZAzoh"]],
        _0x5653b0 = Object["keys"](_0x1cd7fb)[0];
      if (_0x4ab5e0["includes"](_0x5653b0)) return _0x51dc75["sendMessage"](_0x2997bc, {
        'text': _0x54956b["NPMgq"]
      }, {
        'quoted': _0x378159
      });
      _0x411a33 = _0x1cd7fb["conversation"] || _0x1cd7fb["extendedTextMessage"]?.["text"] || _0x1cd7fb["text"] || null;
      if (!_0x411a33) return _0x51dc75["sendMessage"](_0x2997bc, {
        'text': _0x54956b["RDoPm"]
      }, {
        'quoted': _0x378159
      });
      if (_0x54956b["axsCy"](_0x279099["length"], 0)) {
        const _0x36e1f1 = _0x54956b["WHUfg"](parseInt, _0x279099[0]);
        !_0x54956b["WHUfg"](isNaN, _0x36e1f1) && _0x54956b["qhxGg"](_0x36e1f1, 0) && _0x54956b["EuqtY"](_0x36e1f1, 100) && (_0x1e4a93 = _0x36e1f1, _0x279099["shift"](), _0x90f487 = _0x279099["join"]('\x20')["trim"]());
      }
    } else {
      if (_0x54956b["axsCy"](_0x279099["length"], 0)) {
        const _0x21fe69 = _0x54956b["WHUfg"](parseInt, _0x279099[0]);
        !_0x54956b["WHUfg"](isNaN, _0x21fe69) && _0x54956b["Hwetn"](_0x21fe69, 0) && _0x54956b["doSSB"](_0x21fe69, 100) && (_0x1e4a93 = _0x21fe69, _0x279099["shift"](), _0x90f487 = _0x279099["join"]('\x20')["trim"]());
      }
    }
    const _0x1539e3 = _0x90f487["match"](/\d+@g\.us/);
    _0x1539e3 && (_0x37fab0 = _0x1539e3[0], _0x90f487 = _0x90f487["replace"](_0x37fab0, '')["trim"]());
    if (!_0x37fab0) return _0x51dc75["sendMessage"](_0x2997bc, {
      'text': "\u274C No valid group JID found!\n\nUse .alljid to get the JID of the group you want to target.\n\nUsage:\n.spam <number> <group_jid> <message>\n.spam <group_jid> <message>\n.spam <group_jid>\n\nReply usage:\n[Reply] .spam <number> <group_jid>\n[Reply] .spam <group_jid>\n\nLimits:\n\u2022 Max 100 messages\n\u2022 Text only"
    }, {
      'quoted': _0x378159
    });
    !_0x411a33 && (_0x411a33 = _0x54956b["GnCrY"](_0x90f487["length"], 0) ? _0x90f487 : _0x54956b["mJfLz"]);
    if (_0x54956b["cIdXA"](_0x1e4a93, 100)) return _0x51dc75["sendMessage"](_0x2997bc, {
      'text': _0x54956b["pooyJ"]
    }, {
      'quoted': _0x378159
    });
    if (_0x54956b["YrAFw"](_0x1e4a93, 1)) return _0x51dc75["sendMessage"](_0x2997bc, {
      'text': _0x54956b["Yiowa"]
    }, {
      'quoted': _0x378159
    });
    await _0x51dc75["sendMessage"](_0x2997bc, {
      'text': "\u23F3 Sending 3 message(s)...\n\uD83D\uDCDD \"" + _0x411a33["substring"](0, 50) + (_0x54956b["Vdoni"](_0x411a33["length"], 50) ? _0x54956b["QNNcZ"] : '') + '\x22'
    }, {
      'quoted': _0x378159
    });
    let _0x3c931e = 0,
      _0x3688ee = 0;
    for (let _0x277322 = 0; _0x54956b["YrAFw"](_0x277322, _0x1e4a93); _0x277322++) {
      try {
        await _0x51dc75["sendMessage"](_0x37fab0, {
          'text': _0x411a33
        }), _0x3c931e++, await new Promise(_0x120a58 => setTimeout(_0x120a58, 500));
      } catch (_0x36e1b1) {
        console["error"]("[VANGSEND] Failed on message " + _0x54956b["ymwyy"](_0x277322, 1) + ':', _0x36e1b1["message"]), _0x3688ee++;
        if (_0x54956b["uhlnY"](_0x3688ee, 5)) return _0x51dc75["sendMessage"](_0x2997bc, {
          'text': "\u26A0\uFE0F Stopped early!\n\u2705 Sent: 0\n\u274C Failed: 0"
        }, {
          'quoted': _0x378159
        });
      }
    }
    await _0x51dc75["sendMessage"](_0x2997bc, {
      'text': "\u2705 Done!\n\uD83D\uDCCA Sent: 0/3" + (_0x54956b["MrGNI"](_0x3688ee, 0) ? "\n\u274C Failed: 0" : '')
    }, {
      'quoted': _0x378159
    });
  } catch (_0x37c738) {
    console["error"](_0x54956b["KwMmK"], _0x37c738), await _0x51dc75["sendMessage"](_0x2997bc, {
      'text': _0x54956b["kpirF"](_0x54956b["wTgpC"], _0x37c738["message"])
    }, {
      'quoted': _0x378159
    });
  }
};
