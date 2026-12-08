'use strict';

const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  STATUS_BG = "#1E90FF";
module["exports"] = async _0x2e9017 => {
  const _0x25446b = {
      'qpOcL': function (_0xa3c709, _0x501d27) {
        return _0xa3c709(_0x501d27);
      },
      'yJrMe': "\u274C Only sudo/owner can use this command.",
      'uszAz': function (_0x4cda3a, _0x46f672) {
        return _0x4cda3a > _0x46f672;
      },
      'jJxqm': "@g.us",
      'bAgqY': function (_0xe451f5, _0x119f36) {
        return _0xe451f5 + _0x119f36;
      },
      'WNzah': function (_0x4e591b, _0x50c000) {
        return _0x4e591b + _0x50c000;
      },
      'LyazV': function (_0x41c366, _0x45edfe) {
        return _0x41c366 + _0x45edfe;
      },
      'sAjJC': "\uD83D\uDCE2 *GStatus*\n\n",
      'PVvXR': "Target a group with `.gstatus [groupJid] [caption]`\n",
      'NdfTg': "Example: `.gstatus 120363\u2026@g.us Hello`\n\n",
      'jUBlu': "_Cross\u2011group status scoping is supported._",
      'WZiJN': function (_0x2b0aa2, _0x32cee6) {
        return _0x2b0aa2 + _0x32cee6;
      },
      'dqcVV': function (_0x9f1924, _0x2d21ba) {
        return _0x9f1924 + _0x2d21ba;
      },
      'vWWWu': "\u274C A valid group JID is required to post a scoped status.\n\n",
      'xTooz': "\u2022 `.gstatus [groupJid] [caption]` \u2014 post scoped text status\n",
      'bcBOC': "\u2022 Reply to media + `.gstatus [groupJid] [caption]`\n\n",
      'vJHgi': "\uD83D\uDCA1 Get your group JIDs with `.alljid`",
      'bgVIv': function (_0x1a4b50, _0xe9a10d) {
        return _0x1a4b50 === _0xe9a10d;
      },
      'NxHIw': "No other members in group",
      'QioBI': function (_0x5dde1a, _0x433129) {
        return _0x5dde1a(_0x433129);
      },
      'hmBDb': function (_0x4fa40e, _0x288104) {
        return _0x4fa40e && _0x288104;
      },
      'zMKVW': function (_0x1f116e, _0x4cabc5) {
        return _0x1f116e(_0x4cabc5);
      },
      'Cuyjj': function (_0x274a45, _0x26f097) {
        return _0x274a45 + _0x26f097;
      },
      'duUGb': function (_0x19e7bb, _0x47e8be) {
        return _0x19e7bb + _0x47e8be;
      },
      'FcNDe': function (_0x1ec102, _0x53ef01) {
        return _0x1ec102 + _0x53ef01;
      },
      'Aailo': function (_0x167608, _0x389b4e) {
        return _0x167608 + _0x389b4e;
      },
      'NrFRN': "Reply to media or provide text to post a status scoped to this group.\n\n",
      'uFils': "\u2022 `.gstatus [caption]` \u2014 scoped text status\n",
      'OIkiX': "\u2022 Reply to image/video/audio/sticker + `.gstatus [caption]`\n",
      'nsfYX': "\u2022 `.gstatus [groupJid] [caption]` \u2014 target another group\n\n",
      'qDesr': "_Visible only to members of the target group._",
      'mIUVb': function (_0x1a8418, _0x4cc09a) {
        return _0x1a8418(_0x4cc09a);
      },
      'AteDu': function (_0x122c3a, _0x47efb1) {
        return _0x122c3a + _0x47efb1;
      },
      'ZSNZU': function (_0x4dc0ab, _0x457709) {
        return _0x4dc0ab + _0x457709;
      },
      'jjWKC': "Provide a valid group JID + reply to media or provide text to post a scoped status.\n\n",
      'SnIbS': "\u2022 `.gstatus [groupJid] [caption]` \u2014 scoped text status\n",
      'aUFbO': "_Get group JIDs with `.alljid`_",
      'tkYFm': function (_0x195e57, _0x59f396) {
        return _0x195e57 && _0x59f396;
      },
      'welmD': "status@broadcast",
      'Tlgrr': function (_0x3d041f, _0x185748) {
        return _0x3d041f(_0x185748);
      },
      'XWnDu': function (_0x3e9cbd, _0x5867de) {
        return _0x3e9cbd + _0x5867de;
      },
      'YkiAk': "\u274C Failed to post scoped status: ",
      'abMnX': function (_0x1963fb, _0x460eaa, _0x9f5fa7) {
        return _0x1963fb(_0x460eaa, _0x9f5fa7);
      },
      'tNGZv': function (_0x5084c2, _0x5f06ef) {
        return _0x5084c2(_0x5f06ef);
      },
      'BUJwA': "\u2705 Scoped status posted successfully.",
      'KSiEZ': function (_0x534baa, _0x244992, _0x5045e6, _0x50d607, _0x2218cd) {
        return _0x534baa(_0x244992, _0x5045e6, _0x50d607, _0x2218cd);
      },
      'LtLXv': "buffer",
      'CQYNl': "[GSTATUS] Download failed:",
      'GjsbT': function (_0x4ca87d, _0x5ccfc0) {
        return _0x4ca87d(_0x5ccfc0);
      },
      'soNhp': "\u274C Failed to download quoted media: ",
      'WIjyi': "\u274C Downloaded media buffer is empty.",
      'bVopU': function (_0x3b93f2, _0x5f3e20) {
        return _0x3b93f2 || _0x5f3e20;
      },
      'zKsKF': "_\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 is On Fire \uD83D\uDD25_",
      'aJmTi': "application/octet-stream",
      'CLKai': "file",
      'fWEXh': "\u274C Scoped status push failed: ",
      'dFWRd': function (_0x21caad, _0x53b6c6, _0x32bf23) {
        return _0x21caad(_0x53b6c6, _0x32bf23);
      },
      'ohbYN': function (_0x5a7b8b, _0x372122) {
        return _0x5a7b8b(_0x372122);
      }
    },
    {
      sock: _0x274db4,
      msg: _0x382534,
      jid: _0x1bd61f,
      fromGroup: _0x194ea3,
      reply: _0x404934,
      args: _0x3e1a5d,
      react: _0x31bf9b,
      isSudo: _0x249795
    } = _0x2e9017;
  if (!_0x249795) return _0x25446b["qpOcL"](_0x404934, _0x25446b["yJrMe"]);
  let _0x18c0f6 = _0x194ea3 ? _0x1bd61f : null,
    _0x311814 = [..._0x3e1a5d];
  _0x25446b["uszAz"](_0x3e1a5d["length"], 0) && /^\d{10,}@g\.us$/["test"](_0x3e1a5d[0]) && (_0x18c0f6 = _0x3e1a5d[0], _0x311814 = _0x3e1a5d["slice"](1));
  if (!_0x18c0f6 || !_0x18c0f6["endsWith"](_0x25446b["jJxqm"])) return _0x194ea3 ? _0x25446b["qpOcL"](_0x404934, _0x25446b["bAgqY"](_0x25446b["WNzah"](_0x25446b["LyazV"](_0x25446b["sAjJC"], _0x25446b["PVvXR"]), _0x25446b["NdfTg"]), _0x25446b["jUBlu"])) : _0x25446b["qpOcL"](_0x404934, _0x25446b["WZiJN"](_0x25446b["dqcVV"](_0x25446b["bAgqY"](_0x25446b["vWWWu"], _0x25446b["xTooz"]), _0x25446b["bcBOC"]), _0x25446b["vJHgi"]));
  const _0x42682d = _0x311814["join"]('\x20')["trim"]();
  console["log"]("[GSTATUS] Target group: " + _0x18c0f6);
  let _0x438d4b = [];
  try {
    const _0x59970a = await _0x274db4["groupMetadata"](_0x18c0f6);
    _0x438d4b = (_0x59970a["participants"] || [])["map"](_0x455de7 => _0x455de7['id'])["filter"](_0x1b4854 => _0x1b4854 !== _0x274db4["user"]?.['id']);
    if (_0x25446b["bgVIv"](_0x438d4b["length"], 0)) throw new Error(_0x25446b["NxHIw"]);
    console["log"]("[GSTATUS] Scoping to " + _0x438d4b["length"] + " members");
  } catch (_0xa2c5d) {
    return _0x25446b["QioBI"](_0x404934, "\u274C Failed to fetch group: " + _0xa2c5d["message"]);
  }
  const _0x1f0300 = _0x382534["message"]?.["extendedTextMessage"]?.["contextInfo"] || _0x382534["message"]?.["imageMessage"]?.["contextInfo"] || _0x382534["message"]?.["videoMessage"]?.["contextInfo"] || _0x382534["message"]?.["audioMessage"]?.["contextInfo"] || _0x382534["message"]?.["stickerMessage"]?.["contextInfo"] || _0x382534["message"]?.["documentMessage"]?.["contextInfo"],
    _0x4a0a32 = _0x1f0300?.["quotedMessage"],
    _0x53a54f = !!_0x4a0a32;
  if (_0x25446b["hmBDb"](!_0x53a54f, !_0x42682d)) return _0x194ea3 ? _0x25446b["zMKVW"](_0x404934, _0x25446b["Cuyjj"](_0x25446b["WNzah"](_0x25446b["duUGb"](_0x25446b["FcNDe"](_0x25446b["Aailo"](_0x25446b["sAjJC"], _0x25446b["NrFRN"]), _0x25446b["uFils"]), _0x25446b["OIkiX"]), _0x25446b["nsfYX"]), _0x25446b["qDesr"])) : _0x25446b["mIUVb"](_0x404934, _0x25446b["AteDu"](_0x25446b["ZSNZU"](_0x25446b["duUGb"](_0x25446b["WNzah"](_0x25446b["sAjJC"], _0x25446b["jjWKC"]), _0x25446b["SnIbS"]), _0x25446b["bcBOC"]), _0x25446b["aUFbO"]));
  await _0x25446b["zMKVW"](_0x31bf9b, '⏳');
  if (_0x25446b["tkYFm"](!_0x53a54f, _0x42682d)) {
    try {
      await _0x274db4["sendMessage"](_0x25446b["welmD"], {
        'text': _0x42682d,
        'backgroundColor': STATUS_BG,
        'font': 0x2,
        'statusJidList': _0x438d4b,
        'broadcast': !![]
      });
    } catch (_0xbe9f9c) {
      return await _0x25446b["mIUVb"](_0x31bf9b, '❌'), _0x25446b["Tlgrr"](_0x404934, _0x25446b["XWnDu"](_0x25446b["YkiAk"], _0xbe9f9c["message"]));
    }
    return await _0x25446b["mIUVb"](_0x31bf9b, '✅'), _0x25446b["abMnX"](setTimeout, () => _0x274db4["sendMessage"](_0x1bd61f, {
      'react': {
        'text': '',
        'key': _0x382534["key"]
      }
    })["catch"](() => {}), 3000), _0x25446b["tNGZv"](_0x404934, _0x25446b["BUJwA"]);
  }
  const _0x1b9728 = Object["keys"](_0x4a0a32)[0] || '';
  console["log"]("[GSTATUS] Quoted type: " + _0x1b9728);
  let _0x3fc3c6;
  try {
    _0x3fc3c6 = await _0x25446b["KSiEZ"](downloadMediaMessage, {
      'key': {
        'remoteJid': _0x1f0300["participant"] || _0x1bd61f,
        'id': _0x1f0300["stanzaId"],
        'fromMe': ![]
      },
      'message': _0x4a0a32
    }, _0x25446b["LtLXv"], {}, {
      'logger': _0x274db4["logger"] || console,
      'reuploadRequest': _0x274db4["updateMediaMessage"]
    });
  } catch (_0x6cc95a) {
    return console["error"](_0x25446b["CQYNl"], _0x6cc95a["message"]), await _0x25446b["GjsbT"](_0x31bf9b, '❌'), _0x25446b["qpOcL"](_0x404934, _0x25446b["dqcVV"](_0x25446b["soNhp"], _0x6cc95a["message"]));
  }
  if (!_0x3fc3c6 || _0x25446b["bgVIv"](_0x3fc3c6["length"], 0)) return await _0x25446b["qpOcL"](_0x31bf9b, '❌'), _0x25446b["GjsbT"](_0x404934, _0x25446b["WIjyi"]);
  console["log"]("[GSTATUS] Buffer: " + _0x3fc3c6["length"] + " bytes, type: " + _0x1b9728);
  try {
    const _0x38d8d2 = _0x25446b["bVopU"](_0x42682d, _0x25446b["zKsKF"]);
    if (/image/i["test"](_0x1b9728)) await _0x274db4["sendMessage"](_0x25446b["welmD"], {
      'image': _0x3fc3c6,
      'caption': _0x38d8d2,
      'statusJidList': _0x438d4b,
      'broadcast': !![]
    });else {
      if (/video/i["test"](_0x1b9728)) await _0x274db4["sendMessage"](_0x25446b["welmD"], {
        'video': _0x3fc3c6,
        'caption': _0x38d8d2,
        'statusJidList': _0x438d4b,
        'broadcast': !![]
      });else {
        if (/audio/i["test"](_0x1b9728)) await _0x274db4["sendMessage"](_0x25446b["welmD"], {
          'audio': _0x3fc3c6,
          'ptt': !![],
          'statusJidList': _0x438d4b,
          'broadcast': !![]
        });else {
          if (/sticker/i["test"](_0x1b9728)) await _0x274db4["sendMessage"](_0x25446b["welmD"], {
            'sticker': _0x3fc3c6,
            'statusJidList': _0x438d4b,
            'broadcast': !![]
          });else {
            if (/document/i["test"](_0x1b9728)) await _0x274db4["sendMessage"](_0x25446b["welmD"], {
              'document': _0x3fc3c6,
              'mimetype': _0x4a0a32["documentMessage"]?.["mimetype"] || _0x25446b["aJmTi"],
              'fileName': _0x4a0a32["documentMessage"]?.["fileName"] || _0x25446b["CLKai"],
              'caption': _0x38d8d2,
              'statusJidList': _0x438d4b,
              'broadcast': !![]
            });else return await _0x25446b["Tlgrr"](_0x31bf9b, '❌'), _0x25446b["qpOcL"](_0x404934, "\u274C Unsupported media type: `" + _0x1b9728 + '`');
          }
        }
      }
    }
  } catch (_0x369ed7) {
    return console["error"]("[GSTATUS] Send failed for " + _0x18c0f6 + ':', _0x369ed7["message"]), await _0x25446b["GjsbT"](_0x31bf9b, '❌'), _0x25446b["qpOcL"](_0x404934, _0x25446b["Cuyjj"](_0x25446b["fWEXh"], _0x369ed7["message"]));
  }
  return await _0x25446b["Tlgrr"](_0x31bf9b, '✅'), _0x25446b["dFWRd"](setTimeout, () => _0x274db4["sendMessage"](_0x1bd61f, {
    'react': {
      'text': '',
      'key': _0x382534["key"]
    }
  })["catch"](() => {}), 3000), _0x25446b["ohbYN"](_0x404934, _0x25446b["BUJwA"]);
};
