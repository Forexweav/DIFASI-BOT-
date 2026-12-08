'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x6cb7f5) {
  const _0xf7750a = {
    'EJkmW': function (_0x47dbe7, _0xc37263) {
      return _0x47dbe7 === _0xc37263;
    },
    'iiugK': "none",
    'RIRgg': function (_0x38a2a9, _0x5efbca) {
      return _0x38a2a9 === _0x5efbca;
    },
    'MHobc': function (_0x303b39, _0x1254d9) {
      return _0x303b39 == _0x1254d9;
    }
  };
  return _0xf7750a["EJkmW"](_0x6cb7f5, _0xf7750a["iiugK"]) || _0xf7750a["RIRgg"](_0x6cb7f5, '') || _0xf7750a["MHobc"](_0x6cb7f5, null) ? '' : _0x6cb7f5;
}
module["exports"] = async _0x2d116f => {
  const _0x7f78a1 = {
      'mgAOW': function (_0x4d33eb, _0x7ebd76) {
        return _0x4d33eb(_0x7ebd76);
      },
      'HSFel': function (_0x1f0229, _0x53cb2e) {
        return _0x1f0229 + _0x53cb2e;
      },
      'rAuhp': "\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550",
      'qHKuP': "  \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 \u2014 TIMEZONE LIST",
      'feXmJ': function (_0x1ee6cd, _0x1efb6b) {
        return _0x1ee6cd + _0x1efb6b;
      },
      'SQioc': "Total zones : ",
      'OYhVz': function (_0xaa46ae, _0x619a19) {
        return _0xaa46ae + _0x619a19;
      },
      'dAbMy': "Region      : ",
      'IAvsj': "Generated   : ",
      'MeAeI': "HOW TO USE",
      'UreTU': "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
      'qXdil': "1. Find your city / country below",
      'MWXiq': "2. Copy the exact value (e.g. Africa/Nairobi)",
      'XkGRg': function (_0x224d8e, _0x3d2b95) {
        return _0x224d8e + _0x3d2b95;
      },
      'yrtPv': "3. Send: ",
      'gukAa': "settimezone <value>",
      'ISBPZ': "\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500",
      'LEQCb': "FORMAT:",
      'HzgfE': "  value           \u2014 IANA name (use this)",
      'CnQaO': "  city            \u2014 friendly city name",
      'HKZIR': "  group           \u2014 region",
      'EjbvZ': "  offset          \u2014 reference offset (DST may shift)",
      'qqrBu': "2|4|3|1|0",
      'tiZee': "    offset : ",
      'JvZJR': function (_0x1dc6b6, _0x949e3d) {
        return _0x1dc6b6 + _0x949e3d;
      },
      'TXtYH': "    group  : ",
      'KZXgs': function (_0x3f4273, _0x2bf4db) {
        return _0x3f4273 !== _0x2bf4db;
      },
      'bJqCR': function (_0xf0f05d, _0x224ea7) {
        return _0xf0f05d + _0x224ea7;
      },
      'zVUpy': "    city   : ",
      'BApRs': "  END OF LIST",
      'cRdIi': "utf8",
      'htYmW': "text/plain",
      'XqKDY': function (_0x345c0e, _0x4152ad) {
        return _0x345c0e + _0x4152ad;
      },
      'MHMGX': function (_0x244b20, _0x4d75d1) {
        return _0x244b20 + _0x4d75d1;
      },
      'Knylw': function (_0x3f0fa8, _0xb5e849) {
        return _0x3f0fa8 + _0xb5e849;
      },
      'vMVkB': function (_0x4a4c6c, _0x13d506) {
        return _0x4a4c6c + _0x13d506;
      },
      'jZcri': "\u274C Failed to send file: "
    },
    {
      sock: _0x32768b,
      msg: _0xe791d1,
      jid: _0x1a26b2,
      args: _0x27a6a1,
      prefix: _0x3df495,
      command: _0x3e14ce,
      reply: _0x39c60d,
      react: _0x3534c3
    } = _0x2d116f,
    _0x539ac4 = _0x7f78a1["mgAOW"](displayPrefix, _0x3df495),
    _0x53fcb0 = '' + _0x539ac4 + _0x3e14ce,
    _0x564fcc = (_0x27a6a1[0] || '')["trim"]()["toLowerCase"]();
  let _0xb11bc = tzMgr["MASTER"];
  _0x564fcc && (_0xb11bc = _0xb11bc["filter"](_0x3e5912 => String(_0x3e5912["group"] || '')["toLowerCase"]()["includes"](_0x564fcc)));
  if (!_0xb11bc["length"]) return _0x7f78a1["mgAOW"](_0x39c60d, _0x7f78a1["HSFel"](_0x7f78a1["HSFel"]("\u274C No zones matched region *" + _0x564fcc + "*\n\n", "\u2022 `" + _0x53fcb0 + "` \u2014 full list\n"), "\u2022 `" + _0x53fcb0 + " Africa` \u2014 filter by region"));
  await _0x7f78a1["mgAOW"](_0x3534c3, '📤')["catch"](() => {});
  const _0x39b575 = new Date()["toISOString"]()["slice"](0, 10),
    _0x318608 = _0x564fcc ? "timezones-" + _0x564fcc + '-' + _0x39b575 + ".txt" : "timezones-" + _0x39b575 + ".txt",
    _0x5ede0d = [];
  _0x5ede0d["push"](_0x7f78a1["rAuhp"]), _0x5ede0d["push"](_0x7f78a1["qHKuP"]), _0x5ede0d["push"](_0x7f78a1["rAuhp"]), _0x5ede0d["push"](''), _0x5ede0d["push"](_0x7f78a1["feXmJ"](_0x7f78a1["SQioc"], _0xb11bc["length"]));
  if (_0x564fcc) _0x5ede0d["push"](_0x7f78a1["OYhVz"](_0x7f78a1["dAbMy"], _0x564fcc));
  _0x5ede0d["push"](_0x7f78a1["HSFel"](_0x7f78a1["IAvsj"], new Date()["toISOString"]())), _0x5ede0d["push"](''), _0x5ede0d["push"](_0x7f78a1["MeAeI"]), _0x5ede0d["push"](_0x7f78a1["UreTU"]), _0x5ede0d["push"](_0x7f78a1["qXdil"]), _0x5ede0d["push"](_0x7f78a1["MWXiq"]), _0x5ede0d["push"](_0x7f78a1["OYhVz"](_0x7f78a1["XkGRg"](_0x7f78a1["yrtPv"], _0x539ac4), _0x7f78a1["gukAa"])), _0x5ede0d["push"](''), _0x5ede0d["push"](_0x7f78a1["ISBPZ"]), _0x5ede0d["push"](''), _0x5ede0d["push"](_0x7f78a1["LEQCb"]), _0x5ede0d["push"](_0x7f78a1["HzgfE"]), _0x5ede0d["push"](_0x7f78a1["CnQaO"]), _0x5ede0d["push"](_0x7f78a1["HKZIR"]), _0x5ede0d["push"](_0x7f78a1["EjbvZ"]), _0x5ede0d["push"](''), _0x5ede0d["push"](_0x7f78a1["ISBPZ"]), _0x5ede0d["push"]('');
  for (const _0xbce34f of _0xb11bc) {
    const _0x231016 = _0x7f78a1["qqrBu"]["split"]('|');
    let _0x2350eb = 0;
    while (!![]) {
      switch (_0x231016[_0x2350eb++]) {
        case '0':
          _0x5ede0d["push"]('');
          continue;
        case '1':
          if (_0xbce34f["offset"]) _0x5ede0d["push"](_0x7f78a1["HSFel"](_0x7f78a1["tiZee"], _0xbce34f["offset"]));
          continue;
        case '2':
          _0x5ede0d["push"](_0x7f78a1["JvZJR"]('•\x20', _0xbce34f["value"]));
          continue;
        case '3':
          if (_0xbce34f["group"]) _0x5ede0d["push"](_0x7f78a1["feXmJ"](_0x7f78a1["TXtYH"], _0xbce34f["group"]));
          continue;
        case '4':
          if (_0xbce34f["city"] && _0x7f78a1["KZXgs"](_0xbce34f["city"], _0xbce34f["value"])) _0x5ede0d["push"](_0x7f78a1["bJqCR"](_0x7f78a1["zVUpy"], _0xbce34f["city"]));
          continue;
      }
      break;
    }
  }
  _0x5ede0d["push"](_0x7f78a1["rAuhp"]), _0x5ede0d["push"](_0x7f78a1["BApRs"]), _0x5ede0d["push"](_0x7f78a1["rAuhp"]);
  const _0x3fd8d3 = Buffer["from"](_0x5ede0d["join"]('\x0a'), _0x7f78a1["cRdIi"]);
  try {
    await _0x32768b["sendMessage"](_0x1a26b2, {
      'document': _0x3fd8d3,
      'fileName': _0x318608,
      'mimetype': _0x7f78a1["htYmW"],
      'caption': _0x7f78a1["feXmJ"](_0x7f78a1["HSFel"](_0x7f78a1["XqKDY"](_0x7f78a1["JvZJR"](_0x7f78a1["feXmJ"](_0x7f78a1["MHMGX"](_0x7f78a1["Knylw"]("\uD83C\uDF0D *Timezone Master List*\n\n", _0x564fcc ? "\uD83D\uDD0E Region: `" + _0x564fcc + '`\x0a' : "\uD83D\uDCE6 All regions\n"), "\uD83D\uDCCA *" + _0xb11bc["length"] + "* zones included\n\n"), "How to use:\n"), "\u2022 Set: `" + _0x539ac4 + "settimezone <value>`\n"), "\u2022 Search: `" + _0x539ac4 + "tzsearch <city>`\n"), "\u2022 Verify: `" + _0x539ac4 + "offset <zone>`\n\n"), "_Open the .txt, find your city, copy the IANA value (e.g. Africa/Nairobi), and paste after the settimezone command._")
    }, {
      'quoted': _0xe791d1
    }), await _0x7f78a1["mgAOW"](_0x3534c3, '✅')["catch"](() => {});
  } catch (_0x43722d) {
    await _0x7f78a1["mgAOW"](_0x3534c3, '❌')["catch"](() => {}), await _0x7f78a1["mgAOW"](_0x39c60d, _0x7f78a1["vMVkB"](_0x7f78a1["jZcri"], _0x43722d["message"]));
  }
};
