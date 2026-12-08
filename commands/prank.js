const activePranks = new Map();
module["exports"] = async _0x4c73bd => {
  const _0xcaf99b = {
      'RrOms': "paused",
      'hemsG': function (_0x123e07, _0x2fba68) {
        return _0x123e07(_0x2fba68);
      },
      'bFrvs': "\u274C Only sudo/owner can use this command!",
      'rBGgv': function (_0xaabfb6, _0x51dd97) {
        return _0xaabfb6(_0x51dd97);
      },
      'kFYbS': function (_0x4627d8, _0x486940) {
        return _0x4627d8 || _0x486940;
      },
      'pqAYj': function (_0x3d3372, _0x3067a8) {
        return _0x3d3372(_0x3067a8);
      },
      'uBWez': function (_0x1b168a, _0x18bc78) {
        return _0x1b168a + _0x18bc78;
      },
      'gUlRo': function (_0x48c739, _0x1c96f0) {
        return _0x48c739 + _0x1c96f0;
      },
      'UWJZX': function (_0x257d87, _0x34eea0) {
        return _0x257d87 + _0x34eea0;
      },
      'VXuqG': function (_0x3be693, _0x53b743) {
        return _0x3be693 < _0x53b743;
      },
      'BmpAt': function (_0x28ae29, _0x29d3ad) {
        return _0x28ae29 > _0x29d3ad;
      },
      'AGpCQ': function (_0x1ce66e, _0x2fa798) {
        return _0x1ce66e(_0x2fa798);
      },
      'YzZZI': "\u274C Seconds must be between 5 and 360!",
      'QDqFK': "@s.whatsapp.net",
      'zrLcj': function (_0x83132d, _0x5a17da) {
        return _0x83132d === _0x5a17da;
      },
      'xgVIo': "voice",
      'kpuzD': "recording",
      'ygrlL': "composing",
      'GOCBn': "\uD83C\uDF99\uFE0F Recording",
      'IbVNA': "\u2328\uFE0F Typing",
      'zJAbx': function (_0x5619bc, _0x38901a, _0x6f6d3b) {
        return _0x5619bc(_0x38901a, _0x6f6d3b);
      },
      'Vlwbe': function (_0x172af4, _0x42c6cb) {
        return _0x172af4 * _0x42c6cb;
      },
      'iKBGF': function (_0x2289af, _0x8d4340) {
        return _0x2289af(_0x8d4340);
      },
      'MbVOT': "\u274C Failed to start prank. Make sure the number/group is valid."
    },
    {
      reply: _0x3dfc90,
      sock: _0x27a977,
      args: _0x3d5e4c,
      isSudo: _0xec9ee8
    } = _0x4c73bd;
  if (!_0xec9ee8) return _0xcaf99b["hemsG"](_0x3dfc90, _0xcaf99b["bFrvs"]);
  const _0x4e4b2b = _0x3d5e4c[0]?.["toLowerCase"]();
  let _0x19bf3a = _0x3d5e4c[1],
    _0xb8997a = _0xcaf99b["rBGgv"](parseInt, _0x3d5e4c[2]);
  if (_0xcaf99b["kFYbS"](!_0x4e4b2b, !_0x19bf3a) || !_0xb8997a) return _0xcaf99b["pqAYj"](_0x3dfc90, _0xcaf99b["uBWez"](_0xcaf99b["gUlRo"](_0xcaf99b["uBWez"](_0xcaf99b["UWJZX"](_0xcaf99b["UWJZX"]("Usage: *.prank* <text/voice> <number or group> <seconds>\n\n", "Examples:\n"), "*.prank* text YOUR_WHATSAPP_NUMBER 60\n"), "*.prank* voice YOUR_WHATSAPP_NUMBER 30\n"), "*.prank* text @g.us 45\n\n"), "Seconds limit: 5 - 360"));
  if (_0xcaf99b["VXuqG"](_0xb8997a, 5) || _0xcaf99b["BmpAt"](_0xb8997a, 360)) return _0xcaf99b["AGpCQ"](_0x3dfc90, _0xcaf99b["YzZZI"]);
  _0x19bf3a = _0x19bf3a["replace"](/[^0-9@]/g, '');
  !_0x19bf3a["includes"]('@') && (_0x19bf3a += _0xcaf99b["QDqFK"]);
  const _0xc6cee6 = _0xcaf99b["zrLcj"](_0x4e4b2b, _0xcaf99b["xgVIo"]) ? _0xcaf99b["kpuzD"] : _0xcaf99b["ygrlL"],
    _0x47eb44 = _0xcaf99b["zrLcj"](_0x4e4b2b, _0xcaf99b["xgVIo"]) ? _0xcaf99b["GOCBn"] : _0xcaf99b["IbVNA"];
  try {
    await _0x27a977["sendPresenceUpdate"](_0xc6cee6, _0x19bf3a);
    const _0x9eee45 = _0xcaf99b["zJAbx"](setTimeout, async () => {
      try {
        await _0x27a977["sendPresenceUpdate"](_0xcaf99b["RrOms"], _0x19bf3a);
      } catch {}
      activePranks["delete"](_0x19bf3a);
    }, _0xcaf99b["Vlwbe"](_0xb8997a, 1000));
    activePranks["set"](_0x19bf3a, {
      'timeout': _0x9eee45,
      'type': _0xc6cee6
    }), await _0xcaf99b["iKBGF"](_0x3dfc90, "\uD83D\uDE02 *Prank Started!*\n" + _0x47eb44 + " for *" + _0xb8997a + " seconds*\nTarget: `" + _0x19bf3a + '`');
  } catch (_0x3b1582) {
    await _0xcaf99b["AGpCQ"](_0x3dfc90, _0xcaf99b["MbVOT"]);
  }
};
