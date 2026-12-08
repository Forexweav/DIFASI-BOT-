const {
    isSenderAdmin,
    getWarns
  } = require("../lib/utils"),
  MAX_WARNS = 3;
module["exports"] = async _0x1dd2df => {
  const _0x7d89b7 = {
      'nKajE': function (_0x4fd976, _0x566ae8) {
        return _0x4fd976 >= _0x566ae8;
      },
      'LxAth': function (_0x43d398, _0x5c2cef) {
        return _0x43d398 - _0x5c2cef;
      },
      'VBdHB': " \uD83D\uDEA8",
      'XDLcQ': function (_0x5f3145, _0x61204a) {
        return _0x5f3145 + _0x61204a;
      },
      'TGmbb': function (_0x5e8f38, _0x2cf56e) {
        return _0x5e8f38 === _0x2cf56e;
      },
      'Rlggm': "none",
      'uhivp': function (_0x119316, _0x3d48ab) {
        return _0x119316 == _0x3d48ab;
      },
      'cVigL': function (_0x5af477, _0x49ab62) {
        return _0x5af477(_0x49ab62);
      },
      'drvsU': "\u274C This command can only be used in groups!",
      'QoFVS': function (_0x49bbe8, _0x293ab9, _0x1f605b, _0x233f63) {
        return _0x49bbe8(_0x293ab9, _0x1f605b, _0x233f63);
      },
      'eyknF': function (_0x530a64, _0x3a760c) {
        return _0x530a64 && _0x3a760c;
      },
      'AucGD': "\u274C Only admins can use this command!",
      'iAHDp': function (_0x4a1e7e, _0x4073ac) {
        return _0x4a1e7e(_0x4073ac);
      },
      'vFqWB': "\u2728 This group has a clean slate. No warnings recorded yet.",
      'yUjgJ': function (_0x43c00e, _0x904eed) {
        return _0x43c00e > _0x904eed;
      },
      'OGPhI': function (_0x43170f, _0x4563d3) {
        return _0x43170f(_0x4563d3);
      },
      'wYqDq': "\u2728 This group has a clean slate. No active warnings.",
      'wqgml': "\u26A0\uFE0F *ACTIVE WARNINGS*\n\n",
      'TAgku': function (_0x5d8d70, _0x133cac) {
        return _0x5d8d70(_0x133cac);
      }
    },
    {
      sock: _0x28ed4c,
      reply: _0x553f87,
      jid: _0x4e1e36,
      fromGroup: _0x4f9184,
      sender: _0x409c5f,
      isSudo: _0x317730,
      prefix: _0x2241e9,
      command: _0x4d9cdd
    } = _0x1dd2df,
    _0x4380ce = _0x7d89b7["TGmbb"](_0x2241e9, _0x7d89b7["Rlggm"]) || _0x7d89b7["TGmbb"](_0x2241e9, '') || _0x7d89b7["uhivp"](_0x2241e9, null) ? '' : _0x2241e9,
    _0x1ca1d8 = '' + _0x4380ce + _0x4d9cdd;
  if (!_0x4f9184) return _0x7d89b7["cVigL"](_0x553f87, _0x7d89b7["drvsU"]);
  const _0xe9c035 = await _0x7d89b7["QoFVS"](isSenderAdmin, _0x28ed4c, _0x4e1e36, _0x409c5f);
  if (_0x7d89b7["eyknF"](!_0x317730, !_0xe9c035)) return _0x7d89b7["cVigL"](_0x553f87, _0x7d89b7["AucGD"]);
  const _0x4da77b = _0x7d89b7["iAHDp"](getWarns, _0x4e1e36),
    _0x1217eb = Object["keys"](_0x4da77b);
  if (_0x7d89b7["TGmbb"](_0x1217eb["length"], 0)) return _0x7d89b7["cVigL"](_0x553f87, _0x7d89b7["vFqWB"]);
  let _0x16e71a = [];
  for (const _0x40743f of _0x1217eb) {
    const _0xf15836 = _0x4da77b[_0x40743f],
      _0x433903 = Object["values"](_0xf15836)["reduce"]((_0x3b1b15, _0x3bc59f) => _0x3b1b15 + (_0x3bc59f["count"] || 0), 0);
    if (_0x7d89b7["yUjgJ"](_0x433903, 0)) {
      const _0x5d24bc = _0x7d89b7["iAHDp"](String, _0x40743f)["replace"](/@.*$/, '')["replace"](/[^0-9]/g, '');
      _0x16e71a["push"]({
        'userNum': _0x5d24bc,
        'total': _0x433903
      });
    }
  }
  if (_0x7d89b7["TGmbb"](_0x16e71a["length"], 0)) return _0x7d89b7["OGPhI"](_0x553f87, _0x7d89b7["wYqDq"]);
  _0x16e71a["sort"]((_0x287ecd, _0x2e1c42) => _0x2e1c42["total"] - _0x287ecd["total"]);
  let _0x4478c7 = _0x7d89b7["wqgml"];
  const _0x2e123b = [];
  return _0x16e71a["forEach"]((_0x47de46, _0x39a941) => {
    const _0x18f6a1 = _0x47de46["userNum"] + "@lid";
    _0x2e123b["push"](_0x18f6a1);
    const _0x1fe363 = _0x7d89b7["nKajE"](_0x47de46["total"], _0x7d89b7["LxAth"](MAX_WARNS, 1)) ? _0x7d89b7["VBdHB"] : '';
    _0x4478c7 += _0x7d89b7["XDLcQ"](_0x39a941, 1) + ". @" + _0x47de46["userNum"] + " \u2014 *" + _0x47de46["total"] + '/' + MAX_WARNS + '*' + _0x1fe363 + '\x0a';
  }), _0x4478c7 += "\n_Total warned users: " + _0x16e71a["length"] + '_', _0x7d89b7["TAgku"](_0x553f87, {
    'text': _0x4478c7,
    'mentions': _0x2e123b
  });
};
