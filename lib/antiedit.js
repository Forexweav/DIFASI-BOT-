const {
    get
  } = require("./configContext"),
  logger = require("./logger"),
  antieditStore = require("./antieditStore"),
  ALERT_GAP_MS = 2000,
  ALERT_QUEUE_MAX = 50,
  _queues = new Map();
function _getQueue(_0x4b0e25) {
  let _0x277a35 = _queues["get"](_0x4b0e25);
  return !_0x277a35 && (_0x277a35 = {
    'items': [],
    'draining': ![]
  }, _queues["set"](_0x4b0e25, _0x277a35)), _0x277a35;
}
async function _drain(_0x563107, _0x57d246) {
  const _0x28f46f = {
      'IJfGN': function (_0x3ae8f3, _0x34a52b) {
        return _0x3ae8f3(_0x34a52b);
      },
      'nGFEe': function (_0x338a63, _0x266d56) {
        return _0x338a63 + _0x266d56;
      },
      'NbPAb': "Anti-edit alert send failed: "
    },
    _0x8ccd3c = _0x28f46f["IJfGN"](_getQueue, _0x57d246);
  if (_0x8ccd3c["draining"]) return;
  _0x8ccd3c["draining"] = !![];
  try {
    while (_0x8ccd3c["items"]["length"]) {
      const _0xa00e25 = _0x8ccd3c["items"]["shift"]();
      try {
        await _0x563107["sendMessage"](_0xa00e25["ownerJid"], {
          'text': _0xa00e25["text"],
          'mentions': _0xa00e25["mentions"]
        }, {
          'quoted': _0xa00e25["quoteRef"]
        });
      } catch (_0x252363) {
        logger["error"](_0x28f46f["nGFEe"](_0x28f46f["NbPAb"], _0x252363["message"]));
      }
      _0x8ccd3c["items"]["length"] && (await new Promise(_0x341a65 => setTimeout(_0x341a65, ALERT_GAP_MS)));
    }
  } finally {
    _0x8ccd3c["draining"] = ![];
  }
}
function enqueueAlert(_0x196e53, _0x5db1fc, _0x3fab76) {
  const _0x450a50 = {
      'zmjfz': function (_0x4c9b42, _0x212ed4) {
        return _0x4c9b42(_0x212ed4);
      },
      'souai': function (_0x4fef84, _0xd6fc9d) {
        return _0x4fef84 >= _0xd6fc9d;
      },
      'aysZQ': function (_0x27ff44, _0x180c28, _0x307e7c) {
        return _0x27ff44(_0x180c28, _0x307e7c);
      }
    },
    _0x1a7260 = _0x450a50["zmjfz"](_getQueue, _0x5db1fc);
  if (_0x450a50["souai"](_0x1a7260["items"]["length"], ALERT_QUEUE_MAX)) _0x1a7260["items"]["shift"]();
  _0x1a7260["items"]["push"](_0x3fab76), _0x450a50["aysZQ"](_drain, _0x196e53, _0x5db1fc)["catch"](() => {});
}
const extractBody = _0x4977db => {
    if (!_0x4977db) return '';
    const _0x20a406 = _0x4977db["message"] || _0x4977db;
    return _0x20a406["conversation"] || _0x20a406["extendedTextMessage"] && _0x20a406["extendedTextMessage"]["text"] || _0x20a406["imageMessage"] && _0x20a406["imageMessage"]["caption"] || _0x20a406["videoMessage"] && _0x20a406["videoMessage"]["caption"] || _0x20a406["documentMessage"] && _0x20a406["documentMessage"]["caption"] || '';
  },
  mentionFor = _0x4c97da => {
    const _0x15ab34 = {
      'KIcjX': function (_0x59d0c8, _0x2a646a) {
        return _0x59d0c8(_0x2a646a);
      },
      'UVHyt': "@lid",
      'XHrYT': "@s.whatsapp.net"
    };
    if (!_0x4c97da) return {
      'tag': '',
      'jid': null
    };
    const _0x2f6c83 = _0x15ab34["KIcjX"](String, _0x4c97da)["replace"](/:[0-9]+@/, '@'),
      _0x4b265a = _0x2f6c83["split"]('@')[0]["split"](':')[0]["replace"](/[^0-9]/g, '');
    if (!_0x4b265a) return {
      'tag': '',
      'jid': null
    };
    if (_0x2f6c83["endsWith"](_0x15ab34["UVHyt"])) return {
      'tag': '@' + _0x4b265a,
      'jid': _0x4b265a + "@lid"
    };
    if (_0x2f6c83["endsWith"](_0x15ab34["XHrYT"])) return {
      'tag': '@' + _0x4b265a,
      'jid': _0x4b265a + "@s.whatsapp.net"
    };
    return {
      'tag': '@' + _0x4b265a,
      'jid': _0x2f6c83
    };
  },
  handleEdit = async (_0x31148f, _0x357395, _0x29a221, _0x408269) => {
    const _0xd41fb = {
      'IOQpj': function (_0xfc0c1c) {
        return _0xfc0c1c();
      },
      'GBVlf': function (_0x128fbc, _0x691b5d) {
        return _0x128fbc != _0x691b5d;
      },
      'WlRvc': function (_0xd9aeeb, _0x2d4fc7) {
        return _0xd9aeeb === _0x2d4fc7;
      },
      'fqFki': function (_0x55923b, _0x4acceb) {
        return _0x55923b(_0x4acceb);
      },
      'snCzj': "MESSAGE_EDIT",
      'dRQcq': function (_0x4c8766, _0x53edcf) {
        return _0x4c8766 + _0x53edcf;
      },
      'wHCmb': "Antiedit cache read failed: ",
      'ZRKBS': "Antiedit audit log failed: ",
      'sAskb': "@s.whatsapp.net",
      'PPfQi': function (_0x2548cf, _0x5316f7) {
        return _0x2548cf(_0x5316f7);
      },
      'GrYKG': function (_0x10dfbb, _0x4e6349, _0x27e7bd) {
        return _0x10dfbb(_0x4e6349, _0x27e7bd);
      },
      'AabCu': "\uD83D\uDD12 _Encrypted_",
      'cmvay': function (_0x26df51, _0x20508a) {
        return _0x26df51 + _0x20508a;
      },
      'tRret': function (_0x25258c, _0x132488) {
        return _0x25258c + _0x132488;
      },
      'mRFRk': "\u270F\uFE0F *MESSAGE EDITED*\n",
      'iwMTf': "unknown",
      'lfhkQ': "\uD83D\uDD75\uFE0F\u200D\u2640\uFE0F *Original:*\n",
      'lJLAf': "\uD83D\uDC68\u200D\uD83D\uDCBB *Edited to:*\n",
      'PGZQv': function (_0x21256e, _0x78f646, _0x1532d6, _0x45b3e4) {
        return _0x21256e(_0x78f646, _0x1532d6, _0x45b3e4);
      },
      'jUSrT': function (_0x48dd35, _0x4d1de3) {
        return _0x48dd35 + _0x4d1de3;
      },
      'kMJkW': "Anti-edit alert failed: "
    };
    if (_0x357395["key"] && _0x357395["key"]["fromMe"]) return;
    const _0x1cd853 = _0xd41fb["IOQpj"](get),
      _0x202453 = _0x1cd853["config"] || {},
      _0x2aabfe = _0xd41fb["GBVlf"](_0x202453["antiedit"], null) ? _0x202453["antiedit"] : _0x1cd853["defaults"]?.["antiedit"] ?? ![];
    if (!_0x2aabfe) return;
    const _0x326000 = _0x1cd853["baseDir"] || __dirname,
      _0x3632d8 = _0x357395["message"] && _0x357395["message"]["protocolMessage"],
      _0x449ef7 = _0x357395["message"] && _0x357395["message"]["secretEncryptedMessage"];
    let _0x90c120 = null,
      _0x4ea5aa = '',
      _0x12ab39 = _0x357395["key"]["remoteJid"],
      _0x274e73 = ![];
    if (_0x3632d8 && _0xd41fb["WlRvc"](_0x3632d8["type"], 14)) {
      _0x90c120 = _0x3632d8["key"] && _0x3632d8["key"]['id'];
      if (!_0x90c120 || !_0x3632d8["editedMessage"]) return;
      _0x4ea5aa = _0xd41fb["fqFki"](extractBody, _0x3632d8["editedMessage"])["trim"]();
      if (!_0x4ea5aa) return;
    } else {
      if (_0x449ef7 && _0xd41fb["WlRvc"](_0x449ef7["secretEncType"], _0xd41fb["snCzj"])) {
        const _0x244d28 = _0x449ef7["targetMessageKey"] || {};
        _0x90c120 = _0x244d28['id'];
        if (!_0x90c120) return;
        _0x274e73 = !![];
        if (_0x244d28["remoteJid"]) _0x12ab39 = _0x244d28["remoteJid"];
      } else return;
    }
    if (!_0x12ab39) return;
    let _0x40b2c5 = null;
    try {
      _0x40b2c5 = await antieditStore["get"](_0x90c120);
    } catch (_0x58f2e6) {
      logger["error"](_0xd41fb["dRQcq"](_0xd41fb["wHCmb"], _0x58f2e6["message"]));
      return;
    }
    if (!_0x40b2c5 || !_0x40b2c5["body"]) return;
    if (!_0x274e73) {
      if (_0xd41fb["WlRvc"](_0x40b2c5["body"], _0x4ea5aa)) return;
      try {
        await antieditStore["logEdit"]({
          'id': _0x90c120,
          'remote_jid': _0x12ab39,
          'sender': _0x40b2c5["sender"],
          'original_body': _0x40b2c5["body"],
          'new_body': _0x4ea5aa,
          'original_timestamp': _0x40b2c5["timestamp"],
          'edit_timestamp': Date["now"]()
        });
      } catch (_0x22d252) {
        logger["error"](_0xd41fb["dRQcq"](_0xd41fb["ZRKBS"], _0x22d252["message"]));
      }
    }
    try {
      const _0x4a952f = _0x202453["ownerNumber"] || _0x1cd853["defaults"]?.["ownerNumber"];
      if (!_0x4a952f) return;
      const _0x1187d9 = _0xd41fb["dRQcq"](_0x4a952f, _0xd41fb["sAskb"]);
      let _0x47912d = 'DM';
      if (_0xd41fb["PPfQi"](_0x408269, _0x12ab39)) try {
        _0x47912d = await _0xd41fb["GrYKG"](_0x29a221, _0x31148f, _0x12ab39);
      } catch (_0x36f6f5) {}
      const _0x1a6602 = _0xd41fb["PPfQi"](mentionFor, _0x40b2c5["sender"]),
        _0x11a362 = _0x274e73 ? _0xd41fb["AabCu"] : _0x4ea5aa,
        _0xbb29e9 = _0xd41fb["dRQcq"](_0xd41fb["cmvay"](_0xd41fb["cmvay"](_0xd41fb["dRQcq"](_0xd41fb["tRret"](_0xd41fb["dRQcq"](_0xd41fb["mRFRk"], "\uD83D\uDC64 *Sender:* " + (_0x1a6602["tag"] || _0xd41fb["iwMTf"]) + '\x0a'), "\uD83D\uDCAC *Chat:* DM\n\n"), _0xd41fb["lfhkQ"]), _0x40b2c5["body"] + '\x0a\x0a'), _0xd41fb["lJLAf"]), '' + _0x11a362),
        _0x57db10 = {
          'key': {
            'remoteJid': _0x12ab39,
            'id': _0x90c120,
            'fromMe': ![],
            'participant': _0x40b2c5["sender"] || undefined
          },
          'message': {
            'conversation': _0x40b2c5["body"] || ''
          }
        };
      _0xd41fb["PGZQv"](enqueueAlert, _0x31148f, _0x326000, {
        'ownerJid': _0x1187d9,
        'text': _0xbb29e9,
        'mentions': _0x1a6602["jid"] ? [_0x1a6602["jid"]] : [],
        'quoteRef': _0x57db10
      });
    } catch (_0x37d33a) {
      logger["error"](_0xd41fb["jUSrT"](_0xd41fb["kMJkW"], _0x37d33a["message"]));
    }
    if (!_0x274e73) try {
      await antieditStore["store"]({
        'id': _0x90c120,
        'remote_jid': _0x12ab39,
        'sender': _0x40b2c5["sender"],
        'push_name': _0x40b2c5["push_name"],
        'body': _0x4ea5aa,
        'secret': _0x40b2c5["secret"],
        'timestamp': _0x40b2c5["timestamp"]
      });
    } catch (_0xbcb615) {}
  };
module["exports"] = {
  'handleEdit': handleEdit
};
