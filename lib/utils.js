const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext"),
  defaults = require("../defaults"),
  {
    getBotAdminFromStore,
    getSenderAdminFromStore,
    saveGroupStore
  } = require("../functions/baileysStore");
function getBaseDir() {
  const _0x9a1c9c = {
      'hrlmA': function (_0x426df0) {
        return _0x426df0();
      }
    },
    _0x5d4d5e = _0x9a1c9c["hrlmA"](get);
  return _0x5d4d5e["baseDir"] || path["join"](__dirname, '..');
}
const groupCacheMap = new Map(),
  CACHE_TTL_MS = 180000;
function getGroupCache() {
  const _0x11ac7c = {
      'nejxR': function (_0xc51a2d) {
        return _0xc51a2d();
      }
    },
    _0x335e5c = _0x11ac7c["nejxR"](getBaseDir);
  return !groupCacheMap["has"](_0x335e5c) && groupCacheMap["set"](_0x335e5c, new Map()), groupCacheMap["get"](_0x335e5c);
}
const getGroupMetaCached = async (_0x3535dd, _0x70514f) => {
    const _0x2e5aee = {
        'mGEYS': function (_0x2895ef) {
          return _0x2895ef();
        },
        'XwuPX': function (_0x26b402, _0x2c878f) {
          return _0x26b402 < _0x2c878f;
        },
        'yrQTT': function (_0x47bfec, _0x2e8a13) {
          return _0x47bfec - _0x2e8a13;
        }
      },
      _0x3370ad = _0x2e5aee["mGEYS"](getGroupCache),
      _0x4f62a4 = _0x3370ad["get"](_0x70514f),
      _0x2e7150 = Date["now"]();
    if (_0x4f62a4 && _0x2e5aee["XwuPX"](_0x2e5aee["yrQTT"](_0x2e7150, _0x4f62a4['ts']), CACHE_TTL_MS)) return _0x4f62a4["meta"];
    try {
      const _0x14a8c6 = await _0x3535dd["groupMetadata"](_0x70514f);
      return _0x3370ad["set"](_0x70514f, {
        'meta': _0x14a8c6,
        'ts': _0x2e7150
      }), _0x14a8c6;
    } catch (_0x5b767d) {
      if (_0x4f62a4) return _0x4f62a4["meta"];
      return null;
    }
  },
  updateGroupCache = (_0x4afa5f, _0xce3aa6) => {
    const _0x265af9 = {
      'FzJMN': function (_0x13bae7) {
        return _0x13bae7();
      }
    };
    _0x265af9["FzJMN"](getGroupCache)["set"](_0x4afa5f, {
      'meta': _0xce3aa6,
      'ts': Date["now"]()
    });
  },
  invalidateGroupCache = _0x2faf09 => {
    const _0xa4d422 = {
      'FtbBk': function (_0x1c9f1f) {
        return _0x1c9f1f();
      }
    };
    _0xa4d422["FtbBk"](getGroupCache)["delete"](_0x2faf09);
  },
  patchGroupCacheParticipants = (_0x38d1f8, _0x32b8f5) => {
    const _0x784e9c = {
        'pgJuO': function (_0x3b203e) {
          return _0x3b203e();
        },
        'LyDfd': function (_0x41ae12, _0x568889) {
          return _0x41ae12(_0x568889);
        }
      },
      _0x375ca8 = _0x784e9c["pgJuO"](getGroupCache)["get"](_0x38d1f8);
    if (!_0x375ca8) return;
    const _0x3cc695 = _0x375ca8["meta"];
    if (!_0x3cc695 || !Array["isArray"](_0x3cc695["participants"])) return;
    _0x784e9c["LyDfd"](_0x32b8f5, _0x3cc695["participants"]), _0x375ca8['ts'] = Date["now"]();
  },
  formatUptime = _0x416bd2 => {
    const _0x5a1ed7 = {
        'NfaAz': function (_0x30dfc3, _0x1d6fb5) {
          return _0x30dfc3 / _0x1d6fb5;
        },
        'QWIGS': function (_0x2d00a2, _0x45202c) {
          return _0x2d00a2 / _0x45202c;
        },
        'uurgf': function (_0x260d96, _0x4a8115) {
          return _0x260d96 % _0x4a8115;
        },
        'InoWd': function (_0x223dec, _0x1c7969) {
          return _0x223dec % _0x1c7969;
        }
      },
      _0x5adfbd = Math["floor"](_0x5a1ed7["NfaAz"](_0x416bd2, 86400)),
      _0x4ee6e3 = Math["floor"](_0x5a1ed7["QWIGS"](_0x5a1ed7["uurgf"](_0x416bd2, 86400), 3600)),
      _0x21c7cd = Math["floor"](_0x5a1ed7["QWIGS"](_0x5a1ed7["InoWd"](_0x416bd2, 3600), 60)),
      _0x217e22 = Math["floor"](_0x5a1ed7["InoWd"](_0x416bd2, 60)),
      _0x545f39 = [];
    if (_0x5adfbd) _0x545f39["push"](_0x5adfbd + 'd');
    if (_0x4ee6e3) _0x545f39["push"](_0x4ee6e3 + 'h');
    if (_0x21c7cd) _0x545f39["push"](_0x21c7cd + 'm');
    return _0x545f39["push"](_0x217e22 + 's'), _0x545f39["join"]('\x20');
  },
  formatBytes = _0x446ce2 => {
    const _0x1e11e8 = {
      'PoEGD': function (_0x1b8d71, _0x5e03fb) {
        return _0x1b8d71 === _0x5e03fb;
      },
      'szgCP': "0 B",
      'sdgWS': function (_0x468cef, _0x2e3c90) {
        return _0x468cef / _0x2e3c90;
      },
      'bdTRU': function (_0x5c4975, _0x1fd966) {
        return _0x5c4975(_0x1fd966);
      },
      'sxrRt': function (_0x53112a, _0x57e4c8) {
        return _0x53112a / _0x57e4c8;
      }
    };
    if (_0x1e11e8["PoEGD"](_0x446ce2, 0)) return _0x1e11e8["szgCP"];
    const _0x3b6000 = 1024,
      _0x2ddebd = ['B', 'KB', 'MB', 'GB'],
      _0x56d6f8 = Math["floor"](_0x1e11e8["sdgWS"](Math["log"](_0x446ce2), Math["log"](_0x3b6000)));
    return _0x1e11e8["bdTRU"](parseFloat, _0x1e11e8["sxrRt"](_0x446ce2, Math["pow"](_0x3b6000, _0x56d6f8))["toFixed"](2)) + '\x20' + _0x2ddebd[_0x56d6f8];
  },
  getNairobiTime = () => {
    const _0x423cc5 = {
      'jtCAI': "en-KE",
      'vakAB': "Africa/Nairobi",
      'CnKNH': "long",
      'XWnbX': "numeric",
      'MqJuZ': "2-digit"
    };
    return new Date()["toLocaleString"](_0x423cc5["jtCAI"], {
      'timeZone': _0x423cc5["vakAB"],
      'weekday': _0x423cc5["CnKNH"],
      'year': _0x423cc5["XWnbX"],
      'month': _0x423cc5["CnKNH"],
      'day': _0x423cc5["XWnbX"],
      'hour': _0x423cc5["MqJuZ"],
      'minute': _0x423cc5["MqJuZ"],
      'second': _0x423cc5["MqJuZ"],
      'hour12': !![]
    });
  },
  sleep = _0x20dfa2 => new Promise(_0x36daef => setTimeout(_0x36daef, _0x20dfa2)),
  randInt = (_0xd7dcb6, _0xaa7a47) => Math["floor"](Math["random"]() * (_0xaa7a47 - _0xd7dcb6 + 1)) + _0xd7dcb6,
  randItem = _0x198127 => _0x198127[Math["floor"](Math["random"]() * _0x198127["length"])],
  isValidJid = _0x125d10 => /^\d+@(s\.whatsapp\.net|g\.us)$/["test"](_0x125d10),
  jidToNum = _0x5f5007 => {
    if (!_0x5f5007) return '';
    return _0x5f5007["replace"](/:[0-9]+/, '')["replace"](/@.+/, '');
  },
  numToJid = _0x25705d => {
    const _0x1f340e = _0x25705d["replace"](/[^0-9]/g, '');
    return _0x1f340e + "@s.whatsapp.net";
  },
  extractJidForms = _0x1572ee => {
    if (!_0x1572ee) return {
      'full': '',
      'base': '',
      'numeric': ''
    };
    const _0x29cc71 = _0x1572ee,
      _0xc8d890 = _0x1572ee["includes"]('@') ? _0x1572ee["split"]('@')[0] : _0x1572ee,
      _0x1df87a = _0xc8d890["includes"](':') ? _0xc8d890["split"](':')[0] : _0xc8d890;
    return {
      'full': _0x29cc71,
      'base': _0xc8d890,
      'numeric': _0x1df87a
    };
  };
