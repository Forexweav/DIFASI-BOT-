const {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  {
    sendReport
  } = require("../lib/reporthelper"),
  fs = require('fs'),
  path = require("path"),
  pkgPath = path["join"](__dirname, '..', "package.json");
let version = "unknown";
try {
  const pkg = JSON["parse"](fs["readFileSync"](pkgPath, "utf8"));
  version = pkg["version"] || "unknown";
} catch (_0x1ebebe) {}
module["exports"] = async _0x1e0a26 => {
  const _0x815680 = {
      'uzPPv': function (_0x4adffe, _0xc7e458) {
        return _0x4adffe === _0xc7e458;
      },
      'YgAPP': "imageMessage",
      'GynCi': "image",
      'ynlyx': function (_0xba1d99, _0x57035f) {
        return _0xba1d99 === _0x57035f;
      },
      'ZSqnf': "videoMessage",
      'rHvft': "video",
      'GoiBx': function (_0x87fe2d, _0x3cc286) {
        return _0x87fe2d > _0x3cc286;
      },
      'RjMTr': function (_0x19e836, _0x24fa62) {
        return _0x19e836(_0x24fa62);
      },
      'yMjaO': "\u274C Video too long (max 30 seconds).",
      'tUsXj': "audioMessage",
      'KIIyu': "\u274C Audio / voice notes are not supported.",
      'xfxMV': function (_0x16c2bb, _0x5d64d7) {
        return _0x16c2bb === _0x5d64d7;
      },
      'YRwxT': "documentMessage",
      'ULkve': "\u274C Documents are not supported.",
      'KdGRf': function (_0x28abec, _0x2108de) {
        return _0x28abec === _0x2108de;
      },
      'MtFEi': "stickerMessage",
      'WfEfM': function (_0x36e1ca, _0x30055b) {
        return _0x36e1ca(_0x30055b);
      },
      'BBJAY': "\u274C Stickers are not supported.",
      'tWQKB': function (_0x4f3244, _0x393b4a) {
        return _0x4f3244 && _0x393b4a;
      },
      'ftTMB': function (_0x26e4a5, _0x2d568f) {
        return _0x26e4a5 + _0x2d568f;
      },
      'nlCBC': function (_0x58e845, _0x51e4d6) {
        return _0x58e845 + _0x51e4d6;
      },
      'XBOTj': function (_0x10d52d, _0x5e4b8c) {
        return _0x10d52d + _0x5e4b8c;
      },
      'jnqlW': function (_0x27673f, _0x1e6d67) {
        return _0x27673f + _0x1e6d67;
      },
      'cLpJq': function (_0x1f8efb, _0x31f21a) {
        return _0x1f8efb < _0x31f21a;
      },
      'HDCiH': "\u274C Please provide a description (min 5 characters).",
      'pIEqZ': function (_0x1cce0b, _0x2360f4) {
        return _0x1cce0b > _0x2360f4;
      },
      'QAkdH': "\u274C Description too long (max 1000 chars).",
      'GQxIu': function (_0x44797d, _0x3c3363) {
        return _0x44797d && _0x3c3363;
      },
      'zahYl': function (_0x372523, _0x34a71c, _0x424230, _0x4b776a, _0x578999) {
        return _0x372523(_0x34a71c, _0x424230, _0x4b776a, _0x578999);
      },
      'tanzu': "buffer",
      'mWlfp': function (_0x1f9292, _0x126415) {
        return _0x1f9292(_0x126415);
      },
      'TCgqf': "\u274C Failed to download media. Please resend and try again.",
      'BvfKY': "Unknown",
      'rVDbx': "@g.us",
      'XYqyW': "group",
      'pyXUp': "@s.whatsapp.net",
      'kweaq': function (_0x4d1745, _0x16f37e) {
        return _0x4d1745 === _0x16f37e;
      },
      'fvGLk': function (_0x127362, _0x3ef252) {
        return _0x127362(_0x3ef252);
      },
      'QBXSG': function (_0x4fb5a0, _0x398b2a) {
        return _0x4fb5a0(_0x398b2a);
      },
      'kmbPK': "[report] Error:",
      'XyRMt': function (_0x265683, _0xfa4983) {
        return _0x265683(_0xfa4983);
      }
    },
    {
      sock: _0xcb9766,
      msg: _0x2a9309,
      jid: _0x53bc1f,
      sender: _0x35be07,
      args: _0x286a69,
      reply: _0x310196,
      quoted: _0x536785
    } = _0x1e0a26;
  let _0x50e047 = _0x286a69["join"]('\x20')["trim"](),
    _0x4406fb = null,
    _0x2fb977 = null,
    _0xfb966b = null,
    _0x103376 = '';
  if (_0x536785) {
    _0x4406fb = _0x536785["message"];
    const _0x4ef0f4 = Object["keys"](_0x4406fb);
    for (const _0x2a5709 of _0x4ef0f4) {
      if (_0x815680["uzPPv"](_0x2a5709, _0x815680["YgAPP"])) {
        _0x2fb977 = _0x815680["GynCi"], _0x103376 = _0x4406fb["imageMessage"]?.["caption"] || '';
        break;
      } else {
        if (_0x815680["ynlyx"](_0x2a5709, _0x815680["ZSqnf"])) {
          _0x2fb977 = _0x815680["rHvft"], _0x103376 = _0x4406fb["videoMessage"]?.["caption"] || '';
          const _0x2e11a8 = _0x4406fb["videoMessage"]?.["seconds"] || 0;
          if (_0x815680["GoiBx"](_0x2e11a8, 30)) return _0x815680["RjMTr"](_0x310196, _0x815680["yMjaO"]);
          break;
        } else {
          if (_0x815680["uzPPv"](_0x2a5709, _0x815680["tUsXj"])) return _0x815680["RjMTr"](_0x310196, _0x815680["KIIyu"]);else {
            if (_0x815680["xfxMV"](_0x2a5709, _0x815680["YRwxT"])) return _0x815680["RjMTr"](_0x310196, _0x815680["ULkve"]);else {
              if (_0x815680["KdGRf"](_0x2a5709, _0x815680["MtFEi"])) return _0x815680["WfEfM"](_0x310196, _0x815680["BBJAY"]);
            }
          }
        }
      }
    }
  }
  if (_0x815680["tWQKB"](!_0x50e047, !_0x2fb977)) return _0x815680["RjMTr"](_0x310196, _0x815680["ftTMB"](_0x815680["ftTMB"](_0x815680["ftTMB"](_0x815680["nlCBC"]("\uD83D\uDC1B Report a bug\n\n", "\u2022 .report <description>\n"), "\u2022 photo/video with caption .report <description>\n\n"), "Allowed: text, 1 photo, 1 video (max 30s)\n"), "Not allowed: voice, documents, stickers"));
  const _0x3f7d49 = _0x815680["XBOTj"](_0x815680["jnqlW"](_0x50e047, '\x20'), _0x103376)["trim"]();
  if (_0x815680["cLpJq"](_0x3f7d49["length"], 5)) return _0x815680["RjMTr"](_0x310196, _0x815680["HDCiH"]);
  if (_0x815680["pIEqZ"](_0x3f7d49["length"], 1000)) return _0x815680["RjMTr"](_0x310196, _0x815680["QAkdH"]);
  if (_0x815680["GQxIu"](_0x2fb977, _0x536785)) try {
    _0xfb966b = await _0x815680["zahYl"](downloadMediaMessage, _0x536785, _0x815680["tanzu"], {}, {
      'logger': console,
      'reuploadRequest': _0xcb9766["updateMediaMessage"]
    });
  } catch (_0x3d0532) {
    return _0x815680["mWlfp"](_0x310196, _0x815680["TCgqf"]);
  }
  const _0x5217fd = _0x35be07,
    _0x215dee = _0x2a9309["pushName"] || _0x815680["BvfKY"],
    _0x425bb9 = _0x53bc1f["endsWith"](_0x815680["rVDbx"]) ? _0x815680["XYqyW"] : 'dm';
  let _0x3e6b2a = null,
    _0x432776 = null;
  _0x2a9309["key"]?.["remoteJidAlt"] && _0x2a9309["key"]["remoteJidAlt"]["includes"](_0x815680["pyXUp"]) && (_0x432776 = _0x2a9309["key"]["remoteJidAlt"]["split"]('@')[0]);
  if (_0x815680["kweaq"](_0x425bb9, _0x815680["XYqyW"])) try {
    const _0x4c079c = await _0xcb9766["groupMetadata"](_0x53bc1f);
    _0x3e6b2a = _0x4c079c["subject"] || _0x53bc1f;
  } catch (_0x3b133e) {}
  try {
    const _0xdecf29 = await _0x815680["fvGLk"](sendReport, {
      'lid': _0x5217fd,
      'senderName': _0x215dee,
      'senderJid': _0x35be07,
      'chatJid': _0x53bc1f,
      'chatType': _0x425bb9,
      'groupName': _0x3e6b2a,
      'description': _0x3f7d49,
      'mediaType': _0x2fb977,
      'mediaBuffer': _0xfb966b,
      'phoneNumber': _0x432776,
      'version': version
    });
    return _0x815680["QBXSG"](_0x310196, _0xdecf29["message"]);
  } catch (_0x3021f2) {
    return console["error"](_0x815680["kmbPK"], _0x3021f2), _0x815680["XyRMt"](_0x310196, "\u274C Failed to send report: " + _0x3021f2["message"]);
  }
};
