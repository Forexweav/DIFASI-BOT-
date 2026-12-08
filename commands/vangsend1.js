module["exports"] = async _0xceb706 => {
  const _0x12eafe = {
      'UaKjY': "\u274C Only owner/sudo can use this command!",
      'OfAvO': "imageMessage",
      'GBFMw': "videoMessage",
      'jcdiS': "audioMessage",
      'VmfvZ': "stickerMessage",
      'MxEJh': "documentMessage",
      'kGvpb': "\u274C Media and stickers are not allowed!\nOnly text messages can be spammed.",
      'JbYwI': "\u274C Quoted message has no text content!",
      'WXOGm': function (_0x14a755, _0x186153) {
        return _0x14a755 > _0x186153;
      },
      'EWXwN': function (_0x2a4572, _0xcaf9a1) {
        return _0x2a4572(_0xcaf9a1);
      },
      'VeJtS': function (_0x14a50b, _0x3466bf) {
        return _0x14a50b <= _0x3466bf;
      },
      'EtPjy': function (_0x2f01e5, _0x162565) {
        return _0x2f01e5(_0x162565);
      },
      'jbnec': "\u274C Invalid or expired group link!",
      'OSMUw': function (_0x226712, _0x48e1d2) {
        return _0x226712 + _0x48e1d2;
      },
      'gIDIG': function (_0x176b00, _0x56f388) {
        return _0x176b00 + _0x56f388;
      },
      'BcwWM': function (_0x4c3826, _0x5824d7) {
        return _0x4c3826 + _0x5824d7;
      },
      'GtQKA': function (_0x109ac4, _0x50ab31) {
        return _0x109ac4 + _0x50ab31;
      },
      'jPXRK': function (_0x38d0fa, _0x3ba1e8) {
        return _0x38d0fa + _0x3ba1e8;
      },
      'MDrnB': function (_0x550a47, _0x2011ec) {
        return _0x550a47 + _0x2011ec;
      },
      'ETOtf': function (_0x239ce1, _0x16d93d) {
        return _0x239ce1 + _0x16d93d;
      },
      'ihAgC': function (_0x208c4e, _0x532dba) {
        return _0x208c4e + _0x532dba;
      },
      'KZnqr': "\u274C Provide a group link or group JID!\n\n",
      'uRncN': "*Usage:*\n",
      'yqYTY': "`.vangsend <number> <link> <message>`\n",
      'VOlvq': "`.vangsend <link> <message>` (sends 3 times)\n",
      'GQHKc': "`.vangsend <link>` (default 3 times)\n\n",
      'CAzAi': "*Or reply to a text message:*\n",
      'rLGpK': "`[Reply] .vangsend <number> <link>`\n",
      'Ocayp': "`[Reply] .vangsend <link>`\n\n",
      'qrzPt': "*Examples:*\n",
      'hVnJT': "`.vangsend 5 https://chat.whatsapp.com/xxxxx Hello!`\n",
      'ayaJf': "`.vangsend https://chat.whatsapp.com/xxxxx Test`\n",
      'ShuAT': "`[Reply] .vangsend 10 https://chat.whatsapp.com/xxxxx`\n\n",
      'orier': "*Limits:*\n",
      'tnyme': "\u2022 Max 100 messages\n",
      'ADier': "\u2022 Text only (no media/stickers)",
      'meMQT': function (_0x2dcdac, _0x40329f) {
        return _0x2dcdac > _0x40329f;
      },
      'iNKwV': "\uD83D\uDDFF \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 check",
      'YuvEx': "\u274C Maximum 100 messages allowed!",
      'GtGOi': function (_0x2374c2, _0x2b3701) {
        return _0x2374c2 < _0x2b3701;
      },
      'EywOl': "\u274C Count must be at least 1!",
      'uGtHP': function (_0x1c5c82, _0xdeb9ac) {
        return _0x1c5c82 + _0xdeb9ac;
      },
      'iFYvw': function (_0x382589, _0x4aeafa) {
        return _0x382589 + _0x4aeafa;
      },
      'OjaFN': function (_0x571424, _0x323406) {
        return _0x571424 + _0x323406;
      },
      'tYnXD': "\u23F3 Sending ",
      'qcglv': " message(s)...\n\uD83D\uDCDD Text: \"",
      'vMFJY': "...",
      'ebdJT': function (_0x13cc52, _0x36da88) {
        return _0x13cc52 < _0x36da88;
      },
      'zWSfY': "[VANGSEND] Failed on message ",
      'JROes': function (_0x43aedc, _0x4e66ba) {
        return _0x43aedc + _0x4e66ba;
      },
      'WMdex': function (_0x33383d, _0x45a01b) {
        return _0x33383d >= _0x45a01b;
      },
      'LphkM': "\u26A0\uFE0F Stopped after failures!\n\u2705 Sent: ",
      'xkMuq': "\n\u274C Failed: ",
      'KBAhp': function (_0x1ee12a, _0x1d7d34) {
        return _0x1ee12a + _0x1d7d34;
      },
      'xKZAw': function (_0x3bc0e7, _0x439579) {
        return _0x3bc0e7 + _0x439579;
      },
      'raMVX': "\u2705 Spam complete!\n\uD83D\uDCCA Sent: ",
      'MXiIC': "[VANGSEND ERROR]",
      'ibWvt': "\u274C Failed to send messages!\n\nError: "
    },
    {
      sock: _0x262424,
      jid: _0x3a91dd,
      msg: _0xed8979,
      quoted: _0x4666f9,
      isSudo: _0x24260b,
      args: _0x90cc9b
    } = _0xceb706;
  if (!_0x24260b) return _0x262424["sendMessage"](_0x3a91dd, {
    'text': _0x12eafe["UaKjY"]
  }, {
    'quoted': _0xed8979
  });
  try {
    let _0x4b3651 = _0x90cc9b["join"]('\x20')["trim"](),
      _0x14c9d6 = 3,
      _0x1855d7 = null,
      _0x3d4a70 = null;
    if (_0x4666f9 && _0x4666f9["message"]) {
      const _0x323e25 = _0x4666f9["message"],
        _0x207cae = [_0x12eafe["OfAvO"], _0x12eafe["GBFMw"], _0x12eafe["jcdiS"], _0x12eafe["VmfvZ"], _0x12eafe["MxEJh"]],
        _0x36c605 = Object["keys"](_0x323e25)[0];
      if (_0x207cae["includes"](_0x36c605)) return _0x262424["sendMessage"](_0x3a91dd, {
        'text': _0x12eafe["kGvpb"]
      }, {
        'quoted': _0xed8979
      });
      _0x3d4a70 = _0x323e25["conversation"] || _0x323e25["extendedTextMessage"] && _0x323e25["extendedTextMessage"]["text"] || _0x323e25["text"] || null;
      if (!_0x3d4a70) return _0x262424["sendMessage"](_0x3a91dd, {
        'text': _0x12eafe["JbYwI"]
      }, {
        'quoted': _0xed8979
      });
      if (_0x12eafe["WXOGm"](_0x90cc9b["length"], 0)) {
        const _0x41b12e = _0x90cc9b[0],
          _0x471416 = _0x12eafe["EWXwN"](parseInt, _0x41b12e);
        !_0x12eafe["EWXwN"](isNaN, _0x471416) && _0x12eafe["WXOGm"](_0x471416, 0) && _0x12eafe["VeJtS"](_0x471416, 100) && (_0x14c9d6 = _0x471416, _0x90cc9b["shift"](), _0x4b3651 = _0x90cc9b["join"]('\x20')["trim"]());
      }
    } else {
      if (_0x12eafe["WXOGm"](_0x90cc9b["length"], 0)) {
        const _0x3c421b = _0x90cc9b[0],
          _0x284a98 = _0x12eafe["EtPjy"](parseInt, _0x3c421b);
        !_0x12eafe["EWXwN"](isNaN, _0x284a98) && _0x12eafe["WXOGm"](_0x284a98, 0) && _0x12eafe["VeJtS"](_0x284a98, 100) && (_0x14c9d6 = _0x284a98, _0x90cc9b["shift"](), _0x4b3651 = _0x90cc9b["join"]('\x20')["trim"]());
      }
    }
    const _0x4c2037 = _0x4b3651["match"](/\d+@g\.us/);
    _0x4c2037 && (_0x1855d7 = _0x4c2037[0], _0x4b3651 = _0x4b3651["replace"](_0x1855d7, '')["trim"]());
    const _0x458db8 = _0x4b3651["match"](/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x458db8) try {
      const _0x5644a0 = _0x458db8[1];
      _0x1855d7 = await _0x262424["groupAcceptInvite"](_0x5644a0), _0x4b3651 = _0x4b3651["replace"](_0x458db8[0], '')["trim"]();
    } catch (_0x21f3bf) {
      return _0x262424["sendMessage"](_0x3a91dd, {
        'text': _0x12eafe["jbnec"]
      }, {
        'quoted': _0xed8979
      });
    }
    if (!_0x1855d7) return _0x262424["sendMessage"](_0x3a91dd, {
      'text': _0x12eafe["OSMUw"](_0x12eafe["gIDIG"](_0x12eafe["BcwWM"](_0x12eafe["GtQKA"](_0x12eafe["OSMUw"](_0x12eafe["jPXRK"](_0x12eafe["gIDIG"](_0x12eafe["gIDIG"](_0x12eafe["MDrnB"](_0x12eafe["OSMUw"](_0x12eafe["jPXRK"](_0x12eafe["ETOtf"](_0x12eafe["ETOtf"](_0x12eafe["ihAgC"](_0x12eafe["KZnqr"], _0x12eafe["uRncN"]), _0x12eafe["yqYTY"]), _0x12eafe["VOlvq"]), _0x12eafe["GQHKc"]), _0x12eafe["CAzAi"]), _0x12eafe["rLGpK"]), _0x12eafe["Ocayp"]), _0x12eafe["qrzPt"]), _0x12eafe["hVnJT"]), _0x12eafe["ayaJf"]), _0x12eafe["ShuAT"]), _0x12eafe["orier"]), _0x12eafe["tnyme"]), _0x12eafe["ADier"])
    }, {
      'quoted': _0xed8979
    });
    !_0x3d4a70 && (_0x12eafe["meMQT"](_0x4b3651["length"], 0) ? _0x3d4a70 = _0x4b3651 : _0x3d4a70 = _0x12eafe["iNKwV"]);
    if (_0x12eafe["meMQT"](_0x14c9d6, 100)) return _0x262424["sendMessage"](_0x3a91dd, {
      'text': _0x12eafe["YuvEx"]
    }, {
      'quoted': _0xed8979
    });
    if (_0x12eafe["GtGOi"](_0x14c9d6, 1)) return _0x262424["sendMessage"](_0x3a91dd, {
      'text': _0x12eafe["EywOl"]
    }, {
      'quoted': _0xed8979
    });
    await _0x262424["sendMessage"](_0x3a91dd, {
      'text': _0x12eafe["uGtHP"](_0x12eafe["iFYvw"](_0x12eafe["MDrnB"](_0x12eafe["OjaFN"](_0x12eafe["MDrnB"](_0x12eafe["tYnXD"], _0x14c9d6), _0x12eafe["qcglv"]), _0x3d4a70["substring"](0, 50)), _0x12eafe["WXOGm"](_0x3d4a70["length"], 50) ? _0x12eafe["vMFJY"] : ''), '\x22')
    }, {
      'quoted': _0xed8979
    });
    let _0x53be69 = 0,
      _0x53fafb = 0;
    for (let _0x5e74c5 = 0; _0x12eafe["ebdJT"](_0x5e74c5, _0x14c9d6); _0x5e74c5++) {
      try {
        await _0x262424["sendMessage"](_0x1855d7, {
          'text': _0x3d4a70
        }), _0x53be69++, await new Promise(_0x9ed48f => setTimeout(_0x9ed48f, 500));
      } catch (_0x761b4) {
        console["error"](_0x12eafe["MDrnB"](_0x12eafe["ETOtf"](_0x12eafe["zWSfY"], _0x12eafe["JROes"](_0x5e74c5, 1)), ':'), _0x761b4["message"]), _0x53fafb++;
        if (_0x12eafe["WMdex"](_0x53fafb, 5)) {
          await _0x262424["sendMessage"](_0x3a91dd, {
            'text': _0x12eafe["OjaFN"](_0x12eafe["iFYvw"](_0x12eafe["MDrnB"](_0x12eafe["LphkM"], _0x53be69), _0x12eafe["xkMuq"]), _0x53fafb)
          }, {
            'quoted': _0xed8979
          });
          return;
        }
      }
    }
    await _0x262424["sendMessage"](_0x3a91dd, {
      'text': _0x12eafe["KBAhp"](_0x12eafe["gIDIG"](_0x12eafe["xKZAw"](_0x12eafe["OSMUw"](_0x12eafe["raMVX"], _0x53be69), '/'), _0x14c9d6), _0x12eafe["WXOGm"](_0x53fafb, 0) ? _0x12eafe["iFYvw"](_0x12eafe["xkMuq"], _0x53fafb) : '')
    }, {
      'quoted': _0xed8979
    });
  } catch (_0x18e959) {
    console["error"](_0x12eafe["MXiIC"], _0x18e959), await _0x262424["sendMessage"](_0x3a91dd, {
      'text': _0x12eafe["ETOtf"](_0x12eafe["ibWvt"], _0x18e959["message"])
    }, {
      'quoted': _0xed8979
    });
  }
};