function isAdminInParticipants(_0x45b1f1, _0x3573d3, _0x349713) {
  const _0x3224ac = {
    'IGbbY': function (_0x12ef48, _0x3e8a95) {
      return _0x12ef48(_0x3e8a95);
    },
    'lcugH': function (_0x339448, _0x107a84) {
      return _0x339448 === _0x107a84;
    },
    'VwpdL': function (_0x486fd1, _0xdb6949) {
      return _0x486fd1 === _0xdb6949;
    },
    'VndHL': function (_0x56f437, _0x30483f) {
      return _0x56f437 === _0x30483f;
    },
    'NRKvO': function (_0x213c85, _0x51d328) {
      return _0x213c85 === _0x51d328;
    },
    'nKGki': "admin",
    'sXuXc': "superadmin",
    'eEqVi': function (_0x553a88, _0x5e33ec) {
      return _0x553a88(_0x5e33ec);
    }
  };
  if (!Array["isArray"](_0x45b1f1)) return ![];
  const _0x526382 = _0x3224ac["IGbbY"](extractJidForms, _0x3573d3),
    _0x5479bb = _0x3224ac["eEqVi"](extractJidForms, _0x349713);
  return _0x45b1f1["some"](_0x33540b => {
    const _0x10789a = _0x3224ac["IGbbY"](extractJidForms, _0x33540b['id'] || ''),
      _0x14ede8 = _0x3224ac["IGbbY"](extractJidForms, _0x33540b["lid"] || ''),
      _0x1db9c7 = _0x526382["full"] && _0x3224ac["lcugH"](_0x526382["full"], _0x10789a["full"]) || _0x526382["full"] && _0x3224ac["VwpdL"](_0x526382["full"], _0x14ede8["full"]) || _0x5479bb["full"] && _0x3224ac["lcugH"](_0x5479bb["full"], _0x14ede8["full"]) || _0x5479bb["numeric"] && _0x3224ac["VndHL"](_0x5479bb["numeric"], _0x14ede8["numeric"]) || _0x5479bb["base"] && _0x3224ac["NRKvO"](_0x5479bb["base"], _0x14ede8["numeric"]) || _0x526382["numeric"] && _0x3224ac["VndHL"](_0x526382["numeric"], _0x10789a["numeric"]) || _0x526382["numeric"] && _0x3224ac["lcugH"](_0x526382["numeric"], _0x14ede8["numeric"]) || _0x526382["numeric"] && _0x3224ac["VwpdL"](_0x526382["numeric"], _0x33540b["phoneNumber"] ? _0x33540b["phoneNumber"]["split"]('@')[0] : '');
    return _0x1db9c7 && (_0x3224ac["NRKvO"](_0x33540b["admin"], _0x3224ac["nKGki"]) || _0x3224ac["VwpdL"](_0x33540b["admin"], _0x3224ac["sXuXc"]));
  });
}
const isBotAdmin = async (_0x577fcc, _0x29dd05, _0x3dc5bb = ![]) => {
    const _0x36fc6c = {
        'YCgsx': function (_0x4597cd) {
          return _0x4597cd();
        },
        'elmiC': function (_0x16ea4e, _0x393f04, _0x5d5b8d) {
          return _0x16ea4e(_0x393f04, _0x5d5b8d);
        },
        'alPsE': function (_0x5a102b, _0x56df0d, _0x220d68, _0x3362c8) {
          return _0x5a102b(_0x56df0d, _0x220d68, _0x3362c8);
        },
        'cNGru': function (_0x4fd488, _0x228536, _0x52e03f, _0x368607) {
          return _0x4fd488(_0x228536, _0x52e03f, _0x368607);
        },
        'Rqsyz': function (_0x52d2ff, _0x3bae87, _0x1adb0f, _0x5048ca, _0x2fbabc) {
          return _0x52d2ff(_0x3bae87, _0x1adb0f, _0x5048ca, _0x2fbabc);
        },
        'fhNdf': function (_0x255068, _0x2b15cf) {
          return _0x255068 !== _0x2b15cf;
        },
        'MCVTd': function (_0x18779e, _0x122ea9, _0x3cbe36) {
          return _0x18779e(_0x122ea9, _0x3cbe36);
        }
      },
      _0x472150 = _0x36fc6c["YCgsx"](getBaseDir),
      _0x79eb94 = _0x577fcc["user"]?.['id'] || '',
      _0xa235d0 = _0x577fcc["user"]?.["lid"] || '';
    if (_0x3dc5bb) try {
      const _0x277476 = await _0x577fcc["groupMetadata"](_0x29dd05),
        _0x3e3c87 = _0x277476["participants"] || [];
      return _0x36fc6c["elmiC"](updateGroupCache, _0x29dd05, _0x277476), _0x36fc6c["alPsE"](saveGroupStore, _0x472150, _0x29dd05, _0x3e3c87), _0x36fc6c["cNGru"](isAdminInParticipants, _0x3e3c87, _0x79eb94, _0xa235d0);
    } catch (_0x50a40f) {
      return ![];
    }
    const _0x471ff8 = _0x36fc6c["Rqsyz"](getBotAdminFromStore, _0x472150, _0x29dd05, _0x79eb94, _0xa235d0);
    if (_0x36fc6c["fhNdf"](_0x471ff8, null)) return _0x471ff8;
    const _0x51d509 = await _0x36fc6c["MCVTd"](getGroupMetaCached, _0x577fcc, _0x29dd05);
    if (!_0x51d509) return ![];
    const _0x349ca6 = _0x51d509["participants"] || [];
    return _0x36fc6c["alPsE"](saveGroupStore, _0x472150, _0x29dd05, _0x349ca6), _0x36fc6c["alPsE"](isAdminInParticipants, _0x349ca6, _0x79eb94, _0xa235d0);
  },
  isSenderAdmin = async (_0x59058e, _0x43380c, _0x359164) => {
    const _0x493b44 = {
        'enYFc': function (_0x21a5b1, _0x37e5a2) {
          return _0x21a5b1(_0x37e5a2);
        },
        'NTJcw': function (_0x5cc821, _0x21683b) {
          return _0x5cc821 === _0x21683b;
        },
        'dkaUn': function (_0x3b6b89, _0x1f3190) {
          return _0x3b6b89 === _0x1f3190;
        },
        'NEngb': function (_0x3c99eb, _0xd676b1) {
          return _0x3c99eb === _0xd676b1;
        },
        'bBEHF': function (_0x4a0525, _0x4fd5f5) {
          return _0x4a0525 === _0x4fd5f5;
        },
        'SESst': function (_0x190f30, _0x400587) {
          return _0x190f30 === _0x400587;
        },
        'yTUrc': "admin",
        'SxRxQ': "superadmin",
        'UfIdI': function (_0x233084) {
          return _0x233084();
        },
        'ketQR': function (_0x5b8b03, _0x363644, _0x1a2db9, _0x18b359) {
          return _0x5b8b03(_0x363644, _0x1a2db9, _0x18b359);
        },
        'Vsuvs': function (_0x27e801, _0x3443a7) {
          return _0x27e801 !== _0x3443a7;
        },
        'cvyZo': function (_0x31dc9a, _0x212d59, _0x57c054) {
          return _0x31dc9a(_0x212d59, _0x57c054);
        },
        'BFAcd': function (_0x51e75d, _0x2e4f43) {
          return _0x51e75d(_0x2e4f43);
        }
      },
      _0x593bd2 = _0x493b44["UfIdI"](getBaseDir),
      _0x51a364 = _0x493b44["ketQR"](getSenderAdminFromStore, _0x593bd2, _0x43380c, _0x359164);
    if (_0x493b44["Vsuvs"](_0x51a364, null)) return _0x51a364;
    const _0x2f4e2e = await _0x493b44["cvyZo"](getGroupMetaCached, _0x59058e, _0x43380c);
    if (!_0x2f4e2e) return ![];
    const _0x43361b = _0x2f4e2e["participants"] || [];
    _0x493b44["ketQR"](saveGroupStore, _0x593bd2, _0x43380c, _0x43361b);
    const _0x5c8249 = _0x493b44["BFAcd"](extractJidForms, _0x359164);
    return _0x43361b["some"](_0x50bcaf => {
      const _0x2aa87e = _0x493b44["enYFc"](extractJidForms, _0x50bcaf['id'] || ''),
        _0x2a6d8f = _0x493b44["enYFc"](extractJidForms, _0x50bcaf["lid"] || ''),
        _0x1a2870 = _0x493b44["NTJcw"](_0x5c8249["full"], _0x2aa87e["full"]) || _0x493b44["dkaUn"](_0x5c8249["full"], _0x2a6d8f["full"]) || _0x493b44["dkaUn"](_0x5c8249["numeric"], _0x2aa87e["numeric"]) || _0x493b44["dkaUn"](_0x5c8249["numeric"], _0x2a6d8f["numeric"]) || _0x493b44["NEngb"](_0x5c8249["base"], _0x2aa87e["numeric"]) || _0x493b44["bBEHF"](_0x5c8249["numeric"], _0x50bcaf["phoneNumber"] ? _0x50bcaf["phoneNumber"]["split"]('@')[0] : '');
      return _0x1a2870 && (_0x493b44["SESst"](_0x50bcaf["admin"], _0x493b44["yTUrc"]) || _0x493b44["NTJcw"](_0x50bcaf["admin"], _0x493b44["SxRxQ"]));
    });
  },
  getGroupSettings = _0x2f2f92 => {
    const _0x245b0b = {
      'mGyuQ': function (_0x45cf2e) {
        return _0x45cf2e();
      },
      'vyWiv': "groupstore",
      'wvbAO': "groupsettings.json",
      'HxADF': "utf8"
    };
    try {
      const _0x1d6c48 = _0x245b0b["mGyuQ"](getBaseDir),
        _0x18029d = path["join"](_0x1d6c48, _0x245b0b["vyWiv"], _0x2f2f92),
        _0x13e28b = path["join"](_0x18029d, _0x245b0b["wvbAO"]);
      if (!fs["existsSync"](_0x13e28b)) return {};
      return JSON["parse"](fs["readFileSync"](_0x13e28b, _0x245b0b["HxADF"]));
    } catch {
      return {};
    }
  },
  saveGroupSettings = (_0x1420b9, _0x547f24) => {
    const _0x5de1e4 = {
      'lWOqP': function (_0x14c55d) {
        return _0x14c55d();
      },
      'mptkP': "groupstore",
      'VoXgQ': "groupsettings.json",
      'XBQGZ': function (_0x425df1, _0x58d9b7) {
        return _0x425df1(_0x58d9b7);
      }
    };
    try {
      const _0x51013e = _0x5de1e4["lWOqP"](getBaseDir),
        _0x267012 = path["join"](_0x51013e, _0x5de1e4["mptkP"], _0x1420b9);
      if (!fs["existsSync"](_0x267012)) fs["mkdirSync"](_0x267012, {
        'recursive': !![]
      });
      const _0x1be0e5 = path["join"](_0x267012, _0x5de1e4["VoXgQ"]),
        _0x1f26f7 = _0x5de1e4["XBQGZ"](getGroupSettings, _0x1420b9);
      return fs["writeFileSync"](_0x1be0e5, JSON["stringify"]({
        ..._0x1f26f7,
        ..._0x547f24
      }, null, 2)), !![];
    } catch {
      return ![];
    }
  },
  getWarns = _0x1ce42e => {
    const _0x530ff6 = {
      'AZhzI': function (_0x513c82) {
        return _0x513c82();
      },
      'OkMbB': "groupstore",
      'zIMDU': "warns.json",
      'cWXYj': "utf8"
    };
    try {
      const _0x444513 = _0x530ff6["AZhzI"](getBaseDir),
        _0x3ed224 = path["join"](_0x444513, _0x530ff6["OkMbB"], _0x1ce42e, _0x530ff6["zIMDU"]);
      if (!fs["existsSync"](_0x3ed224)) return {};
      return JSON["parse"](fs["readFileSync"](_0x3ed224, _0x530ff6["cWXYj"]));
    } catch {
      return {};
    }
  },
  saveWarns = (_0x53aa88, _0x56218a) => {
    const _0x1c8689 = {
      'xeTvd': function (_0x34d809) {
        return _0x34d809();
      },
      'cUpKK': "groupstore",
      'tHmft': "warns.json"
    };
    try {
      const _0x4b3ec = _0x1c8689["xeTvd"](getBaseDir),
        _0x3f5e30 = path["join"](_0x4b3ec, _0x1c8689["cUpKK"], _0x53aa88);
      if (!fs["existsSync"](_0x3f5e30)) fs["mkdirSync"](_0x3f5e30, {
        'recursive': !![]
      });
      return fs["writeFileSync"](path["join"](_0x3f5e30, _0x1c8689["tHmft"]), JSON["stringify"](_0x56218a, null, 2)), !![];
    } catch {
      return ![];
    }
  },
  addWarn = (_0x5b69b2, _0x55428c, _0x2e5d3f = "violation") => {
    const _0x27cea7 = {
        'VHIyR': function (_0x2d0cab, _0x1ff709) {
          return _0x2d0cab(_0x1ff709);
        },
        'fTqds': function (_0x123a9b, _0x424750, _0x1d1f9b) {
          return _0x123a9b(_0x424750, _0x1d1f9b);
        }
      },
      _0x2309a5 = _0x27cea7["VHIyR"](getWarns, _0x5b69b2);
    if (!_0x2309a5[_0x55428c]) _0x2309a5[_0x55428c] = {};
    if (!_0x2309a5[_0x55428c][_0x2e5d3f]) _0x2309a5[_0x55428c][_0x2e5d3f] = {
      'count': 0x0
    };
    return _0x2309a5[_0x55428c][_0x2e5d3f]["count"]++, _0x27cea7["fTqds"](saveWarns, _0x5b69b2, _0x2309a5), _0x2309a5[_0x55428c][_0x2e5d3f]["count"];
  },
  getWarnCount = (_0x526d59, _0x1ce799, _0x36bfd5 = null) => {
    const _0x1f4dcc = {
        'fujmF': function (_0x48757d, _0x16272f) {
          return _0x48757d(_0x16272f);
        }
      },
      _0x5d85b5 = _0x1f4dcc["fujmF"](getWarns, _0x526d59);
    if (!_0x5d85b5[_0x1ce799]) return 0;
    if (_0x36bfd5) return _0x5d85b5[_0x1ce799][_0x36bfd5]?.["count"] || 0;
    return Object["values"](_0x5d85b5[_0x1ce799])["reduce"]((_0x2208a3, _0x23eda3) => _0x2208a3 + (_0x23eda3["count"] || 0), 0);
  },
  resetWarns = (_0x450e81, _0x48a21a, _0x297575 = null) => {
    const _0xd6f4a3 = {
        'EhUqb': function (_0x13c0c4, _0x3a3d73) {
          return _0x13c0c4(_0x3a3d73);
        },
        'eIJjW': function (_0x14b6f0, _0x286d49) {
          return _0x14b6f0 === _0x286d49;
        },
        'lTTMC': function (_0x13076d, _0x37fa7d, _0x2cb0) {
          return _0x13076d(_0x37fa7d, _0x2cb0);
        }
      },
      _0x501fb0 = _0xd6f4a3["EhUqb"](getWarns, _0x450e81);
    if (!_0x501fb0[_0x48a21a]) return;
    if (_0x297575) {
      delete _0x501fb0[_0x48a21a][_0x297575];
      if (_0xd6f4a3["eIJjW"](Object["keys"](_0x501fb0[_0x48a21a])["length"], 0)) delete _0x501fb0[_0x48a21a];
    } else delete _0x501fb0[_0x48a21a];
    _0xd6f4a3["lTTMC"](saveWarns, _0x450e81, _0x501fb0);
  },
  setWarnCount = (_0xc71b5c, _0x180451, _0x5d9960) => {
    const _0x490531 = {
        'oHMzG': function (_0x282860, _0x2e557e) {
          return _0x282860(_0x2e557e);
        },
        'tSXBc': function (_0x4d6982, _0x37c9b1) {
          return _0x4d6982 <= _0x37c9b1;
        },
        'DiaZL': function (_0x14e519, _0x311760, _0xc276ef) {
          return _0x14e519(_0x311760, _0xc276ef);
        }
      },
      _0x52ae0a = _0x490531["oHMzG"](getWarns, _0xc71b5c);
    if (_0x490531["tSXBc"](_0x5d9960, 0)) delete _0x52ae0a[_0x180451];else {
      if (!_0x52ae0a[_0x180451]) _0x52ae0a[_0x180451] = {};
      if (!_0x52ae0a[_0x180451]["violation"]) _0x52ae0a[_0x180451]["violation"] = {
        'count': 0x0
      };
      _0x52ae0a[_0x180451]["violation"]["count"] = _0x5d9960;
    }
    return _0x490531["DiaZL"](saveWarns, _0xc71b5c, _0x52ae0a), !![];
  },
  getEconomy = () => {
    const _0x3e37fa = {
      'eYtiN': function (_0x26e091) {
        return _0x26e091();
      },
      'AspLt': "data",
      'mOZlQ': "economy.json",
      'wcTrs': "utf8"
    };
    try {
      const _0x3b6f2a = _0x3e37fa["eYtiN"](getBaseDir),
        _0x43cd0d = path["join"](_0x3b6f2a, _0x3e37fa["AspLt"], _0x3e37fa["mOZlQ"]);
      if (!fs["existsSync"](_0x43cd0d)) return {};
      return JSON["parse"](fs["readFileSync"](_0x43cd0d, _0x3e37fa["wcTrs"]));
    } catch {
      return {};
    }
  },
  saveEconomy = _0xfe4102 => {
    const _0x45bd3c = {
      'Xrxmk': function (_0x547b3a) {
        return _0x547b3a();
      },
      'TCqpn': "data",
      'ZqtIb': "economy.json"
    };
    try {
      const _0x114b30 = _0x45bd3c["Xrxmk"](getBaseDir),
        _0x3d0c07 = path["join"](_0x114b30, _0x45bd3c["TCqpn"], _0x45bd3c["ZqtIb"]);
      return fs["writeFileSync"](_0x3d0c07, JSON["stringify"](_0xfe4102, null, 2)), !![];
    } catch {
      return ![];
    }
  },
  getBalance = _0x9b114e => {
    const _0x587b19 = {
        'gBOyZ': function (_0x2278f7) {
          return _0x2278f7();
        },
        'hyeTk': function (_0x197f0b) {
          return _0x197f0b();
        },
        'xRzWI': function (_0x87dcc8, _0x1284a2) {
          return _0x87dcc8(_0x1284a2);
        }
      },
      _0x3ab76b = _0x587b19["gBOyZ"](get),
      _0x2d7dc5 = _0x3ab76b["config"] || {},
      _0x5a8702 = _0x2d7dc5["startingBalance"] ?? defaults["startingBalance"],
      _0x4fdfd5 = _0x587b19["hyeTk"](getEconomy);
    return !_0x4fdfd5[_0x9b114e] && (_0x4fdfd5[_0x9b114e] = {
      'balance': _0x5a8702,
      'lastDaily': null,
      'lastWork': null
    }, _0x587b19["xRzWI"](saveEconomy, _0x4fdfd5)), _0x4fdfd5[_0x9b114e];
  },
  setBalance = (_0x59c83b, _0xf5133d) => {
    const _0x3cb170 = {
        'youQC': function (_0x4079e4) {
          return _0x4079e4();
        },
        'KwaJW': function (_0x2bde9e) {
          return _0x2bde9e();
        },
        'SzvJi': function (_0x163c1, _0x19a7fb) {
          return _0x163c1(_0x19a7fb);
        }
      },
      _0x36a2d6 = _0x3cb170["youQC"](get),
      _0xad5e2a = _0x36a2d6["config"] || {},
      _0x6569af = _0xad5e2a["startingBalance"] ?? defaults["startingBalance"],
      _0x21eeba = _0x3cb170["KwaJW"](getEconomy);
    !_0x21eeba[_0x59c83b] && (_0x21eeba[_0x59c83b] = {
      'balance': _0x6569af,
      'lastDaily': null,
      'lastWork': null
    }), _0x21eeba[_0x59c83b]["balance"] = _0xf5133d, _0x3cb170["SzvJi"](saveEconomy, _0x21eeba);
  },
  readData = _0x32533f => {
    const _0xdbeddd = {
      'NqRhF': function (_0x23038e) {
        return _0x23038e();
      },
      'BhnTf': "data",
      'JIHHD': "utf8"
    };
    try {
      const _0x20f775 = _0xdbeddd["NqRhF"](getBaseDir),
        _0x5b0e09 = path["join"](_0x20f775, _0xdbeddd["BhnTf"], _0x32533f);
      if (!fs["existsSync"](_0x5b0e09)) return [];
      return JSON["parse"](fs["readFileSync"](_0x5b0e09, _0xdbeddd["JIHHD"]));
    } catch {
      return [];
    }
  },
  isSingleEmoji = _0x39be74 => {
    const _0x56fbf2 = {
        'UzNUp': "\u2764\uFE0F\u200D\uD83E\uDE79",
        'wufGU': "\u2764\uFE0F\u200D\uD83D\uDD25",
        'FfPhO': "\uD83D\uDC4B\uD83C\uDFFE",
        'NVILT': "\uD83E\uDD32\uD83C\uDFFE",
        'kLISq': function (_0x41ee4d, _0x5a52ea) {
          return _0x41ee4d === _0x5a52ea;
        }
      },
      _0x2fa660 = [_0x56fbf2["UzNUp"], _0x56fbf2["wufGU"], _0x56fbf2["FfPhO"], _0x56fbf2["NVILT"]];
    if (_0x2fa660["some"](_0x3381a4 => _0x39be74["includes"](_0x3381a4))) return ![];
    const _0x292c8a = [...new Intl["Segmenter"]()["segment"](_0x39be74)];
    return _0x56fbf2["kLISq"](_0x292c8a["length"], 1);
  },
  mentionUser = _0x2bbbd5 => '@' + jidToNum(_0x2bbbd5);
