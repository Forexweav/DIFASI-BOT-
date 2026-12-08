module["exports"] = async _0x2ddff8 => {
  const _0x15db9e = {
      'LHbYZ': function (_0x444912, _0x56e5bc) {
        return _0x444912(_0x56e5bc);
      },
      'PPgzQ': "\u274C Command Restricted to Owner/sudo only!",
      'zyKXW': function (_0x4962d3, _0x5352ab) {
        return _0x4962d3(_0x5352ab);
      },
      'RqWlk': "\u274C _Usage: .join <invite link>_",
      'ZcvaT': "chat.whatsapp.com/",
      'KLFBX': function (_0x14b6d1, _0x1e9820) {
        return _0x14b6d1(_0x1e9820);
      },
      'pkhvo': "\u274CThis link is Invalid or was reset ,try again with a new one instead!",
      'Cdiws': "\u2705 _Group joined  successfully!_",
      'VdFPO': function (_0x1f4c85, _0x3ae5c8) {
        return _0x1f4c85 + _0x3ae5c8;
      },
      'CPhpb': "\u274C Join Failed: "
    },
    {
      sock: _0x322ee7,
      reply: _0x152f55,
      args: _0x59e776,
      isSudo: _0x189d1d
    } = _0x2ddff8;
  if (!_0x189d1d) return _0x15db9e["LHbYZ"](_0x152f55, _0x15db9e["PPgzQ"]);
  const _0x2e7c08 = _0x59e776[0];
  if (!_0x2e7c08) return _0x15db9e["zyKXW"](_0x152f55, _0x15db9e["RqWlk"]);
  const _0x3a9ee8 = _0x2e7c08["includes"](_0x15db9e["ZcvaT"]) ? _0x2e7c08["split"](_0x15db9e["ZcvaT"])[1]?.["trim"]() : _0x2e7c08["trim"]();
  if (!_0x3a9ee8) return _0x15db9e["KLFBX"](_0x152f55, _0x15db9e["pkhvo"]);
  try {
    await _0x322ee7["groupAcceptInvite"](_0x3a9ee8), await _0x15db9e["zyKXW"](_0x152f55, _0x15db9e["Cdiws"]);
  } catch (_0x1c658f) {
    await _0x15db9e["LHbYZ"](_0x152f55, _0x15db9e["VdFPO"](_0x15db9e["CPhpb"], _0x1c658f["message"]));
  }
};
