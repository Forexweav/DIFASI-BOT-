const {
  jidNormalizedUser,
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0xa53d34 => {
  const _0x3a92b4 = {
      'loDsK': "\u274C Only owner/sudo can use this command!",
      'nvMJn': "\u274C Use this command in bot DM only \uD83D\uDE4F",
      'lfVRw': "\u274C Invalid or expired group link!",
      'pGzKp': "\u274C Provide a group link or group JID!\n\n*Usage:*\n`.vangtag [group link/jid] [message]`\n\n*Examples:*\n`.vangtag https://chat.whatsapp.com/xxxxx Hello everyone!`\n`.vangtag 123456@g.us Check this out`\n\n*With numbers:*\n`.vangtag [link] YOUR_WHATSAPP_NUMBER +254110442027 Special mention!`\n\n*Reply to media:*\nReply to an image/video/sticker and use `.vangtag [link]` to send it to the group",
      'spBjH': function (_0xdd8544, _0x1313f9) {
        return _0xdd8544 < _0x1313f9;
      },
      'Vnrcq': function (_0x70a24c, _0x1f80df) {
        return _0x70a24c > _0x1f80df;
      },
      'xwwvi': "sticker",
      'gWsnD': "image",
      'MoLnj': "video",
      'SItPD': "audio",
      'AdIPi': "document",
      'KZZIv': function (_0x57df64, _0x1e27cc, _0x52ccbe) {
        return _0x57df64(_0x1e27cc, _0x52ccbe);
      },
      'UuHCT': function (_0x738baa, _0x180def) {
        return _0x738baa === _0x180def;
      },
      'TMINY': function (_0x53baae, _0x33aa1f) {
        return _0x53baae > _0x33aa1f;
      },
      'wFXdO': function (_0x338031, _0x4919b9) {
        return _0x338031 + _0x4919b9;
      },
      'wvSpI': "\u274C Failed to download media: ",
      'iktPj': function (_0x18ea2a, _0x119c05) {
        return _0x18ea2a || _0x119c05;
      },
      'hNtst': function (_0x3e3a6a, _0x510a4e) {
        return _0x3e3a6a > _0x510a4e;
      },
      'WCONJ': "[VANGTAG ERROR]",
      'goARz': "\u274C Failed to send megatag!\n\n*Error:* "
    },
    {
      sock: _0x339a7f,
      jid: _0x11de99,
      msg: _0xd28899,
      sender: _0x4a0b60,
      quoted: _0x22d7b0,
      isSudo: _0x231eee,
      args: _0x1d430e,
      fromGroup: _0x2bdfae
    } = _0xa53d34;
  if (!_0x231eee) return _0x339a7f["sendMessage"](_0x11de99, {
    'text': _0x3a92b4["loDsK"]
  }, {
    'quoted': _0xd28899
  });
  if (_0x2bdfae) return _0x339a7f["sendMessage"](_0x11de99, {
    'text': _0x3a92b4["nvMJn"]
  }, {
    'quoted': _0xd28899
  });
  try {
    let _0x4667da = _0x1d430e["join"]('\x20')["trim"](),
      _0x1a009c = null;
    const _0x28e0b1 = _0x4667da["match"](/\d+@g\.us/);
    _0x28e0b1 && (_0x1a009c = _0x28e0b1[0], _0x4667da = _0x4667da["replace"](_0x1a009c, '')["trim"]());
    const _0xdcb097 = _0x4667da["match"](/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0xdcb097) try {
      const _0x388d69 = _0xdcb097[1];
      _0x1a009c = await _0x339a7f["groupAcceptInvite"](_0x388d69), _0x4667da = _0x4667da["replace"](_0xdcb097[0], '')["trim"]();
    } catch (_0x24619e) {
      return _0x339a7f["sendMessage"](_0x11de99, {
        'text': _0x3a92b4["lfVRw"]
      }, {
        'quoted': _0xd28899
      });
    }
    if (!_0x1a009c) return _0x339a7f["sendMessage"](_0x11de99, {
      'text': _0x3a92b4["pGzKp"]
    }, {
      'quoted': _0xd28899
    });
    const _0x2234e3 = /\+?\d[\d\s]{7,18}\d/g,
      _0x30fb3c = _0x4667da["match"](_0x2234e3) || [];
    let _0x4c92ff = _0x4667da,
      _0x5b691a = [];
    for (let _0x253ca3 of _0x30fb3c) {
      const _0x1ee92a = _0x253ca3["replace"](/\D/g, '');
      if (_0x3a92b4["spBjH"](_0x1ee92a["length"], 9) || _0x3a92b4["Vnrcq"](_0x1ee92a["length"], 15)) continue;
      _0x5b691a["push"](_0x1ee92a), _0x4c92ff = _0x4c92ff["replace"](_0x253ca3, '@' + _0x1ee92a);
    }
    _0x5b691a = [...new Set(_0x5b691a)];
    const _0x21fd69 = _0x5b691a["map"](_0x5cb603 => jidNormalizedUser(_0x5cb603 + "@s.whatsapp.net")),
      _0x27f4b1 = await _0x339a7f["groupMetadata"](_0x1a009c),
      _0x523349 = _0x27f4b1["participants"]["map"](_0x4e58de => _0x4e58de['id']),
      _0x3d1fe4 = [..._0x523349, ..._0x21fd69];
    if (_0x22d7b0?.["message"]) {
      const _0x3609a6 = _0x22d7b0["message"],
        _0x12630c = {
          'stickerMessage': _0x3a92b4["xwwvi"],
          'imageMessage': _0x3a92b4["gWsnD"],
          'videoMessage': _0x3a92b4["MoLnj"],
          'audioMessage': _0x3a92b4["SItPD"],
          'documentMessage': _0x3a92b4["AdIPi"]
        },
        _0x186395 = Object["keys"](_0x3609a6)[0],
        _0x50a11b = _0x12630c[_0x186395];
      if (_0x50a11b && _0x3609a6[_0x186395]) {
        const _0x20861f = _0x3609a6[_0x186395];
        try {
          const _0x3d99a8 = await _0x3a92b4["KZZIv"](downloadContentFromMessage, _0x20861f, _0x3a92b4["UuHCT"](_0x50a11b, _0x3a92b4["xwwvi"]) ? _0x3a92b4["xwwvi"] : _0x50a11b),
            _0x1c538b = [];
          for await (const _0x1a1c12 of _0x3d99a8) {
            _0x1c538b["push"](_0x1a1c12);
          }
          const _0x1aad3c = Buffer["concat"](_0x1c538b);
          await _0x339a7f["sendMessage"](_0x1a009c, {
            [_0x50a11b]: _0x1aad3c,
            'caption': _0x20861f["caption"] || '',
            'mentions': _0x3d1fe4
          });
          _0x4c92ff && (await _0x339a7f["sendMessage"](_0x1a009c, {
            'text': _0x4c92ff,
            'mentions': _0x3d1fe4
          }));
          await _0x339a7f["sendMessage"](_0x11de99, {
            'text': "\u2705 Media + text sent to group!\n\uD83D\uDC65 Tagged: " + _0x523349["length"] + " group members" + (_0x3a92b4["TMINY"](_0x5b691a["length"], 0) ? " + " + _0x5b691a["length"] + " numbers" : '')
          }, {
            'quoted': _0xd28899
          });
          return;
        } catch (_0x2ba786) {
          return _0x339a7f["sendMessage"](_0x11de99, {
            'text': _0x3a92b4["wFXdO"](_0x3a92b4["wvSpI"], _0x2ba786["message"])
          }, {
            'quoted': _0xd28899
          });
        }
      }
    }
    await _0x339a7f["sendMessage"](_0x1a009c, {
      'text': _0x3a92b4["iktPj"](_0x4c92ff, '‎'),
      'mentions': _0x3d1fe4
    }), await _0x339a7f["sendMessage"](_0x11de99, {
      'text': "\u2705 Vangtag sent!\n\uD83D\uDC65 Tagged: " + _0x523349["length"] + " group members" + (_0x3a92b4["hNtst"](_0x5b691a["length"], 0) ? "\n\uD83D\uDCDE Special mentions: " + _0x5b691a["length"] + " number(s)" : '')
    }, {
      'quoted': _0xd28899
    });
  } catch (_0x5f4346) {
    console["error"](_0x3a92b4["WCONJ"], _0x5f4346), await _0x339a7f["sendMessage"](_0x11de99, {
      'text': _0x3a92b4["wFXdO"](_0x3a92b4["goARz"], _0x5f4346["message"])
    }, {
      'quoted': _0xd28899
    });
  }
};
