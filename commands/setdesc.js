const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x379ad9 => {
  const _0x13409a = {
      'jnnAu': function (_0x479517, _0x565bee) {
        return _0x479517(_0x565bee);
      },
      'idmFG': "\u274C This command can only be used in groups!",
      'sxfgy': function (_0x5ba432, _0x3e4715, _0x599588, _0x365466) {
        return _0x5ba432(_0x3e4715, _0x599588, _0x365466);
      },
      'vMMaL': function (_0x54c816, _0x5a36cb) {
        return _0x54c816 && _0x5a36cb;
      },
      'QSFjJ': function (_0xb067f4, _0x5ddb19) {
        return _0xb067f4(_0x5ddb19);
      },
      'etOoC': "\u274C Only admins can use this command!",
      'evfZh': function (_0x4cee68, _0x2f430c, _0x3740e7) {
        return _0x4cee68(_0x2f430c, _0x3740e7);
      },
      'mdylI': function (_0x291293, _0x4a879) {
        return _0x291293(_0x4a879);
      },
      'oLWLW': "\u274C I need to be an admin to change the group description!",
      'SLVKV': function (_0x49e984, _0x2419f3) {
        return _0x49e984(_0x2419f3);
      },
      'yDHKw': "\u274C Provide a new description!\n_Example: .setdesc Welcome to our group!_",
      'LBCKE': function (_0xc20ad0, _0x117ba5) {
        return _0xc20ad0 > _0x117ba5;
      },
      'aVFEy': "\u274C Description too long! Maximum 500 characters.",
      'HyoaD': function (_0xd2b230, _0x5a82dc) {
        return _0xd2b230(_0x5a82dc);
      },
      'rXopK': "\u2705 _Mission Completed Successfully_",
      'ywuFX': function (_0x3725ad, _0x4c4b28) {
        return _0x3725ad + _0x4c4b28;
      },
      'uESXi': "\u274C Failed to update description: "
    },
    {
      reply: _0x784997,
      sock: _0x864913,
      jid: _0x37c60a,
      fromGroup: _0x38dac6,
      sender: _0x1ebbdf,
      args: _0x321bab,
      isSudo: _0x4014ed
    } = _0x379ad9;
  if (!_0x38dac6) return _0x13409a["jnnAu"](_0x784997, _0x13409a["idmFG"]);
  const _0x5041f6 = await _0x13409a["sxfgy"](isSenderAdmin, _0x864913, _0x37c60a, _0x1ebbdf);
  if (_0x13409a["vMMaL"](!_0x4014ed, !_0x5041f6)) return _0x13409a["QSFjJ"](_0x784997, _0x13409a["etOoC"]);
  const _0x44f6bb = await _0x13409a["evfZh"](isBotAdmin, _0x864913, _0x37c60a);
  if (!_0x44f6bb) return _0x13409a["mdylI"](_0x784997, _0x13409a["oLWLW"]);
  const _0x20e7c4 = _0x321bab["join"]('\x20')["trim"]();
  if (!_0x20e7c4) return _0x13409a["SLVKV"](_0x784997, _0x13409a["yDHKw"]);
  if (_0x13409a["LBCKE"](_0x20e7c4["length"], 500)) return _0x13409a["QSFjJ"](_0x784997, _0x13409a["aVFEy"]);
  try {
    await _0x864913["groupUpdateDescription"](_0x37c60a, _0x20e7c4), await _0x13409a["HyoaD"](_0x784997, _0x13409a["rXopK"]);
  } catch (_0x2c08f5) {
    await _0x13409a["HyoaD"](_0x784997, _0x13409a["ywuFX"](_0x13409a["uESXi"], _0x2c08f5["message"]));
  }
};
