'use strict';

const config = require("../config"),
  defaults = require("../defaults"),
  REACT_START = '⌛',
  REACT_DONE = '✅',
  REACT_FAIL = '❌',
  isValidNumber = _0x3a5b9c => typeof _0x3a5b9c === "string" && /^\d{10,15}$/["test"](_0x3a5b9c),
  extractNumber = _0x10d0dc => {
    const _0x1ebe4a = {
      'JpOdx': "@s.whatsapp.net",
      'eyPeH': function (_0x589517, _0x533f13) {
        return _0x589517(_0x533f13);
      },
      'OVYMd': function (_0x12c814, _0x4d3834) {
        return _0x12c814(_0x4d3834);
      },
      'bTBKl': function (_0x403cb1, _0x58f075) {
        return _0x403cb1(_0x58f075);
      },
      'ShTPk': "@lid"
    };
    if (_0x10d0dc['id'] && _0x10d0dc['id']["endsWith"](_0x1ebe4a["JpOdx"])) {
      const _0x5e34da = _0x10d0dc['id']["split"]('@')[0]["split"](':')[0];
      if (_0x1ebe4a["eyPeH"](isValidNumber, _0x5e34da)) return _0x5e34da;
    }
    if (_0x10d0dc["participantAlt"] && _0x10d0dc["participantAlt"]["endsWith"](_0x1ebe4a["JpOdx"])) {
      const _0x3bc9f2 = _0x10d0dc["participantAlt"]["split"]('@')[0]["split"](':')[0];
      if (_0x1ebe4a["OVYMd"](isValidNumber, _0x3bc9f2)) return _0x3bc9f2;
    }
    if (_0x10d0dc["phoneNumber"]) {
      const _0x1bc046 = _0x1ebe4a["bTBKl"](String, _0x10d0dc["phoneNumber"])["replace"](/[^0-9]/g, '');
      if (_0x1ebe4a["eyPeH"](isValidNumber, _0x1bc046)) return _0x1bc046;
    }
    if (_0x10d0dc['id'] && !_0x10d0dc['id']["includes"](_0x1ebe4a["ShTPk"])) {
      const _0x26d03a = _0x10d0dc['id']["split"]('@')[0]["split"](':')[0];
      if (_0x1ebe4a["eyPeH"](isValidNumber, _0x26d03a)) return _0x26d03a;
    }
    return null;
  },
  extractName = _0x54405c => {
    const _0x412a94 = {
        'EzOdA': function (_0x1ed014, _0x3cd0b2) {
          return _0x1ed014(_0x3cd0b2);
        },
        'xnYpK': function (_0x5d9d79, _0x5d3077) {
          return _0x5d9d79 > _0x5d3077;
        }
      },
      _0x691dc6 = _0x54405c["notify"] || _0x54405c["name"] || null;
    if (!_0x691dc6) return null;
    const _0x2fb5ad = _0x412a94["EzOdA"](String, _0x691dc6)["trim"]();
    return _0x412a94["xnYpK"](_0x2fb5ad["length"], 0) ? _0x2fb5ad : null;
  },
  sanitizeFilename = _0x2738da => String(_0x2738da)["replace"](/[^a-zA-Z0-9\-_\s]/g, '')["trim"]()["replace"](/\s+/g, '_') || "Group";
