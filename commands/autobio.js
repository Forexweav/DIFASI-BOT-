const fs = require('fs'),
  path = require("path"),
  config = require("../config"),
  defaults = require("../defaults"),
  QUOTES_FILE = path["join"](__dirname, '..', "data", "quotes.json"),
  INTERVAL_MS = 30000,
  bioIntervals = new Map(),
  loadQuotes = () => {
    const _0x524723 = {
      'uccUP': "utf8"
    };
    try {
      if (fs["existsSync"](QUOTES_FILE)) return JSON["parse"](fs["readFileSync"](QUOTES_FILE, _0x524723["uccUP"]));
    } catch (_0x16c111) {}
    return [];
  },
  getTimestamp = () => {
    const _0x375b6a = {
      'WIoAX': "Africa/Nairobi",
      'MPlwx': function (_0x45aefb, _0x58133d) {
        return _0x45aefb(_0x58133d);
      },
      'TdUea': "../lib/timeZonesManager",
      'eOrVv': "en-US",
      'qpFgk': "numeric",
      'ljjQn': "2-digit",
      'jCgDw': function (_0x50c516, _0xb93c45) {
        return _0x50c516(_0xb93c45);
      },
      'axpvq': "hour",
      'PdAsN': "minute",
      'VAHHt': function (_0x27d961, _0x13b621) {
        return _0x27d961(_0x13b621);
      },
      'VnjsT': "dayPeriod",
      'MlkfD': "day",
      'KUYMY': "month",
      'MiFzV': function (_0x1fb324, _0x497ac5) {
        return _0x1fb324(_0x497ac5);
      },
      'ttDwq': "year",
      'BdTkI': function (_0x249c09, _0x36b145) {
        return _0x249c09 >= _0x36b145;
      },
      'DwzBN': function (_0x4a2fac, _0x25d5b4) {
        return _0x4a2fac % _0x25d5b4;
      },
      'pXzts': function (_0x53c2c6, _0x49328b) {
        return _0x53c2c6 + _0x49328b;
      }
    };
    let _0x110837 = _0x375b6a["WIoAX"];
    try {
      const _0x139b1f = _0x375b6a["MPlwx"](require, _0x375b6a["TdUea"]),
        _0x40b281 = config["ownerNumber"] || defaults["ownerNumber"] || '';
      _0x110837 = _0x139b1f["getTzOrDefault"](_0x40b281);
    } catch (_0x1871fd) {}
    const _0x551e3b = new Date();
    try {
      const _0x338229 = new Intl["DateTimeFormat"](_0x375b6a["eOrVv"], {
          'timeZone': _0x110837,
          'hour': _0x375b6a["qpFgk"],
          'minute': _0x375b6a["ljjQn"],
          'hour12': !![],
          'day': _0x375b6a["ljjQn"],
          'month': _0x375b6a["ljjQn"],
          'year': _0x375b6a["ljjQn"]
        })["formatToParts"](_0x551e3b),
        _0x2defe7 = _0x57cb18 => (_0x338229["find"](_0x3a859a => _0x3a859a["type"] === _0x57cb18) || {})["value"] || '',
        _0x45f833 = _0x375b6a["jCgDw"](_0x2defe7, _0x375b6a["axpvq"]),
        _0x68ac5f = _0x375b6a["MPlwx"](_0x2defe7, _0x375b6a["PdAsN"])["padStart"](2, '0'),
        _0x3757ef = _0x375b6a["VAHHt"](_0x2defe7, _0x375b6a["VnjsT"])["toLowerCase"](),
        _0x3e7170 = _0x375b6a["jCgDw"](_0x2defe7, _0x375b6a["MlkfD"])["padStart"](2, '0'),
        _0x458ee5 = _0x375b6a["jCgDw"](_0x2defe7, _0x375b6a["KUYMY"])["padStart"](2, '0'),
        _0x4c44e2 = _0x375b6a["MiFzV"](_0x2defe7, _0x375b6a["ttDwq"]);
      return _0x45f833 + ':' + _0x68ac5f + _0x3757ef + '\x20' + _0x3e7170 + '/' + _0x458ee5 + '/' + _0x4c44e2;
    } catch (_0x136316) {
      const _0x378ae8 = _0x551e3b["getHours"](),
        _0x4c296e = _0x551e3b["getMinutes"]()["toString"]()["padStart"](2, '0'),
        _0x599e49 = _0x375b6a["BdTkI"](_0x378ae8, 12) ? 'pm' : 'am',
        _0xe7a88a = _0x375b6a["DwzBN"](_0x378ae8, 12) || 12,
        _0x1cb889 = _0x551e3b["getDate"]()["toString"]()["padStart"](2, '0'),
        _0x321854 = _0x375b6a["pXzts"](_0x551e3b["getMonth"](), 1)["toString"]()["padStart"](2, '0'),
        _0x2ecf5b = _0x551e3b["getFullYear"]()["toString"]()["slice"](2);
      return _0xe7a88a + ':' + _0x4c296e + _0x599e49 + '\x20' + _0x1cb889 + '/' + _0x321854 + '/' + _0x2ecf5b;
    }
  },
  updateBio = async _0x9e8bbe => {
    const _0x4c7838 = {
      'uJSdk': function (_0x807d0c) {
        return _0x807d0c();
      },
      'iurjf': function (_0x260624, _0x4b0754) {
        return _0x260624 * _0x4b0754;
      },
      'eEKLg': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'UCbMI': function (_0x423f1b) {
        return _0x423f1b();
      },
      'XkOAQ': function (_0x300613, _0x39f346) {
        return _0x300613 > _0x39f346;
      },
      'VPqyb': function (_0x124359, _0x271284) {
        return _0x124359 + _0x271284;
      },
      'tubTc': "..."
    };
    try {
      const _0x19bd05 = _0x4c7838["uJSdk"](loadQuotes);
      if (!_0x19bd05["length"]) return;
      const _0x120702 = _0x19bd05[Math["floor"](_0x4c7838["iurjf"](Math["random"](), _0x19bd05["length"]))],
        _0x4b376d = config["botName"] || defaults["botName"] || _0x4c7838["eEKLg"],
        _0x4c24fd = _0x4b376d + " \uD83E\uDD16 " + _0x4c7838["UCbMI"](getTimestamp) + " : \"" + _0x120702["quote"] + '\x22',
        _0x3f94da = _0x4c7838["XkOAQ"](_0x4c24fd["length"], 139) ? _0x4c7838["VPqyb"](_0x4c24fd["slice"](0, 136), _0x4c7838["tubTc"]) : _0x4c24fd;
      await _0x9e8bbe["updateProfileStatus"](_0x3f94da);
    } catch (_0xee9519) {}
  },
  startAutoBio = _0x447c81 => {
    const _0x441b6c = {
      'JlyAS': function (_0x2ba2da, _0x55fe34) {
        return _0x2ba2da(_0x55fe34);
      },
      'NhnnQ': function (_0x2027c7, _0x52cc83) {
        return _0x2027c7(_0x52cc83);
      },
      'odNXa': function (_0x185798, _0x3d69b8, _0xe3c4a3) {
        return _0x185798(_0x3d69b8, _0xe3c4a3);
      }
    };
    if (!_0x447c81) return;
    bioIntervals["has"](_0x447c81) && (_0x441b6c["JlyAS"](clearInterval, bioIntervals["get"](_0x447c81)), bioIntervals["delete"](_0x447c81));
    _0x441b6c["NhnnQ"](updateBio, _0x447c81);
    const _0x3693a5 = _0x441b6c["odNXa"](setInterval, () => updateBio(_0x447c81), INTERVAL_MS);
    bioIntervals["set"](_0x447c81, _0x3693a5);
  },
  stopAutoBio = _0x4835da => {
    const _0x58c43a = {
      'JyKXS': function (_0x1d6772, _0x3e6fc0) {
        return _0x1d6772(_0x3e6fc0);
      }
    };
    if (!_0x4835da) {
      for (const _0x456ed2 of bioIntervals["values"]()) _0x58c43a["JyKXS"](clearInterval, _0x456ed2);
      bioIntervals["clear"]();
      return;
    }
    bioIntervals["has"](_0x4835da) && (_0x58c43a["JyKXS"](clearInterval, bioIntervals["get"](_0x4835da)), bioIntervals["delete"](_0x4835da));
  };
