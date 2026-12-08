const fs = require('fs'),
  path = require("path"),
  crypto = require("crypto"),
  os = require('os'),
  {
    execSync
  } = require("child_process"),
  STORE_FILE = path["join"](__dirname, '..', "bots.json"),
  PANEL_ID = (process["env"]["P_SERVER_UUID"] || os["hostname"]() || "unknown")["trim"](),
  PANEL_SUFFIX = PANEL_ID["replace"](/[^a-zA-Z0-9]/g, '')["slice"](-6) || "zzzzzz";
let cachedUrl = null;
function getPublicUrl() {
  const _0x57e154 = {
    'wWMVY': "127.0.0.1",
    'VDeAd': function (_0x1e271b, _0x344610, _0x23d3b7) {
      return _0x1e271b(_0x344610, _0x23d3b7);
    },
    'LPZGx': "curl -4 -s --max-time 4 ifconfig.me"
  };
  if (cachedUrl) return cachedUrl;
  const _0x593fa4 = process["env"]["SERVER_PORT"] || process["env"]["PORT"] || 3000;
  let _0x569697 = _0x57e154["wWMVY"];
  try {
    const _0x5b01af = _0x57e154["VDeAd"](execSync, _0x57e154["LPZGx"], {
      'timeout': 0x1770
    })["toString"]()["trim"]();
    if (_0x5b01af) _0x569697 = _0x5b01af;
  } catch (_0x156aa0) {}
  return cachedUrl = "http://" + _0x569697 + ':' + _0x593fa4 + '/', cachedUrl;
}
function emptyStore() {
  const _0x365159 = {
    'MocRV': function (_0x1add63) {
      return _0x1add63();
    }
  };
  return {
    'panel_id': PANEL_ID,
    'public_url': _0x365159["MocRV"](getPublicUrl),
    'tokens': {},
    'phones': {}
  };
}
function load() {
  const _0x1e9162 = {
    'BBBEH': function (_0x53e013) {
      return _0x53e013();
    },
    'TPQNx': "utf8"
  };
  try {
    if (!fs["existsSync"](STORE_FILE)) return _0x1e9162["BBBEH"](emptyStore);
    const _0xb3b56d = JSON["parse"](fs["readFileSync"](STORE_FILE, _0x1e9162["TPQNx"]));
    if (!_0xb3b56d["tokens"]) _0xb3b56d["tokens"] = {};
    if (!_0xb3b56d["phones"]) _0xb3b56d["phones"] = {};
    return _0xb3b56d["panel_id"] = PANEL_ID, _0xb3b56d["public_url"] = _0x1e9162["BBBEH"](getPublicUrl), _0xb3b56d;
  } catch (_0x2a6fe2) {
    return _0x1e9162["BBBEH"](emptyStore);
  }
}
function save(_0x11735f) {
  const _0x30694a = {
      'vNYmG': function (_0x207b83, _0x473fe1) {
        return _0x207b83 + _0x473fe1;
      },
      'jSotM': ".tmp"
    },
    _0x58533d = _0x30694a["vNYmG"](STORE_FILE, _0x30694a["jSotM"]);
  fs["writeFileSync"](_0x58533d, JSON["stringify"](_0x11735f, null, 2)), fs["renameSync"](_0x58533d, STORE_FILE);
}
function generateToken() {
  const _0x66325c = {
      'vtCYi': "hex"
    },
    _0x1752f0 = crypto["randomBytes"](8)["toString"](_0x66325c["vtCYi"]);
  return "vg_" + _0x1752f0 + '_' + PANEL_SUFFIX;
}
function ensureTokenForBot(_0x3a0a28, _0x39c7e6) {
  const _0x510395 = {
      'GZnuV': function (_0x286ec5) {
        return _0x286ec5();
      },
      'BfmsO': function (_0x56869e, _0x44d175) {
        return _0x56869e === _0x44d175;
      },
      'hGnVK': function (_0x54b6e9, _0x105bb2) {
        return _0x54b6e9 !== _0x105bb2;
      },
      'icncZ': function (_0x3591ad, _0xd98d2a) {
        return _0x3591ad(_0xd98d2a);
      },
      'Pkqcd': function (_0x36e983, _0x40734c) {
        return _0x36e983 || _0x40734c;
      },
      'BtxiS': "LOGGEDOUT"
    },
    _0x163546 = _0x510395["GZnuV"](load);
  for (const [_0x4cddec, _0x209752] of Object["entries"](_0x163546["tokens"])) {
    if (_0x510395["BfmsO"](_0x209752["botId"], _0x3a0a28)) {
      if (_0x39c7e6 && _0x510395["hGnVK"](_0x209752["phone"], _0x39c7e6)) {
        if (_0x209752["phone"] && _0x510395["BfmsO"](_0x163546["phones"][_0x209752["phone"]], _0x4cddec)) delete _0x163546["phones"][_0x209752["phone"]];
        _0x209752["phone"] = _0x39c7e6, _0x163546["phones"][_0x39c7e6] = _0x4cddec, _0x510395["icncZ"](save, _0x163546);
      }
      return _0x4cddec;
    }
  }
  const _0x4a4dca = _0x510395["GZnuV"](generateToken);
  _0x163546["tokens"][_0x4a4dca] = {
    'phone': _0x510395["Pkqcd"](_0x39c7e6, null),
    'botId': _0x3a0a28,
    'status': _0x510395["BtxiS"],
    'createdAt': new Date()["toISOString"](),
    'pairedAt': null
  };
  if (_0x39c7e6) _0x163546["phones"][_0x39c7e6] = _0x4a4dca;
  return _0x510395["icncZ"](save, _0x163546), _0x4a4dca;
}
function createTokenForNewBot(_0x152071, _0x5a88f3 = null) {
  const _0x4b50ec = {
      'XNmja': function (_0x2afb3b) {
        return _0x2afb3b();
      },
      'pvWbm': "BOTID_EXISTS",
      'xFyzp': function (_0x4b8c79, _0x2b63ca) {
        return _0x4b8c79 || _0x2b63ca;
      },
      'tkfbN': "LOGGEDOUT",
      'RyCZb': function (_0x30402b, _0x39bd49) {
        return _0x30402b(_0x39bd49);
      }
    },
    _0x47fa2a = _0x4b50ec["XNmja"](load);
  if (Object["values"](_0x47fa2a["tokens"])["some"](_0x431d39 => _0x431d39["botId"] === _0x152071)) return {
    'error': _0x4b50ec["pvWbm"]
  };
  const _0x27ac64 = _0x4b50ec["XNmja"](generateToken);
  _0x47fa2a["tokens"][_0x27ac64] = {
    'phone': _0x4b50ec["xFyzp"](_0x5a88f3, null),
    'botId': _0x152071,
    'status': _0x4b50ec["tkfbN"],
    'createdAt': new Date()["toISOString"](),
    'pairedAt': null
  };
  if (_0x5a88f3) _0x47fa2a["phones"][_0x5a88f3] = _0x27ac64;
  return _0x4b50ec["RyCZb"](save, _0x47fa2a), {
    'token': _0x27ac64,
    'botId': _0x152071
  };
}
function createTicketToken(_0x4adb5b = null) {
  const _0x30c4a3 = {
      'lhcwW': function (_0x559793) {
        return _0x559793();
      },
      'GSPpB': "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789",
      'hHzLZ': "VANG",
      'ZFOlo': function (_0xf8cb66, _0x41c8c0) {
        return _0xf8cb66 < _0x41c8c0;
      },
      'VOtXn': function (_0x528f27, _0xeaffc2) {
        return _0x528f27 * _0xeaffc2;
      },
      'WnsLU': "INVALID_BOTID",
      'qZHmQ': "BOTID_EXISTS",
      'IynGM': function (_0xcaf78d) {
        return _0xcaf78d();
      },
      'PVcFo': "LOGGEDOUT",
      'avOmy': function (_0xa6752b, _0x64263f) {
        return _0xa6752b(_0x64263f);
      }
    },
    _0x437a32 = _0x30c4a3["lhcwW"](load);
  if (!_0x4adb5b) {
    const _0x2007ee = _0x30c4a3["GSPpB"];
    _0x4adb5b = _0x30c4a3["hHzLZ"];
    for (let _0x4cb6af = 0; _0x30c4a3["ZFOlo"](_0x4cb6af, 4); _0x4cb6af++) _0x4adb5b += _0x2007ee[Math["floor"](_0x30c4a3["VOtXn"](Math["random"](), _0x2007ee["length"]))];
  }
  if (!/^[A-Za-z0-9]{3,15}$/["test"](_0x4adb5b)) return {
    'error': _0x30c4a3["WnsLU"]
  };
  if (Object["values"](_0x437a32["tokens"])["some"](_0x726cb9 => _0x726cb9["botId"] === _0x4adb5b)) return {
    'error': _0x30c4a3["qZHmQ"]
  };
  const _0x5732a5 = _0x30c4a3["IynGM"](generateToken);
  return _0x437a32["tokens"][_0x5732a5] = {
    'phone': null,
    'botId': _0x4adb5b,
    'status': _0x30c4a3["PVcFo"],
    'createdAt': new Date()["toISOString"](),
    'pairedAt': null
  }, _0x30c4a3["avOmy"](save, _0x437a32), {
    'token': _0x5732a5,
    'botId': _0x4adb5b
  };
}
function getToken(_0x2c0811) {
  const _0x27c609 = {
      'sXlln': function (_0x432c9c) {
        return _0x432c9c();
      }
    },
    _0x2495a3 = _0x27c609["sXlln"](load);
  return _0x2495a3["tokens"][_0x2c0811] || null;
}
function getTokenForPhone(_0x46ae43) {
  const _0x27e818 = {
      'IKCwR': function (_0x29277f) {
        return _0x29277f();
      }
    },
    _0x102f37 = _0x27e818["IKCwR"](load);
  return _0x102f37["phones"][_0x46ae43] || null;
}
function setStatus(_0x483d6e, _0x45f264) {
  const _0x4cb83c = {
      'UcMCY': function (_0xd9401e) {
        return _0xd9401e();
      },
      'hilwB': function (_0xfe58c6, _0x1518e7) {
        return _0xfe58c6 === _0x1518e7;
      },
      'QytIx': "LIVE",
      'EBVEg': function (_0x415ec4, _0x33faa6) {
        return _0x415ec4(_0x33faa6);
      }
    },
    _0x396e12 = _0x4cb83c["UcMCY"](load);
  if (!_0x396e12["tokens"][_0x483d6e]) return ![];
  _0x396e12["tokens"][_0x483d6e]["status"] = _0x45f264;
  if (_0x4cb83c["hilwB"](_0x45f264, _0x4cb83c["QytIx"])) _0x396e12["tokens"][_0x483d6e]["pairedAt"] = new Date()["toISOString"]();
  return _0x4cb83c["EBVEg"](save, _0x396e12), !![];
}
function linkPhone(_0xad917, _0x56978e) {
  const _0x52e604 = {
      'RxhlT': function (_0x8d8f54) {
        return _0x8d8f54();
      },
      'fYWyK': "TOKEN_NOT_FOUND",
      'nEeEc': function (_0x2a27da, _0x41f7ef) {
        return _0x2a27da !== _0x41f7ef;
      },
      'YPuUJ': function (_0x441699, _0x2d22da) {
        return _0x441699 === _0x2d22da;
      },
      'EYhRn': function (_0x1bed28, _0x4e6e5f) {
        return _0x1bed28 !== _0x4e6e5f;
      },
      'jZvob': "LIVE",
      'GKAGg': function (_0x53510f, _0x430e1b) {
        return _0x53510f(_0x430e1b);
      }
    },
    _0x10f884 = _0x52e604["RxhlT"](load);
  if (!_0x10f884["tokens"][_0xad917]) return {
    'error': _0x52e604["fYWyK"]
  };
  const _0x394029 = _0x10f884["phones"][_0x56978e];
  if (_0x394029 && _0x52e604["nEeEc"](_0x394029, _0xad917)) {
    const _0x2fb791 = _0x10f884["tokens"][_0x394029]?.["phone"];
    if (_0x2fb791 && _0x52e604["YPuUJ"](_0x10f884["phones"][_0x2fb791], _0x394029)) delete _0x10f884["phones"][_0x2fb791];
    delete _0x10f884["tokens"][_0x394029];
  }
  const _0x5bf6f9 = _0x10f884["tokens"][_0xad917]["phone"];
  if (_0x5bf6f9 && _0x52e604["EYhRn"](_0x5bf6f9, _0x56978e)) delete _0x10f884["phones"][_0x5bf6f9];
  return _0x10f884["tokens"][_0xad917]["phone"] = _0x56978e, _0x10f884["tokens"][_0xad917]["status"] = _0x52e604["jZvob"], _0x10f884["tokens"][_0xad917]["pairedAt"] = new Date()["toISOString"](), _0x10f884["phones"][_0x56978e] = _0xad917, _0x52e604["GKAGg"](save, _0x10f884), {
    'ok': !![]
  };
}
function deleteToken(_0xaff1c3) {
  const _0x28e42b = {
      'kRPKO': function (_0x20e5ac) {
        return _0x20e5ac();
      },
      'HrPwT': function (_0x327327, _0x925594) {
        return _0x327327 === _0x925594;
      },
      'oYPcc': function (_0x1011b6, _0x1389c8) {
        return _0x1011b6(_0x1389c8);
      }
    },
    _0x340536 = _0x28e42b["kRPKO"](load);
  if (!_0x340536["tokens"][_0xaff1c3]) return ![];
  const _0x12b86b = _0x340536["tokens"][_0xaff1c3]["phone"];
  if (_0x12b86b && _0x28e42b["HrPwT"](_0x340536["phones"][_0x12b86b], _0xaff1c3)) delete _0x340536["phones"][_0x12b86b];
  return delete _0x340536["tokens"][_0xaff1c3], _0x28e42b["oYPcc"](save, _0x340536), !![];
}
function listTokens() {
  const _0x46d199 = {
      'OJIiF': function (_0x31424e) {
        return _0x31424e();
      }
    },
    _0x34fe2a = _0x46d199["OJIiF"](load);
  return Object["entries"](_0x34fe2a["tokens"])["map"](([_0x2b8340, _0x94cc59]) => ({
    'token': _0x2b8340,
    'masked': _0x2b8340["slice"](0, 5) + "***" + _0x2b8340["slice"](-3),
    'phone': _0x94cc59["phone"],
    'botId': _0x94cc59["botId"],
    'status': _0x94cc59["status"]
  }));
}
module["exports"] = {
  'getPanelId': () => PANEL_ID,
  'getPanelSuffix': () => PANEL_SUFFIX,
  'getPublicUrl': getPublicUrl,
  'ensureTokenForBot': ensureTokenForBot,
  'createTokenForNewBot': createTokenForNewBot,
  'createTicketToken': createTicketToken,
  'getToken': getToken,
  'getTokenForPhone': getTokenForPhone,
  'setStatus': setStatus,
  'linkPhone': linkPhone,
  'deleteToken': deleteToken,
  'listTokens': listTokens,
  'load': load,
  'save': save
};
