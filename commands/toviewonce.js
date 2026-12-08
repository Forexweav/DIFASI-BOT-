const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  downloadVO = async (_0x196bde, _0x54ac80) => {
    const _0x148737 = {
        'KhNyo': function (_0x5d8dd5, _0x155ded, _0x125090) {
          return _0x5d8dd5(_0x155ded, _0x125090);
        }
      },
      _0x3cc8fa = await _0x148737["KhNyo"](downloadContentFromMessage, _0x196bde, _0x54ac80);
    let _0xc56500 = Buffer["from"]([]);
    for await (const _0x37ad0a of _0x3cc8fa) _0xc56500 = Buffer["concat"]([_0xc56500, _0x37ad0a]);
    return _0xc56500;
  };
module["exports"] = async _0x9c1112 => {
  const _0x4df607 = {
      'ASyVe': function (_0x10971c, _0x2cb382) {
        return _0x10971c(_0x2cb382);
      },
      'eWWoS': "\u274C Reply to a view-once message (image/video/audio)!",
      'XZqaH': function (_0x5ee68d, _0x27f192) {
        return _0x5ee68d && _0x27f192;
      },
      'Dzeyi': function (_0x167427, _0x3fc9fe) {
        return _0x167427(_0x3fc9fe);
      },
      'hubNK': "\u274C Reply to a view-once media message!",
      'mghTI': function (_0x4a480b, _0x27651a) {
        return _0x4a480b === _0x27651a;
      },
      'yvtwm': function (_0x11264b, _0x2601aa) {
        return _0x11264b === _0x2601aa;
      },
      'lDIFM': "admin",
      'tPQVa': function (_0x43920c, _0x2b4685) {
        return _0x43920c === _0x2b4685;
      },
      'avPUn': "superadmin",
      'qBZrR': function (_0x239146, _0x42b3eb, _0x3a7f90) {
        return _0x239146(_0x42b3eb, _0x3a7f90);
      },
      'DGLbV': "image",
      'BITpQ': function (_0x24ec7d, _0x572f9a, _0x583eb6) {
        return _0x24ec7d(_0x572f9a, _0x583eb6);
      },
      'ACFQt': "video",
      'mEsjy': function (_0x725f46, _0x14ad94, _0x32bd16) {
        return _0x725f46(_0x14ad94, _0x32bd16);
      },
      'ETRpP': "audio",
      'dSulM': "audio/ogg; codecs=opus",
      'FouIB': "\u274C Could not extract media!",
      'TaOOb': function (_0x395ace, _0x334a7c) {
        return _0x395ace(_0x334a7c);
      },
      'QzfiM': function (_0x432872, _0x26b19d) {
        return _0x432872(_0x26b19d);
      },
      'mpCSn': function (_0x44aead, _0x4722a8) {
        return _0x44aead(_0x4722a8);
      },
      'eqSVr': function (_0x3eeba4, _0x98f03f) {
        return _0x3eeba4 + _0x98f03f;
      },
      'CQbpr': "\u274C Failed: "
    },
    {
      sock: _0x2bccfb,
      jid: _0x191214,
      msg: _0x38d5b4,
      quoted: _0xf7d532,
      fromGroup: _0x21134b,
      sender: _0x3721ec,
      isSudo: _0x1d7bcf
    } = _0x9c1112,
    _0x55bea8 = _0x36ffdd => _0x2bccfb["sendMessage"](_0x191214, {
      'react': {
        'text': _0x36ffdd,
        'key': _0x38d5b4["key"]
      }
    });
  if (!_0xf7d532) return await _0x4df607["ASyVe"](_0x55bea8, '❌'), _0x2bccfb["sendMessage"](_0x191214, {
    'text': _0x4df607["eWWoS"]
  }, {
    'quoted': _0x38d5b4
  });
  try {
    const _0x29f192 = _0xf7d532["message"],
      _0x14cd13 = _0x29f192?.["viewOnceMessage"]?.["message"] || _0x29f192?.["viewOnceMessageV2"]?.["message"] || _0x29f192?.["viewOnceMessageV2Extension"]?.["message"] || _0x29f192,
      _0x4571e4 = _0x14cd13?.["imageMessage"],
      _0x5987c7 = _0x14cd13?.["videoMessage"],
      _0x3cb078 = _0x14cd13?.["audioMessage"];
    if (_0x4df607["XZqaH"](!_0x4571e4, !_0x5987c7) && !_0x3cb078) return await _0x4df607["Dzeyi"](_0x55bea8, '❌'), _0x2bccfb["sendMessage"](_0x191214, {
      'text': _0x4df607["hubNK"]
    }, {
      'quoted': _0x38d5b4
    });
    const _0x1a3bdc = _0x4df607["mghTI"](_0xf7d532["key"]?.["fromMe"], !![]);
    let _0xb748e4 = _0x1a3bdc;
    if (_0x4df607["XZqaH"](_0x21134b, !_0x1a3bdc)) try {
      const _0x43b712 = await _0x2bccfb["groupMetadata"](_0x191214),
        _0x32a5ec = _0x43b712["participants"]["find"](_0x512add => _0x512add['id'] === _0x3721ec),
        _0x1814d2 = _0x4df607["yvtwm"](_0x32a5ec?.["admin"], _0x4df607["lDIFM"]) || _0x4df607["tPQVa"](_0x32a5ec?.["admin"], _0x4df607["avPUn"]);
      _0xb748e4 = _0x1814d2;
    } catch {
      _0xb748e4 = ![];
    }
    let _0x3bfc21 = ![];
    if (_0x4571e4) {
      const _0x55e668 = await _0x4df607["qBZrR"](downloadVO, _0x4571e4, _0x4df607["DGLbV"]);
      await _0x2bccfb["sendMessage"](_0x191214, {
        'image': _0x55e668,
        'caption': _0x4571e4["caption"] || '',
        'viewOnce': !![]
      }, {
        'quoted': _0x38d5b4
      }), _0x3bfc21 = !![];
    } else {
      if (_0x5987c7) {
        const _0x4b715b = await _0x4df607["BITpQ"](downloadVO, _0x5987c7, _0x4df607["ACFQt"]);
        await _0x2bccfb["sendMessage"](_0x191214, {
          'video': _0x4b715b,
          'caption': _0x5987c7["caption"] || '',
          'viewOnce': !![]
        }, {
          'quoted': _0x38d5b4
        }), _0x3bfc21 = !![];
      } else {
        if (_0x3cb078) {
          const _0x484acf = await _0x4df607["mEsjy"](downloadVO, _0x3cb078, _0x4df607["ETRpP"]);
          await _0x2bccfb["sendMessage"](_0x191214, {
            'audio': _0x484acf,
            'mimetype': _0x3cb078["mimetype"] || _0x4df607["dSulM"],
            'ptt': _0x3cb078["ptt"] || ![],
            'viewOnce': !![]
          }, {
            'quoted': _0x38d5b4
          }), _0x3bfc21 = !![];
        }
      }
    }
    if (!_0x3bfc21) return await _0x4df607["Dzeyi"](_0x55bea8, '❌'), _0x2bccfb["sendMessage"](_0x191214, {
      'text': _0x4df607["FouIB"]
    }, {
      'quoted': _0x38d5b4
    });
    if (_0xb748e4) try {
      await _0x2bccfb["sendMessage"](_0x191214, {
        'delete': _0xf7d532["key"]
      }), await _0x4df607["TaOOb"](_0x55bea8, '✅');
    } catch (_0x363c7d) {
      await _0x4df607["Dzeyi"](_0x55bea8, '✅');
    } else await _0x4df607["QzfiM"](_0x55bea8, '❎');
  } catch (_0x5a31ac) {
    await _0x4df607["mpCSn"](_0x55bea8, '❌'), await _0x2bccfb["sendMessage"](_0x191214, {
      'text': _0x4df607["eqSVr"](_0x4df607["CQbpr"], _0x5a31ac["message"])
    }, {
      'quoted': _0x38d5b4
    });
  }
};
