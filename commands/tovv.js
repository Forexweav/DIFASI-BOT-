const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  downloadVO = async (_0xdbc499, _0x16aaf2) => {
    const _0x3ba96c = {
        'oWsMP': function (_0x39aabb, _0x4c5eba, _0x1d0f48) {
          return _0x39aabb(_0x4c5eba, _0x1d0f48);
        }
      },
      _0x19daa3 = await _0x3ba96c["oWsMP"](downloadContentFromMessage, _0xdbc499, _0x16aaf2);
    let _0x1c6bb3 = Buffer["from"]([]);
    for await (const _0x5c1b82 of _0x19daa3) _0x1c6bb3 = Buffer["concat"]([_0x1c6bb3, _0x5c1b82]);
    return _0x1c6bb3;
  };
module["exports"] = async _0xeda353 => {
  const _0x2a69f2 = {
      'yNKHn': function (_0x2b950a) {
        return _0x2b950a();
      },
      'WxWDl': "\u274C Reply to a view-once message (image/video/audio)!",
      'DcFne': function (_0x199e8f, _0xff8deb) {
        return _0x199e8f && _0xff8deb;
      },
      'zJBhD': function (_0x328dbb) {
        return _0x328dbb();
      },
      'VRQWl': "\u274C Reply to a view-once media message!",
      'YeGsL': function (_0x2ee1a1, _0x45a482) {
        return _0x2ee1a1 === _0x45a482;
      },
      'WgNHU': "admin",
      'PTgLj': "superadmin",
      'Oivwm': function (_0x4cf94b, _0x5ba3c4, _0x381962) {
        return _0x4cf94b(_0x5ba3c4, _0x381962);
      },
      'pxpIo': "image",
      'TMnVh': function (_0x897dbe, _0x425038, _0x54aec7) {
        return _0x897dbe(_0x425038, _0x54aec7);
      },
      'AeFjB': "video",
      'FmfiG': function (_0x17694e, _0x45cfb0, _0x59812f) {
        return _0x17694e(_0x45cfb0, _0x59812f);
      },
      'PPlbT': "audio",
      'fdKuI': "audio/ogg; codecs=opus",
      'ZUWNp': "\u274C Could not extract media!",
      'jjydf': function (_0x31acce) {
        return _0x31acce();
      },
      'MKDeD': function (_0x1b3efc, _0x541202) {
        return _0x1b3efc + _0x541202;
      },
      'YMnOy': "\u274C Failed: "
    },
    {
      sock: _0x2b462f,
      jid: _0x3e0266,
      msg: _0x35e574,
      quoted: _0x66865e,
      fromGroup: _0x49bb58,
      sender: _0x427053
    } = _0xeda353,
    _0x5c1a49 = () => _0x2b462f["sendMessage"](_0x3e0266, {
      'react': {
        'text': '✅',
        'key': _0x35e574["key"]
      }
    }),
    _0x28800d = () => _0x2b462f["sendMessage"](_0x3e0266, {
      'react': {
        'text': '❌',
        'key': _0x35e574["key"]
      }
    });
  if (!_0x66865e) return await _0x2a69f2["yNKHn"](_0x28800d), _0x2b462f["sendMessage"](_0x3e0266, {
    'text': _0x2a69f2["WxWDl"]
  }, {
    'quoted': _0x35e574
  });
  try {
    const _0x2b38b7 = _0x66865e["message"],
      _0xb8d526 = _0x2b38b7?.["viewOnceMessage"]?.["message"] || _0x2b38b7?.["viewOnceMessageV2"]?.["message"] || _0x2b38b7?.["viewOnceMessageV2Extension"]?.["message"] || _0x2b38b7,
      _0x1ebe5e = _0xb8d526?.["imageMessage"],
      _0x1d01e5 = _0xb8d526?.["videoMessage"],
      _0x33296a = _0xb8d526?.["audioMessage"];
    if (_0x2a69f2["DcFne"](!_0x1ebe5e, !_0x1d01e5) && !_0x33296a) return await _0x2a69f2["zJBhD"](_0x28800d), _0x2b462f["sendMessage"](_0x3e0266, {
      'text': _0x2a69f2["VRQWl"]
    }, {
      'quoted': _0x35e574
    });
    const _0x596d4b = _0x2a69f2["YeGsL"](_0x66865e["key"]?.["fromMe"], !![]);
    let _0xa7293f = _0x596d4b;
    if (_0x2a69f2["DcFne"](_0x49bb58, !_0x596d4b)) try {
      const _0x530f5c = await _0x2b462f["groupMetadata"](_0x3e0266),
        _0x425120 = _0x530f5c["participants"]["find"](_0x5e7bdb => _0x5e7bdb['id'] === _0x427053),
        _0x4419be = _0x2a69f2["YeGsL"](_0x425120?.["admin"], _0x2a69f2["WgNHU"]) || _0x2a69f2["YeGsL"](_0x425120?.["admin"], _0x2a69f2["PTgLj"]);
      _0xa7293f = _0x4419be;
    } catch {
      _0xa7293f = ![];
    }
    let _0x27acdc = ![];
    if (_0x1ebe5e) {
      const _0x183eba = await _0x2a69f2["Oivwm"](downloadVO, _0x1ebe5e, _0x2a69f2["pxpIo"]);
      await _0x2b462f["sendMessage"](_0x3e0266, {
        'image': _0x183eba,
        'caption': _0x1ebe5e["caption"] || '',
        'viewOnce': !![]
      }, {
        'quoted': _0x35e574
      }), _0x27acdc = !![];
    } else {
      if (_0x1d01e5) {
        const _0x177419 = await _0x2a69f2["TMnVh"](downloadVO, _0x1d01e5, _0x2a69f2["AeFjB"]);
        await _0x2b462f["sendMessage"](_0x3e0266, {
          'video': _0x177419,
          'caption': _0x1d01e5["caption"] || '',
          'viewOnce': !![]
        }, {
          'quoted': _0x35e574
        }), _0x27acdc = !![];
      } else {
        if (_0x33296a) {
          const _0x53219a = await _0x2a69f2["FmfiG"](downloadVO, _0x33296a, _0x2a69f2["PPlbT"]);
          await _0x2b462f["sendMessage"](_0x3e0266, {
            'audio': _0x53219a,
            'mimetype': _0x33296a["mimetype"] || _0x2a69f2["fdKuI"],
            'ptt': _0x33296a["ptt"] || ![],
            'viewOnce': !![]
          }, {
            'quoted': _0x35e574
          }), _0x27acdc = !![];
        }
      }
    }
    if (!_0x27acdc) return await _0x2a69f2["zJBhD"](_0x28800d), _0x2b462f["sendMessage"](_0x3e0266, {
      'text': _0x2a69f2["ZUWNp"]
    }, {
      'quoted': _0x35e574
    });
    if (_0xa7293f) try {
      await _0x2b462f["sendMessage"](_0x3e0266, {
        'delete': _0x66865e["key"]
      });
    } catch (_0x109e99) {}
    await _0x2a69f2["jjydf"](_0x5c1a49);
  } catch (_0x4a5380) {
    await _0x2a69f2["jjydf"](_0x28800d), await _0x2b462f["sendMessage"](_0x3e0266, {
      'text': _0x2a69f2["MKDeD"](_0x2a69f2["YMnOy"], _0x4a5380["message"])
    }, {
      'quoted': _0x35e574
    });
  }
};
