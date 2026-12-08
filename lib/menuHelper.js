const fs = require('fs'),
  path = require("path"),
  os = require('os'),
  config = require("../config"),
  defaults = require("../defaults"),
  {
    formatUptime
  } = require("./utils"),
  {
    get
  } = require("./configContext"),
  pkg = require("../package.json");
let categories = require("./menu/categories.json");
categories = categories["map"](_0xda2333 => ({
  ..._0xda2333,
  'commands': [..._0xda2333["commands"]]["sort"]((_0x2ed2dd, _0xd633b4) => _0x2ed2dd["toLowerCase"]()["localeCompare"](_0xd633b4["toLowerCase"]()))
}));
function getBaseDir() {
  const _0x18d42d = {
      'MkZHA': function (_0x35ba9a) {
        return _0x35ba9a();
      }
    },
    _0x2190be = _0x18d42d["MkZHA"](get);
  return _0x2190be["baseDir"] || path["join"](__dirname, '..');
}
const getRandomQuote = () => {
  const _0x401a83 = {
    'OYsiu': "data",
    'kSYNb': "quotes.json",
    'lCuyH': "utf8",
    'agVCX': function (_0x33cf8b, _0x49627f) {
      return _0x33cf8b * _0x49627f;
    },
    'SBMkB': "_\"The best way to predict the future is to create it.\"_"
  };
  try {
    const _0x5f191c = path["join"](__dirname, '..', _0x401a83["OYsiu"], _0x401a83["kSYNb"]);
    if (fs["existsSync"](_0x5f191c)) {
      const _0x44eb27 = fs["readFileSync"](_0x5f191c, _0x401a83["lCuyH"]),
        _0x2e8b51 = JSON["parse"](_0x44eb27);
      if (Array["isArray"](_0x2e8b51) && _0x2e8b51["length"]) {
        const _0x1cf53e = _0x2e8b51[Math["floor"](_0x401a83["agVCX"](Math["random"](), _0x2e8b51["length"]))];
        return '_\x22' + _0x1cf53e["quote"] + '\x22_';
      }
    }
  } catch (_0x5b53f6) {}
  return _0x401a83["SBMkB"];
};
function formatBytes(_0x10f5f0) {
  const _0x293215 = {
    'nhyYY': function (_0x2b95c6, _0x1e0b20) {
      return _0x2b95c6 <= _0x1e0b20;
    },
    'aGyee': "0 MB",
    'ezzgQ': function (_0x927e23, _0x597179) {
      return _0x927e23 / _0x597179;
    }
  };
  if (!_0x10f5f0 || _0x293215["nhyYY"](_0x10f5f0, 0)) return _0x293215["aGyee"];
  const _0x2e0ecc = ['B', 'KB', 'MB', 'GB', 'TB'],
    _0x4bbac8 = Math["floor"](_0x293215["ezzgQ"](Math["log"](_0x10f5f0), Math["log"](1024)));
  return _0x293215["ezzgQ"](_0x10f5f0, Math["pow"](1024, _0x4bbac8))["toFixed"](1) + '\x20' + _0x2e0ecc[_0x4bbac8];
}
function getRealRam() {
  const _0xde0e66 = {
      'KypJw': function (_0xb9cbc0, _0x3f2d2c) {
        return _0xb9cbc0 - _0x3f2d2c;
      },
      'PXVLp': function (_0x545cf8, _0xb77bf5) {
        return _0x545cf8 > _0xb77bf5;
      },
      'veaOQ': function (_0x47c24b, _0x35e6a7) {
        return _0x47c24b * _0x35e6a7;
      },
      'JHlrm': function (_0x23d009, _0x55fce2) {
        return _0x23d009 / _0x55fce2;
      },
      'tLPcM': function (_0xc6b6b9, _0x38c049) {
        return _0xc6b6b9 + _0x38c049;
      },
      'TXkUJ': function (_0x2f53f0, _0x45cd4b) {
        return _0x2f53f0 - _0x45cd4b;
      },
      'kBmpL': function (_0x107ff0, _0x3c2557) {
        return _0x107ff0 / _0x3c2557;
      },
      'FFoNP': function (_0x5317dd, _0x37983d) {
        return _0x5317dd(_0x37983d);
      }
    },
    _0xd5773c = os["totalmem"](),
    _0x22d412 = os["freemem"](),
    _0x35060e = _0xde0e66["KypJw"](_0xd5773c, _0x22d412),
    _0x45b524 = _0xde0e66["PXVLp"](_0xd5773c, 0) ? Math["round"](_0xde0e66["veaOQ"](_0xde0e66["JHlrm"](_0x35060e, _0xd5773c), 100)) : 0,
    _0x205ef4 = _0xde0e66["tLPcM"]('█'["repeat"](Math["floor"](_0xde0e66["JHlrm"](_0x45b524, 10))), '░'["repeat"](_0xde0e66["TXkUJ"](10, Math["floor"](_0xde0e66["kBmpL"](_0x45b524, 10)))));
  return {
    'used': _0x35060e,
    'total': _0xd5773c,
    'percent': _0x45b524,
    'bar': _0x205ef4,
    'label': _0xde0e66["FFoNP"](formatBytes, _0x35060e) + " of " + _0xde0e66["FFoNP"](formatBytes, _0xd5773c)
  };
}
function getMenuMediaPaths(_0x351ccf) {
  const _0x12b0c3 = {
      'ieQTJ': "assets",
      'Auabm': "menuimage.jpg",
      'PGhnA': "menuvideo.mp4",
      'wLUqk': "backup",
      'dVXdn': "botimage.jpg"
    },
    _0x38b0d5 = path["join"](_0x351ccf, _0x12b0c3["ieQTJ"], _0x12b0c3["Auabm"]),
    _0x35c554 = path["join"](_0x351ccf, _0x12b0c3["ieQTJ"], _0x12b0c3["PGhnA"]),
    _0x5d51cc = path["join"](__dirname, '..', _0x12b0c3["ieQTJ"], _0x12b0c3["wLUqk"], _0x12b0c3["dVXdn"]),
    _0xb87c0c = path["join"](__dirname, '..', _0x12b0c3["ieQTJ"], _0x12b0c3["wLUqk"], _0x12b0c3["PGhnA"]);
  return {
    'menuImagePath': fs["existsSync"](_0x38b0d5) ? _0x38b0d5 : _0x5d51cc,
    'menuVideoPath': fs["existsSync"](_0x35c554) ? _0x35c554 : _0xb87c0c
  };
}
const getFakePing = () => {
  const _0x536a04 = {
      'NTkge': function (_0x44499d, _0x20cb16) {
        return _0x44499d * _0x20cb16;
      },
      'nUXha': function (_0x20e918, _0x57c9d1) {
        return _0x20e918 + _0x57c9d1;
      },
      'qKiPH': function (_0x3d172f, _0x16564f) {
        return _0x3d172f - _0x16564f;
      }
    },
    _0x40017b = [[34, 100], [200, 299], [316, 466], [950, 1000]],
    [_0x2378ef, _0x4f7c1a] = _0x40017b[Math["floor"](_0x536a04["NTkge"](Math["random"](), _0x40017b["length"]))];
  return _0x536a04["nUXha"](Math["floor"](_0x536a04["NTkge"](Math["random"](), _0x536a04["nUXha"](_0x536a04["qKiPH"](_0x4f7c1a, _0x2378ef), 1))), _0x2378ef);
};
function resolveUserTimezone(_0x45da25) {
  const _0x3422a9 = {
    'gTCCa': function (_0x46863b, _0x51ee43) {
      return _0x46863b(_0x51ee43);
    },
    'LPVTX': "./timeZonesManager",
    'yCXHj': "Africa/Nairobi"
  };
  try {
    const _0x610848 = _0x3422a9["gTCCa"](require, _0x3422a9["LPVTX"]);
    return _0x610848["getTzOrDefault"](_0x45da25);
  } catch (_0x499df8) {
    return config["defaultTimezone"] || defaults["defaultTimezone"] || _0x3422a9["yCXHj"];
  }
}
function buildBaseCtx(_0x3851a4, _0x4890bb = {}) {
  const _0x3f516b = {
      'EKetO': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'lsYce': "public",
      'UCpVI': "YOUR_NAME",
      'ILLBf': function (_0x5321fc, _0x4c2770) {
        return _0x5321fc + _0x4c2770;
      },
      'CqWDw': "@s.whatsapp.net",
      'tKEgN': function (_0x8a19e, _0x40de24) {
        return _0x8a19e(_0x40de24);
      },
      'ohPjK': function (_0x4fa5c4, _0x254215) {
        return _0x4fa5c4(_0x254215);
      },
      'pHAGW': "en-GB",
      'jroXM': "short",
      'CEkDe': "numeric",
      'MhCYg': "2-digit",
      'oTvhO': function (_0x5b7070) {
        return _0x5b7070();
      },
      'eysgC': function (_0x3e8b41, _0x30d209) {
        return _0x3e8b41 === _0x30d209;
      },
      'KxUvx': "none",
      'mRvLO': "commands",
      'XTbsr': function (_0x332d71, _0x2f36da) {
        return _0x332d71(_0x2f36da);
      },
      'RIyhc': "2.1.8"
    },
    {
      sock: _0x584d9b,
      msg: _0x153fab,
      jid: _0x3b1056,
      sender: _0x57e48d,
      senderNum: _0x51e490
    } = _0x3851a4,
    _0x7c6f00 = config["prefix"] || defaults["prefix"] || '.',
    _0x2c34be = config["botName"] || defaults["botName"] || _0x3f516b["EKetO"],
    _0x2d4080 = config["mode"] || defaults["mode"] || _0x3f516b["lsYce"],
    _0x42c733 = config["ownerNumber"] || defaults["ownerNumber"] || '',
    _0x704d1b = config["developer"] || defaults["developer"] || _0x3f516b["UCpVI"],
    _0x4aac53 = _0x42c733 ? _0x3f516b["ILLBf"](_0x42c733, _0x3f516b["CqWDw"]) : null,
    _0x6356e = _0x3f516b["tKEgN"](formatUptime, process["uptime"]()),
    _0x3c1105 = _0x3f516b["ohPjK"](resolveUserTimezone, _0x51e490),
    _0x1ec330 = new Date()["toLocaleString"](_0x3f516b["pHAGW"], {
      'timeZone': _0x3c1105,
      'hour12': ![],
      'weekday': _0x3f516b["jroXM"],
      'year': _0x3f516b["CEkDe"],
      'month': _0x3f516b["jroXM"],
      'day': _0x3f516b["CEkDe"],
      'hour': _0x3f516b["MhCYg"],
      'minute': _0x3f516b["MhCYg"]
    }),
    _0xcd9883 = _0x3f516b["oTvhO"](getRealRam),
    _0x1c2966 = _0x4890bb["ping"] ? _0x4890bb["ping"] + 'ms' : _0x3f516b["oTvhO"](getFakePing) + 'ms',
    _0x4981eb = _0x3f516b["eysgC"](_0x7c6f00, _0x3f516b["KxUvx"]) || _0x3f516b["eysgC"](_0x7c6f00, '') ? '' : _0x7c6f00,
    _0x3f4b87 = path["join"](__dirname, '..', _0x3f516b["mRvLO"]),
    _0x42ae43 = fs["readdirSync"](_0x3f4b87)["filter"](_0x47074b => _0x47074b["endsWith"](".js"))["length"],
    _0x37dd1b = _0x3f516b["oTvhO"](getRandomQuote),
    _0x2d6f4f = _0x3f516b["XTbsr"](getMenuMediaPaths, _0x3f516b["oTvhO"](getBaseDir));
  return {
    'sock': _0x584d9b,
    'msg': _0x153fab,
    'jid': _0x3b1056,
    'sender': _0x57e48d,
    'senderNum': _0x51e490,
    'prefix': _0x7c6f00,
    'botName': _0x2c34be,
    'mode': _0x2d4080,
    'owner': _0x42c733,
    'ownerJid': _0x4aac53,
    'developer': _0x704d1b,
    'uptime': _0x6356e,
    'time': _0x1ec330,
    'timezone': _0x3c1105,
    'ping': _0x1c2966,
    'ramPercent': _0xcd9883["percent"],
    'progressBar': _0xcd9883["bar"],
    'ramLabel': _0xcd9883["label"],
    'menuImagePath': _0x2d6f4f["menuImagePath"],
    'menuVideoPath': _0x2d6f4f["menuVideoPath"],
    'p': _0x4981eb,
    'cmdCount': _0x42ae43,
    'quote': _0x37dd1b,
    'categories': categories,
    'version': pkg["version"] || _0x3f516b["RIyhc"],
    'mentions': [_0x57e48d, _0x4aac53]["filter"](Boolean)
  };
}
function buildMenuPayload(_0x18e9cd, _0xa41cfc, _0x1865b9 = {}) {
  const _0x21946a = {
      'fvaSg': function (_0x35997d, _0x5ed9f1, _0x444950) {
        return _0x35997d(_0x5ed9f1, _0x444950);
      },
      'NeYNf': "menu",
      'MEGfV': function (_0x3e841b, _0x2eb9a3) {
        return _0x3e841b(_0x2eb9a3);
      },
      'SaEpF': "./menu/style1",
      'VIPsT': function (_0x31e611, _0x17f984) {
        return _0x31e611(_0x17f984);
      },
      'GxUap': function (_0x1a907b, _0x5113be) {
        return _0x1a907b(_0x5113be);
      },
      'TWbYB': "[MENU] Style load error:"
    },
    _0x3e4c31 = _0x21946a["fvaSg"](buildBaseCtx, _0xa41cfc, _0x1865b9),
    _0x715920 = path["join"](__dirname, _0x21946a["NeYNf"], "style" + _0x18e9cd + ".js");
  if (!fs["existsSync"](_0x715920)) return _0x21946a["MEGfV"](require, _0x21946a["SaEpF"])(_0x3e4c31);
  try {
    const _0x3a12f4 = _0x21946a["VIPsT"](require, _0x715920);
    return _0x21946a["GxUap"](_0x3a12f4, _0x3e4c31);
  } catch (_0x2979c1) {
    return console["error"](_0x21946a["TWbYB"], _0x2979c1["message"]), _0x21946a["MEGfV"](require, _0x21946a["SaEpF"])(_0x3e4c31);
  }
}
module["exports"] = {
  'buildMenuPayload': buildMenuPayload
};
