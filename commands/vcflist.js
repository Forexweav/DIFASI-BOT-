'use strict';

const config = require("../config"),
  defaults = require("../defaults"),
  REACT_START = '⌛',
  REACT_DONE = '✅',
  REACT_FAIL = '❌',
  isValidNumber = _0x103b54 => typeof _0x103b54 === "string" && /^\d{10,15}$/["test"](_0x103b54),
  extractNumber = _0x561dcc => {
    const _0x48f057 = {
      'lAyhc': "@s.whatsapp.net",
      'ztgZv': function (_0x4bec8b, _0x4182e5) {
        return _0x4bec8b(_0x4182e5);
      },
      'nByCu': function (_0x5f53bd, _0x3455db) {
        return _0x5f53bd(_0x3455db);
      },
      'lQGNb': function (_0x4980e2, _0x17d193) {
        return _0x4980e2(_0x17d193);
      },
      'SneGW': "@lid"
    };
    if (_0x561dcc['id'] && _0x561dcc['id']["endsWith"](_0x48f057["lAyhc"])) {
      const _0x32d47a = _0x561dcc['id']["split"]('@')[0]["split"](':')[0];
      if (_0x48f057["ztgZv"](isValidNumber, _0x32d47a)) return _0x32d47a;
    }
    if (_0x561dcc["participantAlt"] && _0x561dcc["participantAlt"]["endsWith"](_0x48f057["lAyhc"])) {
      const _0x3a20c3 = _0x561dcc["participantAlt"]["split"]('@')[0]["split"](':')[0];
      if (_0x48f057["nByCu"](isValidNumber, _0x3a20c3)) return _0x3a20c3;
    }
    if (_0x561dcc["phoneNumber"]) {
      const _0x1081d0 = _0x48f057["lQGNb"](String, _0x561dcc["phoneNumber"])["replace"](/[^0-9]/g, '');
      if (_0x48f057["nByCu"](isValidNumber, _0x1081d0)) return _0x1081d0;
    }
    if (_0x561dcc['id'] && !_0x561dcc['id']["includes"](_0x48f057["SneGW"])) {
      const _0x347c8a = _0x561dcc['id']["split"]('@')[0]["split"](':')[0];
      if (_0x48f057["nByCu"](isValidNumber, _0x347c8a)) return _0x347c8a;
    }
    return null;
  },
  extractLid = _0x14cfaf => {
    const _0x58d6bf = {
        'vUNQi': "@lid",
        'TcqxL': function (_0x43071d, _0x3e93e0) {
          return _0x43071d + _0x3e93e0;
        }
      },
      _0x5f363d = (_0x14cfaf['id'] && _0x14cfaf['id']["endsWith"](_0x58d6bf["vUNQi"]) ? _0x14cfaf['id'] : null) || (_0x14cfaf["participantAlt"] && _0x14cfaf["participantAlt"]["endsWith"](_0x58d6bf["vUNQi"]) ? _0x14cfaf["participantAlt"] : null);
    if (!_0x5f363d) return null;
    const _0x58eed1 = _0x5f363d["split"]('@')[0]["split"](':')[0];
    if (!/^\d{10,}$/["test"](_0x58eed1)) return null;
    return {
      'numeric': _0x58eed1,
      'jid': _0x58d6bf["TcqxL"](_0x58eed1, _0x58d6bf["vUNQi"])
    };
  },
  extractName = _0x3bcd25 => {
    const _0x1d590e = {
        'FhceF': function (_0x4691a5, _0xde0ce2) {
          return _0x4691a5(_0xde0ce2);
        },
        'zimmA': function (_0x4a80dc, _0x5e7355) {
          return _0x4a80dc > _0x5e7355;
        }
      },
      _0x4a3a7e = _0x3bcd25["notify"] || _0x3bcd25["name"] || null;
    if (!_0x4a3a7e) return null;
    const _0x27346a = _0x1d590e["FhceF"](String, _0x4a3a7e)["trim"]();
    return _0x1d590e["zimmA"](_0x27346a["length"], 0) ? _0x27346a : null;
  };
