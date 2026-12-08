const {
  getIgnoreList,
  addIgnore
} = require("../lib/ignoreStore");
module["exports"] = async _0x14f4f5 => {
  const _0x3acaf1 = {
      'aHetd': function (_0x7b4723, _0x260911) {
        return _0x7b4723(_0x260911);
      },
      'umLTh': "\u274C Owner/sudo only!",
      'ZGyja': function (_0x2af10e) {
        return _0x2af10e();
      },
      'zGUeo': function (_0x1eb118, _0x328421) {
        return _0x1eb118(_0x328421);
      },
      'ViYZT': "\u274C Failed to add to ignore list.",
      'jJqeM': function (_0x16ab84, _0x3e58ed) {
        return _0x16ab84 === _0x3e58ed;
      },
      'swByY': "This group",
      'dVJai': function (_0x469190, _0x2882d9) {
        return _0x469190(_0x2882d9);
      },
      'qHVcp': function (_0x401297, _0x5f5dbd) {
        return _0x401297 + _0x5f5dbd;
      },
      'Hajxr': function (_0x443361, _0x4f85b9) {
        return _0x443361 + _0x4f85b9;
      }
    },
    {
      reply: _0x1abb1b,
      jid: _0x4b68ad,
      fromGroup: _0x1875e9,
      isSudo: _0x142b33,
      args: _0x250e70
    } = _0x14f4f5;
  if (!_0x142b33) return _0x3acaf1["aHetd"](_0x1abb1b, _0x3acaf1["umLTh"]);
  const _0xbeea2a = _0x250e70[0] || _0x4b68ad,
    _0x486cf1 = _0x3acaf1["ZGyja"](getIgnoreList)["includes"](_0xbeea2a);
  if (_0x486cf1) return _0x3acaf1["aHetd"](_0x1abb1b, "\u26A0\uFE0F _" + _0xbeea2a + " is already in the ignore list!_");
  const _0x50123f = _0x3acaf1["aHetd"](addIgnore, _0xbeea2a);
  if (!_0x50123f) return _0x3acaf1["zGUeo"](_0x1abb1b, _0x3acaf1["ViYZT"]);
  const _0xd23a40 = _0x1875e9 && _0x3acaf1["jJqeM"](_0xbeea2a, _0x4b68ad) ? _0x3acaf1["swByY"] : _0xbeea2a;
  await _0x3acaf1["dVJai"](_0x1abb1b, _0x3acaf1["qHVcp"](_0x3acaf1["Hajxr"]("\u2705 *" + _0xd23a40 + "* added to ignore list\n", " Bot will go dark here\n"), "_Use .remignorelist to restore_\n"));
};
