'use strict';

const {
    downloadMediaMessage,
    generateWAMessageFromContent,
    prepareWAMessageMedia,
    jidNormalizedUser
  } = require("@whiskeysockets/baileys"),
  TEXT_ARGB = 4294967295,
  BACKGROUND_ARGB = 4283864831,
  FONT = "SYSTEM";
module["exports"] = async _0x3059bc => {
  const _0x2c20ce = {
      'pNddH': function (_0x1c43be, _0x56d091) {
        return _0x1c43be === _0x56d091;
      },
      'JmvZb': "none",
      'YqzkW': function (_0x37aaac, _0x49e426) {
        return _0x37aaac == _0x49e426;
      },
      'EiNIz': function (_0x116109, _0x1fb2b0) {
        return _0x116109 > _0x1fb2b0;
      },
      'iCqqs': "@g.us",
      'fWPqe': function (_0x295f9f, _0x10208d) {
        return _0x295f9f(_0x10208d);
      },
      'sxuMa': function (_0x5a85e6, _0x59d705) {
        return _0x5a85e6(_0x59d705);
      },
      'tpTSz': "imageMessage",
      'azlXm': "videoMessage",
      'AZNGL': "audioMessage",
      'wuWWQ': function (_0xde3928, _0x2173a3) {
        return _0xde3928 || _0x2173a3;
      },
      'VEwLv': "Group Status",
      'esFBD': "NONE",
      'DUkoK': "TEXT",
      'PdtBP': "GROUP_STATUS",
      'xNycr': "DEFAULT",
      'QcurH': function (_0x1f4837, _0x40f7e9, _0x39963b, _0x101c57) {
        return _0x1f4837(_0x40f7e9, _0x39963b, _0x101c57);
      },
      'GzlqU': "\u2705 Text status posted.",
      'Gvuzv': function (_0x116807, _0xf62f7a) {
        return _0x116807 === _0xf62f7a;
      },
      'XnZMo': "image",
      'JvJEw': function (_0x3c00cc, _0x584d37) {
        return _0x3c00cc === _0x584d37;
      },
      'afpGy': "video",
      'LtQsC': function (_0x490687, _0x5f0cff) {
        return _0x490687 === _0x5f0cff;
      },
      'dSybg': "audio",
      'CjfqK': function (_0x29b3df, _0x556ece, _0x1dccd5, _0x4f0097, _0x529f6f) {
        return _0x29b3df(_0x556ece, _0x1dccd5, _0x4f0097, _0x529f6f);
      },
      'cKilV': "buffer",
      'WNKrh': function (_0x3af0af, _0x182817) {
        return _0x3af0af === _0x182817;
      },
      'ZbFVA': "Downloaded buffer is empty",
      'QeVNF': function (_0x544f35, _0x572337) {
        return _0x544f35 === _0x572337;
      },
      'rGmCC': function (_0x584884, _0x5eb024) {
        return _0x584884 || _0x5eb024;
      },
      'LGkvh': "audio/ogg; codecs=opus",
      'wsjnC': function (_0x57d036, _0x733993, _0x484632) {
        return _0x57d036(_0x733993, _0x484632);
      },
      'nomng': function (_0x37bf04, _0x3c0f29) {
        return _0x37bf04 + _0x3c0f29;
      },
      'gXscS': "Message",
      'vWEhn': function (_0x2f7541, _0x48c74e) {
        return _0x2f7541 !== _0x48c74e;
      },
      'JXtvx': "NOT_PAIRED_MEDIA",
      'DfWHV': function (_0x67e8e1, _0x196276, _0x43766a, _0x1a45ea) {
        return _0x67e8e1(_0x196276, _0x43766a, _0x1a45ea);
      },
      'HrncH': function (_0x1f76b0, _0x1cb564) {
        return _0x1f76b0(_0x1cb564);
      },
      'srekJ': "[TOGSTATUS]",
      'fZFmF': function (_0x104565, _0x3503fe) {
        return _0x104565(_0x3503fe);
      }
    },
    {
      sock: _0x2dec2e,
      msg: _0xc6b3ea,
      jid: _0x19e323,
      fromGroup: _0x260f75,
      reply: _0x57a7ee,
      args: _0x501bcc,
      quoted: _0x437265,
      react: _0x4df758,
      prefix: _0x47453b,
      command: _0x2c0633
    } = _0x3059bc,
    _0x4e1f82 = _0x2c20ce["pNddH"](_0x47453b, _0x2c20ce["JmvZb"]) || _0x2c20ce["pNddH"](_0x47453b, '') || _0x2c20ce["YqzkW"](_0x47453b, null) ? '' : _0x47453b,
    _0x68119d = '' + _0x4e1f82 + _0x2c0633;
  let _0x3f0b2b = _0x19e323,
    _0x4aae29 = [..._0x501bcc];
  _0x2c20ce["EiNIz"](_0x501bcc["length"], 0) && /@g\.us$/["test"](_0x501bcc[0]) && (_0x3f0b2b = _0x501bcc[0], _0x4aae29 = _0x501bcc["slice"](1));
  if (!_0x3f0b2b["endsWith"](_0x2c20ce["iCqqs"])) return _0x2c20ce["fWPqe"](_0x57a7ee, "\u274C Must be used in a group, or provide a Group JID.\n_Usage: " + _0x68119d + " [groupJid] [caption]_");
  const _0xdd31f = _0x4aae29["join"]('\x20')["trim"](),
    _0x28738a = _0x2c20ce["fWPqe"](jidNormalizedUser, _0x2dec2e["user"]?.['id'] || _0x2dec2e["user"]?.["lid"] || '');
  await _0x2c20ce["sxuMa"](_0x4df758, '⏳');
  let _0xf9434f = _0x437265?.["message"] || null;
  if (_0xf9434f) {
    if (_0xf9434f["viewOnceMessageV2"]?.["message"]) _0xf9434f = _0xf9434f["viewOnceMessageV2"]["message"];else {
      if (_0xf9434f["viewOnceMessage"]?.["message"]) _0xf9434f = _0xf9434f["viewOnceMessage"]["message"];else {
        if (_0xf9434f["ephemeralMessage"]?.["message"]) _0xf9434f = _0xf9434f["ephemeralMessage"]["message"];
      }
    }
  }
  const _0x2eeb3a = _0xf9434f ? Object["keys"](_0xf9434f)[0] : null;
  if (!_0xf9434f || !_0xdd31f && ![_0x2c20ce["tpTSz"], _0x2c20ce["azlXm"], _0x2c20ce["AZNGL"]]["includes"](_0x2eeb3a)) {
    const _0x657e2f = _0x2c20ce["wuWWQ"](_0xdd31f, _0x2c20ce["VEwLv"]),
      _0x4e888f = {
        'groupStatusMessageV2': {
          'message': {
            'extendedTextMessage': {
              'text': _0x657e2f,
              'textArgb': TEXT_ARGB,
              'backgroundArgb': BACKGROUND_ARGB,
              'font': FONT,
              'previewType': _0x2c20ce["esFBD"],
              'contextInfo': {
                'featureEligibilities': {
                  'canReceiveMultiReact': !![]
                },
                'statusSourceType': _0x2c20ce["DUkoK"],
                'statusAttributions': [{
                  'type': _0x2c20ce["PdtBP"],
                  'groupStatus': {
                    'authorJid': _0x28738a
                  }
                }],
                'isGroupStatus': !![]
              },
              'inviteLinkGroupTypeV2': _0x2c20ce["xNycr"]
            }
          }
        }
      },
      _0x20e461 = _0x2c20ce["QcurH"](generateWAMessageFromContent, _0x3f0b2b, _0x4e888f, {
        'userJid': _0x28738a
      });
    return await _0x2dec2e["relayMessage"](_0x3f0b2b, _0x20e461["message"], {
      'messageId': _0x20e461["key"]['id']
    }), await _0x2c20ce["sxuMa"](_0x4df758, '✅'), _0x2c20ce["sxuMa"](_0x57a7ee, _0x2c20ce["GzlqU"]);
  }
  let _0x33f678 = null;
  if (_0x2c20ce["Gvuzv"](_0x2eeb3a, _0x2c20ce["tpTSz"])) _0x33f678 = _0x2c20ce["XnZMo"];else {
    if (_0x2c20ce["JvJEw"](_0x2eeb3a, _0x2c20ce["azlXm"])) _0x33f678 = _0x2c20ce["afpGy"];else {
      if (_0x2c20ce["LtQsC"](_0x2eeb3a, _0x2c20ce["AZNGL"])) _0x33f678 = _0x2c20ce["dSybg"];
    }
  }
  if (!_0x33f678) return await _0x2c20ce["fWPqe"](_0x4df758, '❌'), _0x2c20ce["fWPqe"](_0x57a7ee, "\u274C Unsupported media type. Reply to an image, video, or audio.");
  try {
    const _0x27d74e = {
        'key': _0xc6b3ea["key"],
        'message': _0xf9434f
      },
      _0x3d9fb9 = await _0x2c20ce["CjfqK"](downloadMediaMessage, _0x27d74e, _0x2c20ce["cKilV"], {}, {
        'logger': console
      });
    if (!_0x3d9fb9 || _0x2c20ce["WNKrh"](_0x3d9fb9["length"], 0)) throw new Error(_0x2c20ce["ZbFVA"]);
    const _0x5cf58f = {
      [_0x33f678]: _0x3d9fb9
    };
    if (_0x2c20ce["QeVNF"](_0x33f678, _0x2c20ce["XnZMo"]) || _0x2c20ce["WNKrh"](_0x33f678, _0x2c20ce["afpGy"])) _0x5cf58f["caption"] = _0x2c20ce["rGmCC"](_0xdd31f, '');else _0x2c20ce["LtQsC"](_0x33f678, _0x2c20ce["dSybg"]) && (_0x5cf58f["mimetype"] = _0x2c20ce["LGkvh"], _0x5cf58f["ptt"] = ![]);
    const _0x3b8338 = await _0x2c20ce["wsjnC"](prepareWAMessageMedia, _0x5cf58f, {
        'upload': _0x2dec2e["waUploadToServer"]
      }),
      _0x14d0f0 = _0x2c20ce["nomng"](_0x33f678, _0x2c20ce["gXscS"]),
      _0x338a4d = _0x3b8338[_0x14d0f0];
    _0x338a4d["contextInfo"] = {
      'featureEligibilities': {
        'canReceiveMultiReact': !![]
      },
      'statusSourceType': _0x33f678["toUpperCase"](),
      'statusAttributions': [{
        'type': _0x2c20ce["PdtBP"],
        'groupStatus': {
          'authorJid': _0x28738a
        }
      }],
      'isGroupStatus': !![]
    };
    _0x2c20ce["vWEhn"](_0x33f678, _0x2c20ce["dSybg"]) && (_0x338a4d["contextInfo"]["pairedMediaType"] = _0x2c20ce["JXtvx"]);
    const _0x2851d1 = {
        'groupStatusMessageV2': {
          'message': {
            [_0x14d0f0]: _0x338a4d
          }
        }
      },
      _0x4f3bb8 = _0x2c20ce["DfWHV"](generateWAMessageFromContent, _0x3f0b2b, _0x2851d1, {
        'userJid': _0x28738a
      });
    return await _0x2dec2e["relayMessage"](_0x3f0b2b, _0x4f3bb8["message"], {
      'messageId': _0x4f3bb8["key"]['id']
    }), await _0x2c20ce["sxuMa"](_0x4df758, '✅'), _0x2c20ce["HrncH"](_0x57a7ee, '✅\x20' + _0x2c20ce["nomng"](_0x33f678["charAt"](0)["toUpperCase"](), _0x33f678["slice"](1)) + " status posted.");
  } catch (_0x1ee8f2) {
    return console["error"](_0x2c20ce["srekJ"], _0x1ee8f2["message"]), await _0x2c20ce["fZFmF"](_0x4df758, '❌'), _0x2c20ce["fZFmF"](_0x57a7ee, "\u274C Failed to post media status: " + _0x1ee8f2["message"]);
  }
};
