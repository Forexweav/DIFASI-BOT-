'use strict';

const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
function mediaSourceFor(_0xd406ab) {
  const {
    msg: _0x4097da,
    jid: _0x24654d,
    quoted: _0x1c3202,
    target: _0x5ea68b
  } = _0xd406ab;
  if (!_0x1c3202?.["message"]) return null;
  if (_0x1c3202["synthetic"]) return {
    'key': _0x4097da["key"],
    'message': _0x4097da["message"]
  };
  return {
    'key': {
      'remoteJid': _0x1c3202["sender"] || _0x5ea68b || _0x24654d,
      'id': _0x1c3202["stanzaId"],
      'fromMe': ![]
    },
    'message': _0x1c3202["message"]
  };
}
function displayPrefix(_0x2594fa) {
  const _0x22c714 = {
    'kVXnf': function (_0x553a7b, _0x2866f2) {
      return _0x553a7b === _0x2866f2;
    },
    'dWZij': "none",
    'whcdj': function (_0x57b6b2, _0x7fe69d) {
      return _0x57b6b2 == _0x7fe69d;
    }
  };
  return _0x22c714["kVXnf"](_0x2594fa, _0x22c714["dWZij"]) || _0x22c714["kVXnf"](_0x2594fa, '') || _0x22c714["whcdj"](_0x2594fa, null) ? '' : _0x2594fa;
}
async function sendViewOnceTag(_0xd9153e, _0x4ae9b8) {
  const _0x238f1d = {
      'RHPSD': function (_0x167c99, _0x4fbe9c) {
        return _0x167c99(_0x4fbe9c);
      },
      'oeJob': function (_0x34d077, _0x5976d9) {
        return _0x34d077(_0x5976d9);
      },
      'vWFyU': function (_0x352e4b, _0x30d44b) {
        return _0x352e4b + _0x30d44b;
      },
      'UPCMd': function (_0x13a86e, _0x514a61) {
        return _0x13a86e + _0x514a61;
      },
      'khraQ': function (_0x357f45, _0x4d8ef6) {
        return _0x357f45 + _0x4d8ef6;
      },
      'xJAID': "\u274C *DM usage requires a group JID.*\n\n",
      'FJmHD': "voadmin",
      'eOEgI': "vomem",
      'yfpqf': "@g.us",
      'EOtRJ': "\u274C Invalid group JID.",
      'Geeoe': "\u274C Only sudo/owner can use this command!",
      'ijFVv': function (_0x1fc0a3, _0x4826b) {
        return _0x1fc0a3(_0x4826b);
      },
      'cIbvK': function (_0x12f68f, _0x453ba4) {
        return _0x12f68f + _0x453ba4;
      },
      'ICdfs': function (_0x366570, _0x141958) {
        return _0x366570 + _0x141958;
      },
      'UighY': "\u274C *Reply to an image or video, or attach one with this command as caption.*\n\n",
      'CsrOU': "_Attach image/video directly with the command as caption, or reply to one._",
      'uKLzP': function (_0x33c3a3, _0x3eb847) {
        return _0x33c3a3 !== _0x3eb847;
      },
      'hZVuC': "imageMessage",
      'ggsYL': "videoMessage",
      'BXHNE': function (_0x4dde44, _0x1efd59) {
        return _0x4dde44(_0x1efd59);
      },
      'kArud': "\u274C Only image or video can be sent as view-once.",
      'fqpub': function (_0xfbc71b, _0x1b466c) {
        return _0xfbc71b(_0x1b466c);
      },
      'paUce': function (_0x3d6176, _0x4d26cc) {
        return _0x3d6176 + _0x4d26cc;
      },
      'JwstT': "\u274C Failed to fetch group metadata: ",
      'Yqgqy': function (_0x502054, _0x2af34b) {
        return _0x502054 === _0x2af34b;
      },
      'UnhsT': "all",
      'qPyxL': function (_0x2448bd, _0xeb0b1) {
        return _0x2448bd === _0xeb0b1;
      },
      'TIXkn': "admins",
      'JjgSC': "members",
      'KCHXT': "\u274C No target members found.",
      'pkyjO': function (_0x5d6880, _0x1a7b35) {
        return _0x5d6880(_0x1a7b35);
      },
      'oHGLu': function (_0x24bc3c, _0x12cd74) {
        return _0x24bc3c(_0x12cd74);
      },
      'unKDv': "\u274C Could not find media to send.",
      'uaUNN': function (_0x5b7447, _0x44c59e, _0x1ef31f, _0x2db30f, _0x2b766c) {
        return _0x5b7447(_0x44c59e, _0x1ef31f, _0x2db30f, _0x2b766c);
      },
      'lnqOC': "buffer",
      'PIdtp': function (_0x52a873, _0x35bd40) {
        return _0x52a873(_0x35bd40);
      },
      'RjsRN': "\u274C Failed to download media: ",
      'rAlrU': function (_0x1f5f3c, _0x53d2bf) {
        return _0x1f5f3c === _0x53d2bf;
      },
      'KmvGQ': "\u274C Downloaded media buffer is empty.",
      'tdZbq': function (_0xf51d17, _0x387c87) {
        return _0xf51d17 || _0x387c87;
      },
      'skUJb': function (_0x4ab918, _0x33dbc6) {
        return _0x4ab918 === _0x33dbc6;
      },
      'coypT': "image/jpeg",
      'FNijp': "video/mp4",
      'ZuhUB': "\u274C Failed to send view-once: ",
      'SEJMV': function (_0x321ade, _0x440a85, _0x1cea92) {
        return _0x321ade(_0x440a85, _0x1cea92);
      },
      'qwCSt': function (_0x32a9c7, _0x4cc2fa) {
        return _0x32a9c7(_0x4cc2fa);
      }
    },
    {
      sock: _0x2a10f4,
      msg: _0x3886bc,
      jid: _0x1c4645,
      fromGroup: _0x1fff0d,
      isSudo: _0x318389,
      args: _0x12c1a1,
      quoted: _0x20a498,
      reply: _0x617429,
      react: _0x5000e5,
      prefix: _0x8aead8,
      command: _0x3dc3fd
    } = _0xd9153e,
    _0x1a4086 = _0x238f1d["RHPSD"](displayPrefix, _0x8aead8),
    _0x5a7433 = '' + _0x1a4086 + _0x3dc3fd,
    _0x5a6cff = _0x35421b => '' + _0x1a4086 + _0x35421b;
  let _0x51ca87 = _0x1c4645,
    _0x13cdf0 = [..._0x12c1a1];
  if (!_0x1fff0d) {
    const _0x1c1b49 = _0x12c1a1[0] || '';
    if (/^\d{10,}@g\.us$/["test"](_0x1c1b49)) _0x51ca87 = _0x1c1b49, _0x13cdf0 = _0x12c1a1["slice"](1);else return _0x238f1d["oeJob"](_0x617429, _0x238f1d["vWFyU"](_0x238f1d["vWFyU"](_0x238f1d["UPCMd"](_0x238f1d["khraQ"](_0x238f1d["xJAID"], "\u2022 `" + _0x5a7433 + " <groupJid> [caption]`\n"), "\u2022 `" + _0x238f1d["RHPSD"](_0x5a6cff, _0x238f1d["FJmHD"]) + " <groupJid> [caption]`\n"), "\u2022 `" + _0x238f1d["RHPSD"](_0x5a6cff, _0x238f1d["eOEgI"]) + " <groupJid> [caption]`\n\n"), "\uD83D\uDCA1 Get group JIDs with `" + _0x1a4086 + "alljid`"));
  }
  if (!_0x51ca87["endsWith"](_0x238f1d["yfpqf"])) return _0x238f1d["RHPSD"](_0x617429, _0x238f1d["EOtRJ"]);
  if (!_0x318389) return _0x238f1d["RHPSD"](_0x617429, _0x238f1d["Geeoe"]);
  if (!_0x20a498?.["message"]) return _0x238f1d["ijFVv"](_0x617429, _0x238f1d["cIbvK"](_0x238f1d["UPCMd"](_0x238f1d["ICdfs"](_0x238f1d["UighY"], "\u2022 In group: `" + _0x5a7433 + " [caption]`\n"), "\u2022 In DM:    `" + _0x5a7433 + " <groupJid> [caption]`\n\n"), _0x238f1d["CsrOU"]));
  const _0x5119a4 = Object["keys"](_0x20a498["message"])[0];
  if (_0x238f1d["uKLzP"](_0x5119a4, _0x238f1d["hZVuC"]) && _0x238f1d["uKLzP"](_0x5119a4, _0x238f1d["ggsYL"])) return _0x238f1d["BXHNE"](_0x617429, _0x238f1d["kArud"]);
  let _0x4c0e26;
  try {
    _0x4c0e26 = await _0x2a10f4["groupMetadata"](_0x51ca87);
  } catch (_0x50230c) {
    return _0x238f1d["fqpub"](_0x617429, _0x238f1d["paUce"](_0x238f1d["JwstT"], _0x50230c["message"]));
  }
  const _0x24b7c4 = _0x4c0e26["participants"] || [];
  let _0xe00bed = [];
  if (_0x238f1d["Yqgqy"](_0x4ae9b8, _0x238f1d["UnhsT"])) _0xe00bed = _0x24b7c4["map"](_0x51056b => _0x51056b['id']);else {
    if (_0x238f1d["qPyxL"](_0x4ae9b8, _0x238f1d["TIXkn"])) _0xe00bed = _0x24b7c4["filter"](_0x1a1b92 => _0x1a1b92["admin"] === "admin" || _0x1a1b92["admin"] === "superadmin")["map"](_0x459c77 => _0x459c77['id']);else _0x238f1d["Yqgqy"](_0x4ae9b8, _0x238f1d["JjgSC"]) && (_0xe00bed = _0x24b7c4["filter"](_0x46c275 => !_0x46c275["admin"])["map"](_0x1a1c02 => _0x1a1c02['id']));
  }
  if (!_0xe00bed["length"]) return _0x238f1d["ijFVv"](_0x617429, _0x238f1d["KCHXT"]);
  const _0x1ea8e0 = _0x238f1d["pkyjO"](mediaSourceFor, {
    ..._0xd9153e,
    'target': _0x51ca87
  });
  if (!_0x1ea8e0) return _0x238f1d["oHGLu"](_0x617429, _0x238f1d["unKDv"]);
  let _0xc426f3;
  try {
    _0xc426f3 = await _0x238f1d["uaUNN"](downloadMediaMessage, _0x1ea8e0, _0x238f1d["lnqOC"], {}, {
      'logger': _0x2a10f4["logger"] || console,
      'reuploadRequest': _0x2a10f4["updateMediaMessage"]
    });
  } catch (_0x33c4cd) {
    return _0x238f1d["PIdtp"](_0x617429, _0x238f1d["paUce"](_0x238f1d["RjsRN"], _0x33c4cd["message"]));
  }
  if (!_0xc426f3 || _0x238f1d["rAlrU"](_0xc426f3["length"], 0)) return _0x238f1d["oHGLu"](_0x617429, _0x238f1d["KmvGQ"]);
  const _0x18f7cb = _0x13cdf0["join"]('\x20')["trim"](),
    _0x1fb739 = !_0x20a498["synthetic"] ? _0x20a498["message"][_0x5119a4]?.["caption"] || '' : '',
    _0x44638a = _0x238f1d["tdZbq"](_0x18f7cb, _0x1fb739),
    _0x407043 = {
      'viewOnce': !![],
      'contextInfo': {
        'mentionedJid': _0xe00bed
      }
    };
  if (_0x44638a) _0x407043["caption"] = _0x44638a;
  _0x238f1d["skUJb"](_0x5119a4, _0x238f1d["hZVuC"]) ? (_0x407043["image"] = _0xc426f3, _0x407043["mimetype"] = _0x20a498["message"]["imageMessage"]?.["mimetype"] || _0x238f1d["coypT"]) : (_0x407043["video"] = _0xc426f3, _0x407043["mimetype"] = _0x20a498["message"]["videoMessage"]?.["mimetype"] || _0x238f1d["FNijp"]);
  try {
    await _0x2a10f4["sendMessage"](_0x51ca87, _0x407043);
  } catch (_0x57983a) {
    return _0x238f1d["oHGLu"](_0x617429, _0x238f1d["ICdfs"](_0x238f1d["ZuhUB"], _0x57983a["message"]));
  }
  if (_0x1fff0d) await _0x238f1d["pkyjO"](_0x5000e5, '✅'), _0x238f1d["SEJMV"](setTimeout, () => _0x2a10f4["sendMessage"](_0x1c4645, {
    'react': {
      'text': '',
      'key': _0x3886bc["key"]
    }
  })["catch"](() => {}), 3000);else return _0x238f1d["qwCSt"](_0x617429, "\u2705 View-once sent to " + _0x51ca87 + " mentioning " + _0xe00bed["length"] + '\x20' + _0x4ae9b8 + " member(s).");
}
module["exports"] = async _0x59e259 => sendViewOnceTag(_0x59e259, "all"), module["exports"]["sendViewOnceTag"] = sendViewOnceTag;
