const fs = require('fs'),
  path = require("path"),
  {
    downloadMediaMessage,
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  pino = require("pino"),
  logger = require("./logger"),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    getDb
  } = require("./database"),
  {
    get,
    run
  } = require("./configContext"),
  MEDIA_MAX_AGE_MS = 21600000,
  MSG_MAX_AGE_MS = 21600000,
  VO_MAX_AGE_MS = 86400000,
  getBaseDir = () => {
    const _0x550834 = {
        'iVPFH': function (_0x55f0d7) {
          return _0x55f0d7();
        }
      },
      _0x1b0c2e = _0x550834["iVPFH"](get);
    return _0x1b0c2e["baseDir"] || path["join"](__dirname, '..');
  },
  getMediaDir = () => {
    const _0x52cc41 = {
        'QXyfk': function (_0x5b968a) {
          return _0x5b968a();
        },
        'PsHpg': "src",
        'tpKZs': "session_media"
      },
      _0x23f0cc = path["join"](_0x52cc41["QXyfk"](getBaseDir), _0x52cc41["PsHpg"], _0x52cc41["tpKZs"]);
    if (!fs["existsSync"](_0x23f0cc)) fs["mkdirSync"](_0x23f0cc, {
      'recursive': !![]
    });
    return _0x23f0cc;
  },
  extractBody = _0x369c70 => {
    const _0x43df1f = _0x369c70["message"];
    if (!_0x43df1f) return '';
    return _0x43df1f["conversation"] || _0x43df1f["extendedTextMessage"]?.["text"] || _0x43df1f["imageMessage"]?.["caption"] || _0x43df1f["videoMessage"]?.["caption"] || _0x43df1f["documentMessage"]?.["caption"] || '';
  },
  getMediaType = _0x3db06b => {
    const _0xa3c662 = {
        'DxyKl': "image",
        'UGyHR': "video",
        'Ycfsn': "audio",
        'OEPgJ': "document",
        'lcXjn': "sticker"
      },
      _0x382fae = _0x3db06b["message"];
    if (!_0x382fae) return null;
    if (_0x382fae["imageMessage"]) return _0xa3c662["DxyKl"];
    if (_0x382fae["videoMessage"]) return _0xa3c662["UGyHR"];
    if (_0x382fae["audioMessage"]) return _0xa3c662["Ycfsn"];
    if (_0x382fae["documentMessage"]) return _0xa3c662["OEPgJ"];
    if (_0x382fae["stickerMessage"]) return _0xa3c662["lcXjn"];
    return null;
  },
  getDocumentInfo = _0x2d1e73 => {
    const _0xf8798e = {
        'ttIWj': ".bin",
        'axziH': "application/octet-stream",
        'DmHlZ': ".pdf",
        'tCixo': ".zip",
        'jTXwY': ".rar",
        'sWDoS': ".7z",
        'qkLmt': ".tar",
        'hhprV': ".gz",
        'vKTHY': ".doc",
        'syNvZ': ".docx",
        'utFKJ': ".xls",
        'dXooD': ".xlsx",
        'BuPzH': ".ppt",
        'pNiqx': ".pptx",
        'mupJF': ".txt",
        'kwBIW': ".csv",
        'PUlqn': ".html",
        'EHYSJ': ".json",
        'HuXap': ".js",
        'yTYgP': ".xml",
        'xMbXd': ".epub",
        'FdLIw': ".apk",
        'ViIXN': ".exe",
        'FFhvU': ".sh",
        'ZImQy': ".svg"
      },
      _0x4c3067 = _0x2d1e73["message"]?.["documentMessage"];
    if (!_0x4c3067) return {
      'ext': _0xf8798e["ttIWj"],
      'mimetype': _0xf8798e["axziH"],
      'filename': null
    };
    const _0x2f7bfe = {
        'application/pdf': _0xf8798e["DmHlZ"],
        'application/zip': _0xf8798e["tCixo"],
        'application/x-zip-compressed': _0xf8798e["tCixo"],
        'application/vnd.rar': _0xf8798e["jTXwY"],
        'application/x-rar-compressed': _0xf8798e["jTXwY"],
        'application/x-7z-compressed': _0xf8798e["sWDoS"],
        'application/x-tar': _0xf8798e["qkLmt"],
        'application/gzip': _0xf8798e["hhprV"],
        'application/msword': _0xf8798e["vKTHY"],
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document': _0xf8798e["syNvZ"],
        'application/vnd.ms-excel': _0xf8798e["utFKJ"],
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': _0xf8798e["dXooD"],
        'application/vnd.ms-powerpoint': _0xf8798e["BuPzH"],
        'application/vnd.openxmlformats-officedocument.presentationml.presentation': _0xf8798e["pNiqx"],
        'text/plain': _0xf8798e["mupJF"],
        'text/csv': _0xf8798e["kwBIW"],
        'text/html': _0xf8798e["PUlqn"],
        'application/json': _0xf8798e["EHYSJ"],
        'application/javascript': _0xf8798e["HuXap"],
        'application/xml': _0xf8798e["yTYgP"],
        'application/epub+zip': _0xf8798e["xMbXd"],
        'application/vnd.android.package-archive': _0xf8798e["FdLIw"],
        'application/x-msdownload': _0xf8798e["ViIXN"],
        'application/x-sh': _0xf8798e["FFhvU"],
        'image/svg+xml': _0xf8798e["ZImQy"]
      },
      _0x321fa8 = _0x2f7bfe[_0x4c3067["mimetype"]] || _0x4c3067["fileName"]?.["match"](/\.[^.]+$/)?.[0] || _0xf8798e["ttIWj"];
    return {
      'ext': _0x321fa8,
      'mimetype': _0x4c3067["mimetype"] || _0xf8798e["axziH"],
      'filename': _0x4c3067["fileName"] || null
    };
  },
  getAudioInfo = _0xece671 => {
    const _0x3d0b71 = {
        'tVCfv': ".ogg",
        'ZFGet': "audio/ogg; codecs=opus",
        'zghCA': ".mp3",
        'rRaeL': "audio/mpeg"
      },
      _0x7dfc15 = _0xece671["message"]?.["audioMessage"];
    if (!_0x7dfc15) return {
      'ext': _0x3d0b71["tVCfv"],
      'mimetype': _0x3d0b71["ZFGet"],
      'ptt': ![]
    };
    return {
      'ext': _0x7dfc15["ptt"] ? _0x3d0b71["tVCfv"] : _0x3d0b71["zghCA"],
      'mimetype': _0x7dfc15["mimetype"] || (_0x7dfc15["ptt"] ? _0x3d0b71["ZFGet"] : _0x3d0b71["rRaeL"]),
      'ptt': _0x7dfc15["ptt"] ?? ![]
    };
  },
  getMediaExt = (_0x5f4a1f, _0x50f8e0) => {
    const _0x4f579d = {
      'kwhyA': "image",
      'izDeW': ".jpg",
      'ctDIX': "video",
      'rTWSn': ".mp4",
      'JJlaL': "sticker",
      'pFGXN': ".webp",
      'wQylP': "audio",
      'dSqWF': function (_0x317e12, _0x435270) {
        return _0x317e12(_0x435270);
      },
      'nwoNa': "document",
      'ItpCD': ".bin"
    };
    switch (_0x5f4a1f) {
      case _0x4f579d["kwhyA"]:
        return _0x4f579d["izDeW"];
      case _0x4f579d["ctDIX"]:
        return _0x4f579d["rTWSn"];
      case _0x4f579d["JJlaL"]:
        return _0x4f579d["pFGXN"];
      case _0x4f579d["wQylP"]:
        return _0x4f579d["dSqWF"](getAudioInfo, _0x50f8e0)["ext"];
      case _0x4f579d["nwoNa"]:
        return _0x4f579d["dSqWF"](getDocumentInfo, _0x50f8e0)["ext"];
      default:
        return _0x4f579d["ItpCD"];
    }
  },
  healDiskSpace = () => {
    const _0x224a41 = {
        'hCNoz': function (_0x561ca9, _0xff24ec) {
          return _0x561ca9 * _0xff24ec;
        },
        'GyngA': function (_0x113cfd, _0x5d324a) {
          return _0x113cfd + _0x5d324a;
        },
        'KcqLf': function (_0x5b0ee3) {
          return _0x5b0ee3();
        },
        'RWiTe': function (_0x40f868, _0x456a79) {
          return _0x40f868 >= _0x456a79;
        },
        'yvcRZ': function (_0x2aee0c, _0xbd9db4) {
          return _0x2aee0c > _0xbd9db4;
        },
        'EVMbO': function (_0x4bc270, _0x56b37b) {
          return _0x4bc270 / _0x56b37b;
        },
        'TrcFY': function (_0x4e232d, _0xad4c30) {
          return _0x4e232d / _0xad4c30;
        },
        'UgCRl': "Heal error: "
      },
      _0x15dbeb = _0x224a41["hCNoz"](_0x224a41["hCNoz"](_0x224a41["GyngA"](100, _0x224a41["hCNoz"](Math["random"](), 100)), 1024), 1024);
    let _0x1a8f72 = 0;
    try {
      const _0x14f33b = _0x224a41["KcqLf"](getMediaDir),
        _0x1a0ffe = [];
      if (fs["existsSync"](_0x14f33b)) for (const _0x5f481b of fs["readdirSync"](_0x14f33b)) {
        const _0x99a14b = path["join"](_0x14f33b, _0x5f481b);
        try {
          const _0xa758ea = fs["statSync"](_0x99a14b);
          if (_0xa758ea["isFile"]()) _0x1a0ffe["push"]({
            'path': _0x99a14b,
            'size': _0xa758ea["size"],
            'mtime': _0xa758ea["mtimeMs"]
          });
        } catch (_0x34e9ad) {}
      }
      _0x1a0ffe["sort"]((_0x502254, _0x3c39e2) => _0x502254["mtime"] - _0x3c39e2["mtime"]);
      for (const _0x562ee9 of _0x1a0ffe) {
        if (_0x224a41["RWiTe"](_0x1a8f72, _0x15dbeb)) break;
        try {
          fs["unlinkSync"](_0x562ee9["path"]), _0x1a8f72 += _0x562ee9["size"];
        } catch (_0x3edfd2) {}
      }
      if (_0x224a41["yvcRZ"](_0x1a8f72, 0)) logger["warn"]("\uD83E\uDE79 Freed " + _0x224a41["EVMbO"](_0x224a41["TrcFY"](_0x1a8f72, 1024), 1024)["toFixed"](1) + 'MB');
    } catch (_0x495d1a) {
      logger["error"](_0x224a41["GyngA"](_0x224a41["UgCRl"], _0x495d1a["message"]));
    }
    return _0x1a8f72;
  },
  downloadAndSaveMedia = async (_0x520ab0, _0x70e86f) => {
    const _0x3462de = {
      'oBlAC': function (_0x474ed6, _0x26d127) {
        return _0x474ed6 < _0x26d127;
      },
      'kFfIk': function (_0x5aaa76, _0x2d3e73) {
        return _0x5aaa76(_0x2d3e73);
      },
      'bztGT': function (_0x1aa11e, _0x3ac487, _0x160af2) {
        return _0x1aa11e(_0x3ac487, _0x160af2);
      },
      'dVhoR': function (_0x41cb39) {
        return _0x41cb39();
      },
      'geJGp': function (_0x50381f, _0x2babeb, _0xd107b, _0x441441, _0x2d4b6a) {
        return _0x50381f(_0x2babeb, _0xd107b, _0x441441, _0x2d4b6a);
      },
      'xbXCi': "buffer",
      'BSgKo': "silent",
      'ZiaNL': function (_0x27e4c2, _0x3ab585) {
        return _0x27e4c2 === _0x3ab585;
      },
      'kReBO': "ENOSPC",
      'VGynR': "no space left",
      'zEwUQ': function (_0x4877bb) {
        return _0x4877bb();
      },
      'NvGRg': function (_0x76b3b4, _0x2370fd) {
        return _0x76b3b4 + _0x2370fd;
      },
      'uSadU': "Media download failed: "
    };
    let _0x4f6c86 = 0;
    while (_0x3462de["oBlAC"](_0x4f6c86, 2)) {
      try {
        const _0x19a094 = _0x3462de["kFfIk"](getMediaType, _0x520ab0);
        if (!_0x19a094) return null;
        const _0x2efc3b = _0x3462de["bztGT"](getMediaExt, _0x19a094, _0x520ab0),
          _0x2ca61d = path["join"](_0x3462de["dVhoR"](getMediaDir), '' + _0x70e86f + _0x2efc3b);
        if (fs["existsSync"](_0x2ca61d)) return _0x2ca61d;
        const _0x407a99 = await _0x3462de["geJGp"](downloadMediaMessage, _0x520ab0, _0x3462de["xbXCi"], {}, {
          'logger': _0x3462de["kFfIk"](pino, {
            'level': _0x3462de["BSgKo"]
          })
        });
        if (!_0x407a99 || !_0x407a99["length"]) return null;
        return fs["writeFileSync"](_0x2ca61d, _0x407a99), _0x2ca61d;
      } catch (_0x52ec8d) {
        _0x4f6c86++;
        if (_0x3462de["ZiaNL"](_0x52ec8d["code"], _0x3462de["kReBO"]) || _0x52ec8d["message"] && _0x52ec8d["message"]["includes"](_0x3462de["VGynR"])) {
          _0x3462de["zEwUQ"](healDiskSpace);
          continue;
        }
        return logger["error"](_0x3462de["NvGRg"](_0x3462de["uSadU"], _0x52ec8d["message"])), null;
      }
    }
    return null;
  },
  saveMessage = async (_0x422280, _0x35c8bb, _0x1ccd0b, _0x23544f = ![]) => {
    const _0x21adcc = {
        'aiVfG': function (_0x33b199) {
          return _0x33b199();
        },
        'fQfFP': function (_0x7a8fb5, _0x452088) {
          return _0x7a8fb5 * _0x452088;
        },
        'wuAEo': function (_0x74c87, _0xa68c97) {
          return _0x74c87 / _0xa68c97;
        },
        'WRPtm': function (_0x1abff3, _0x5cdbe9) {
          return _0x1abff3(_0x5cdbe9);
        },
        'yYIgC': function (_0x5d8d32, _0x53ad08) {
          return _0x5d8d32(_0x53ad08);
        },
        'EJguu': function (_0x1c8091, _0x24a14c, _0x4697c4) {
          return _0x1c8091(_0x24a14c, _0x4697c4);
        },
        'DbgAr': function (_0x5431ba, _0x2ec45d) {
          return _0x5431ba === _0x2ec45d;
        },
        'WxclE': "document",
        'hfTCz': function (_0x57dd8b, _0x389a12) {
          return _0x57dd8b === _0x389a12;
        },
        'JkEyg': "audio",
        'TAVUn': function (_0x2af361, _0x58d829) {
          return _0x2af361 || _0x58d829;
        }
      },
      _0x5aacbc = _0x21adcc["aiVfG"](getDb),
      _0x48dcfa = _0x422280["key"]['id'];
    if (!_0x48dcfa) return;
    const _0x46cf75 = _0x21adcc["fQfFP"](_0x422280["messageTimestamp"] || Math["floor"](_0x21adcc["wuAEo"](Date["now"](), 1000)), 1000),
      _0x992aa5 = _0x21adcc["WRPtm"](extractBody, _0x422280),
      _0x2aa0b0 = _0x21adcc["yYIgC"](getMediaType, _0x422280);
    let _0x359b6a = null;
    _0x2aa0b0 && (_0x23544f || (config["antidelete"] ?? defaults["antidelete"])) && (_0x359b6a = await _0x21adcc["EJguu"](downloadAndSaveMedia, _0x422280, _0x48dcfa));
    let _0x1d633c = null,
      _0x5e8056 = null,
      _0x2b741d = 0;
    if (_0x21adcc["DbgAr"](_0x2aa0b0, _0x21adcc["WxclE"])) {
      const _0x261a90 = _0x21adcc["WRPtm"](getDocumentInfo, _0x422280);
      _0x1d633c = _0x261a90["mimetype"], _0x5e8056 = _0x261a90["filename"];
    }
    if (_0x21adcc["hfTCz"](_0x2aa0b0, _0x21adcc["JkEyg"])) {
      const _0x42000a = _0x21adcc["WRPtm"](getAudioInfo, _0x422280);
      _0x1d633c = _0x42000a["mimetype"], _0x2b741d = _0x42000a["ptt"] ? 1 : 0;
    }
    const _0x19080c = _0x5aacbc["prepare"]("\n    INSERT OR REPLACE INTO messages\n      (id, remote_jid, sender, push_name, body, media_type, media_path, caption,\n       mimetype, file_name, ptt, from_me, saved_at, timestamp)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
    _0x19080c["run"](_0x48dcfa, _0x1ccd0b, _0x35c8bb, _0x422280["pushName"] || null, _0x992aa5, _0x2aa0b0, _0x359b6a, _0x21adcc["TAVUn"](_0x992aa5, null), _0x1d633c, _0x5e8056, _0x2b741d, _0x422280["key"]["fromMe"] ? 1 : 0, Date["now"](), _0x46cf75);
  };
saveMessage["getStored"] = _0x8d774e => {
  const _0x14baad = {
      'WCMxt': function (_0x2a6c7a) {
        return _0x2a6c7a();
      },
      'ygnFr': "SELECT * FROM messages WHERE id = ?"
    },
    _0x3effcd = _0x14baad["WCMxt"](getDb),
    _0x2bb8e4 = _0x3effcd["prepare"](_0x14baad["ygnFr"])["get"](_0x8d774e);
  if (!_0x2bb8e4) return null;
  return {
    'id': _0x2bb8e4['id'],
    'sender': _0x2bb8e4["sender"],
    'jid': _0x2bb8e4["remote_jid"],
    'pushName': _0x2bb8e4["push_name"],
    'body': _0x2bb8e4["body"],
    'mediaType': _0x2bb8e4["media_type"],
    'mediaPath': _0x2bb8e4["media_path"],
    'mimetype': _0x2bb8e4["mimetype"],
    'fileName': _0x2bb8e4["file_name"],
    'ptt': _0x2bb8e4["ptt"],
    'caption': _0x2bb8e4["caption"],
    'fromMe': !!_0x2bb8e4["from_me"],
    'timestamp': _0x2bb8e4["timestamp"],
    'savedAt': _0x2bb8e4["saved_at"]
  };
};
const getStoredMessages = _0x1b115d => {
    const _0x1fd2a6 = {
        'kBEcX': function (_0x376441) {
          return _0x376441();
        },
        'riGaZ': "SELECT * FROM messages WHERE remote_jid = ? ORDER BY timestamp ASC"
      },
      _0x3f6aa9 = _0x1fd2a6["kBEcX"](getDb),
      _0x4a2803 = _0x3f6aa9["prepare"](_0x1fd2a6["riGaZ"])["all"](_0x1b115d);
    return _0x4a2803["map"](_0x47d8f2 => ({
      'id': _0x47d8f2['id'],
      'sender': _0x47d8f2["sender"],
      'jid': _0x47d8f2["remote_jid"],
      'pushName': _0x47d8f2["push_name"],
      'body': _0x47d8f2["body"],
      'mediaType': _0x47d8f2["media_type"],
      'mediaPath': _0x47d8f2["media_path"],
      'mimetype': _0x47d8f2["mimetype"],
      'fileName': _0x47d8f2["file_name"],
      'ptt': _0x47d8f2["ptt"],
      'caption': _0x47d8f2["caption"],
      'fromMe': !!_0x47d8f2["from_me"],
      'timestamp': _0x47d8f2["timestamp"],
      'savedAt': _0x47d8f2["saved_at"]
    }));
  },
  saveViewOnce = async (_0x5d4d2c, _0x22231a, _0x59c649) => {
    const _0x1caf4e = {
        'VHinK': function (_0x2c41f5) {
          return _0x2c41f5();
        },
        'ENoUp': "image",
        'ZyXUO': "video",
        'wcKLW': "audio",
        'RSsre': function (_0xd227f1, _0x2b22cb, _0x24abf4) {
          return _0xd227f1(_0x2b22cb, _0x24abf4);
        },
        'kZpQQ': function (_0x4d554f, _0x386774) {
          return _0x4d554f + _0x386774;
        },
        'ZqTwN': "Download VO failed: ",
        'TZeeG': function (_0x23153b, _0x146e10) {
          return _0x23153b === _0x146e10;
        },
        'YrJhD': ".jpg",
        'orjuX': function (_0x28e813, _0x286531) {
          return _0x28e813 === _0x286531;
        },
        'JahrC': ".mp4",
        'UmRPl': ".ogg",
        'SvlXm': ".mp3",
        'ZqxWq': function (_0x151176) {
          return _0x151176();
        },
        'nzWFR': function (_0x1ccb8a, _0x2458f5) {
          return _0x1ccb8a === _0x2458f5;
        },
        'hwWHp': "image/jpeg",
        'mLsWg': function (_0xf3f7cd, _0x3a0ede) {
          return _0xf3f7cd === _0x3a0ede;
        },
        'lriVq': "video/mp4",
        'flwgp': "audio/ogg; codecs=opus",
        'Yspmr': "audio/mpeg",
        'SnHUJ': function (_0x4277c2, _0x4e7d10) {
          return _0x4277c2 * _0x4e7d10;
        },
        'kfvhD': function (_0xd0a73, _0xad561f) {
          return _0xd0a73 / _0xad561f;
        },
        'NfzPC': "no column named caption",
        'fbQKj': "ALTER TABLE view_once ADD COLUMN caption TEXT",
        'qprFk': "Save VO DB Alter error: ",
        'RuHhR': function (_0x49794a, _0x3f5842) {
          return _0x49794a + _0x3f5842;
        },
        'TCPpR': "Save VO DB error: "
      },
      _0x2936a5 = _0x1caf4e["VHinK"](getDb),
      _0x9d0708 = _0x5d4d2c["key"]['id'],
      _0x2575bf = _0x5d4d2c["message"],
      _0x2d7ea8 = _0x2575bf?.["viewOnceMessage"]?.["message"] || _0x2575bf?.["viewOnceMessageV2"]?.["message"] || _0x2575bf?.["viewOnceMessageV2Extension"]?.["message"] || _0x2575bf;
    if (!_0x2d7ea8) return;
    let _0x584a31 = null;
    if (_0x2d7ea8["imageMessage"]) _0x584a31 = _0x1caf4e["ENoUp"];else {
      if (_0x2d7ea8["videoMessage"]) _0x584a31 = _0x1caf4e["ZyXUO"];else {
        if (_0x2d7ea8["audioMessage"]) _0x584a31 = _0x1caf4e["wcKLW"];
      }
    }
    if (!_0x584a31) return;
    const _0x5a69de = _0x2d7ea8[_0x584a31 + "Message"];
    let _0x40e8b1 = null;
    try {
      const _0x4cca99 = await _0x1caf4e["RSsre"](downloadContentFromMessage, _0x5a69de, _0x584a31);
      _0x40e8b1 = Buffer["from"]([]);
      for await (const _0x2ace4f of _0x4cca99) {
        _0x40e8b1 = Buffer["concat"]([_0x40e8b1, _0x2ace4f]);
      }
    } catch (_0x1fa8fa) {
      logger["error"](_0x1caf4e["kZpQQ"](_0x1caf4e["ZqTwN"], _0x1fa8fa["message"]));
      return;
    }
    const _0x100d4f = _0x1caf4e["TZeeG"](_0x584a31, _0x1caf4e["ENoUp"]) ? _0x1caf4e["YrJhD"] : _0x1caf4e["orjuX"](_0x584a31, _0x1caf4e["ZyXUO"]) ? _0x1caf4e["JahrC"] : _0x5a69de["ptt"] ? _0x1caf4e["UmRPl"] : _0x1caf4e["SvlXm"],
      _0x33c2df = path["join"](_0x1caf4e["ZqxWq"](getMediaDir), "vo_" + _0x9d0708 + _0x100d4f);
    fs["writeFileSync"](_0x33c2df, _0x40e8b1);
    let _0x47eeac = _0x5a69de["mimetype"];
    !_0x47eeac && (_0x47eeac = _0x1caf4e["nzWFR"](_0x584a31, _0x1caf4e["ENoUp"]) ? _0x1caf4e["hwWHp"] : _0x1caf4e["mLsWg"](_0x584a31, _0x1caf4e["ZyXUO"]) ? _0x1caf4e["lriVq"] : _0x5a69de["ptt"] ? _0x1caf4e["flwgp"] : _0x1caf4e["Yspmr"]);
    let _0x45f9e8 = _0x5a69de["ptt"] ? 1 : 0,
      _0x4b0937 = _0x5a69de["caption"] || '';
    try {
      const _0x3be02f = _0x2936a5["prepare"]("\n      INSERT OR REPLACE INTO view_once\n        (id, remote_jid, sender, push_name, media_type, media_path,\n         mimetype, file_name, ptt, saved_at, timestamp, caption)\n      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n    ");
      _0x3be02f["run"](_0x9d0708, _0x59c649, _0x22231a, _0x5d4d2c["pushName"] || null, _0x584a31, _0x33c2df, _0x47eeac, null, _0x45f9e8, Date["now"](), _0x1caf4e["SnHUJ"](_0x5d4d2c["messageTimestamp"] || Math["floor"](_0x1caf4e["kfvhD"](Date["now"](), 1000)), 1000), _0x4b0937);
    } catch (_0x102cee) {
      if (_0x102cee["message"]["includes"](_0x1caf4e["NfzPC"])) try {
        _0x2936a5["prepare"](_0x1caf4e["fbQKj"])["run"]();
        const _0x4d3b48 = _0x2936a5["prepare"]("\n          INSERT OR REPLACE INTO view_once\n            (id, remote_jid, sender, push_name, media_type, media_path,\n             mimetype, file_name, ptt, saved_at, timestamp, caption)\n          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n        ");
        _0x4d3b48["run"](_0x9d0708, _0x59c649, _0x22231a, _0x5d4d2c["pushName"] || null, _0x584a31, _0x33c2df, _0x47eeac, null, _0x45f9e8, Date["now"](), _0x1caf4e["SnHUJ"](_0x5d4d2c["messageTimestamp"] || Math["floor"](_0x1caf4e["kfvhD"](Date["now"](), 1000)), 1000), _0x4b0937);
      } catch (_0x2f47ca) {
        logger["error"](_0x1caf4e["kZpQQ"](_0x1caf4e["qprFk"], _0x2f47ca["message"]));
      } else logger["error"](_0x1caf4e["RuHhR"](_0x1caf4e["TCPpR"], _0x102cee["message"]));
    }
  },
  getViewOnce = _0x64f864 => {
    const _0x369c67 = {
        'mcojQ': function (_0x4e63c8) {
          return _0x4e63c8();
        },
        'FZkca': "SELECT * FROM view_once WHERE id = ?"
      },
      _0x1166fe = _0x369c67["mcojQ"](getDb);
    return _0x1166fe["prepare"](_0x369c67["FZkca"])["get"](_0x64f864) || null;
  },
  cleanupDatabase = () => {
    const _0x4c38f7 = {
        'yKbTR': function (_0x4ed047) {
          return _0x4ed047();
        },
        'zPcpR': "SELECT id, media_path FROM messages WHERE saved_at < ?",
        'ghTJZ': function (_0x4a9b03, _0x3e94a4) {
          return _0x4a9b03 - _0x3e94a4;
        },
        'eftBN': "DELETE FROM messages WHERE saved_at < ?",
        'XWbyy': function (_0x72698, _0x5426ad) {
          return _0x72698 - _0x5426ad;
        },
        'fLTHF': "SELECT id, media_path FROM view_once WHERE saved_at < ?",
        'TqVVT': "DELETE FROM view_once WHERE saved_at < ?",
        'vzdet': function (_0x1e1ea0, _0x127b97) {
          return _0x1e1ea0 - _0x127b97;
        }
      },
      _0x58960f = _0x4c38f7["yKbTR"](getDb),
      _0x17c749 = Date["now"](),
      _0x82d81f = _0x58960f["prepare"](_0x4c38f7["zPcpR"])["all"](_0x4c38f7["ghTJZ"](_0x17c749, MSG_MAX_AGE_MS));
    for (const _0xc3f01f of _0x82d81f) {
      if (_0xc3f01f["media_path"] && fs["existsSync"](_0xc3f01f["media_path"])) try {
        fs["unlinkSync"](_0xc3f01f["media_path"]);
      } catch (_0x3b558c) {}
    }
    _0x58960f["prepare"](_0x4c38f7["eftBN"])["run"](_0x4c38f7["XWbyy"](_0x17c749, MSG_MAX_AGE_MS));
    const _0x24ebee = _0x58960f["prepare"](_0x4c38f7["fLTHF"])["all"](_0x4c38f7["XWbyy"](_0x17c749, VO_MAX_AGE_MS));
    for (const _0x4e295a of _0x24ebee) {
      if (_0x4e295a["media_path"] && fs["existsSync"](_0x4e295a["media_path"])) try {
        fs["unlinkSync"](_0x4e295a["media_path"]);
      } catch (_0x87a212) {}
    }
    _0x58960f["prepare"](_0x4c38f7["TqVVT"])["run"](_0x4c38f7["vzdet"](_0x17c749, VO_MAX_AGE_MS));
    const _0x124486 = _0x4c38f7["yKbTR"](getMediaDir);
    if (fs["existsSync"](_0x124486)) {
      const _0x28c60a = new Set(_0x58960f["prepare"]("SELECT media_path FROM messages WHERE media_path IS NOT NULL\n                  UNION SELECT media_path FROM view_once WHERE media_path IS NOT NULL")["all"]()["map"](_0x36ce31 => _0x36ce31["media_path"]));
      for (const _0x151039 of fs["readdirSync"](_0x124486)) {
        const _0x485de2 = path["join"](_0x124486, _0x151039);
        if (!_0x28c60a["has"](_0x485de2)) try {
          fs["unlinkSync"](_0x485de2);
        } catch (_0x3510e4) {}
      }
    }
  },
  startCleanupScheduler = () => {
    const _0x12045f = {
      'HfALe': function (_0x13abbd) {
        return _0x13abbd();
      },
      'AjvrQ': function (_0x55d67f) {
        return _0x55d67f();
      },
      'UMUSP': function (_0x4c1c52, _0x2f1430) {
        return _0x4c1c52 - _0x2f1430;
      },
      'zicgs': function (_0x1d46dc, _0x1f3408) {
        return _0x1d46dc < _0x1f3408;
      },
      'jUaUH': function (_0x4efa90, _0x59a3a0, _0x288026) {
        return _0x4efa90(_0x59a3a0, _0x288026);
      },
      'GgjyM': "\u23F1\uFE0F Cleanup scheduler started (every 6hrs)",
      'sjJfw': function (_0x491221, _0x6bd6ab, _0x1de3b8) {
        return _0x491221(_0x6bd6ab, _0x1de3b8);
      }
    };
    logger["info"](_0x12045f["GgjyM"]);
    const _0x54b87c = _0x12045f["AjvrQ"](get);
    _0x12045f["sjJfw"](setInterval, () => {
      _0x12045f["jUaUH"](run, _0x54b87c, () => {
        _0x12045f["HfALe"](cleanupDatabase);
        const _0x1838f7 = _0x12045f["AjvrQ"](getMediaDir);
        if (fs["existsSync"](_0x1838f7)) {
          const _0x8cf7d4 = _0x12045f["UMUSP"](Date["now"](), MEDIA_MAX_AGE_MS);
          for (const _0x345025 of fs["readdirSync"](_0x1838f7)) {
            const _0x11a9bd = path["join"](_0x1838f7, _0x345025);
            try {
              if (_0x12045f["zicgs"](fs["statSync"](_0x11a9bd)["mtimeMs"], _0x8cf7d4)) fs["unlinkSync"](_0x11a9bd);
            } catch (_0x2354e1) {}
          }
        }
      });
    }, MSG_MAX_AGE_MS);
  };
module["exports"] = {
  'saveMessage': saveMessage,
  'saveViewOnce': saveViewOnce,
  'getViewOnce': getViewOnce,
  'getStoredMessages': getStoredMessages,
  'startCleanupScheduler': startCleanupScheduler
};
