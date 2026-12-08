'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x49027b) {
  const _0x3a3b63 = {
    'UwdOf': function (_0x30f7a5, _0xd4d8c4) {
      return _0x30f7a5 === _0xd4d8c4;
    },
    'TmDrI': "none",
    'OePKj': function (_0x2e1ffd, _0x5a7b5d) {
      return _0x2e1ffd === _0x5a7b5d;
    },
    'hifsz': function (_0x5ee350, _0x35829f) {
      return _0x5ee350 == _0x35829f;
    }
  };
  return _0x3a3b63["UwdOf"](_0x49027b, _0x3a3b63["TmDrI"]) || _0x3a3b63["OePKj"](_0x49027b, '') || _0x3a3b63["hifsz"](_0x49027b, null) ? '' : _0x49027b;
}
function renderCalendar(_0x485bb6) {
  const _0x31d8bc = {
      'ecjxc': "en-CA",
      'VSzqp': "numeric",
      'FmRyQ': "2-digit",
      'pqxGD': function (_0x12522a, _0x51c754) {
        return _0x12522a - _0x51c754;
      },
      'exppo': function (_0x1f0b05, _0x2a18f9) {
        return _0x1f0b05 + _0x2a18f9;
      },
      'mcqSf': "en-GB",
      'uqcdo': "long",
      'tivvp': "UTC",
      'KopEt': " Su Mo Tu We Th Fr Sa",
      'WjoqW': function (_0x1a270c, _0x4eceae) {
        return _0x1a270c < _0x4eceae;
      },
      'tzZUE': "   ",
      'zbGDc': function (_0x324fad, _0x164a69) {
        return _0x324fad <= _0x164a69;
      },
      'oAIRR': function (_0x7052dc, _0x15ddb5) {
        return _0x7052dc === _0x15ddb5;
      },
      'tJXWf': function (_0x44a2dc, _0x3dad7) {
        return _0x44a2dc(_0x3dad7);
      },
      'frpTJ': function (_0xe692e4, _0x4db323) {
        return _0xe692e4(_0x4db323);
      },
      'QOADn': function (_0x22638f, _0x36e9f4) {
        return _0x22638f === _0x36e9f4;
      }
    },
    _0x2dc861 = new Intl["DateTimeFormat"](_0x31d8bc["ecjxc"], {
      'timeZone': _0x485bb6,
      'year': _0x31d8bc["VSzqp"],
      'month': _0x31d8bc["FmRyQ"],
      'day': _0x31d8bc["FmRyQ"]
    }),
    [_0x2219fc, _0x2c072f, _0x1b2bd4] = _0x2dc861["format"](new Date())["split"]('-')["map"](Number),
    _0x30cb5d = _0x2219fc,
    _0x2d214f = _0x31d8bc["pqxGD"](_0x2c072f, 1),
    _0xca3fd = _0x1b2bd4,
    _0x2e2c9b = new Date(Date["UTC"](_0x30cb5d, _0x2d214f, 1))["getUTCDay"](),
    _0x1d52d1 = new Date(Date["UTC"](_0x30cb5d, _0x31d8bc["exppo"](_0x2d214f, 1), 0))["getUTCDate"](),
    _0x2658e3 = new Intl["DateTimeFormat"](_0x31d8bc["mcqSf"], {
      'month': _0x31d8bc["uqcdo"],
      'timeZone': _0x31d8bc["tivvp"]
    })["format"](new Date(Date["UTC"](_0x30cb5d, _0x2d214f, 1))),
    _0x4de002 = _0x25d509 => String(_0x25d509)["padStart"](2, '\x20'),
    _0x4949ec = _0x31d8bc["KopEt"],
    _0x222bf4 = [];
  let _0x16c95b = '',
    _0x5f4b0a = 0;
  for (let _0x2c7830 = 0; _0x31d8bc["WjoqW"](_0x2c7830, _0x2e2c9b); _0x2c7830++) {
    _0x16c95b += _0x31d8bc["tzZUE"], _0x5f4b0a++;
  }
  for (let _0x30ad44 = 1; _0x31d8bc["zbGDc"](_0x30ad44, _0x1d52d1); _0x30ad44++) {
    const _0x252872 = _0x31d8bc["oAIRR"](_0x30ad44, _0xca3fd);
    _0x16c95b += _0x252872 ? _0x31d8bc["exppo"]('»', _0x31d8bc["tJXWf"](_0x4de002, _0x30ad44)) : _0x31d8bc["exppo"]('\x20', _0x31d8bc["frpTJ"](_0x4de002, _0x30ad44)), _0x5f4b0a++, _0x31d8bc["QOADn"](_0x5f4b0a, 7) && (_0x222bf4["push"](_0x16c95b), _0x16c95b = '', _0x5f4b0a = 0);
  }
  if (_0x16c95b) _0x222bf4["push"](_0x16c95b);
  return {
    'monthName': _0x2658e3,
    'year': _0x30cb5d,
    'grid': [_0x4949ec]["concat"](_0x222bf4)["join"]('\x0a')
  };
}
module["exports"] = async _0x14963f => {
  const _0x5df215 = {
      'KTQPS': function (_0x4ee662, _0x37da65) {
        return _0x4ee662(_0x37da65);
      },
      'gnDlP': function (_0x493aa0, _0xc406b2) {
        return _0x493aa0(_0xc406b2);
      },
      'vAUpY': function (_0x37dcdc, _0x4dff9d) {
        return _0x37dcdc + _0x4dff9d;
      },
      'jsdqN': function (_0x2b7435, _0x169bd5) {
        return _0x2b7435 + _0x169bd5;
      },
      'rkrJG': function (_0x1d0cac, _0x1cc263) {
        return _0x1d0cac(_0x1cc263);
      },
      'dHgTN': function (_0x515815, _0x205800) {
        return _0x515815 + _0x205800;
      },
      'uKRJb': function (_0x3c5a72, _0x3228ad) {
        return _0x3c5a72 + _0x3228ad;
      },
      'ApQCF': function (_0xbb6161, _0x47d753) {
        return _0xbb6161 + _0x47d753;
      },
      'BICrN': function (_0xf4e0ae, _0x593c61) {
        return _0xf4e0ae + _0x593c61;
      },
      'uoxiJ': function (_0x1302f0, _0x22678e) {
        return _0x1302f0 + _0x22678e;
      },
      'lkyYm': "```",
      'czzcI': "```\n"
    },
    {
      args: _0x1f42f3,
      senderNum: _0x5ef3d3,
      prefix: _0x1927fb,
      reply: _0x1f9a59
    } = _0x14963f,
    _0x467a06 = _0x5df215["KTQPS"](displayPrefix, _0x1927fb),
    _0x591f28 = _0x467a06 + "tzsearch";
  let _0x41170a;
  if (_0x1f42f3["length"]) {
    const _0x5e0094 = _0x1f42f3["join"]('\x20')["trim"]();
    _0x41170a = tzMgr["isValidTz"](_0x5e0094) ? _0x5e0094 : tzMgr["suggest"](_0x5e0094, 1)[0] || null;
    if (!_0x41170a) return _0x5df215["gnDlP"](_0x1f9a59, _0x5df215["vAUpY"](_0x5df215["jsdqN"]("\u274C Zone not found: *" + _0x5e0094 + "*\n\n", "\u2022 `" + _0x591f28 + '\x20' + _0x5e0094 + "` \u2014 search\n"), "\u2022 `" + _0x467a06 + "timezones` \u2014 full list"));
  } else _0x41170a = tzMgr["getTzOrDefault"](_0x5ef3d3);
  const _0x1daa5f = _0x5df215["KTQPS"](renderCalendar, _0x41170a);
  return _0x5df215["rkrJG"](_0x1f9a59, _0x5df215["dHgTN"](_0x5df215["uKRJb"](_0x5df215["ApQCF"](_0x5df215["BICrN"](_0x5df215["uoxiJ"]("\uD83D\uDCC5 *" + _0x1daa5f["monthName"] + '\x20' + _0x1daa5f["year"] + "*\n\n", _0x5df215["lkyYm"]), _0x1daa5f["grid"]), _0x5df215["czzcI"]), "\xBB  Today: *" + tzMgr["formatDate"](_0x41170a) + '*\x0a'), "\uD83C\uDF0D Zone: `" + _0x41170a + '`'));
};
