const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0x19f96a => {
  const _0x248f4a = {
      'qJmWV': function (_0x4b454a, _0x2ebfb7) {
        return _0x4b454a(_0x2ebfb7);
      },
      'ZSdXu': "\u274C Groups only!",
      'YEtpB': function (_0x4f34ca, _0x17eb34, _0xbf1b3b) {
        return _0x4f34ca(_0x17eb34, _0xbf1b3b);
      },
      'ZniFn': function (_0x41c14b, _0xe8d3bb) {
        return _0x41c14b(_0xe8d3bb);
      },
      'oobaZ': "\u274C _Bot must be admin!_",
      'fZQHF': function (_0xd195f8, _0x5508df, _0x54ea8c, _0x142278) {
        return _0xd195f8(_0x5508df, _0x54ea8c, _0x142278);
      },
      'jEMwB': function (_0x18c2ee, _0x2b1ec4) {
        return _0x18c2ee && _0x2b1ec4;
      },
      'CWTxt': function (_0x3de6ab, _0x48d53c) {
        return _0x3de6ab(_0x48d53c);
      },
      'gnfTp': "\u274C _Admins only!_",
      'cVmRK': "\u2139\uFE0F _No pending join requests!_",
      'sPGhg': function (_0x2dfc97, _0x4bf59e) {
        return _0x2dfc97 === _0x4bf59e;
      },
      'niXLt': "approveall",
      'QGOAg': "approve",
      'RfUUp': function (_0x1761e3, _0xe3115d) {
        return _0x1761e3 + _0xe3115d;
      },
      'AAlmM': function (_0x1ec58e, _0x1f09dc) {
        return _0x1ec58e + _0x1f09dc;
      },
      'sTlwk': "\u2705 _Approved *",
      'RNrxC': "* pending requests!_",
      'LjXqp': function (_0x5c2162, _0x180a4b) {
        return _0x5c2162 < _0x180a4b;
      },
      'FXUTV': function (_0x77cc5b, _0x4e78ad) {
        return _0x77cc5b(_0x4e78ad);
      },
      'vpAEx': function (_0xc05e08, _0x3f43a3) {
        return _0xc05e08 + _0x3f43a3;
      },
      'CciLn': "\u2705 *APPROVE*\n",
      'paRkH': "\uD83D\uDCCA *Pending:* ",
      'Rshrz': " requests\n",
      'isjtE': "*Usage:*\n",
      'wPkSR': ".approve 5 \u2014 approve 5\n",
      'XkxMm': ".approveall \u2014 approve all\n",
      'RJZTP': function (_0x4d7463, _0x5c9a0f) {
        return _0x4d7463(_0x5c9a0f);
      },
      'RiQSg': function (_0x3d59fb, _0x494d24) {
        return _0x3d59fb + _0x494d24;
      },
      'JsrdV': function (_0x13b332, _0x4e2063) {
        return _0x13b332 + _0x4e2063;
      },
      'zqaEm': "* requests!_",
      'voqqM': "\u274C _Failed: "
    },
    {
      sock: _0x12cf9a,
      jid: _0x22e86d,
      reply: _0x49b7eb,
      args: _0x2c1a8f,
      fromGroup: _0x3af834,
      isSudo: _0x32fdb5,
      sender: _0x17efc6
    } = _0x19f96a;
  if (!_0x3af834) return _0x248f4a["qJmWV"](_0x49b7eb, _0x248f4a["ZSdXu"]);
  const _0x103e53 = await _0x248f4a["YEtpB"](isBotAdmin, _0x12cf9a, _0x22e86d);
  if (!_0x103e53) return _0x248f4a["ZniFn"](_0x49b7eb, _0x248f4a["oobaZ"]);
  const _0x3d3369 = await _0x248f4a["fZQHF"](isSenderAdmin, _0x12cf9a, _0x22e86d, _0x17efc6);
  if (_0x248f4a["jEMwB"](!_0x32fdb5, !_0x3d3369)) return _0x248f4a["CWTxt"](_0x49b7eb, _0x248f4a["gnfTp"]);
  const _0x378982 = _0x19f96a["command"];
  try {
    const _0x1d04eb = await _0x12cf9a["groupRequestParticipantsList"](_0x22e86d);
    if (!_0x1d04eb || !_0x1d04eb["length"]) return _0x248f4a["qJmWV"](_0x49b7eb, _0x248f4a["cVmRK"]);
    if (_0x248f4a["sPGhg"](_0x378982, _0x248f4a["niXLt"])) {
      const _0x3db9a7 = _0x1d04eb["map"](_0x2f89b4 => _0x2f89b4["jid"]);
      return await _0x12cf9a["groupRequestParticipantsUpdate"](_0x22e86d, _0x3db9a7, _0x248f4a["QGOAg"]), _0x248f4a["ZniFn"](_0x49b7eb, _0x248f4a["RfUUp"](_0x248f4a["AAlmM"](_0x248f4a["sTlwk"], _0x3db9a7["length"]), _0x248f4a["RNrxC"]));
    }
    const _0x11baed = _0x248f4a["CWTxt"](parseInt, _0x2c1a8f[0]);
    if (!_0x2c1a8f[0] || _0x248f4a["ZniFn"](isNaN, _0x11baed) || _0x248f4a["LjXqp"](_0x11baed, 1)) return _0x248f4a["FXUTV"](_0x49b7eb, _0x248f4a["vpAEx"](_0x248f4a["AAlmM"](_0x248f4a["RfUUp"](_0x248f4a["vpAEx"](_0x248f4a["AAlmM"](_0x248f4a["AAlmM"](_0x248f4a["AAlmM"](_0x248f4a["CciLn"], _0x248f4a["paRkH"]), _0x1d04eb["length"]), _0x248f4a["Rshrz"]), _0x248f4a["isjtE"]), _0x248f4a["wPkSR"]), _0x248f4a["XkxMm"]), ''));
    const _0x474764 = _0x1d04eb["slice"](0, _0x11baed)["map"](_0x29f59b => _0x29f59b["jid"]);
    await _0x12cf9a["groupRequestParticipantsUpdate"](_0x22e86d, _0x474764, _0x248f4a["QGOAg"]), await _0x248f4a["RJZTP"](_0x49b7eb, _0x248f4a["RiQSg"](_0x248f4a["AAlmM"](_0x248f4a["AAlmM"](_0x248f4a["JsrdV"](_0x248f4a["sTlwk"], _0x474764["length"]), '/'), _0x1d04eb["length"]), _0x248f4a["zqaEm"]));
  } catch (_0x2d34bb) {
    await _0x248f4a["FXUTV"](_0x49b7eb, _0x248f4a["AAlmM"](_0x248f4a["RfUUp"](_0x248f4a["voqqM"], _0x2d34bb["message"]), '_'));
  }
};
