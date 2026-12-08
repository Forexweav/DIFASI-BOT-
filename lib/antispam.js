'use strict';

const {
    jidToNum,
    isBotAdmin,
    isSenderAdmin,
    getGroupSettings
  } = require("./utils"),
  {
    get
  } = require("./configContext"),
  WINDOW_MS = 10000,
  MIN_MSGS = 3,
  MIN_GAP_MS = 3000,
  DEFERRED_MSG_DELAY = 4000,
  MEDIA_TYPES = new Set(["imageMessage", "videoMessage", "audioMessage", "documentMessage", "stickerMessage"]),
  isMediaType = (_0x2bc1c8, _0x19fc13) => {
    if (MEDIA_TYPES["has"](_0x2bc1c8)) return !![];
    const _0x1ffe0a = _0x19fc13?.["message"]?.[_0x2bc1c8]?.["message"];
    if (_0x1ffe0a) return MEDIA_TYPES["has"](Object["keys"](_0x1ffe0a)[0]);
    return ![];
  },
  isStickerType = (_0x44eabb, _0x3d0c7a) => {
    const _0x181cd5 = {
      'kZAVs': function (_0x573fe4, _0x4cc88f) {
        return _0x573fe4 === _0x4cc88f;
      },
      'aYnZI': "stickerMessage"
    };
    if (_0x181cd5["kZAVs"](_0x44eabb, _0x181cd5["aYnZI"])) return !![];
    return !!_0x3d0c7a?.["message"]?.[_0x44eabb]?.["message"]?.["stickerMessage"];
  },
  instances = new Map();