module["exports"] = {
  'formatUptime': formatUptime,
  'formatBytes': formatBytes,
  'getNairobiTime': getNairobiTime,
  'sleep': sleep,
  'randInt': randInt,
  'randItem': randItem,
  'isValidJid': isValidJid,
  'jidToNum': jidToNum,
  'numToJid': numToJid,
  'extractJidForms': extractJidForms,
  'isBotAdmin': isBotAdmin,
  'isSenderAdmin': isSenderAdmin,
  'getGroupSettings': getGroupSettings,
  'saveGroupSettings': saveGroupSettings,
  'getWarns': getWarns,
  'saveWarns': saveWarns,
  'addWarn': addWarn,
  'getWarnCount': getWarnCount,
  'resetWarns': resetWarns,
  'setWarnCount': setWarnCount,
  'getEconomy': getEconomy,
  'saveEconomy': saveEconomy,
  'getBalance': getBalance,
  'setBalance': setBalance,
  'readData': readData,
  'isSingleEmoji': isSingleEmoji,
  'mentionUser': mentionUser,
  'getGroupMetaCached': getGroupMetaCached,
  'updateGroupCache': updateGroupCache,
  'invalidateGroupCache': invalidateGroupCache,
  'patchGroupCacheParticipants': patchGroupCacheParticipants
};
