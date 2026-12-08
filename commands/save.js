'use strict';

const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  {
    jidToNum
  } = require("../lib/utils"),
  config = require("../config"),
  defaults = require("../defaults"),
  botName = config["botName"] || defaults["botName"] || "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
  downloadMedia = async (_0x776cb8, _0x58ddfd) => {
    const _0x2a9ff3 = {
        'tcWZb': function (_0x46a6db, _0x33fdce, _0x151143) {
          return _0x46a6db(_0x33fdce, _0x151143);
        }
      },
      _0x15ba39 = await _0x2a9ff3["tcWZb"](downloadContentFromMessage, _0x776cb8, _0x58ddfd);
    let _0x11be86 = Buffer["from"]([]);
    for await (const _0x2a0c1c of _0x15ba39) {
      _0x11be86 = Buffer["concat"]([_0x11be86, _0x2a0c1c]);
    }
    return _0x11be86;
  };
module["exports"] = async _0x12d640 => {
  const _0x522d7a = {
      'oovJf': function (_0xe9abda, _0x3811dd) {
        return _0xe9abda(_0x3811dd);
      },
      'nDnBH': function (_0x33d00d, _0x502bfe) {
        return _0x33d00d + _0x502bfe;
      },
      'MEVaI': "@s.whatsapp.net",
      'wapDr': "\u274C Only owner/sudo can use this command!",
      'OrKAs': function (_0x9615c5, _0x2298bb) {
        return _0x9615c5(_0x2298bb);
      },
      'eOmcL': function (_0x5f1865, _0x602c72) {
        return _0x5f1865(_0x602c72);
      },
      'BDjtD': "\u274C Could not read the replied message!",
      'wIMxR': function (_0x5dd3d5, _0x66ddf6) {
        return _0x5dd3d5 + _0x66ddf6;
      },
      'AkPHd': "Unknown",
      'AaqZi': function (_0x50cc4a, _0x1bad56, _0x5a6835) {
        return _0x50cc4a(_0x1bad56, _0x5a6835);
      },
      'thitO': "image",
      'foHJS': function (_0x2b88e8, _0x32c3ec) {
        return _0x2b88e8 + _0x32c3ec;
      },
      'ZWduq': "> *",
      'tKuFK': " is on Fire* \uD83D\uDD25",
      'fbRvP': "image/jpeg",
      'ziCbi': function (_0x5e1c08, _0x30f1f9, _0x44f537) {
        return _0x5e1c08(_0x30f1f9, _0x44f537);
      },
      'AbEBx': "video",
      'vmzfw': function (_0x25d9c1, _0x3f0d3c) {
        return _0x25d9c1 + _0x3f0d3c;
      },
      'RYBid': "video/mp4",
      'rEnPk': "audio",
      'BPtpj': "audio/ogg; codecs=opus",
      'xEFYi': "\u274C Unsupported status type!",
      'UqgHT': function (_0x2fe977, _0x10e852) {
        return _0x2fe977(_0x10e852);
      },
      'xhQrJ': "\u274C Failed to save status: "
    },
    {
      reply: _0x580dec,
      sock: _0x5867bc,
      jid: _0x479ddf,
      quoted: _0x523555,
      command: _0x256a72,
      isSudo: _0xb089a1,
      msg: _0x58cdfd,
      sender: _0x44f2d2
    } = _0x12d640,
    _0x3879ae = _0x256a72["includes"]('2'),
    _0x1c7634 = _0x522d7a["nDnBH"](config["ownerNumber"] || defaults["ownerNumber"], _0x522d7a["MEVaI"]),
    _0x1069bb = _0x3879ae ? _0x1c7634 : _0x479ddf,
    _0x447ecd = async _0x95c82e => {
      _0x3879ae ? await _0x5867bc["sendMessage"](_0x1c7634, {
        'text': _0x95c82e
      })["catch"](() => {}) : await _0x522d7a["oovJf"](_0x580dec, _0x95c82e);
    };
  if (!_0xb089a1) {
    if (!_0x3879ae) return _0x522d7a["oovJf"](_0x580dec, _0x522d7a["wapDr"]);
    return;
  }
  if (!_0x523555) return _0x522d7a["OrKAs"](_0x447ecd, "\u274C Reply to a status to save it!\n_Usage: " + _0x256a72 + " (reply to status)_");
  const _0x4cc690 = _0x523555["message"];
  if (!_0x4cc690) return _0x522d7a["eOmcL"](_0x447ecd, _0x522d7a["BDjtD"]);
  let _0x1524e5 = _0x4cc690;
  _0x1524e5["groupStatusMessageV2"]?.["message"] && (_0x1524e5 = _0x1524e5["groupStatusMessageV2"]["message"]);
  const _0x39ab6a = _0x1524e5["imageMessage"],
    _0x296a6c = _0x1524e5["videoMessage"],
    _0xb6a731 = _0x1524e5["audioMessage"],
    _0x1c2147 = _0x1524e5["conversation"] || _0x1524e5["extendedTextMessage"]?.["text"];
  try {
    if (_0x3879ae) {
      const _0x59b6f6 = _0x523555["sender"] || _0x44f2d2 || '',
        _0x1e022f = _0x522d7a["oovJf"](jidToNum, _0x59b6f6),
        _0x89df4e = _0x59b6f6;
      await _0x5867bc["sendMessage"](_0x1c7634, {
        'text': "\uD83D\uDCBE *STATUS SAVED*\n\uD83D\uDC64 *From:* " + (_0x1e022f ? _0x522d7a["wIMxR"]('@', _0x1e022f) : _0x522d7a["AkPHd"]) + "\n\uD83D\uDCAC *Chat:* " + _0x479ddf,
        'mentions': _0x89df4e ? [_0x89df4e] : []
      });
    }
    if (_0x39ab6a) {
      const _0x52bbcd = await _0x522d7a["AaqZi"](downloadMedia, _0x39ab6a, _0x522d7a["thitO"]);
      await _0x5867bc["sendMessage"](_0x1069bb, {
        'image': _0x52bbcd,
        'caption': _0x39ab6a["caption"] || (_0x3879ae ? '' : _0x522d7a["foHJS"](_0x522d7a["wIMxR"](_0x522d7a["ZWduq"], botName), _0x522d7a["tKuFK"])),
        'mimetype': _0x522d7a["fbRvP"]
      }, {
        'quoted': _0x3879ae ? undefined : _0x58cdfd
      });
    } else {
      if (_0x296a6c) {
        const _0x5d0a69 = await _0x522d7a["ziCbi"](downloadMedia, _0x296a6c, _0x522d7a["AbEBx"]);
        await _0x5867bc["sendMessage"](_0x1069bb, {
          'video': _0x5d0a69,
          'caption': _0x296a6c["caption"] || (_0x3879ae ? '' : _0x522d7a["wIMxR"](_0x522d7a["vmzfw"](_0x522d7a["ZWduq"], botName), _0x522d7a["tKuFK"])),
          'mimetype': _0x522d7a["RYBid"]
        }, {
          'quoted': _0x3879ae ? undefined : _0x58cdfd
        });
      } else {
        if (_0xb6a731) {
          const _0x2e7de3 = await _0x522d7a["AaqZi"](downloadMedia, _0xb6a731, _0x522d7a["rEnPk"]);
          await _0x5867bc["sendMessage"](_0x1069bb, {
            'audio': _0x2e7de3,
            'mimetype': _0xb6a731["mimetype"] || _0x522d7a["BPtpj"],
            'ptt': _0xb6a731["ptt"] || ![]
          }, {
            'quoted': _0x3879ae ? undefined : _0x58cdfd
          });
        } else _0x1c2147 ? await _0x5867bc["sendMessage"](_0x1069bb, {
          'text': _0x1c2147 || (_0x3879ae ? '' : _0x522d7a["wIMxR"](_0x522d7a["vmzfw"](_0x522d7a["ZWduq"], botName), _0x522d7a["tKuFK"]))
        }, {
          'quoted': _0x3879ae ? undefined : _0x58cdfd
        }) : await _0x522d7a["oovJf"](_0x447ecd, _0x522d7a["xEFYi"]);
      }
    }
  } catch (_0x5b8851) {
    await _0x522d7a["UqgHT"](_0x447ecd, _0x522d7a["nDnBH"](_0x522d7a["xhQrJ"], _0x5b8851["message"]));
  }
};