function getBaseDir() {
  const _0x9b64c2 = {
      'TdYNh': function (_0x338ebd) {
        return _0x338ebd();
      },
      'EzgkF': "default"
    },
    _0x2b9a14 = _0x9b64c2["TdYNh"](get);
  return _0x2b9a14["baseDir"] || _0x9b64c2["EzgkF"];
}
function getInstance() {
  const _0x4c610f = {
      'Daqra': function (_0x1af318) {
        return _0x1af318();
      }
    },
    _0x53c3fd = _0x4c610f["Daqra"](getBaseDir);
  return !instances["has"](_0x53c3fd) && instances["set"](_0x53c3fd, new AntiSpam()), instances["get"](_0x53c3fd);
}
class AntiSpam {
  constructor() {
    this["userHistory"] = new Map(), this["recentlyNuked"] = new Set(), this["nukeQueue"] = [], this["_startIntervals"]();
  }
  ["_startIntervals"]() {
    const _0x529ef6 = {
      'ScveU': function (_0x206079, _0x3f8cf4) {
        return _0x206079 === _0x3f8cf4;
      },
      'RFtYZ': function (_0x53cae4, _0x374911) {
        return _0x53cae4 > _0x374911;
      },
      'hNYlS': function (_0x3b1e91, _0x1ee088) {
        return _0x3b1e91 <= _0x1ee088;
      },
      'RbByF': function (_0x4467ca, _0x51f00a, _0x4eb424) {
        return _0x4467ca(_0x51f00a, _0x4eb424);
      },
      'FjFSO': function (_0x5b466e, _0x563f3b) {
        return _0x5b466e * _0x563f3b;
      },
      'FXSMq': function (_0x1fd01c, _0x47a7d0, _0x1d498e) {
        return _0x1fd01c(_0x47a7d0, _0x1d498e);
      },
      'EUzqO': function (_0x5e58f4, _0x27084a, _0x329986) {
        return _0x5e58f4(_0x27084a, _0x329986);
      }
    };
    _0x529ef6["RbByF"](setInterval, () => {
      const _0x18e2bf = Date["now"]();
      for (const [_0x4903b7, _0x300679] of this["userHistory"]["entries"]()) {
        const _0x2a94ef = _0x300679["filter"](_0xe0eb4e => _0x18e2bf - _0xe0eb4e["time"] < WINDOW_MS);
        if (_0x529ef6["ScveU"](_0x2a94ef["length"], 0)) this["userHistory"]["delete"](_0x4903b7);else this["userHistory"]["set"](_0x4903b7, _0x2a94ef);
      }
    }, _0x529ef6["FjFSO"](60, 1000)), _0x529ef6["FXSMq"](setInterval, () => this["recentlyNuked"]["clear"](), _0x529ef6["FjFSO"](_0x529ef6["FjFSO"](5, 60), 1000)), _0x529ef6["EUzqO"](setInterval, async () => {
      const _0x1fe99e = Date["now"]();
      while (_0x529ef6["RFtYZ"](this["nukeQueue"]["length"], 0) && _0x529ef6["hNYlS"](this["nukeQueue"][0]["sendAt"], _0x1fe99e)) {
        const {
          sock: _0x303975,
          jid: _0x354b39,
          text: _0x3868da,
          mentions: _0x1ac0e2
        } = this["nukeQueue"]["shift"]();
        try {
          await _0x303975["sendMessage"](_0x354b39, {
            'text': _0x3868da,
            'mentions': _0x1ac0e2
          });
        } catch (_0x2f28e3) {}
      }
    }, 1000);
  }
  ["queueNukeMessage"](_0x58b46b, _0x19b626, _0x5c3860, _0x40057e) {
    const _0x3abda3 = {
      'AMcLV': function (_0x124a64, _0x3f289a) {
        return _0x124a64 + _0x3f289a;
      }
    };
    this["nukeQueue"]["push"]({
      'sock': _0x58b46b,
      'jid': _0x19b626,
      'text': _0x5c3860,
      'mentions': _0x40057e,
      'sendAt': _0x3abda3["AMcLV"](Date["now"](), DEFERRED_MSG_DELAY)
    }), this["nukeQueue"]["sort"]((_0x5e9236, _0x28d5c4) => _0x5e9236["sendAt"] - _0x28d5c4["sendAt"]);
  }
  ["checkSpam"](_0x29b07d, _0x98d529, _0x3549d6) {
    const _0x161b2b = {
      'rUfgp': function (_0x13ce96, _0x298444, _0x30f6e1) {
        return _0x13ce96(_0x298444, _0x30f6e1);
      },
      'rHvUY': "sticker",
      'RMpEI': function (_0x37d1f6, _0x2725b8, _0x2061a9) {
        return _0x37d1f6(_0x2725b8, _0x2061a9);
      },
      'oRFxV': "media",
      'BetXb': "text",
      'crfzb': function (_0x50d4c2, _0xe8a15b) {
        return _0x50d4c2 < _0xe8a15b;
      },
      'DlEau': function (_0x550f6a, _0x4bc2af) {
        return _0x550f6a < _0x4bc2af;
      },
      'bcPCi': function (_0x54e58b, _0x4b44fa) {
        return _0x54e58b - _0x4b44fa;
      },
      'utLQw': function (_0x5651cb, _0x176f3f) {
        return _0x5651cb / _0x176f3f;
      },
      'ZXWMA': function (_0x1dd2e7, _0x4a55ea) {
        return _0x1dd2e7 - _0x4a55ea;
      },
      'ZvHTR': function (_0x454929, _0x250df1) {
        return _0x454929 < _0x250df1;
      },
      'kYFyo': function (_0x1aaed3, _0x3e9c24) {
        return _0x1aaed3 + _0x3e9c24;
      }
    };
    if (this["recentlyNuked"]["has"](_0x29b07d)) return {
      'spam': ![],
      'type': null
    };
    const _0x52515f = Date["now"](),
      _0x5c3486 = _0x161b2b["rUfgp"](isStickerType, _0x98d529, _0x3549d6) ? _0x161b2b["rHvUY"] : _0x161b2b["RMpEI"](isMediaType, _0x98d529, _0x3549d6) ? _0x161b2b["oRFxV"] : _0x161b2b["BetXb"];
    let _0x125b81 = this["userHistory"]["get"](_0x29b07d) || [];
    _0x125b81["push"]({
      'time': _0x52515f,
      'type': _0x5c3486
    }), _0x125b81 = _0x125b81["filter"](_0x127d86 => _0x52515f - _0x127d86["time"] < WINDOW_MS), this["userHistory"]["set"](_0x29b07d, _0x125b81);
    if (_0x161b2b["crfzb"](_0x125b81["length"], MIN_MSGS)) return {
      'spam': ![],
      'type': null
    };
    let _0x189d4a = 0;
    for (let _0x1f3174 = 1; _0x161b2b["DlEau"](_0x1f3174, _0x125b81["length"]); _0x1f3174++) {
      _0x189d4a += _0x161b2b["bcPCi"](_0x125b81[_0x1f3174]["time"], _0x125b81[_0x161b2b["bcPCi"](_0x1f3174, 1)]["time"]);
    }
    const _0x575b8d = _0x161b2b["utLQw"](_0x189d4a, _0x161b2b["ZXWMA"](_0x125b81["length"], 1)),
      _0x1da5ff = _0x161b2b["ZvHTR"](_0x575b8d, MIN_GAP_MS);
    if (_0x1da5ff) {
      this["recentlyNuked"]["add"](_0x29b07d);
      const _0x122501 = {};
      for (const _0xcdbe6a of _0x125b81) _0x122501[_0xcdbe6a["type"]] = _0x161b2b["kYFyo"](_0x122501[_0xcdbe6a["type"]] || 0, 1);
      const _0xe0e7c4 = Object["entries"](_0x122501)["sort"]((_0x181e2b, _0x49b48e) => _0x49b48e[1] - _0x181e2b[1])[0][0];
      return this["userHistory"]["delete"](_0x29b07d), {
        'spam': !![],
        'type': _0xe0e7c4
      };
    }
    return {
      'spam': ![],
      'type': null
    };
  }
  async ["enforceAntiSpam"](_0x415c57, _0x248bc3, _0x581f2f) {
    const _0x3d7fe7 = {
      'BvCiY': function (_0x5205c7, _0x8b858d, _0x5a0f3f) {
        return _0x5205c7(_0x8b858d, _0x5a0f3f);
      },
      'rRNyq': function (_0x4d34c0, _0xd46a0c) {
        return _0x4d34c0(_0xd46a0c);
      },
      'laQOS': function (_0x25a7b0, _0x45f790, _0x38ba40, _0x1eb257) {
        return _0x25a7b0(_0x45f790, _0x38ba40, _0x1eb257);
      },
      'AUmId': function (_0xbf50c4, _0x2f2dfc) {
        return _0xbf50c4 === _0x2f2dfc;
      },
      'qjMwg': "sticker",
      'ktNRD': "sticker spam",
      'AUiuO': function (_0x1102d6, _0x3435c5) {
        return _0x1102d6 === _0x3435c5;
      },
      'TiiQe': "media",
      'dVIUE': "media spam",
      'TRzHh': "spam",
      'poxCA': "remove"
    };
    try {
      const _0x18ada5 = await _0x3d7fe7["BvCiY"](isBotAdmin, _0x415c57, _0x581f2f);
      if (!_0x18ada5) return ![];
      const _0x1e7395 = _0x3d7fe7["rRNyq"](getGroupSettings, _0x581f2f);
      if (!_0x1e7395["antispam"]) return ![];
      const _0x2b3a69 = _0x248bc3["key"]["participant"] || _0x248bc3["key"]["remoteJid"];
      if (!_0x2b3a69) return ![];
      if (await _0x3d7fe7["laQOS"](isSenderAdmin, _0x415c57, _0x581f2f, _0x2b3a69)) return ![];
      const _0x276b42 = Object["keys"](_0x248bc3["message"] || {})[0];
      if (!_0x276b42) return ![];
      const {
        spam: _0x4e24ba,
        type: _0x199c37
      } = this["checkSpam"](_0x2b3a69, _0x276b42, _0x248bc3);
      if (!_0x4e24ba) return ![];
      const _0xa2ff7b = _0x3d7fe7["rRNyq"](jidToNum, _0x2b3a69),
        _0x42d687 = _0x3d7fe7["AUmId"](_0x199c37, _0x3d7fe7["qjMwg"]) ? _0x3d7fe7["ktNRD"] : _0x3d7fe7["AUiuO"](_0x199c37, _0x3d7fe7["TiiQe"]) ? _0x3d7fe7["dVIUE"] : _0x3d7fe7["TRzHh"];
      try {
        await _0x415c57["groupParticipantsUpdate"](_0x581f2f, [_0x2b3a69], _0x3d7fe7["poxCA"]);
      } catch (_0x405f62) {
        return ![];
      }
      return this["queueNukeMessage"](_0x415c57, _0x581f2f, "\uD83D\uDEAB @" + _0xa2ff7b + " was nuked for " + _0x42d687 + '!', [_0x2b3a69]), !![];
    } catch (_0x11e2ee) {
      return ![];
    }
  }
}
module["exports"] = {
  'enforceAntiSpam': (_0x312c32, _0x5ed816, _0x1760ca) => getInstance()["enforceAntiSpam"](_0x312c32, _0x5ed816, _0x1760ca),
  'checkSpam': (_0xa2a641, _0x2586fb, _0x2544bc) => getInstance()["checkSpam"](_0xa2a641, _0x2586fb, _0x2544bc)
};
