const fs = require('fs'),
  path = require("path"),
  pino = require("pino"),
  {
    generateWAMessage
  } = require("@whiskeysockets/baileys");
async function sendStickerAnnotation(_0x37954e, _0x1a9e74, _0x50f196, _0xf85b2a) {
  const _0x4ca7a4 = {
    'UlgtJ': function (_0x30ace6, _0xe8954d) {
      return _0x30ace6 < _0xe8954d;
    },
    'vqfdM': "Invalid sticker buffer",
    'VOAeg': "Missing parent message key",
    'IgCwa': function (_0x38df85, _0x18f153, _0x58bdb2, _0x384c05) {
      return _0x38df85(_0x18f153, _0x58bdb2, _0x384c05);
    },
    'seLWM': function (_0x2af727, _0x33a230) {
      return _0x2af727(_0x33a230);
    },
    'TdzKJ': "silent"
  };
  if (!_0x50f196?.["length"] || _0x4ca7a4["UlgtJ"](_0x50f196["length"], 50)) throw new Error(_0x4ca7a4["vqfdM"]);
  if (!_0xf85b2a?.['id']) throw new Error(_0x4ca7a4["VOAeg"]);
  const _0x7451b8 = await _0x4ca7a4["IgCwa"](generateWAMessage, _0x1a9e74, {
    'sticker': _0x50f196
  }, {
    'logger': _0x4ca7a4["seLWM"](pino, {
      'level': _0x4ca7a4["TdzKJ"]
    }),
    'upload': _0x37954e["waUploadToServer"],
    'getMessage': async () => undefined
  });
  return _0x7451b8["message"]["messageContextInfo"] = _0x7451b8["message"]["messageContextInfo"] || {}, _0x7451b8["message"]["messageContextInfo"]["messageAssociation"] = {
    'associationType': 0xb,
    'parentMessageKey': {
      'remoteJid': _0xf85b2a["remoteJid"] || _0x1a9e74,
      'fromMe': !!_0xf85b2a["fromMe"],
      'id': _0xf85b2a['id'],
      ...(_0xf85b2a["participant"] ? {
        'participant': _0xf85b2a["participant"]
      } : {})
    }
  }, await _0x37954e["relayMessage"](_0x1a9e74, _0x7451b8["message"], {
    'messageId': _0x7451b8["key"]['id']
  }), _0x7451b8;
}
module["exports"] = async _0x313365 => {
  const _0x529cd2 = {
      'tuSMO': function (_0x2388c7, _0x3eb3ce) {
        return _0x2388c7 && _0x3eb3ce;
      },
      'FLKOi': function (_0x2dd471, _0x301112) {
        return _0x2dd471 === _0x301112;
      },
      'kKNEn': function (_0x2e8a9a, _0x50f603, _0x492136) {
        return _0x2e8a9a(_0x50f603, _0x492136);
      },
      'tHCGA': function (_0x49f6c7, _0x39bcf4) {
        return _0x49f6c7(_0x39bcf4);
      },
      'YbkbB': function (_0x588aaf, _0x2767b6) {
        return _0x588aaf < _0x2767b6;
      },
      'odnTD': function (_0x4542c7, _0x2d922e) {
        return _0x4542c7 > _0x2d922e;
      },
      'bDyhu': "assets",
      'oUhIZ': "stickers",
      'IMfcZ': "[React Command] Directory read error:",
      'flCEF': function (_0x3be1c4, _0x450317) {
        return _0x3be1c4(_0x450317);
      },
      'yHEbC': "\u274C No `.webp` stickers found in `assets/stickers`.",
      'xVEaF': function (_0x79df09, _0x12c57c) {
        return _0x79df09 < _0x12c57c;
      },
      'dNXZT': function (_0x282ac4, _0x363cce) {
        return _0x282ac4 * _0x363cce;
      },
      'cRUOc': function (_0x54c027, _0x36fa92, _0x5da566, _0x2d34c4, _0x454f2a) {
        return _0x54c027(_0x36fa92, _0x5da566, _0x2d34c4, _0x454f2a);
      },
      'znxhs': function (_0x26c7c7, _0x373eb2) {
        return _0x26c7c7 - _0x373eb2;
      },
      'PqYXx': "[React Command]",
      'ngqcF': function (_0x4a2cba, _0xc70988) {
        return _0x4a2cba(_0xc70988);
      }
    },
    {
      sock: _0xb9ef72,
      msg: _0x4ae5a3,
      jid: _0x4d0c5d,
      args: _0x3e9612,
      quoted: _0x1dfafd,
      reply: _0x1477e4,
      react: _0x10a954
    } = _0x313365;
  let _0x233ef6 = _0x4ae5a3["key"];
  if (_0x1dfafd && _0x1dfafd["stanzaId"]) {
    _0x233ef6 = {
      'remoteJid': _0x4d0c5d,
      'fromMe': ![],
      'id': _0x1dfafd["stanzaId"],
      'participant': _0x1dfafd["sender"]
    };
    const _0x387fde = _0xb9ef72["user"]?.['id']?.["split"](':')[0]["split"]('@')[0],
      _0x5576ba = _0x1dfafd["sender"]?.["split"]('@')[0]["split"](':')[0];
    _0x529cd2["tuSMO"](_0x387fde, _0x5576ba) && _0x529cd2["FLKOi"](_0x387fde, _0x5576ba) && (_0x233ef6["fromMe"] = !![]);
  }
  let _0x516fa8 = _0x529cd2["kKNEn"](parseInt, _0x3e9612[0], 10);
  if (_0x529cd2["tHCGA"](isNaN, _0x516fa8) || _0x529cd2["YbkbB"](_0x516fa8, 1)) _0x516fa8 = 1;
  if (_0x529cd2["odnTD"](_0x516fa8, 15)) _0x516fa8 = 15;
  const _0x44c242 = path["join"](__dirname, '..', _0x529cd2["bDyhu"], _0x529cd2["oUhIZ"]);
  let _0x5a5242 = [];
  try {
    fs["existsSync"](_0x44c242) && (_0x5a5242 = fs["readdirSync"](_0x44c242)["filter"](_0x8bd3f0 => _0x8bd3f0["endsWith"](".webp")));
  } catch (_0x12f753) {
    console["error"](_0x529cd2["IMfcZ"], _0x12f753);
  }
  if (_0x529cd2["FLKOi"](_0x5a5242["length"], 0)) return _0x529cd2["flCEF"](_0x1477e4, _0x529cd2["yHEbC"]);
  try {
    await _0x529cd2["flCEF"](_0x10a954, '⏳');
    for (let _0xea23e1 = 0; _0x529cd2["xVEaF"](_0xea23e1, _0x516fa8); _0xea23e1++) {
      const _0x1717ce = _0x5a5242[Math["floor"](_0x529cd2["dNXZT"](Math["random"](), _0x5a5242["length"]))],
        _0x2190cc = path["join"](_0x44c242, _0x1717ce),
        _0x20043d = fs["readFileSync"](_0x2190cc);
      await _0x529cd2["cRUOc"](sendStickerAnnotation, _0xb9ef72, _0x4d0c5d, _0x20043d, _0x233ef6), _0x529cd2["YbkbB"](_0xea23e1, _0x529cd2["znxhs"](_0x516fa8, 1)) && (await new Promise(_0x10b74e => setTimeout(_0x10b74e, 400)));
    }
    await _0x529cd2["flCEF"](_0x10a954, '✅');
  } catch (_0x208765) {
    console["error"](_0x529cd2["PqYXx"], _0x208765), await _0x529cd2["tHCGA"](_0x10a954, '❌'), _0x529cd2["ngqcF"](_0x1477e4, "\u274C Failed to send sticker reaction: " + _0x208765["message"]);
  }
};
