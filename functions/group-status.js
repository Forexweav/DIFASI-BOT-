'use strict';

const {
    randomBytes
  } = require("crypto"),
  {
    generateWAMessageFromContent,
    prepareWAMessageMedia,
    jidNormalizedUser
  } = require("@whiskeysockets/baileys"),
  hasNonNullishProperty = (_0x22e003, _0x5d9fee) => _0x22e003 != null && typeof _0x22e003 === "object" && _0x5d9fee in _0x22e003 && _0x22e003[_0x5d9fee] != null,
  STATUS_SOURCE_BY_TYPE = {
    'imageMessage': "IMAGE",
    'videoMessage': "VIDEO",
    'audioMessage': "AUDIO"
  };
function buildContextInfo(_0x1bc85c, _0x46c5c5, _0x3e407f = {}) {
  const _0x9cb84d = {
    'Dxvww': "GROUP_STATUS"
  };
  return {
    'forwardingScore': 0x0,
    'featureEligibilities': {
      'canBeReshared': !![],
      'canReceiveMultiReact': !![]
    },
    'statusSourceType': _0x46c5c5,
    'statusAttributions': [{
      'type': _0x9cb84d["Dxvww"],
      'groupStatus': {
        'authorJid': _0x1bc85c
      }
    }],
    'isGroupStatus': !![],
    ..._0x3e407f
  };
}
function buildTextStatus(_0x277201, _0x2c012c) {
  const _0x8e87ca = {
      'EbRSI': function (_0x412370, _0x5b3643) {
        return _0x412370(_0x5b3643);
      },
      'AkMwI': "SYSTEM",
      'Owqda': "NONE",
      'YTigH': "DEFAULT",
      'eyaAL': function (_0x2f6b1a, _0x5037c5, _0x4db449) {
        return _0x2f6b1a(_0x5037c5, _0x4db449);
      },
      'UDrHR': "TEXT"
    },
    _0x5221af = _0x8e87ca["EbRSI"](randomBytes, 32),
    _0x3f4fad = {
      'extendedTextMessage': {
        'text': _0x2c012c["text"],
        'textArgb': _0x2c012c["textArgb"] ?? 4294967295,
        'backgroundArgb': _0x2c012c["backgroundArgb"] ?? 4283864831,
        'font': _0x2c012c["font"] || _0x8e87ca["AkMwI"],
        'previewType': _0x2c012c["previewType"] || _0x8e87ca["Owqda"],
        'inviteLinkGroupTypeV2': _0x8e87ca["YTigH"],
        'contextInfo': _0x8e87ca["eyaAL"](buildContextInfo, _0x277201, _0x8e87ca["UDrHR"])
      }
    };
  return {
    'messageContextInfo': {
      'messageSecret': _0x5221af
    },
    'groupStatusMessageV2': {
      'message': {
        ..._0x3f4fad,
        'messageContextInfo': {
          'messageSecret': _0x5221af
        }
      }
    }
  };
}
async function buildMediaStatus(_0x3fde6e, _0x33ec76, _0x5f2002) {
  const _0x52bc1b = {
      'xTViX': "image",
      'aPlSc': "video",
      'DEcSo': "audio",
      'RMNCz': "buildMediaStatus: no valid media content",
      'aQvKQ': function (_0xdf516b, _0x12ecd2) {
        return _0xdf516b === _0x12ecd2;
      },
      'ZihRi': "audio/ogg; codecs=opus",
      'WYwgj': function (_0x1a350a, _0x1f669c) {
        return _0x1a350a === _0x1f669c;
      },
      'dpQDj': function (_0x393424, _0x4fa78d, _0x210b14) {
        return _0x393424(_0x4fa78d, _0x210b14);
      },
      'bQKcr': function (_0x5a8995, _0x305bec) {
        return _0x5a8995 + _0x305bec;
      },
      'tcdsE': "Message",
      'gmVlk': function (_0x37bf28, _0x3d5c43) {
        return _0x37bf28 !== _0x3d5c43;
      },
      'NflTf': "NOT_PAIRED_MEDIA",
      'QUsRX': function (_0x235c7b, _0x5ec19d, _0x562851, _0x26450c) {
        return _0x235c7b(_0x5ec19d, _0x562851, _0x26450c);
      },
      'iHPvV': function (_0x168ca2, _0x1eba09) {
        return _0x168ca2 === _0x1eba09;
      }
    },
    _0x4ef6ee = [_0x52bc1b["xTViX"], _0x52bc1b["aPlSc"], _0x52bc1b["DEcSo"]],
    _0x1f0d53 = _0x4ef6ee["find"](_0x2c6440 => hasNonNullishProperty(_0x5f2002, _0x2c6440));
  if (!_0x1f0d53) throw new Error(_0x52bc1b["RMNCz"]);
  const _0x2f14c9 = {
    [_0x1f0d53]: _0x5f2002[_0x1f0d53]
  };
  if (_0x52bc1b["aQvKQ"](_0x1f0d53, _0x52bc1b["DEcSo"])) _0x2f14c9["mimetype"] = _0x5f2002["mimetype"] || _0x52bc1b["ZihRi"], _0x2f14c9["ptt"] = _0x5f2002["ptt"] ?? !![];else {
    if (_0x5f2002["caption"]) _0x2f14c9["caption"] = _0x5f2002["caption"];
    if (_0x52bc1b["WYwgj"](_0x1f0d53, _0x52bc1b["aPlSc"])) _0x2f14c9["gifPlayback"] = _0x5f2002["gifPlayback"] ?? ![];
  }
  const _0x4db82a = await _0x52bc1b["dpQDj"](prepareWAMessageMedia, _0x2f14c9, {
      'upload': _0x3fde6e["waUploadToServer"]
    }),
    _0x196696 = _0x52bc1b["bQKcr"](_0x1f0d53, _0x52bc1b["tcdsE"]),
    _0x1af665 = _0x4db82a[_0x196696],
    _0x510b30 = _0x52bc1b["gmVlk"](_0x1f0d53, _0x52bc1b["DEcSo"]) ? {
      'pairedMediaType': _0x52bc1b["NflTf"]
    } : {};
  return _0x1af665["contextInfo"] = _0x52bc1b["QUsRX"](buildContextInfo, _0x33ec76, STATUS_SOURCE_BY_TYPE[_0x196696], _0x510b30), _0x52bc1b["iHPvV"](_0x1f0d53, _0x52bc1b["DEcSo"]) && (_0x1af665["backgroundArgb"] = 4278190080, _0x1af665["backgroundColor"] = 4278190080), {
    [_0x196696]: _0x1af665
  };
}
async function sendGroupStatus(_0x4b7097, _0x1237c, _0x57bb98, _0x121c90 = {}) {
  const _0x4c12d4 = {
      'tXcOj': function (_0xce22b0, _0xe0be95) {
        return _0xce22b0(_0xe0be95);
      },
      'ZJEBX': "sendGroupStatus: cannot resolve sender JID",
      'cpVMr': function (_0x1e2a2f, _0x3d0829, _0x10f97a) {
        return _0x1e2a2f(_0x3d0829, _0x10f97a);
      },
      'eKpxK': "text",
      'qOVuW': function (_0x28297f, _0x4252eb, _0x37ef22, _0x4ec000) {
        return _0x28297f(_0x4252eb, _0x37ef22, _0x4ec000);
      },
      'LHFwy': function (_0xc32317, _0x33bca7, _0x458b7d, _0x5ad72d) {
        return _0xc32317(_0x33bca7, _0x458b7d, _0x5ad72d);
      }
    },
    _0x76a556 = _0x121c90["senderJid"] || _0x4c12d4["tXcOj"](jidNormalizedUser, _0x4b7097["user"]?.["lid"] || _0x4b7097["user"]?.['id'] || '');
  if (!_0x76a556) throw new Error(_0x4c12d4["ZJEBX"]);
  let _0x5d55b9;
  _0x4c12d4["cpVMr"](hasNonNullishProperty, _0x57bb98, _0x4c12d4["eKpxK"]) ? _0x5d55b9 = _0x4c12d4["cpVMr"](buildTextStatus, _0x76a556, _0x57bb98) : _0x5d55b9 = await _0x4c12d4["qOVuW"](buildMediaStatus, _0x4b7097, _0x76a556, _0x57bb98);
  const _0x106cac = _0x4c12d4["LHFwy"](generateWAMessageFromContent, _0x1237c, _0x5d55b9, {
    'userJid': _0x76a556,
    'quoted': _0x121c90["quoted"]
  });
  return await _0x4b7097["relayMessage"](_0x1237c, _0x106cac["message"], {
    'messageId': _0x106cac["key"]['id']
  }), _0x106cac;
}
module["exports"] = {
  'sendGroupStatus': sendGroupStatus
};
