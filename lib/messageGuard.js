const fs = require('fs'),
  path = require("path"),
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys"),
  pino = require("pino"),
  logger = require("./logger"),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    getDb
  } = require("./database"),
  MEDIA_DIR = path["join"](__dirname, '..', "src", "session_media"),
  MEDIA_MAX_AGE_MS = 21600000,
  MSG_MAX_AGE_MS = 21600000,
  VO_MAX_AGE_MS = 86400000;
if (!fs["existsSync"](MEDIA_DIR)) fs["mkdirSync"](MEDIA_DIR, {
  'recursive': !![]
});
const extractBody = _0x382665 => {
    const _0x2a5fc0 = _0x382665["message"];
    if (!_0x2a5fc0) return '';
    return _0x2a5fc0["conversation"] || _0x2a5fc0["extendedTextMessage"]?.["text"] || _0x2a5fc0["imageMessage"]?.["caption"] || _0x2a5fc0["videoMessage"]?.["caption"] || _0x2a5fc0["documentMessage"]?.["caption"] || '';
  },
  getMediaType = _0x42607d => {
    const _0x17ce7a = {
        'pKpqn': "image",
        'bDBTO': "video",
        'BRmbp': "audio",
        'xfVQE': "document",
        'ZJVtR': "sticker"
      },
      _0x2cd220 = _0x42607d["message"];
    if (!_0x2cd220) return null;
    if (_0x2cd220["imageMessage"]) return _0x17ce7a["pKpqn"];
    if (_0x2cd220["videoMessage"]) return _0x17ce7a["bDBTO"];
    if (_0x2cd220["audioMessage"]) return _0x17ce7a["BRmbp"];
    if (_0x2cd220["documentMessage"]) return _0x17ce7a["xfVQE"];
    if (_0x2cd220["stickerMessage"]) return _0x17ce7a["ZJVtR"];
    return null;
  },
  getDocumentInfo = _0x4e5187 => {
    const _0x5dc4fc = {
        'aZaXq': ".bin",
        'AZFUP': "application/octet-stream",
        'fEZWK': ".pdf",
        'rbBEv': ".zip",
        'UQfBS': ".rar",
        'POuit': ".7z",
        'quPwh': ".tar",
        'tRYJL': ".gz",
        'Pifws': ".doc",
        'ofrPZ': ".docx",
        'auDxw': ".xls",
        'lmYZV': ".xlsx",
        'oArUv': ".ppt",
        'lbPEo': ".pptx",
        'JmNvf': ".txt",
        'suJSX': ".csv",
        'KfiEG': ".html",
        'ymKbn': ".json",
        'eYKHe': ".js",
        'HLYfd': ".xml",
        'KlKAA': ".epub",
        'BsZXB': ".apk",
        'ndodp': ".exe",
        'VYoJB': ".sh",
        'lbhMu': ".svg"
      },
      _0x33f9e0 = _0x4e5187["message"]?.["documentMessage"];
    if (!_0x33f9e0) return {
      'ext': _0x5dc4fc["aZaXq"],
      'mimetype': _0x5dc4fc["AZFUP"],
      'filename': null
    };
    const _0x41aa8f = {
        'application/pdf': _0x5dc4fc["fEZWK"],
        'application/zip': _0x5dc4fc["rbBEv"],
        'application/x-zip-compressed': _0x5dc4fc["rbBEv"],
        'application/vnd.rar': _0x5dc4fc["UQfBS"],
        'application/x-rar-compressed': _0x5dc4fc["UQfBS"],
        'application/x-7z-compressed': _0x5dc4fc["POuit"],
        'application/x-tar': _0x5dc4fc["quPwh"],
        'application/gzip': _0x5dc4fc["tRYJL"],
        'application/msword': _0x5dc4fc["Pifws"],
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': _0x5dc4fc["ofrPZ"],
        'application/vnd.ms-excel': _0x5dc4fc["auDxw"],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': _0x5dc4fc["lmYZV"],
        'application/vnd.ms-powerpoint': _0x5dc4fc["oArUv"],
        'application/vnd.openxmlformats-officedocument.presentationml.presentation': _0x5dc4fc["lbPEo"],
        'text/plain': _0x5dc4fc["JmNvf"],
        'text/csv': _0x5dc4fc["suJSX"],
        'text/html': _0x5dc4fc["KfiEG"],
        'application/json': _0x5dc4fc["ymKbn"],
        'application/javascript': _0x5dc4fc["eYKHe"],
        'application/xml': _0x5dc4fc["HLYfd"],
        'application/epub+zip': _0x5dc4fc["KlKAA"],
        'application/vnd.android.package-archive': _0x5dc4fc["BsZXB"],
        'application/x-msdownload': _0x5dc4fc["ndodp"],
        'application/x-sh': _0x5dc4fc["VYoJB"],
        'image/svg+xml': _0x5dc4fc["lbhMu"]
      },
      _0x343275 = _0x41aa8f[_0x33f9e0["mimetype"]] || _0x33f9e0["fileName"]?.["match"](/\.[^.]+$/)?.[0] || _0x5dc4fc["aZaXq"];
    return {
      'ext': _0x343275,
      'mimetype': _0x33f9e0["mimetype"] || _0x5dc4fc["AZFUP"],
      'filename': _0x33f9e0["fileName"] || null
    };
  },
  getAudioInfo = _0x278e52 => {
    const _0x4541fd = {
        'aweAu': ".ogg",
        'eAnUN': "audio/ogg; codecs=opus",
        'TWwnH': ".mp3",
        'WvfEb': "audio/mpeg"
      },
      _0x383d68 = _0x278e52["message"]?.["audioMessage"];
    if (!_0x383d68) return {
      'ext': _0x4541fd["aweAu"],
      'mimetype': _0x4541fd["eAnUN"],
      'ptt': ![]
    };
    return {
      'ext': _0x383d68["ptt"] ? _0x4541fd["aweAu"] : _0x4541fd["TWwnH"],
      'mimetype': _0x383d68["mimetype"] || (_0x383d68["ptt"] ? _0x4541fd["eAnUN"] : _0x4541fd["WvfEb"]),
      'ptt': _0x383d68["ptt"] ?? ![]
    };
  },
  getMediaExt = (_0x2d0e13, _0x43fda1) => {
    const _0x2f8773 = {
      'zjvBV': "image",
      'LbfoS': ".jpg",
      'GbOaG': "video",
      'aXQHo': ".mp4",
      'vKfww': "sticker",
      'Aqdfd': ".webp",
      'CMcwm': "audio",
      'sBnKf': function (_0x433c21, _0x1c9450) {
        return _0x433c21(_0x1c9450);
      },
      'eeFgl': "document",
      'TPUGH': function (_0x4311f3, _0x152a24) {
        return _0x4311f3(_0x152a24);
      },
      'XrLrK': ".bin"
    };
    switch (_0x2d0e13) {
      case _0x2f8773["zjvBV"]:
        return _0x2f8773["LbfoS"];
      case _0x2f8773["GbOaG"]:
        return _0x2f8773["aXQHo"];
      case _0x2f8773["vKfww"]:
        return _0x2f8773["Aqdfd"];
      case _0x2f8773["CMcwm"]:
        return _0x2f8773["sBnKf"](getAudioInfo, _0x43fda1)["ext"];
      case _0x2f8773["eeFgl"]:
        return _0x2f8773["TPUGH"](getDocumentInfo, _0x43fda1)["ext"];
      default:
        return _0x2f8773["XrLrK"];
    }
  },
  healDiskSpace = () => {
    const _0x712ed = {
        'nArdf': function (_0x431afe, _0x5dc6e7) {
          return _0x431afe * _0x5dc6e7;
        },
        'KexWE': function (_0x52f77b, _0x22981b) {
          return _0x52f77b * _0x22981b;
        },
        'upVCX': function (_0x230d2b, _0x11d2e9) {
          return _0x230d2b + _0x11d2e9;
        },
        'DlOiq': function (_0x50b268, _0x4a5169) {
          return _0x50b268 * _0x4a5169;
        },
        'HFZmR': function (_0x1c91fe, _0x20b48c) {
          return _0x1c91fe >= _0x20b48c;
        },
        'AVurN': function (_0x5ef2a9, _0x5b471a) {
          return _0x5ef2a9 > _0x5b471a;
        },
        'JhbHx': function (_0x44b80b, _0x2e0e51) {
          return _0x44b80b / _0x2e0e51;
        },
        'bTOEb': "Heal error: "
      },
      _0x307896 = _0x712ed["nArdf"](_0x712ed["KexWE"](_0x712ed["upVCX"](100, _0x712ed["DlOiq"](Math["random"](), 100)), 1024), 1024);
    let _0x40160d = 0;
    try {
      const _0x165eb8 = [];
      if (fs["existsSync"](MEDIA_DIR)) for (const _0x24f2d2 of fs["readdirSync"](MEDIA_DIR)) {
        const _0x21222f = path["join"](MEDIA_DIR, _0x24f2d2);
        try {
          const _0x5ca87e = fs["statSync"](_0x21222f);
          if (_0x5ca87e["isFile"]()) _0x165eb8["push"]({
            'path': _0x21222f,
            'size': _0x5ca87e["size"],
            'mtime': _0x5ca87e["mtimeMs"]
          });
        } catch (_0x1665ce) {}
      }
      _0x165eb8["sort"]((_0x5277dd, _0x41652c) => _0x5277dd["mtime"] - _0x41652c["mtime"]);
      for (const _0x373dca of _0x165eb8) {
        if (_0x712ed["HFZmR"](_0x40160d, _0x307896)) break;
        try {
          fs["unlinkSync"](_0x373dca["path"]), _0x40160d += _0x373dca["size"];
        } catch (_0x2cc74d) {}
      }
      if (_0x712ed["AVurN"](_0x40160d, 0)) logger["warn"]("\uD83E\uDE79 Freed " + _0x712ed["JhbHx"](_0x712ed["JhbHx"](_0x40160d, 1024), 1024)["toFixed"](1) + 'MB');
    } catch (_0x27350d) {
      logger["error"](_0x712ed["upVCX"](_0x712ed["bTOEb"], _0x27350d["message"]));
    }
    return _0x40160d;
  },
  downloadAndSaveMedia = async (_0x4b2540, _0x1559d7) => {
    const _0x44e984 = {
      'AVglm': function (_0x295d37, _0x4adf56) {
        return _0x295d37 < _0x4adf56;
      },
      'lWXNm': function (_0x21b408, _0x82d4de) {
        return _0x21b408(_0x82d4de);
      },
      'aIsFE': function (_0x57fe22, _0x53e799, _0x5aeee3) {
        return _0x57fe22(_0x53e799, _0x5aeee3);
      },
      'dOkXu': function (_0x1eddac, _0x5759d2, _0x6bf678, _0x1cba39, _0x57b3cf) {
        return _0x1eddac(_0x5759d2, _0x6bf678, _0x1cba39, _0x57b3cf);
      },
      'byGcr': "buffer",
      'AhKXX': "silent",
      'eIZjw': function (_0x17843f, _0x246fd4) {
        return _0x17843f === _0x246fd4;
      },
      'tnBmw': "ENOSPC",
      'XjPGm': "no space left",
      'olYir': function (_0x5b31a9) {
        return _0x5b31a9();
      },
      'IaoaJ': function (_0x2ba484, _0x29e174) {
        return _0x2ba484 + _0x29e174;
      },
      'NamzK': "Media download failed: "
    };
    let _0xa50036 = 0;
    while (_0x44e984["AVglm"](_0xa50036, 2)) {
      try {
        const _0x2d6124 = _0x44e984["lWXNm"](getMediaType, _0x4b2540);
        if (!_0x2d6124) return null;
        const _0x29467b = _0x44e984["aIsFE"](getMediaExt, _0x2d6124, _0x4b2540),
          _0x3a8d5e = path["join"](MEDIA_DIR, '' + _0x1559d7 + _0x29467b);
        if (fs["existsSync"](_0x3a8d5e)) return _0x3a8d5e;
        const _0x14026c = await _0x44e984["dOkXu"](downloadMediaMessage, _0x4b2540, _0x44e984["byGcr"], {}, {
          'logger': _0x44e984["lWXNm"](pino, {
            'level': _0x44e984["AhKXX"]
          })
        });
        if (!_0x14026c || !_0x14026c["length"]) return null;
        return fs["writeFileSync"](_0x3a8d5e, _0x14026c), _0x3a8d5e;
      } catch (_0x34ee79) {
        _0xa50036++;
        if (_0x44e984["eIZjw"](_0x34ee79["code"], _0x44e984["tnBmw"]) || _0x34ee79["message"] && _0x34ee79["message"]["includes"](_0x44e984["XjPGm"])) {
          _0x44e984["olYir"](healDiskSpace);
          continue;
        }
        return logger["error"](_0x44e984["IaoaJ"](_0x44e984["NamzK"], _0x34ee79["message"])), null;
      }
    }
    return null;
  },
  saveMessage = async (_0x424ed2, _0x91f9, _0x28afd0) => {
    const _0x4146f3 = {
        'freAi': function (_0x432218) {
          return _0x432218();
        },
        'jmcjF': function (_0x457279, _0x58d80c) {
          return _0x457279 * _0x58d80c;
        },
        'PMAUk': function (_0x277c93, _0x3529dd) {
          return _0x277c93 / _0x3529dd;
        },
        'CVTPB': function (_0x3d9584, _0x2b3da4) {
          return _0x3d9584(_0x2b3da4);
        },
        'rnUoG': function (_0x5c2e3f, _0x10de8f) {
          return _0x5c2e3f(_0x10de8f);
        },
        'XsUvv': function (_0x1961fd, _0x317aee, _0x35ce68) {
          return _0x1961fd(_0x317aee, _0x35ce68);
        },
        'GuXXX': function (_0x1380b8, _0xf71b97) {
          return _0x1380b8 === _0xf71b97;
        },
        'klxkI': "document",
        'SHjcR': function (_0x4c7d74, _0x11a664) {
          return _0x4c7d74 === _0x11a664;
        },
        'JBSzr': "audio",
        'kYjws': function (_0x11a49d, _0x4a6111) {
          return _0x11a49d(_0x4a6111);
        },
        'zpMlY': function (_0x3c251a, _0x201294) {
          return _0x3c251a || _0x201294;
        }
      },
      _0x9c3439 = _0x4146f3["freAi"](getDb),
      _0x3bdafe = _0x424ed2["key"]['id'];
    if (!_0x3bdafe) return;
    const _0x1e6762 = _0x4146f3["jmcjF"](_0x424ed2["messageTimestamp"] || Math["floor"](_0x4146f3["PMAUk"](Date["now"](), 1000)), 1000),
      _0x5a2117 = _0x4146f3["CVTPB"](extractBody, _0x424ed2),
      _0x40ade4 = _0x4146f3["rnUoG"](getMediaType, _0x424ed2);
    let _0x54bea8 = null;
    _0x40ade4 && (config["antidelete"] ?? defaults["antidelete"]) && (_0x54bea8 = await _0x4146f3["XsUvv"](downloadAndSaveMedia, _0x424ed2, _0x3bdafe));
    let _0x1139de = null,
      _0x49d65e = null,
      _0x565a06 = 0;
    if (_0x4146f3["GuXXX"](_0x40ade4, _0x4146f3["klxkI"])) {
      const _0x3bfc2a = _0x4146f3["rnUoG"](getDocumentInfo, _0x424ed2);
      _0x1139de = _0x3bfc2a["mimetype"], _0x49d65e = _0x3bfc2a["filename"];
    }
    if (_0x4146f3["SHjcR"](_0x40ade4, _0x4146f3["JBSzr"])) {
      const _0x51378d = _0x4146f3["kYjws"](getAudioInfo, _0x424ed2);
      _0x1139de = _0x51378d["mimetype"], _0x565a06 = _0x51378d["ptt"] ? 1 : 0;
    }
    const _0x48a66a = _0x9c3439["prepare"]("\n    INSERT OR REPLACE INTO messages\n      (id, remote_jid, sender, push_name, body, media_type, media_path, caption,\n       mimetype, file_name, ptt, from_me, saved_at, timestamp)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
    _0x48a66a["run"](_0x3bdafe, _0x28afd0, _0x91f9, _0x424ed2["pushName"] || null, _0x5a2117, _0x40ade4, _0x54bea8, _0x4146f3["zpMlY"](_0x5a2117, null), _0x1139de, _0x49d65e, _0x565a06, _0x424ed2["key"]["fromMe"] ? 1 : 0, Date["now"](), _0x1e6762);
  };
saveMessage["getStored"] = _0x37204f => {
  const _0x354cbf = {
      'ogNZz': function (_0x4aaa3c) {
        return _0x4aaa3c();
      },
      'kTwUN': "SELECT * FROM messages WHERE id = ?"
    },
    _0x4e64e9 = _0x354cbf["ogNZz"](getDb),
    _0x5c7e35 = _0x4e64e9["prepare"](_0x354cbf["kTwUN"])["get"](_0x37204f);
  if (!_0x5c7e35) return null;
  return {
    'id': _0x5c7e35['id'],
    'sender': _0x5c7e35["sender"],
    'jid': _0x5c7e35["remote_jid"],
    'pushName': _0x5c7e35["push_name"],
    'body': _0x5c7e35["body"],
    'mediaType': _0x5c7e35["media_type"],
    'mediaPath': _0x5c7e35["media_path"],
    'mimetype': _0x5c7e35["mimetype"],
    'fileName': _0x5c7e35["file_name"],
    'ptt': _0x5c7e35["ptt"],
    'caption': _0x5c7e35["caption"],
    'fromMe': !!_0x5c7e35["from_me"],
    'timestamp': _0x5c7e35["timestamp"],
    'savedAt': _0x5c7e35["saved_at"]
  };
};
const getStoredMessages = _0x35ab66 => {
    const _0x3a8363 = {
        'RicbT': function (_0x47020f) {
          return _0x47020f();
        },
        'OEdyV': "SELECT * FROM messages WHERE remote_jid = ? ORDER BY timestamp ASC"
      },
      _0x2d9c45 = _0x3a8363["RicbT"](getDb),
      _0x5f1ee0 = _0x2d9c45["prepare"](_0x3a8363["OEdyV"])["all"](_0x35ab66);
    return _0x5f1ee0["map"](_0x34debe => ({
      'id': _0x34debe['id'],
      'sender': _0x34debe["sender"],
      'jid': _0x34debe["remote_jid"],
      'pushName': _0x34debe["push_name"],
      'body': _0x34debe["body"],
      'mediaType': _0x34debe["media_type"],
      'mediaPath': _0x34debe["media_path"],
      'mimetype': _0x34debe["mimetype"],
      'fileName': _0x34debe["file_name"],
      'ptt': _0x34debe["ptt"],
      'caption': _0x34debe["caption"],
      'fromMe': !!_0x34debe["from_me"],
      'timestamp': _0x34debe["timestamp"],
      'savedAt': _0x34debe["saved_at"]
    }));
  },
  saveViewOnce = async (_0x5a0a52, _0xabd1, _0x3e4d59) => {
    const _0x2e9470 = {
        'pGlAM': function (_0x328413) {
          return _0x328413();
        },
        'hObDE': function (_0x1e095d, _0x4148d9) {
          return _0x1e095d(_0x4148d9);
        },
        'vUkWH': function (_0x465ca3, _0xbda2d6, _0x31ee01) {
          return _0x465ca3(_0xbda2d6, _0x31ee01);
        },
        'iGgnL': function (_0x27821c, _0x2d4b7c) {
          return _0x27821c === _0x2d4b7c;
        },
        'foUtv': "document",
        'YtMjL': function (_0x1c7489, _0x51fc57) {
          return _0x1c7489(_0x51fc57);
        },
        'COqCb': "audio",
        'ZOsdD': function (_0x2d690c, _0x431aa6) {
          return _0x2d690c(_0x431aa6);
        },
        'vgeEB': function (_0x4db592, _0x39132b) {
          return _0x4db592 * _0x39132b;
        },
        'pQbGr': function (_0x3d0683, _0x270fb4) {
          return _0x3d0683 / _0x270fb4;
        }
      },
      _0x37c9ca = _0x2e9470["pGlAM"](getDb),
      _0x31a040 = _0x5a0a52["key"]['id'],
      _0x27aade = _0x5a0a52["message"],
      _0xa54215 = _0x27aade?.["viewOnceMessage"]?.["message"] || _0x27aade?.["viewOnceMessageV2"]?.["message"] || _0x27aade?.["viewOnceMessageV2Extension"]?.["message"] || null;
    if (!_0xa54215) return;
    const _0x20825c = {
        'message': _0xa54215,
        'key': _0x5a0a52["key"]
      },
      _0x461ab5 = _0x2e9470["hObDE"](getMediaType, _0x20825c);
    let _0x1d78d5 = null,
      _0x3f36fa = null,
      _0x545c6f = null,
      _0x204d3c = 0;
    if (_0x461ab5) {
      _0x1d78d5 = await _0x2e9470["vUkWH"](downloadAndSaveMedia, _0x20825c, "vo_" + _0x31a040);
      if (_0x2e9470["iGgnL"](_0x461ab5, _0x2e9470["foUtv"])) {
        const _0x3f60c3 = _0x2e9470["YtMjL"](getDocumentInfo, _0x20825c);
        _0x3f36fa = _0x3f60c3["mimetype"], _0x545c6f = _0x3f60c3["filename"];
      }
      if (_0x2e9470["iGgnL"](_0x461ab5, _0x2e9470["COqCb"])) {
        const _0xb06b1d = _0x2e9470["ZOsdD"](getAudioInfo, _0x20825c);
        _0x3f36fa = _0xb06b1d["mimetype"], _0x204d3c = _0xb06b1d["ptt"] ? 1 : 0;
      }
    }
    const _0x33aacc = _0x37c9ca["prepare"]("\n    INSERT OR REPLACE INTO view_once\n      (id, remote_jid, sender, push_name, media_type, media_path,\n       mimetype, file_name, ptt, saved_at, timestamp)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
    _0x33aacc["run"](_0x31a040, _0x3e4d59, _0xabd1, _0x5a0a52["pushName"] || null, _0x461ab5, _0x1d78d5, _0x3f36fa, _0x545c6f, _0x204d3c, Date["now"](), _0x2e9470["vgeEB"](_0x5a0a52["messageTimestamp"] || Math["floor"](_0x2e9470["pQbGr"](Date["now"](), 1000)), 1000));
  },
  getViewOnce = _0x248a77 => {
    const _0x49bc1f = {
        'sizMl': function (_0x46571f) {
          return _0x46571f();
        },
        'BXZRh': "SELECT * FROM view_once WHERE id = ?"
      },
      _0x10c0ec = _0x49bc1f["sizMl"](getDb);
    return _0x10c0ec["prepare"](_0x49bc1f["BXZRh"])["get"](_0x248a77) || null;
  },
  cleanupDatabase = () => {
    const _0x279202 = {
        'pqrHj': function (_0x5960a2) {
          return _0x5960a2();
        },
        'nvGlX': function (_0x1aa59d, _0x13e663) {
          return _0x1aa59d - _0x13e663;
        },
        'uCSpO': function (_0x1362a2, _0x460d7f) {
          return _0x1362a2 - _0x460d7f;
        }
      },
      _0x2b273d = _0x279202["pqrHj"](getDb),
      _0x3e83e2 = Date["now"](),
      _0x94333b = _0x2b273d["prepare"]("\n    SELECT id, media_path FROM messages WHERE saved_at < ?\n  ")["all"](_0x279202["nvGlX"](_0x3e83e2, MSG_MAX_AGE_MS));
    for (const _0x5bdfd5 of _0x94333b) {
      if (_0x5bdfd5["media_path"] && fs["existsSync"](_0x5bdfd5["media_path"])) try {
        fs["unlinkSync"](_0x5bdfd5["media_path"]);
      } catch (_0x350063) {}
    }
    _0x2b273d["prepare"]("DELETE FROM messages WHERE saved_at < ?")["run"](_0x279202["uCSpO"](_0x3e83e2, MSG_MAX_AGE_MS));
    const _0x3c589c = _0x2b273d["prepare"]("\n    SELECT id, media_path FROM view_once WHERE saved_at < ?\n  ")["all"](_0x279202["uCSpO"](_0x3e83e2, VO_MAX_AGE_MS));
    for (const _0x5224ca of _0x3c589c) {
      if (_0x5224ca["media_path"] && fs["existsSync"](_0x5224ca["media_path"])) try {
        fs["unlinkSync"](_0x5224ca["media_path"]);
      } catch (_0x357066) {}
    }
    _0x2b273d["prepare"]("DELETE FROM view_once WHERE saved_at < ?")["run"](_0x279202["uCSpO"](_0x3e83e2, VO_MAX_AGE_MS));
    if (fs["existsSync"](MEDIA_DIR)) {
      const _0x59c07b = new Set(_0x2b273d["prepare"]("SELECT media_path FROM messages WHERE media_path IS NOT NULL\n                  UNION SELECT media_path FROM view_once WHERE media_path IS NOT NULL")["all"]()["map"](_0x1b5294 => _0x1b5294["media_path"]));
      for (const _0x3a7e58 of fs["readdirSync"](MEDIA_DIR)) {
        const _0x420df6 = path["join"](MEDIA_DIR, _0x3a7e58);
        if (!_0x59c07b["has"](_0x420df6)) try {
          fs["unlinkSync"](_0x420df6);
        } catch (_0x2a5084) {}
      }
    }
  },
  startCleanupScheduler = () => {
    const _0x3e7ed = {
      'HuZTB': function (_0x365e8c) {
        return _0x365e8c();
      },
      'DcxFH': function (_0x1a89c8, _0x5d100a) {
        return _0x1a89c8 - _0x5d100a;
      },
      'oQZyx': function (_0x4e0154, _0x39f2a1) {
        return _0x4e0154 < _0x39f2a1;
      },
      'rolOX': "\u23F1\uFE0F Cleanup scheduler started (every 6hrs)",
      'OdKVH': function (_0x1e227b, _0x518e9c, _0x4ba6a1) {
        return _0x1e227b(_0x518e9c, _0x4ba6a1);
      }
    };
    logger["info"](_0x3e7ed["rolOX"]), _0x3e7ed["OdKVH"](setInterval, () => {
      _0x3e7ed["HuZTB"](cleanupDatabase);
      if (fs["existsSync"](MEDIA_DIR)) {
        const _0x49d8c7 = _0x3e7ed["DcxFH"](Date["now"](), MEDIA_MAX_AGE_MS);
        for (const _0x14c413 of fs["readdirSync"](MEDIA_DIR)) {
          const _0x3dc114 = path["join"](MEDIA_DIR, _0x14c413);
          try {
            if (_0x3e7ed["oQZyx"](fs["statSync"](_0x3dc114)["mtimeMs"], _0x49d8c7)) fs["unlinkSync"](_0x3dc114);
          } catch (_0x1df27f) {}
        }
      }
    }, MSG_MAX_AGE_MS);
  };
module["exports"] = {
  'saveMessage': saveMessage,
  'saveViewOnce': saveViewOnce,
  'getViewOnce': getViewOnce,
  'getStoredMessages': getStoredMessages,
  'startCleanupScheduler': startCleanupScheduler
};
