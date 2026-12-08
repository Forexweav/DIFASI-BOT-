'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x8ffe7b) {
  const _0x256ed8 = {
    'CHZfE': function (_0x3f9c10, _0x12b4be) {
      return _0x3f9c10 === _0x12b4be;
    },
    'QElKe': "none",
    'rrMVK': function (_0x4a75d3, _0x3a3dab) {
      return _0x4a75d3 === _0x3a3dab;
    },
    'Knqof': function (_0x55102d, _0x9821fd) {
      return _0x55102d == _0x9821fd;
    }
  };
  return _0x256ed8["CHZfE"](_0x8ffe7b, _0x256ed8["QElKe"]) || _0x256ed8["rrMVK"](_0x8ffe7b, '') || _0x256ed8["Knqof"](_0x8ffe7b, null) ? '' : _0x8ffe7b;
}
module["exports"] = async _0xf29508 => {
  const _0x8f762b = {
      'nkRQS': function (_0xae9ef8, _0x522177) {
        return _0xae9ef8(_0x522177);
      },
      'tThhe': function (_0x4745b7, _0x1cab36) {
        return _0x4745b7 < _0x1cab36;
      },
      'dZhsm': function (_0x3dc209, _0xb46f23) {
        return _0x3dc209(_0xb46f23);
      },
      'BmtzC': function (_0x4fbb8f, _0x55121e) {
        return _0x4fbb8f + _0x55121e;
      },
      'wcaid': function (_0x1d0737, _0x17867c) {
        return _0x1d0737 + _0x17867c;
      },
      'TXdDm': function (_0x42bc2a, _0x4be32c) {
        return _0x42bc2a + _0x4be32c;
      },
      'flEDu': function (_0x495c93, _0x41e5b8) {
        return _0x495c93 + _0x41e5b8;
      },
      'RsmGi': function (_0x4757f1, _0x96131e) {
        return _0x4757f1 + _0x96131e;
      },
      'RHklH': function (_0x11d2f1, _0x3cb72b) {
        return _0x11d2f1 === _0x3cb72b;
      },
      'VFEWb': function (_0xad2379, _0x1488ba) {
        return _0xad2379 + _0x1488ba;
      },
      'EycaJ': function (_0x54419e, _0x223c12) {
        return _0x54419e + _0x223c12;
      },
      'rhlIJ': "your tz (",
      'EXnuY': function (_0x548dcb, _0x196d62) {
        return _0x548dcb(_0x196d62);
      },
      'vnXgK': function (_0x34c63a, _0xeeaa4c) {
        return _0x34c63a(_0xeeaa4c);
      },
      'vTzEC': function (_0x168eb8, _0xbb4ac8) {
        return _0x168eb8 + _0xbb4ac8;
      },
      'eczVT': "1|0|3|4|2",
      'uaWKl': function (_0x3440df, _0xc30126) {
        return _0x3440df(_0xc30126);
      },
      'Nfoav': function (_0x2c3164, _0x57cfdc) {
        return _0x2c3164(_0x57cfdc);
      },
      'ndEjk': function (_0x335cb6, _0x21b2d1) {
        return _0x335cb6 + _0x21b2d1;
      },
      'xmroP': function (_0x5d43aa, _0x1b8bd4) {
        return _0x5d43aa(_0x1b8bd4);
      },
      'gbdns': function (_0x34e1b1, _0x307c0b) {
        return _0x34e1b1(_0x307c0b);
      },
      'rJTMc': function (_0x576455, _0x302c59) {
        return _0x576455 + _0x302c59;
      }
    },
    {
      args: _0x192fd7,
      senderNum: _0x492495,
      prefix: _0x28d106,
      command: _0x196149,
      reply: _0xd05b7d
    } = _0xf29508,
    _0x561c69 = _0x8f762b["nkRQS"](displayPrefix, _0x28d106),
    _0x1b4860 = '' + _0x561c69 + _0x196149,
    _0x1628b8 = _0x561c69 + "tzsearch",
    _0x418b5a = _0x561c69 + "timezones";
  if (_0x8f762b["tThhe"](_0x192fd7["length"], 2)) return _0x8f762b["dZhsm"](_0xd05b7d, _0x8f762b["BmtzC"](_0x8f762b["wcaid"](_0x8f762b["TXdDm"](_0x8f762b["flEDu"](_0x8f762b["RsmGi"]("\uD83D\uDD50 *Time Zone Converter*\n\n", "\u2022 `" + _0x1b4860 + " <HH:MM> <toZone>` \u2014 from your time\n"), "\u2022 `" + _0x1b4860 + " <HH:MM> <fromZone> <toZone>` \u2014 explicit\n\n"), "Examples:\n"), '`' + _0x1b4860 + " 14:30 Asia/Kolkata`\n"), '`' + _0x1b4860 + " 09:00 Africa/Nairobi Europe/London`"));
  const _0x2676e5 = _0x192fd7[0];
  let _0x4859dc, _0xa1c6fc, _0x2704bc;
  const _0x578d67 = _0x32a244 => tzMgr["isValidTz"](_0x32a244) ? _0x32a244 : tzMgr["suggest"](_0x32a244, 1)[0] || null;
  if (_0x8f762b["RHklH"](_0x192fd7["length"], 2)) {
    _0x4859dc = tzMgr["getTzOrDefault"](_0x492495), _0x2704bc = _0x8f762b["VFEWb"](_0x8f762b["EycaJ"](_0x8f762b["rhlIJ"], _0x4859dc), ')'), _0xa1c6fc = _0x8f762b["EXnuY"](_0x578d67, _0x192fd7[1]);
    if (!_0xa1c6fc) return _0x8f762b["vnXgK"](_0xd05b7d, _0x8f762b["vTzEC"](_0x8f762b["vTzEC"]("\u274C To zone not found: *" + _0x192fd7[1] + "*\n\n", "\u2022 `" + _0x1628b8 + '\x20' + _0x192fd7[1] + "` \u2014 search\n"), "\u2022 `" + _0x418b5a + "` \u2014 full list"));
  } else {
    const _0xbcb878 = _0x8f762b["eczVT"]["split"]('|');
    let _0x259972 = 0;
    while (!![]) {
      switch (_0xbcb878[_0x259972++]) {
        case '0':
          _0xa1c6fc = _0x8f762b["dZhsm"](_0x578d67, _0x192fd7["slice"](2)["join"]('\x20'));
          continue;
        case '1':
          _0x4859dc = _0x8f762b["uaWKl"](_0x578d67, _0x192fd7[1]);
          continue;
        case '2':
          _0x2704bc = _0x4859dc;
          continue;
        case '3':
          if (!_0x4859dc) return _0x8f762b["dZhsm"](_0xd05b7d, "\u274C From zone not found: *" + _0x192fd7[1] + '*');
          continue;
        case '4':
          if (!_0xa1c6fc) return _0x8f762b["uaWKl"](_0xd05b7d, "\u274C To zone not found: *" + _0x192fd7["slice"](2)["join"]('\x20') + '*');
          continue;
      }
      break;
    }
  }
  const _0x5a7c84 = tzMgr["convertWallTime"](_0x2676e5, _0xa1c6fc, _0x4859dc);
  if (!_0x5a7c84) return _0x8f762b["Nfoav"](_0xd05b7d, _0x8f762b["ndEjk"]("\u274C Invalid time: `" + _0x2676e5 + '`\x0a', "Use 24-hour `HH:MM` (e.g. `14:30`, `09:05`)"));
  const _0x3ef98d = _0x8f762b["xmroP"](String, _0x5a7c84["input"]['hh'])["padStart"](2, '0'),
    _0x51f7e0 = _0x8f762b["uaWKl"](String, _0x5a7c84["input"]['mm'])["padStart"](2, '0');
  return _0x8f762b["gbdns"](_0xd05b7d, _0x8f762b["ndEjk"](_0x8f762b["ndEjk"](_0x8f762b["flEDu"](_0x8f762b["rJTMc"]("\uD83D\uDD50 *Time Conversion*\n\n", "\uD83D\uDCE4 From: *" + _0x3ef98d + ':' + _0x51f7e0 + "*  _" + _0x2704bc + '_\x0a'), "\uD83D\uDCE5 To:   *" + _0x5a7c84["output"]["time"] + "*  _" + _0x5a7c84["output"]['tz'] + '_\x0a'), "\uD83D\uDCC5 Date: " + _0x5a7c84["output"]["date"] + '\x0a'), "\uD83D\uDCCD Offset: " + _0x5a7c84["output"]["offset"]));
};