module["exports"] = async _0x59f4ad => {
  const _0x2bbd1c = {
      'fZPGW': function (_0x55f928, _0x16dd22) {
        return _0x55f928 && _0x16dd22;
      },
      'vucpG': function (_0x346c07, _0xc4500f) {
        return _0x346c07(_0xc4500f);
      },
      'uxQHw': "This command is restricted to Owner and Sudo users.",
      'xwoWk': function (_0x388504, _0xf4f0b7) {
        return _0x388504(_0xf4f0b7);
      },
      'UFiih': "This command can only be used inside a WhatsApp group.",
      'WCZWg': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'iKXAu': "No participants found in this group.",
      'bzfFO': function (_0x3d95b3, _0x55d070) {
        return _0x3d95b3(_0x55d070);
      },
      'ZnNOc': "No resolvable phone numbers found in this group.",
      'taQev': "4|5|0|1|2|3",
      'vrvfx': function (_0x4d4f66, _0x307004) {
        return _0x4d4f66 + _0x307004;
      },
      'MEeZw': function (_0x4999dc, _0x34b6c0) {
        return _0x4999dc + _0x34b6c0;
      },
      'OyMEE': "FN:",
      'ktrrX': function (_0x36cb92, _0x1db6cc) {
        return _0x36cb92 + _0x1db6cc;
      },
      'kbSbI': ";;;;\r\n",
      'QlFfP': function (_0x55fd19, _0x518cc5) {
        return _0x55fd19 + _0x518cc5;
      },
      'WcLXC': function (_0x3be4a4, _0x5476c2) {
        return _0x3be4a4 + _0x5476c2;
      },
      'XTgjf': function (_0x54ab5d, _0x1711b0) {
        return _0x54ab5d + _0x1711b0;
      },
      'wunlk': "TEL;type=CELL;type=VOICE;waid=",
      'JznXA': "END:VCARD\r\n",
      'xgSLO': "BEGIN:VCARD\r\n",
      'KjERy': "VERSION:3.0\r\n",
      'ZnVny': "Group",
      'KqZmX': "utf8",
      'xPyeQ': "text/x-vcard",
      'ZxDri': function (_0x493e2e, _0x158292) {
        return _0x493e2e > _0x158292;
      },
      'TXstD': function (_0x568901, _0x30959f) {
        return _0x568901(_0x30959f);
      },
      'RUEae': function (_0x289ff9, _0x661bdc) {
        return _0x289ff9 + _0x661bdc;
      },
      'JTIHB': function (_0x4e9630, _0x2f7339) {
        return _0x4e9630 + _0x2f7339;
      },
      'yalcv': function (_0x5ea285, _0x15e98e) {
        return _0x5ea285 + _0x15e98e;
      },
      'ldFhG': function (_0x157fa7, _0x2d5e64) {
        return _0x157fa7 + _0x2d5e64;
      },
      'dLQpc': function (_0x3d8efc, _0x4f765c) {
        return _0x3d8efc + _0x4f765c;
      },
      'iwole': "*VCF Generated*\n\n",
      'CVPhW': "File: ",
      'dUjHc': "Count: ",
      'quGsP': " participants",
      'abDYs': "[VCF]",
      'Xmzbt': function (_0x31c136, _0x44d204) {
        return _0x31c136(_0x44d204);
      },
      'NeJzE': function (_0x18b2c0, _0x2db039) {
        return _0x18b2c0 + _0x2db039;
      },
      'aNagH': "Failed to generate VCF: "
    },
    {
      sock: _0x2118fc,
      msg: _0x461c18,
      jid: _0x2be35b,
      reply: _0xdbcc7,
      isOwner: _0x345ecc,
      isSudo: _0x13bb1f,
      fromGroup: _0xca6275
    } = _0x59f4ad;
  if (_0x2bbd1c["fZPGW"](!_0x345ecc, !_0x13bb1f)) return _0x2bbd1c["vucpG"](_0xdbcc7, _0x2bbd1c["uxQHw"]);
  if (!_0xca6275) return _0x2bbd1c["xwoWk"](_0xdbcc7, _0x2bbd1c["UFiih"]);
  await _0x2118fc["sendMessage"](_0x2be35b, {
    'react': {
      'text': REACT_START,
      'key': _0x461c18["key"]
    }
  })["catch"](() => {});
  try {
    const _0x32d21a = config["botName"] || defaults["botName"] || _0x2bbd1c["WCZWg"],
      _0x1e0083 = await _0x2118fc["groupMetadata"](_0x2be35b),
      _0x53d033 = _0x1e0083["participants"] || [];
    if (!_0x53d033["length"]) return await _0x2118fc["sendMessage"](_0x2be35b, {
      'react': {
        'text': REACT_FAIL,
        'key': _0x461c18["key"]
      }
    })["catch"](() => {}), _0x2bbd1c["vucpG"](_0xdbcc7, _0x2bbd1c["iKXAu"]);
    const _0x236db3 = [];
    let _0x50ae6e = 0,
      _0x80b5a9 = 1;
    for (const _0x3f477d of _0x53d033) {
      const _0x8ec765 = _0x2bbd1c["bzfFO"](extractNumber, _0x3f477d);
      if (!_0x8ec765) {
        _0x50ae6e++;
        continue;
      }
      const _0x198755 = _0x2bbd1c["bzfFO"](extractName, _0x3f477d),
        _0x45b8f2 = _0x198755 || _0x32d21a + '\x20' + _0x80b5a9;
      _0x236db3["push"]({
        'number': _0x8ec765,
        'name': _0x45b8f2
      }), _0x80b5a9++;
    }
    if (!_0x236db3["length"]) return await _0x2118fc["sendMessage"](_0x2be35b, {
      'react': {
        'text': REACT_FAIL,
        'key': _0x461c18["key"]
      }
    })["catch"](() => {}), _0x2bbd1c["xwoWk"](_0xdbcc7, _0x2bbd1c["ZnNOc"]);
    _0x236db3["sort"]((_0x3a8df6, _0x17919f) => _0x3a8df6["number"]["localeCompare"](_0x17919f["number"], 'en', {
      'numeric': !![]
    }));
    let _0x4c5db4 = '';
    for (const _0x2f9198 of _0x236db3) {
      const _0x1535e4 = _0x2bbd1c["taQev"]["split"]('|');
      let _0x13c560 = 0;
      while (!![]) {
        switch (_0x1535e4[_0x13c560++]) {
          case '0':
            _0x4c5db4 += _0x2bbd1c["vrvfx"](_0x2bbd1c["MEeZw"](_0x2bbd1c["OyMEE"], _0x2f9198["name"]), '\x0d\x0a');
            continue;
          case '1':
            _0x4c5db4 += _0x2bbd1c["ktrrX"](_0x2bbd1c["MEeZw"]('N:', _0x2f9198["name"]), _0x2bbd1c["kbSbI"]);
            continue;
          case '2':
            _0x4c5db4 += _0x2bbd1c["vrvfx"](_0x2bbd1c["QlFfP"](_0x2bbd1c["WcLXC"](_0x2bbd1c["XTgjf"](_0x2bbd1c["wunlk"], _0x2f9198["number"]), ':+'), _0x2f9198["number"]), '\x0d\x0a');
            continue;
          case '3':
            _0x4c5db4 += _0x2bbd1c["JznXA"];
            continue;
          case '4':
            _0x4c5db4 += _0x2bbd1c["xgSLO"];
            continue;
          case '5':
            _0x4c5db4 += _0x2bbd1c["KjERy"];
            continue;
        }
        break;
      }
    }
    const _0x2f8cdf = _0x2bbd1c["xwoWk"](sanitizeFilename, _0x1e0083["subject"] || _0x2bbd1c["ZnVny"]),
      _0x42d12c = _0x2f8cdf + "_contacts.vcf";
    await _0x2118fc["sendMessage"](_0x2be35b, {
      'document': Buffer["from"](_0x4c5db4, _0x2bbd1c["KqZmX"]),
      'mimetype': _0x2bbd1c["xPyeQ"],
      'fileName': _0x42d12c
    }, {
      'quoted': _0x461c18
    }), await _0x2118fc["sendMessage"](_0x2be35b, {
      'react': {
        'text': REACT_DONE,
        'key': _0x461c18["key"]
      }
    })["catch"](() => {});
    const _0x36fb6f = _0x2bbd1c["ZxDri"](_0x50ae6e, 0) ? "\nSkipped: 0 (no number available)" : '';
    await _0x2bbd1c["TXstD"](_0xdbcc7, _0x2bbd1c["MEeZw"](_0x2bbd1c["RUEae"](_0x2bbd1c["JTIHB"](_0x2bbd1c["XTgjf"](_0x2bbd1c["yalcv"](_0x2bbd1c["ldFhG"](_0x2bbd1c["dLQpc"](_0x2bbd1c["vrvfx"](_0x2bbd1c["ktrrX"](_0x2bbd1c["iwole"], _0x2bbd1c["CVPhW"]), _0x42d12c), '\x0a'), _0x2bbd1c["dUjHc"]), _0x236db3["length"]), '/'), _0x53d033["length"]), _0x2bbd1c["quGsP"]), _0x36fb6f));
  } catch (_0xd1b7a0) {
    console["error"](_0x2bbd1c["abDYs"], _0xd1b7a0["message"]), await _0x2118fc["sendMessage"](_0x2be35b, {
      'react': {
        'text': REACT_FAIL,
        'key': _0x461c18["key"]
      }
    })["catch"](() => {}), await _0x2bbd1c["Xmzbt"](_0xdbcc7, _0x2bbd1c["NeJzE"](_0x2bbd1c["aNagH"], _0xd1b7a0["message"]));
  }
};
