module["exports"] = async _0x4cf546 => {
  const _0xf86ea6 = {
      'RQFAy': "\u274C Only owner/sudo can use this command!",
      'cnpRj': "imageMessage",
      'eceft': "videoMessage",
      'NNypS': "audioMessage",
      'JBMnx': "stickerMessage",
      'bcMDQ': "documentMessage",
      'mAkIH': "\u274C Media and stickers are not allowed!\nOnly text messages can be spammed.",
      'AZGMm': "\u274C Quoted message has no text content!",
      'SAUKq': function (_0x5784f7, _0x22d72c) {
        return _0x5784f7 > _0x22d72c;
      },
      'voTHG': function (_0x1e3bfc, _0x3f0f9f) {
        return _0x1e3bfc(_0x3f0f9f);
      },
      'zimrw': function (_0x728c80, _0x5b2f0) {
        return _0x728c80(_0x5b2f0);
      },
      'CCxSr': function (_0x303320, _0x15abf4) {
        return _0x303320 <= _0x15abf4;
      },
      'bGKLV': function (_0x14a8af, _0x1df52b) {
        return _0x14a8af > _0x1df52b;
      },
      'jOejJ': function (_0xdcf201, _0x4ab708) {
        return _0xdcf201(_0x4ab708);
      },
      'ltOpN': function (_0x2c9d20, _0xdea6ed) {
        return _0x2c9d20 <= _0xdea6ed;
      },
      'VfAHB': function (_0x395655, _0x4edb8a) {
        return _0x395655 > _0x4edb8a;
      },
      'NOURb': "\uD83D\uDDFF \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 check",
      'NDuua': function (_0x1045ac, _0x2343dd) {
        return _0x1045ac > _0x2343dd;
      },
      'PKwgr': "\u274C Maximum 100 messages allowed!",
      'xMbuf': function (_0x56cb76, _0x4e5b71) {
        return _0x56cb76 < _0x4e5b71;
      },
      'qGiVp': "\u274C Count must be at least 1!",
      'xPfOu': "...",
      'RafQy': function (_0x4200d1, _0x37c242) {
        return _0x4200d1 < _0x37c242;
      },
      'Oecrx': function (_0x3c2923, _0x22b612) {
        return _0x3c2923 + _0x22b612;
      },
      'KEivw': function (_0x55f397, _0x2da827) {
        return _0x55f397 >= _0x2da827;
      },
      'yGNTx': function (_0xf7760f, _0x1b9a34) {
        return _0xf7760f > _0x1b9a34;
      },
      'rEZct': "[VANGSEND ERROR]",
      'mxTSm': "\u274C Failed!\n\nError: "
    },
    {
      sock: _0x2ebd10,
      jid: _0x167956,
      msg: _0x443257,
      quoted: _0x37495b,
      isSudo: _0x45b2ae,
      args: _0x2fcd85
    } = _0x4cf546;
  if (!_0x45b2ae) return _0x2ebd10["sendMessage"](_0x167956, {
    'text': _0xf86ea6["RQFAy"]
  }, {
    'quoted': _0x443257
  });
  try {
    let _0x317ef6 = _0x2fcd85["join"]('\x20')["trim"](),
      _0x458516 = 3,
      _0x30164e = null,
      _0x41a28c = null;
    if (_0x37495b?.["message"]) {
      const _0x3b2648 = _0x37495b["message"],
        _0x23ea40 = [_0xf86ea6["cnpRj"], _0xf86ea6["eceft"], _0xf86ea6["NNypS"], _0xf86ea6["JBMnx"], _0xf86ea6["bcMDQ"]],
        _0x165e48 = Object["keys"](_0x3b2648)[0];
      if (_0x23ea40["includes"](_0x165e48)) return _0x2ebd10["sendMessage"](_0x167956, {
        'text': _0xf86ea6["mAkIH"]
      }, {
        'quoted': _0x443257
      });
      _0x41a28c = _0x3b2648["conversation"] || _0x3b2648["extendedTextMessage"]?.["text"] || _0x3b2648["text"] || null;
      if (!_0x41a28c) return _0x2ebd10["sendMessage"](_0x167956, {
        'text': _0xf86ea6["AZGMm"]
      }, {
        'quoted': _0x443257
      });
      if (_0xf86ea6["SAUKq"](_0x2fcd85["length"], 0)) {
        const _0x263550 = _0xf86ea6["voTHG"](parseInt, _0x2fcd85[0]);
        !_0xf86ea6["zimrw"](isNaN, _0x263550) && _0xf86ea6["SAUKq"](_0x263550, 0) && _0xf86ea6["CCxSr"](_0x263550, 100) && (_0x458516 = _0x263550, _0x2fcd85["shift"](), _0x317ef6 = _0x2fcd85["join"]('\x20')["trim"]());
      }
    } else {
      if (_0xf86ea6["bGKLV"](_0x2fcd85["length"], 0)) {
        const _0x4e916d = _0xf86ea6["voTHG"](parseInt, _0x2fcd85[0]);
        !_0xf86ea6["jOejJ"](isNaN, _0x4e916d) && _0xf86ea6["bGKLV"](_0x4e916d, 0) && _0xf86ea6["ltOpN"](_0x4e916d, 100) && (_0x458516 = _0x4e916d, _0x2fcd85["shift"](), _0x317ef6 = _0x2fcd85["join"]('\x20')["trim"]());
      }
    }
    const _0x294189 = _0x317ef6["match"](/\d+@g\.us/);
    _0x294189 && (_0x30164e = _0x294189[0], _0x317ef6 = _0x317ef6["replace"](_0x30164e, '')["trim"]());
    if (!_0x30164e) return _0x2ebd10["sendMessage"](_0x167956, {
      'text': "\u274C No valid group JID found!\n\nUse .alljid to get the JID of the group you want to target.\n\nUsage:\n.vangsend <number> <group_jid> <message>\n.vangsend <group_jid> <message>\n.vangsend <group_jid>\n\nReply usage:\n[Reply] .vangsend <number> <group_jid>\n[Reply] .vangsend <group_jid>\n\nLimits:\n\u2022 Max 100 messages\n\u2022 Text only"
    }, {
      'quoted': _0x443257
    });
    !_0x41a28c && (_0x41a28c = _0xf86ea6["VfAHB"](_0x317ef6["length"], 0) ? _0x317ef6 : _0xf86ea6["NOURb"]);
    if (_0xf86ea6["NDuua"](_0x458516, 100)) return _0x2ebd10["sendMessage"](_0x167956, {
      'text': _0xf86ea6["PKwgr"]
    }, {
      'quoted': _0x443257
    });
    if (_0xf86ea6["xMbuf"](_0x458516, 1)) return _0x2ebd10["sendMessage"](_0x167956, {
      'text': _0xf86ea6["qGiVp"]
    }, {
      'quoted': _0x443257
    });
    await _0x2ebd10["sendMessage"](_0x167956, {
      'text': "\u23F3 Sending 3 message(s)...\n\uD83D\uDCDD \"" + _0x41a28c["substring"](0, 50) + (_0xf86ea6["NDuua"](_0x41a28c["length"], 50) ? _0xf86ea6["xPfOu"] : '') + '\x22'
    }, {
      'quoted': _0x443257
    });
    let _0xb6f06d = 0,
      _0x28491e = 0;
    for (let _0x518da3 = 0; _0xf86ea6["RafQy"](_0x518da3, _0x458516); _0x518da3++) {
      try {
        await _0x2ebd10["sendMessage"](_0x30164e, {
          'text': _0x41a28c
        }), _0xb6f06d++, await new Promise(_0x4eabec => setTimeout(_0x4eabec, 500));
      } catch (_0x2ffde4) {
        console["error"]("[VANGSEND] Failed on message " + _0xf86ea6["Oecrx"](_0x518da3, 1) + ':', _0x2ffde4["message"]), _0x28491e++;
        if (_0xf86ea6["KEivw"](_0x28491e, 5)) return _0x2ebd10["sendMessage"](_0x167956, {
          'text': "\u26A0\uFE0F Stopped early!\n\u2705 Sent: 0\n\u274C Failed: 0"
        }, {
          'quoted': _0x443257
        });
      }
    }
    await _0x2ebd10["sendMessage"](_0x167956, {
      'text': "\u2705 Done!\n\uD83D\uDCCA Sent: 0/3" + (_0xf86ea6["yGNTx"](_0x28491e, 0) ? "\n\u274C Failed: 0" : '')
    }, {
      'quoted': _0x443257
    });
  } catch (_0x18cb46) {
    console["error"](_0xf86ea6["rEZct"], _0x18cb46), await _0x2ebd10["sendMessage"](_0x167956, {
      'text': _0xf86ea6["Oecrx"](_0xf86ea6["mxTSm"], _0x18cb46["message"])
    }, {
      'quoted': _0x443257
    });
  }
};
