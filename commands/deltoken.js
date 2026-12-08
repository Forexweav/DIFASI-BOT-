const path = require("path"),
  fs = require('fs');
module["exports"] = async _0x21cbb3 => {
  const _0x1a969f = {
      'AXuAc': function (_0x55ded7, _0x20da43) {
        return _0x55ded7(_0x20da43);
      },
      'NscgA': "\u274C Command Restricted To Master bot only.",
      'IGwQc': function (_0x3ff8c7, _0xc9152a) {
        return _0x3ff8c7(_0xc9152a);
      },
      'lSjIY': "\u274C Command Restricted To Master owner only.",
      'DXvMe': function (_0x126486, _0x352885) {
        return _0x126486 + _0x352885;
      },
      'MOJxG': function (_0x33ad0c, _0x258fb2) {
        return _0x33ad0c + _0x258fb2;
      },
      'mIXrK': "\u274C Usage: `.deltoken <masked-token>`\n",
      'Lmllg': "_Example:_ `.deltoken vg_a1b2c***9f1`\n\n",
      'LXSYC': "Get tokens from `.listtokens`.",
      'sceEi': "../functions/tokenStore",
      'JZqgS': function (_0x2f630e, _0x430662) {
        return _0x2f630e > _0x430662;
      },
      'nBCGz': "\u26A0\uFE0F Multiple tokens match that mask. Be more specific.",
      'mcaxz': function (_0x446153, _0x4bf0e3) {
        return _0x446153 === _0x4bf0e3;
      },
      'HaELS': "\u274C Token not found on this panel.\n",
      'gJZFa': "_Run_ `.listtokens` _to see valid tokens._",
      'VjYhP': "\u274C Failed to delete token from store.",
      'JNZKw': function (_0x5b2978, _0x18caab) {
        return _0x5b2978 + _0x18caab;
      },
      'RUZTu': "\u23F9\uFE0F Bot stopped and session folder wiped.",
      'KcBeU': "\u2139\uFE0F Bot was not running."
    },
    {
      reply: _0x2d9dc1,
      args: _0x2a7e87,
      isMaster: _0x4a69fa,
      isOwner: _0x577155,
      manager: _0x48170b
    } = _0x21cbb3;
  if (!_0x4a69fa) return _0x1a969f["AXuAc"](_0x2d9dc1, _0x1a969f["NscgA"]);
  if (!_0x577155) return _0x1a969f["IGwQc"](_0x2d9dc1, _0x1a969f["lSjIY"]);
  const _0x39674f = (_0x2a7e87[0] || '')["trim"]();
  if (!_0x39674f) return _0x1a969f["AXuAc"](_0x2d9dc1, _0x1a969f["DXvMe"](_0x1a969f["MOJxG"](_0x1a969f["mIXrK"], _0x1a969f["Lmllg"]), _0x1a969f["LXSYC"]));
  const _0x57eea9 = _0x1a969f["IGwQc"](require, _0x1a969f["sceEi"]),
    _0x33a3a5 = _0x57eea9["listTokens"]();
  let _0x20fd20 = _0x33a3a5["find"](_0x289455 => _0x289455["token"] === _0x39674f);
  if (!_0x20fd20) {
    const _0x2c234c = _0x39674f["match"](/^(.+?)\*\*\*(.+)$/);
    if (_0x2c234c) {
      const _0x27efaf = _0x2c234c[1],
        _0x5b2721 = _0x2c234c[2],
        _0x388aef = _0x33a3a5["filter"](_0x188406 => _0x188406["token"]["startsWith"](_0x27efaf) && _0x188406["token"]["endsWith"](_0x5b2721));
      if (_0x1a969f["JZqgS"](_0x388aef["length"], 1)) return _0x1a969f["AXuAc"](_0x2d9dc1, _0x1a969f["nBCGz"]);
      if (_0x1a969f["mcaxz"](_0x388aef["length"], 1)) _0x20fd20 = _0x388aef[0];
    }
  }
  if (!_0x20fd20) return _0x1a969f["IGwQc"](_0x2d9dc1, _0x1a969f["MOJxG"](_0x1a969f["HaELS"], _0x1a969f["gJZFa"]));
  let _0x562b1f = ![];
  const _0x509cf2 = _0x48170b["bots"]["get"](_0x20fd20["botId"]);
  if (_0x509cf2) try {
    await _0x48170b["stopBot"](_0x20fd20["botId"]), _0x562b1f = !![];
  } catch (_0x41b7c0) {}
  const _0x1bd8c2 = path["join"](_0x48170b["sessionsDir"], _0x20fd20["botId"]);
  if (fs["existsSync"](_0x1bd8c2)) try {
    fs["rmSync"](_0x1bd8c2, {
      'recursive': !![],
      'force': !![]
    });
  } catch (_0x4bb498) {}
  const _0x5a59f0 = _0x57eea9["deleteToken"](_0x20fd20["token"]);
  if (!_0x5a59f0) return _0x1a969f["AXuAc"](_0x2d9dc1, _0x1a969f["VjYhP"]);
  return _0x1a969f["IGwQc"](_0x2d9dc1, _0x1a969f["JNZKw"](_0x1a969f["MOJxG"](_0x1a969f["MOJxG"]("\u2705 Token removed\n", "\uD83D\uDD11 " + _0x20fd20["masked"] + '\x0a'), "\uD83E\uDD16 Bot: " + _0x20fd20["botId"] + '\x0a'), _0x562b1f ? _0x1a969f["RUZTu"] : _0x1a969f["KcBeU"]));
};