module["exports"] = async _0x265b0c => {
  const _0x3300c3 = {
      'haBGQ': function (_0x1a8cf6, _0xbc5b42) {
        return _0x1a8cf6 + _0xbc5b42;
      },
      'nYRCP': function (_0x3bed1f, _0x293d11) {
        return _0x3bed1f + _0x293d11;
      },
      'VYewt': function (_0x5a19eb, _0x447f7c) {
        return _0x5a19eb + _0x447f7c;
      },
      'keEOJ': function (_0x59fba4, _0x574768) {
        return _0x59fba4 && _0x574768;
      },
      'sUAge': function (_0x268a22, _0x3b4e39) {
        return _0x268a22(_0x3b4e39);
      },
      'osdAe': "This command is restricted to Owner and Sudo users.",
      'sNAEE': function (_0x32b111, _0x52f192) {
        return _0x32b111(_0x52f192);
      },
      'fOoEs': "This command can only be used inside a WhatsApp group.",
      'aqjUu': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'cRubj': function (_0x54cbe7, _0x5ed473) {
        return _0x54cbe7(_0x5ed473);
      },
      'gIaMC': "No participants found in this group.",
      'djHnO': function (_0x1c1deb, _0x5d6fb4) {
        return _0x1c1deb(_0x5d6fb4);
      },
      'gSpUU': function (_0xa614eb, _0xa23f81) {
        return _0xa614eb || _0xa23f81;
      },
      'loKmw': "No resolvable participants found in this group.",
      'KYqjO': "Group Contact List\n",
      'VgVYh': function (_0x17a4c0, _0x3c474b) {
        return _0x17a4c0 + _0x3c474b;
      },
      'fnyAi': "Group: ",
      'VpTwx': "Unknown",
      'fdymH': function (_0x1f1139, _0x4adeda) {
        return _0x1f1139 + _0x4adeda;
      },
      'WKQeS': function (_0x54f4c2, _0x6e2fb4) {
        return _0x54f4c2 + _0x6e2fb4;
      },
      'KJgXi': "Count: ",
      'Zplbt': function (_0x2c2e21, _0xafba4f) {
        return _0x2c2e21 + _0xafba4f;
      },
      'vnRuU': " participants\n",
      'TYqJv': "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\n",
      'Slfhl': function (_0x22a0c5, _0x2bed6a) {
        return _0x22a0c5 + _0x2bed6a;
      },
      'qSNOH': "\nNumbers (",
      'XnGKk': "):\n",
      'gXDtL': function (_0x185416, _0x52d594) {
        return _0x185416 + _0x52d594;
      },
      'LlHeG': "\n\nFailed - No number (",
      'ruMdI': function (_0x3667f6, _0x3b8c3e) {
        return _0x3667f6 > _0x3b8c3e;
      },
      'Wncnl': function (_0x35b42f, _0x548c5b) {
        return _0x35b42f < _0x548c5b;
      },
      'NdGIq': function (_0x544ae3, _0x365a84) {
        return _0x544ae3 === _0x365a84;
      },
      'Meoxw': function (_0x59897a, _0x26b9d9) {
        return _0x59897a + _0x26b9d9;
      },
      'ximjL': function (_0x19431d, _0xeb912f) {
        return _0x19431d + _0xeb912f;
      },
      'PKoab': "_(continued ",
      'GqWJN': ")_\n",
      'TEVIX': "[VCFList]",
      'ehjdZ': function (_0x233a15, _0x2e0983) {
        return _0x233a15(_0x2e0983);
      },
      'hQhSA': "Failed to generate list: "
    },
    {
      sock: _0x3676ad,
      msg: _0x37a29e,
      jid: _0x2df1c9,
      reply: _0xffbe24,
      isOwner: _0x4498d4,
      isSudo: _0x160874,
      fromGroup: _0x1f90ae
    } = _0x265b0c;
  if (_0x3300c3["keEOJ"](!_0x4498d4, !_0x160874)) return _0x3300c3["sUAge"](_0xffbe24, _0x3300c3["osdAe"]);
  if (!_0x1f90ae) return _0x3300c3["sNAEE"](_0xffbe24, _0x3300c3["fOoEs"]);
  await _0x3676ad["sendMessage"](_0x2df1c9, {
    'react': {
      'text': REACT_START,
      'key': _0x37a29e["key"]
    }
  })["catch"](() => {});
  try {
    const _0x44a36f = config["botName"] || defaults["botName"] || _0x3300c3["aqjUu"],
      _0x5dc367 = await _0x3676ad["groupMetadata"](_0x2df1c9),
      _0x71e5c7 = _0x5dc367["participants"] || [];
    if (!_0x71e5c7["length"]) return await _0x3676ad["sendMessage"](_0x2df1c9, {
      'react': {
        'text': REACT_FAIL,
        'key': _0x37a29e["key"]
      }
    })["catch"](() => {}), _0x3300c3["cRubj"](_0xffbe24, _0x3300c3["gIaMC"]);
    const _0x15201b = [],
      _0x21ac28 = [],
      _0x1924f0 = [];
    let _0x4fb9bf = 1;
    for (const _0x206fdf of _0x71e5c7) {
      const _0x4229a7 = _0x3300c3["sUAge"](extractName, _0x206fdf),
        _0x1be067 = _0x3300c3["cRubj"](extractNumber, _0x206fdf);
      if (_0x1be067) {
        const _0xe458 = _0x4229a7 || _0x44a36f + '\x20' + _0x4fb9bf;
        _0x15201b["push"]({
          'number': _0x1be067,
          'name': _0xe458
        }), _0x4fb9bf++;
        continue;
      }
      const _0x115880 = _0x3300c3["djHnO"](extractLid, _0x206fdf);
      if (_0x115880) {
        const _0x39db01 = _0x3300c3["gSpUU"](_0x4229a7, null);
        _0x21ac28["push"]({
          'numeric': _0x115880["numeric"],
          'jid': _0x115880["jid"],
          'name': _0x39db01
        }), _0x1924f0["push"](_0x115880["jid"]), _0x4fb9bf++;
      }
    }
    if (!_0x15201b["length"] && !_0x21ac28["length"]) return await _0x3676ad["sendMessage"](_0x2df1c9, {
      'react': {
        'text': REACT_FAIL,
        'key': _0x37a29e["key"]
      }
    })["catch"](() => {}), _0x3300c3["cRubj"](_0xffbe24, _0x3300c3["loKmw"]);
    _0x15201b["sort"]((_0x3b00ff, _0x9339e5) => _0x3b00ff["number"]["localeCompare"](_0x9339e5["number"], 'en', {
      'numeric': !![]
    }));
    let _0x2e4564 = _0x3300c3["KYqjO"];
    _0x2e4564 += _0x3300c3["haBGQ"](_0x3300c3["VgVYh"](_0x3300c3["fnyAi"], _0x5dc367["subject"] || _0x3300c3["VpTwx"]), '\x0a'), _0x2e4564 += _0x3300c3["nYRCP"](_0x3300c3["haBGQ"](_0x3300c3["fdymH"](_0x3300c3["WKQeS"](_0x3300c3["KJgXi"], _0x3300c3["Zplbt"](_0x15201b["length"], _0x21ac28["length"])), '/'), _0x71e5c7["length"]), _0x3300c3["vnRuU"]), _0x2e4564 += _0x3300c3["TYqJv"];
    _0x15201b["length"] && (_0x2e4564 += _0x3300c3["Zplbt"](_0x3300c3["Slfhl"](_0x3300c3["qSNOH"], _0x15201b["length"]), _0x3300c3["XnGKk"]), _0x2e4564 += _0x15201b["map"](_0x263286 => '+' + _0x263286["number"] + '\x20\x20' + _0x263286["name"])["join"]('\x0a'));
    _0x21ac28["length"] && (_0x2e4564 += _0x3300c3["Zplbt"](_0x3300c3["gXDtL"](_0x3300c3["LlHeG"], _0x21ac28["length"]), _0x3300c3["XnGKk"]), _0x2e4564 += _0x21ac28["map"](_0x253106 => {
      const _0x5701a7 = _0x253106["name"] ? _0x3300c3["haBGQ"]('\x20\x20', _0x253106["name"]) : '';
      return _0x3300c3["nYRCP"](_0x3300c3["VYewt"]('@', _0x253106["numeric"]), _0x5701a7);
    })["join"]('\x0a'));
    const _0x4b649e = 3500;
    if (_0x3300c3["ruMdI"](_0x2e4564["length"], _0x4b649e)) {
      let _0x49a9e9 = 0,
        _0x474a22 = 0;
      while (_0x3300c3["Wncnl"](_0x49a9e9, _0x2e4564["length"])) {
        const _0x44f721 = _0x2e4564["slice"](_0x49a9e9, _0x3300c3["Slfhl"](_0x49a9e9, _0x4b649e));
        _0x49a9e9 += _0x4b649e, _0x474a22++;
        const _0x5947ef = _0x3300c3["NdGIq"](_0x474a22, 1);
        await _0x3676ad["sendMessage"](_0x2df1c9, {
          'text': _0x5947ef ? _0x44f721 : _0x3300c3["fdymH"](_0x3300c3["Meoxw"](_0x3300c3["ximjL"](_0x3300c3["PKoab"], _0x474a22), _0x3300c3["GqWJN"]), _0x44f721),
          'mentions': _0x5947ef ? _0x1924f0 : []
        }, _0x5947ef ? {
          'quoted': _0x37a29e
        } : {});
      }
    } else await _0x3676ad["sendMessage"](_0x2df1c9, {
      'text': _0x2e4564,
      'mentions': _0x1924f0
    }, {
      'quoted': _0x37a29e
    });
    await _0x3676ad["sendMessage"](_0x2df1c9, {
      'react': {
        'text': REACT_DONE,
        'key': _0x37a29e["key"]
      }
    })["catch"](() => {});
  } catch (_0x1fc7b2) {
    console["error"](_0x3300c3["TEVIX"], _0x1fc7b2["message"]), await _0x3676ad["sendMessage"](_0x2df1c9, {
      'react': {
        'text': REACT_FAIL,
        'key': _0x37a29e["key"]
      }
    })["catch"](() => {}), await _0x3300c3["ehjdZ"](_0xffbe24, _0x3300c3["ximjL"](_0x3300c3["hQhSA"], _0x1fc7b2["message"]));
  }
};