module["exports"] = async _0x23b4f6 => {
  const _0xc79808 = {
      'albdi': function (_0x5cfc3e, _0x28999e) {
        return _0x5cfc3e(_0x28999e);
      },
      'ufuSs': "\u274C Owner/sudo only!",
      'EpawJ': function (_0x36d746, _0x1a0660) {
        return _0x36d746 === _0x1a0660;
      },
      'wzXlb': "none",
      'WrIOc': function (_0x475c03, _0x18da61) {
        return _0x475c03 === _0x18da61;
      },
      'txxWw': "off",
      'PgbUR': function (_0x343e64, _0x43bad3) {
        return _0x343e64(_0x43bad3);
      },
      'pBmbR': function (_0x5604db, _0x5ca7e8) {
        return _0x5604db + _0x5ca7e8;
      },
      'xQhFB': function (_0x37c070, _0x3cf01b) {
        return _0x37c070 + _0x3cf01b;
      },
      'resBy': function (_0x3a3569, _0x52f351) {
        return _0x3a3569 + _0x52f351;
      },
      'vVRNn': function (_0x5b6207, _0x375a75) {
        return _0x5b6207 + _0x375a75;
      },
      'xSKkA': function (_0x3526cf, _0x31d030) {
        return _0x3526cf + _0x31d030;
      },
      'FAhYI': "\uD83D\uDCDD *AUTO BIO*\n",
      'yyTYG': "\uD83D\uDCCD *Current:* ",
      'QSeRO': "ON \u2705",
      'BSLLi': "OFF \u274C",
      'hEAtk': "_Updates bio every 30s with_\n",
      'TsiRV': "_a random quote + timestamp_\n",
      'pYqdp': "*Format:*\n",
      'CNXjW': "_BotName \uD83E\uDD16 12:14am 19/03/26 : \"quote\"_\n",
      'ZuyzK': function (_0x1d40aa, _0x4d936b) {
        return _0x1d40aa === _0x4d936b;
      },
      'eVvuk': function (_0x1fd289, _0x18c956) {
        return _0x1fd289 + _0x18c956;
      },
      'eOsUR': function (_0x3940d4, _0x341c06) {
        return _0x3940d4 + _0x341c06;
      },
      'rdAPH': "\u2705 *ON* \u2014 Bio updating every 30s!\n",
      'KpFXw': "_Random quotes with timestamp_\n",
      'AXzIY': "\u274C *OFF* \u2014 Bio updates stopped\n"
    },
    {
      reply: _0x36cd7e,
      args: _0x99830,
      isSudo: _0x38654b,
      sock: _0x480cf9,
      prefix: _0x4cf0fe,
      command: _0x2119de
    } = _0x23b4f6;
  if (!_0x38654b) return _0xc79808["albdi"](_0x36cd7e, _0xc79808["ufuSs"]);
  const _0x409479 = _0xc79808["EpawJ"](_0x4cf0fe, _0xc79808["wzXlb"]) || _0xc79808["WrIOc"](_0x4cf0fe, '') ? '' : _0x4cf0fe,
    _0x3143ac = '' + _0x409479 + _0x2119de,
    _0x2e3a83 = _0x99830[0]?.["toLowerCase"]();
  if (!_0x2e3a83 || !['on', _0xc79808["txxWw"]]["includes"](_0x2e3a83)) {
    const _0x56fa4e = config["autoBio"] ?? ![];
    return _0xc79808["PgbUR"](_0x36cd7e, _0xc79808["pBmbR"](_0xc79808["pBmbR"](_0xc79808["pBmbR"](_0xc79808["xQhFB"](_0xc79808["resBy"](_0xc79808["vVRNn"](_0xc79808["xSKkA"](_0xc79808["xSKkA"](_0xc79808["FAhYI"], _0xc79808["yyTYG"]), _0x56fa4e ? _0xc79808["QSeRO"] : _0xc79808["BSLLi"]), '\x0a'), "*Usage:* " + _0x3143ac + " on/off\n"), _0xc79808["hEAtk"]), _0xc79808["TsiRV"]), _0xc79808["pYqdp"]), _0xc79808["CNXjW"]));
  }
  if (_0xc79808["ZuyzK"](_0x2e3a83, 'on')) return config["autoBio"] = !![], _0xc79808["albdi"](startAutoBio, _0x480cf9), _0xc79808["PgbUR"](_0x36cd7e, _0xc79808["eVvuk"](_0xc79808["eOsUR"](_0xc79808["FAhYI"], _0xc79808["rdAPH"]), _0xc79808["KpFXw"]));
  return config["autoBio"] = ![], _0xc79808["PgbUR"](stopAutoBio, _0x480cf9), _0xc79808["PgbUR"](_0x36cd7e, _0xc79808["vVRNn"](_0xc79808["FAhYI"], _0xc79808["AXzIY"]));
}, module["exports"]["startAutoBio"] = startAutoBio, module["exports"]["stopAutoBio"] = stopAutoBio;
