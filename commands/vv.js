'use strict';

const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    jidToNum
  } = require("../lib/utils"),
  {
    getViewOnce
  } = require("../lib/messageStore"),
  config = require("../config"),
  defaults = require("../defaults"),
  fs = require('fs'),
  botName = config["botName"] || defaults["botName"] || "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
  MAX_MEDIA_BYTES = 52428800;
function getContextInfo(_0xf405ee) {
  const _0x34afd2 = {
    'cQQVb': function (_0x226583, _0x51c364) {
      return _0x226583 < _0x51c364;
    }
  };
  let _0x416f3f = _0xf405ee?.["message"] || _0xf405ee;
  for (let _0x41ed5d = 0; _0x34afd2["cQQVb"](_0x41ed5d, 8) && _0x416f3f; _0x41ed5d++) {
    for (const _0x53829a of Object["values"](_0x416f3f)) {
      if (_0x53829a?.["contextInfo"]) return _0x53829a["contextInfo"];
    }
    _0x416f3f = _0x416f3f["ephemeralMessage"]?.["message"] || _0x416f3f["viewOnceMessage"]?.["message"] || _0x416f3f["viewOnceMessageV2"]?.["message"] || _0x416f3f["viewOnceMessageV2Extension"]?.["message"] || null;
  }
  return null;
}
function inspectQuotedMessage(_0x42ff2a) {
  const _0x52088a = {
    'JsbAK': function (_0x3a4ccc, _0x568e8b) {
      return _0x3a4ccc < _0x568e8b;
    },
    'VLLkA': "image",
    'mYNhi': "video",
    'ynHIM': "audio",
    'MfdRH': function (_0x39d0e3, _0x52bd90) {
      return _0x39d0e3 === _0x52bd90;
    }
  };
  let _0x3a81c9 = _0x42ff2a,
    _0x13ab23 = ![];
  for (let _0x4d49c6 = 0; _0x52088a["JsbAK"](_0x4d49c6, 10) && _0x3a81c9; _0x4d49c6++) {
    (_0x3a81c9["viewOnceMessage"] || _0x3a81c9["viewOnceMessageV2"] || _0x3a81c9["viewOnceMessageV2Extension"]) && (_0x13ab23 = !![]);
    if (_0x3a81c9["viewOnceMessage"]?.["message"]) {
      _0x3a81c9 = _0x3a81c9["viewOnceMessage"]["message"];
      continue;
    }
    if (_0x3a81c9["viewOnceMessageV2"]?.["message"]) {
      _0x3a81c9 = _0x3a81c9["viewOnceMessageV2"]["message"];
      continue;
    }
    if (_0x3a81c9["viewOnceMessageV2Extension"]?.["message"]) {
      _0x3a81c9 = _0x3a81c9["viewOnceMessageV2Extension"]["message"];
      continue;
    }
    if (_0x3a81c9["ephemeralMessage"]?.["message"]) {
      _0x3a81c9 = _0x3a81c9["ephemeralMessage"]["message"];
      continue;
    }
    break;
  }
  let _0x2b5a2d = null,
    _0x73927c = null;
  if (_0x3a81c9?.["imageMessage"]) _0x2b5a2d = _0x52088a["VLLkA"], _0x73927c = _0x3a81c9["imageMessage"];else {
    if (_0x3a81c9?.["videoMessage"]) _0x2b5a2d = _0x52088a["mYNhi"], _0x73927c = _0x3a81c9["videoMessage"];else _0x3a81c9?.["audioMessage"] && (_0x2b5a2d = _0x52088a["ynHIM"], _0x73927c = _0x3a81c9["audioMessage"]);
  }
  if (_0x52088a["MfdRH"](_0x73927c?.["viewOnce"], !![])) _0x13ab23 = !![];
  return {
    'isViewOnce': _0x13ab23,
    'type': _0x2b5a2d,
    'media': _0x73927c,
    'caption': _0x73927c?.["caption"] || ''
  };
}
async function downloadMedia(_0x3cc808, _0x460ff7) {
  const _0x4bdd5d = {
      'oeePh': function (_0x49457b, _0x2d0cdb, _0x5c0634) {
        return _0x49457b(_0x2d0cdb, _0x5c0634);
      },
      'ErFuH': function (_0x4b539c, _0x39be83) {
        return _0x4b539c > _0x39be83;
      },
      'Pwnof': "MEDIA_TOO_LARGE"
    },
    _0x192576 = await _0x4bdd5d["oeePh"](downloadContentFromMessage, _0x3cc808, _0x460ff7),
    _0x567cf7 = [];
  let _0x50ff31 = 0;
  for await (const _0x68a2d8 of _0x192576) {
    _0x50ff31 += _0x68a2d8["length"];
    if (_0x4bdd5d["ErFuH"](_0x50ff31, MAX_MEDIA_BYTES)) throw new Error(_0x4bdd5d["Pwnof"]);
    _0x567cf7["push"](_0x68a2d8);
  }
  return Buffer["concat"](_0x567cf7);
}
module["exports"] = async _0x17076c => {
  const _0x431e73 = {
      'kKoJO': function (_0x3f37bc, _0x3d33a3) {
        return _0x3f37bc(_0x3d33a3);
      },
      'PcbVz': function (_0x5ea1e5, _0x5ee326) {
        return _0x5ea1e5 + _0x5ee326;
      },
      'zZZUV': "@s.whatsapp.net",
      'mChrl': function (_0x40982b, _0x5f4b25) {
        return _0x40982b(_0x5f4b25);
      },
      'zSuQF': "\u274C Only owner/sudo can use this command!",
      'hhVxg': function (_0x706565, _0x3be28a) {
        return _0x706565(_0x3be28a);
      },
      'akOHf': function (_0x5ec416, _0x1600ac) {
        return _0x5ec416(_0x1600ac);
      },
      'mpQnn': "1|4|2|3|0|5",
      'VQMqO': function (_0xbb303b, _0x2fd138) {
        return _0xbb303b === _0x2fd138;
      },
      'fwHBZ': function (_0x2f940d, _0x256bc1) {
        return _0x2f940d === _0x256bc1;
      },
      'uWycO': "\u2705 VV: Found media on disk!",
      'suBFj': "\u26A0\uFE0F VV: DB read failed, falling back to WhatsApp download:",
      'SrsDA': function (_0xbe73e9, _0x1f6513) {
        return _0xbe73e9(_0x1f6513);
      },
      'FlWPK': "\u274C The replied message is not a supported view-once message (or was not cached)!",
      'lcRpd': function (_0x7932b4, _0x5c3ed3, _0x45dad5) {
        return _0x7932b4(_0x5c3ed3, _0x45dad5);
      },
      'XbFdo': function (_0x1c1c70, _0x398d23) {
        return _0x1c1c70 === _0x398d23;
      },
      'NSbHV': "MEDIA_TOO_LARGE",
      'oMnjT': "\u274C Media exceeds the 50 MB limit.",
      'nRNad': function (_0x392bdb, _0x7af4fa) {
        return _0x392bdb + _0x7af4fa;
      },
      'IhUaJ': "\u274C Failed to reveal: ",
      'GWbnJ': function (_0x19b7ed, _0x31cee) {
        return _0x19b7ed(_0x31cee);
      },
      'afmsD': function (_0x1cbdb5, _0x4cc15e) {
        return _0x1cbdb5(_0x4cc15e);
      },
      'vFQnM': function (_0x4ef44c, _0x3063a9) {
        return _0x4ef44c + _0x3063a9;
      },
      'vCGdR': "Unknown",
      'yQWhv': function (_0x1da883, _0xdae645) {
        return _0x1da883 === _0xdae645;
      },
      'hsDsw': "image",
      'Qruik': "image/jpeg",
      'QGLni': function (_0x22e596, _0x8c4086) {
        return _0x22e596 === _0x8c4086;
      },
      'iQpAw': "video",
      'kpDsl': "video/mp4",
      'FdkUK': "audio/ogg; codecs=opus",
      'NTdhA': function (_0xef0398, _0x11d47a) {
        return _0xef0398 === _0x11d47a;
      },
      'BOGjW': function (_0x357f41, _0xe75237) {
        return _0x357f41 === _0xe75237;
      },
      'LswyL': "audio",
      'YtsKO': function (_0x5ecffc, _0x277fe5) {
        return _0x5ecffc(_0x277fe5);
      },
      'vAkpg': "\u274C Failed to send: "
    },
    {
      sock: _0x4d9f6e,
      msg: _0xa1d66c,
      jid: _0x47e18d,
      sender: _0x2524b9,
      reply: _0x34247c,
      command: _0x50416e,
      isSudo: _0xf071ca,
      quoted: _0x2c005e
    } = _0x17076c,
    _0x375a53 = _0x50416e["includes"]('2'),
    _0x42c49a = _0x431e73["PcbVz"](config["ownerNumber"] || defaults["ownerNumber"], _0x431e73["zZZUV"]),
    _0x28630b = _0x375a53 ? _0x42c49a : _0x47e18d,
    _0x10a37f = async _0x1e40fa => {
      _0x375a53 ? await _0x4d9f6e["sendMessage"](_0x42c49a, {
        'text': _0x1e40fa
      })["catch"](() => {}) : await _0x431e73["kKoJO"](_0x34247c, _0x1e40fa);
    };
  if (!_0xf071ca) {
    if (!_0x375a53) return _0x431e73["mChrl"](_0x34247c, _0x431e73["zSuQF"]);
    return;
  }
  const _0x285107 = _0x431e73["hhVxg"](getContextInfo, _0xa1d66c),
    _0x56bdd8 = _0x2c005e?.["message"] || _0x285107?.["quotedMessage"];
  if (!_0x56bdd8) return _0x431e73["akOHf"](_0x10a37f, "\u274C Reply to a view-once message!\n_Usage: " + _0x50416e + " (reply to view-once)_");
  const _0xc217c9 = _0x2c005e?.["stanzaId"] || _0x285107?.["stanzaId"];
  let _0x52b1cf = null,
    _0x1d4139 = null,
    _0x45ef0b = '',
    _0x5dffcd = null,
    _0x5db69f = ![];
  if (_0xc217c9) try {
    const _0x4a1be7 = _0x431e73["akOHf"](getViewOnce, _0xc217c9);
    if (_0x4a1be7 && _0x4a1be7["media_path"] && fs["existsSync"](_0x4a1be7["media_path"])) {
      const _0x55d2e4 = _0x431e73["mpQnn"]["split"]('|');
      let _0x20ab26 = 0;
      while (!![]) {
        switch (_0x55d2e4[_0x20ab26++]) {
          case '0':
            _0x5db69f = _0x431e73["VQMqO"](_0x4a1be7["ptt"], 1) || _0x431e73["fwHBZ"](_0x4a1be7["ptt"], !![]);
            continue;
          case '1':
            _0x52b1cf = fs["readFileSync"](_0x4a1be7["media_path"]);
            continue;
          case '2':
            _0x45ef0b = _0x4a1be7["caption"] || '';
            continue;
          case '3':
            _0x5dffcd = _0x4a1be7["mimetype"];
            continue;
          case '4':
            _0x1d4139 = _0x4a1be7["media_type"];
            continue;
          case '5':
            console["log"](_0x431e73["uWycO"]);
            continue;
        }
        break;
      }
    }
  } catch (_0x225bf0) {
    console["error"](_0x431e73["suBFj"], _0x225bf0["message"]);
  }
  if (!_0x52b1cf) {
    const _0x4d67c7 = _0x431e73["hhVxg"](inspectQuotedMessage, _0x56bdd8);
    if (!_0x4d67c7["isViewOnce"] || !_0x4d67c7["type"] || !_0x4d67c7["media"]) return _0x431e73["SrsDA"](_0x10a37f, _0x431e73["FlWPK"]);
    _0x1d4139 = _0x4d67c7["type"], _0x45ef0b = _0x4d67c7["caption"], _0x5dffcd = _0x4d67c7["media"]["mimetype"], _0x5db69f = _0x431e73["fwHBZ"](_0x4d67c7["media"]["ptt"], !![]);
    try {
      _0x52b1cf = await _0x431e73["lcRpd"](downloadMedia, _0x4d67c7["media"], _0x1d4139);
    } catch (_0x58f321) {
      const _0x5ededa = _0x431e73["XbFdo"](_0x58f321["message"], _0x431e73["NSbHV"]) ? _0x431e73["oMnjT"] : _0x431e73["nRNad"](_0x431e73["IhUaJ"], _0x58f321["message"]);
      return _0x431e73["GWbnJ"](_0x10a37f, _0x5ededa);
    }
  }
  try {
    if (_0x375a53) {
      const _0x24f5c6 = _0x431e73["afmsD"](jidToNum, _0x2524b9 || _0x285107?.["participant"] || ''),
        _0x4a23fb = _0x2524b9 || _0x285107?.["participant"];
      await _0x4d9f6e["sendMessage"](_0x42c49a, {
        'text': "\uD83D\uDC41\uFE0F *VIEW ONCE CAPTURED*\n\uD83D\uDC64 *From:* " + (_0x24f5c6 ? _0x431e73["vFQnM"]('@', _0x24f5c6) : _0x431e73["vCGdR"]) + "\n\uD83D\uDCAC *Chat:* " + _0x47e18d,
        'mentions': _0x4a23fb ? [_0x4a23fb] : []
      });
    }
    const _0x229f64 = {
      [_0x1d4139]: _0x52b1cf,
      'mimetype': _0x5dffcd || (_0x431e73["yQWhv"](_0x1d4139, _0x431e73["hsDsw"]) ? _0x431e73["Qruik"] : _0x431e73["QGLni"](_0x1d4139, _0x431e73["iQpAw"]) ? _0x431e73["kpDsl"] : _0x431e73["FdkUK"])
    };
    if (_0x431e73["VQMqO"](_0x1d4139, _0x431e73["hsDsw"]) || _0x431e73["NTdhA"](_0x1d4139, _0x431e73["iQpAw"])) _0x229f64["caption"] = _0x45ef0b || (_0x375a53 ? '' : "Powered by " + botName + " \uD83D\uDD25");else _0x431e73["BOGjW"](_0x1d4139, _0x431e73["LswyL"]) && (_0x229f64["ptt"] = _0x5db69f);
    await _0x4d9f6e["sendMessage"](_0x28630b, _0x229f64, {
      'quoted': _0x375a53 ? undefined : _0xa1d66c,
      'mediaUploadTimeoutMs': 0x1d4c0
    });
  } catch (_0x3b677e) {
    await _0x431e73["YtsKO"](_0x10a37f, _0x431e73["PcbVz"](_0x431e73["vAkpg"], _0x3b677e["message"]));
  }
};
