const {
    generateWAMessageFromContent,
    proto,
    prepareWAMessageMedia
  } = require("@whiskeysockets/baileys"),
  MAX_BUTTONS = 3,
  MAX_CARDS = 10;
function buildButton(_0x437d8a) {
  const _0x31b8ed = {
    'XiItn': function (_0x2238dd, _0x43a49f) {
      return _0x2238dd(_0x43a49f);
    },
    'SVBem': "reply",
    'quuYS': "quick_reply",
    'dbXWv': "Reply",
    'ugrNy': "url",
    'HgQfr': "cta_url",
    'UIHLw': "Open",
    'cCYFz': "copy",
    'FOYBI': "cta_copy",
    'HKshQ': function (_0x21a168, _0x514166) {
      return _0x21a168 == _0x514166;
    },
    'rlPAN': "Copy",
    'SSJaP': function (_0x35a563, _0x5ddb7d) {
      return _0x35a563(_0x5ddb7d);
    },
    'yfZYb': "call",
    'EvwGV': "cta_call",
    'NAmvz': "Call",
    'UhOjl': function (_0x47091b, _0xcdd783) {
      return _0x47091b(_0xcdd783);
    },
    'heSBU': "select",
    'tYWsG': "single_select",
    'HchoW': "Select"
  };
  if (!_0x437d8a || !_0x437d8a["type"]) return null;
  const _0x281a10 = _0x31b8ed["XiItn"](String, _0x437d8a["type"])["toLowerCase"]();
  switch (_0x281a10) {
    case _0x31b8ed["SVBem"]:
    case _0x31b8ed["quuYS"]:
      return {
        'name': _0x31b8ed["quuYS"],
        'buttonParamsJson': JSON["stringify"]({
          'display_text': _0x437d8a["text"] || _0x31b8ed["dbXWv"],
          'id': _0x437d8a['id'] || "reply_" + Date["now"]()
        })
      };
    case _0x31b8ed["ugrNy"]:
    case _0x31b8ed["HgQfr"]:
      if (!_0x437d8a["url"]) return null;
      return {
        'name': _0x31b8ed["HgQfr"],
        'buttonParamsJson': JSON["stringify"]({
          'display_text': _0x437d8a["text"] || _0x31b8ed["UIHLw"],
          'url': _0x437d8a["url"],
          'merchant_url': _0x437d8a["merchantUrl"] || _0x437d8a["url"]
        })
      };
    case _0x31b8ed["cCYFz"]:
    case _0x31b8ed["FOYBI"]:
      if (_0x31b8ed["HKshQ"](_0x437d8a["copy"], null)) return null;
      return {
        'name': _0x31b8ed["FOYBI"],
        'buttonParamsJson': JSON["stringify"]({
          'display_text': _0x437d8a["text"] || _0x31b8ed["rlPAN"],
          'copy_code': _0x31b8ed["SSJaP"](String, _0x437d8a["copy"])
        })
      };
    case _0x31b8ed["yfZYb"]:
    case _0x31b8ed["EvwGV"]:
      if (!_0x437d8a["phone"]) return null;
      return {
        'name': _0x31b8ed["EvwGV"],
        'buttonParamsJson': JSON["stringify"]({
          'display_text': _0x437d8a["text"] || _0x31b8ed["NAmvz"],
          'phone_number': _0x31b8ed["UhOjl"](String, _0x437d8a["phone"])
        })
      };
    case _0x31b8ed["heSBU"]:
    case _0x31b8ed["tYWsG"]:
      if (!_0x437d8a["sections"] || !_0x437d8a["sections"]["length"]) return null;
      return {
        'name': _0x31b8ed["tYWsG"],
        'buttonParamsJson': JSON["stringify"]({
          'title': _0x437d8a["title"] || _0x437d8a["text"] || _0x31b8ed["HchoW"],
          'sections': _0x437d8a["sections"]
        })
      };
    default:
      return null;
  }
}
function buildNativeFlow(_0x2d9f71) {
  if (!Array["isArray"](_0x2d9f71) || !_0x2d9f71["length"]) return null;
  const _0x5d6af9 = _0x2d9f71["map"](buildButton)["filter"](Boolean)["slice"](0, MAX_BUTTONS);
  if (!_0x5d6af9["length"]) return null;
  return proto["Message"]["InteractiveMessage"]["NativeFlowMessage"]["create"]({
    'buttons': _0x5d6af9,
    'messageParamsJson': '{}'
  });
}
async function buildHeader(_0xe8fc3b, _0x40e5b8) {
  const _0x5b1353 = {
    'wWjYP': "video/mp4",
    'PLsGn': function (_0xd718b6, _0x13473b, _0x399d1d) {
      return _0xd718b6(_0x13473b, _0x399d1d);
    },
    'FHVip': "[interactiveControl] header media failed:"
  };
  if (!_0x40e5b8) return null;
  const _0x4fd81f = {
      'title': _0x40e5b8["title"] || '',
      'subtitle': _0x40e5b8["subtitle"] || '',
      'hasMediaAttachment': ![]
    },
    _0x3bf5d7 = _0x40e5b8["imageUrl"] || _0x40e5b8["videoUrl"];
  if (!_0x3bf5d7) return proto["Message"]["InteractiveMessage"]["Header"]["create"](_0x4fd81f);
  try {
    const _0x28b30c = _0x40e5b8["imageUrl"] ? {
        'image': {
          'url': _0x40e5b8["imageUrl"]
        }
      } : {
        'video': {
          'url': _0x40e5b8["videoUrl"]
        },
        'mimetype': _0x5b1353["wWjYP"]
      },
      _0x9dd207 = await _0x5b1353["PLsGn"](prepareWAMessageMedia, _0x28b30c, {
        'upload': _0xe8fc3b["waUploadToServer"]
      });
    if (_0x9dd207?.["imageMessage"]) _0x4fd81f["imageMessage"] = _0x9dd207["imageMessage"], _0x4fd81f["hasMediaAttachment"] = !![];else _0x9dd207?.["videoMessage"] && (_0x4fd81f["videoMessage"] = _0x9dd207["videoMessage"], _0x4fd81f["hasMediaAttachment"] = !![]);
  } catch (_0x1764cb) {
    console["warn"](_0x5b1353["FHVip"], _0x1764cb["message"]);
  }
  return proto["Message"]["InteractiveMessage"]["Header"]["create"](_0x4fd81f);
}
async function buildCard(_0x4467e0, _0x35e115) {
  const _0x28649b = {
      'bPMDp': function (_0x1bf454, _0x583ead, _0x537fb5) {
        return _0x1bf454(_0x583ead, _0x537fb5);
      },
      'yLezU': function (_0x131822, _0x2c3f2c) {
        return _0x131822(_0x2c3f2c);
      }
    },
    _0x1396da = await _0x28649b["bPMDp"](buildHeader, _0x4467e0, _0x35e115["header"]),
    _0x2aeb7c = _0x28649b["yLezU"](buildNativeFlow, _0x35e115["buttons"] || []);
  return proto["Message"]["InteractiveMessage"]["create"]({
    ...(_0x1396da ? {
      'header': _0x1396da
    } : {}),
    'body': proto["Message"]["InteractiveMessage"]["Body"]["create"]({
      'text': _0x35e115["text"] || ''
    }),
    'footer': proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
      'text': _0x35e115["footer"] || ''
    }),
    ...(_0x2aeb7c ? {
      'nativeFlowMessage': _0x2aeb7c
    } : {})
  });
}
async function buildInteractiveMessage(_0x103389, _0x3b0421 = {}) {
  const _0x239508 = {
      'ztHPL': function (_0x109c85, _0xcb00f0, _0x4a5eb1) {
        return _0x109c85(_0xcb00f0, _0x4a5eb1);
      },
      'Jmdbv': function (_0x50d567, _0x55c341, _0x182b2c) {
        return _0x50d567(_0x55c341, _0x182b2c);
      },
      'FDWsh': function (_0x4fd216, _0x2b6901) {
        return _0x4fd216(_0x2b6901);
      }
    },
    _0x422655 = proto["Message"]["InteractiveMessage"]["Body"]["create"]({
      'text': _0x3b0421["text"] || ''
    }),
    _0x9ef2f6 = proto["Message"]["InteractiveMessage"]["Footer"]["create"]({
      'text': _0x3b0421["footer"] || ''
    }),
    _0x1c3404 = _0x3b0421["mentions"] ? {
      'mentionedJid': _0x3b0421["mentions"]
    } : undefined;
  if (Array["isArray"](_0x3b0421["carousel"]) && _0x3b0421["carousel"]["length"]) {
    const _0x32f59c = [];
    for (const _0x42f3c0 of _0x3b0421["carousel"]["slice"](0, MAX_CARDS)) {
      _0x32f59c["push"](await _0x239508["ztHPL"](buildCard, _0x103389, _0x42f3c0));
    }
    return proto["Message"]["InteractiveMessage"]["create"]({
      'body': _0x422655,
      'footer': _0x9ef2f6,
      ...(_0x1c3404 ? {
        'contextInfo': _0x1c3404
      } : {}),
      'carouselMessage': proto["Message"]["InteractiveMessage"]["CarouselMessage"]["create"]({
        'cards': _0x32f59c,
        'carouselCardType': _0x3b0421["carouselCardType"] ?? 1,
        'messageVersion': 0x1
      })
    });
  }
  const _0x364d99 = await _0x239508["Jmdbv"](buildHeader, _0x103389, _0x3b0421["header"]),
    _0x2d7802 = _0x239508["FDWsh"](buildNativeFlow, _0x3b0421["buttons"] || []);
  return proto["Message"]["InteractiveMessage"]["create"]({
    ...(_0x364d99 ? {
      'header': _0x364d99
    } : {}),
    'body': _0x422655,
    'footer': _0x9ef2f6,
    ...(_0x1c3404 ? {
      'contextInfo': _0x1c3404
    } : {}),
    ...(_0x2d7802 ? {
      'nativeFlowMessage': _0x2d7802
    } : {})
  });
}
function buildBizNode(_0x42242f = {}) {
  const _0x21085b = {
      'eEcgl': "mixed",
      'YQIkz': "biz",
      'ZeJZE': "interactive",
      'ZQUuv': "native_flow"
    },
    _0x38e501 = _0x42242f["flowName"] || _0x21085b["eEcgl"],
    _0x2dce4a = _0x42242f["flowVersion"] || '9';
  return {
    'tag': _0x21085b["YQIkz"],
    'attrs': {},
    'content': [{
      'tag': _0x21085b["ZeJZE"],
      'attrs': {
        'type': _0x21085b["ZQUuv"],
        'v': '1'
      },
      'content': [{
        'tag': _0x21085b["ZQUuv"],
        'attrs': {
          'v': _0x2dce4a,
          'name': _0x38e501
        }
      }]
    }]
  };
}
async function sendInteractive(_0x508e3d, _0x3681f3 = {}) {
  const _0x43852f = {
      'IEWOn': function (_0x397f73, _0x1822e2) {
        return _0x397f73 || _0x1822e2;
      },
      'IQXyo': "sendInteractive: ctx.sock and ctx.jid are required",
      'ouQxY': function (_0x15f8e8, _0x3df0da, _0x31a864) {
        return _0x15f8e8(_0x3df0da, _0x31a864);
      },
      'ctzmY': function (_0x12a9cd, _0x54f4ce, _0x40c6ca, _0x519bc0) {
        return _0x12a9cd(_0x54f4ce, _0x40c6ca, _0x519bc0);
      },
      'IiZfd': function (_0x6d448, _0x2e6371) {
        return _0x6d448(_0x2e6371);
      }
    },
    {
      sock: _0x4a2e8b,
      jid: _0x122a6c,
      msg: _0x5e5f04
    } = _0x508e3d;
  if (_0x43852f["IEWOn"](!_0x4a2e8b, !_0x122a6c)) throw new Error(_0x43852f["IQXyo"]);
  const _0x4e5f7a = await _0x43852f["ouQxY"](buildInteractiveMessage, _0x4a2e8b, _0x3681f3),
    _0x5e865f = _0x43852f["ctzmY"](generateWAMessageFromContent, _0x122a6c, {
      'interactiveMessage': _0x4e5f7a
    }, {
      'quoted': _0x5e5f04,
      'userJid': _0x4a2e8b["user"]['id']
    });
  return await _0x4a2e8b["relayMessage"](_0x122a6c, _0x5e865f["message"], {
    'messageId': _0x5e865f["key"]['id'],
    'additionalNodes': [_0x43852f["IiZfd"](buildBizNode, _0x3681f3)]
  }), _0x5e865f;
}
async function sendButtons(_0x3af90b, {
  text: _0x4b0b2c,
  footer: _0x292523,
  header: _0x4bde32,
  buttons: _0x57fd59,
  mentions: _0x392208,
  ..._0x61d6e1
} = {}) {
  const _0x24e8f2 = {
    'OvTki': function (_0x33f602, _0x4ae979, _0x5e1ceb) {
      return _0x33f602(_0x4ae979, _0x5e1ceb);
    }
  };
  return _0x24e8f2["OvTki"](sendInteractive, _0x3af90b, {
    'text': _0x4b0b2c,
    'footer': _0x292523,
    'header': _0x4bde32,
    'buttons': _0x57fd59,
    'mentions': _0x392208,
    ..._0x61d6e1
  });
}
async function sendSelect(_0x3c2321, {
  text: _0x500c9b,
  footer: _0x339556,
  header: _0x53f6db,
  title: _0x27cd9c,
  sections: _0x1c8e60,
  mentions: _0x5af430,
  ..._0x3f840d
} = {}) {
  const _0x249b9d = {
    'tKciE': function (_0xedea73, _0x87f70a, _0x29b3f8) {
      return _0xedea73(_0x87f70a, _0x29b3f8);
    },
    'QPLVe': "select"
  };
  return _0x249b9d["tKciE"](sendInteractive, _0x3c2321, {
    'text': _0x500c9b,
    'footer': _0x339556,
    'header': _0x53f6db,
    'mentions': _0x5af430,
    'buttons': [{
      'type': _0x249b9d["QPLVe"],
      'title': _0x27cd9c,
      'sections': _0x1c8e60
    }],
    ..._0x3f840d
  });
}
async function sendCarousel(_0x3cc1b4, {
  text: _0x482251,
  footer: _0x2890cc,
  cards: _0x8677f4,
  carouselCardType: _0x13b26d,
  mentions: _0x497282,
  ..._0x27d032
} = {}) {
  const _0x45f675 = {
    'dTRwv': function (_0x191161, _0x8f2b33, _0x5305ef) {
      return _0x191161(_0x8f2b33, _0x5305ef);
    }
  };
  return _0x45f675["dTRwv"](sendInteractive, _0x3cc1b4, {
    'text': _0x482251,
    'footer': _0x2890cc,
    'carousel': _0x8677f4,
    'carouselCardType': _0x13b26d,
    'mentions': _0x497282,
    ..._0x27d032
  });
}
module["exports"] = {
  'sendInteractive': sendInteractive,
  'sendButtons': sendButtons,
  'sendSelect': sendSelect,
  'sendCarousel': sendCarousel,
  'buildInteractiveMessage': buildInteractiveMessage,
  'buildBizNode': buildBizNode,
  'buildButton': buildButton,
  'buildNativeFlow': buildNativeFlow,
  'MAX_BUTTONS': MAX_BUTTONS,
  'MAX_CARDS': MAX_CARDS
};
