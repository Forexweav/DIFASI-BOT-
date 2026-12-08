const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x5b9274 => {
  const _0x40d30c = {
      'ZfmEn': function (_0x42dec8, _0x296b62) {
        return _0x42dec8(_0x296b62);
      },
      'DWush': "\u274C Owner/Sudo only!",
      'xHslR': function (_0x51c7f3, _0x1ca05b) {
        return _0x51c7f3 === _0x1ca05b;
      },
      'cfjcK': "none",
      'plQlZ': function (_0x5a8ffd, _0x2f3dc5) {
        return _0x5a8ffd === _0x2f3dc5;
      },
      'vIWzX': "reset",
      'LEfVh': "promote",
      'ULDUg': "\u2705 Promote message reset to default.",
      'jsOYP': function (_0x2e8bb4, _0x4ef7d3) {
        return _0x2e8bb4 === _0x4ef7d3;
      },
      'IlZCY': "demote",
      'yfmfI': "\u2705 Demote message reset to default.",
      'iAiiJ': "\u2705 All promote/demote messages reset to default.",
      'KxTyw': "set",
      'saCRQ': function (_0x3675b6, _0x39e08f) {
        return _0x3675b6 + _0x39e08f;
      },
      'JYZXr': function (_0x1df2fa, _0x3b70f7) {
        return _0x1df2fa(_0x3b70f7);
      },
      'wVqcr': function (_0x23d185, _0x20c24e) {
        return _0x23d185 + _0x20c24e;
      },
      'LSwwS': function (_0x2b1177, _0x20b8b1) {
        return _0x2b1177 + _0x20b8b1;
      },
      'RbvOQ': function (_0x3108f8, _0x1baa29) {
        return _0x3108f8 + _0x1baa29;
      },
      'HShei': function (_0x3a8883, _0x2aae5e) {
        return _0x3a8883 + _0x2aae5e;
      },
      'EJeUk': "\u2699\uFE0F *PROMOTE / DEMOTE MESSAGES*\n\n",
      'Dungu': "*Commands:*\n",
      'WCflH': "\uD83D\uDCDD *Current Promoter Message:*\n_",
      'OJkoi': "_\n\n",
      'hWsPG': "\uD83D\uDCDD *Current Demoter Message:*\n_",
      'JRCVQ': "\uD83D\uDCA1 *Placeholders:*\n",
      'iWJnA': "`{target}` `{promoter}` `{demoter}` `{group}`"
    },
    {
      reply: _0x1acc1c,
      args: _0x3c955f,
      isSudo: _0xafe69a,
      prefix: _0x17bb18,
      command: _0x432d4e
    } = _0x5b9274;
  if (!_0xafe69a) return _0x40d30c["ZfmEn"](_0x1acc1c, _0x40d30c["DWush"]);
  const _0x1b72c3 = _0x40d30c["xHslR"](_0x17bb18, _0x40d30c["cfjcK"]) || _0x40d30c["xHslR"](_0x17bb18, '') ? '' : _0x17bb18,
    _0x294863 = '' + _0x1b72c3 + _0x432d4e,
    _0x16aeab = (_0x3c955f[0] || '')["toLowerCase"](),
    _0x2da1f5 = (_0x3c955f[1] || '')["toLowerCase"](),
    _0x556c0a = _0x3c955f["slice"](2)["join"]('\x20');
  if (_0x40d30c["plQlZ"](_0x16aeab, _0x40d30c["vIWzX"])) {
    const _0x5c1469 = config["groupeventsmsg"] || {
      ...defaults["groupeventsmsg"]
    };
    if (_0x40d30c["xHslR"](_0x2da1f5, _0x40d30c["LEfVh"])) return _0x5c1469["promote"] = defaults["groupeventsmsg"]["promote"], config["groupeventsmsg"] = _0x5c1469, _0x40d30c["ZfmEn"](_0x1acc1c, _0x40d30c["ULDUg"]);
    if (_0x40d30c["jsOYP"](_0x2da1f5, _0x40d30c["IlZCY"])) return _0x5c1469["demote"] = defaults["groupeventsmsg"]["demote"], config["groupeventsmsg"] = _0x5c1469, _0x40d30c["ZfmEn"](_0x1acc1c, _0x40d30c["yfmfI"]);
    return config["groupeventsmsg"] = defaults["groupeventsmsg"], _0x40d30c["ZfmEn"](_0x1acc1c, _0x40d30c["iAiiJ"]);
  }
  if (_0x40d30c["jsOYP"](_0x16aeab, _0x40d30c["KxTyw"])) {
    if (![_0x40d30c["LEfVh"], _0x40d30c["IlZCY"]]["includes"](_0x2da1f5) || !_0x556c0a) return _0x40d30c["ZfmEn"](_0x1acc1c, _0x40d30c["saCRQ"](_0x40d30c["saCRQ"]("\u2699\uFE0F *SET EVENT MESSAGE*\n\n", "Usage: `" + _0x294863 + " set promote <text>`\n"), "Usage: `" + _0x294863 + " set demote <text>`"));
    const _0x2a3f60 = config["groupeventsmsg"] || {
      ...defaults["groupeventsmsg"]
    };
    return _0x2a3f60[_0x2da1f5] = _0x556c0a, config["groupeventsmsg"] = _0x2a3f60, _0x40d30c["JYZXr"](_0x1acc1c, _0x40d30c["saCRQ"]("\u2705 *" + _0x2da1f5["toUpperCase"]() + " MESSAGE UPDATED*\n\n", "\uD83D\uDCDD *Preview:*\n_" + _0x556c0a + '_'));
  }
  const _0x5f1dd6 = config["groupeventsmsg"] || {
    ...defaults["groupeventsmsg"]
  };
  return _0x40d30c["ZfmEn"](_0x1acc1c, _0x40d30c["wVqcr"](_0x40d30c["saCRQ"](_0x40d30c["wVqcr"](_0x40d30c["wVqcr"](_0x40d30c["wVqcr"](_0x40d30c["wVqcr"](_0x40d30c["wVqcr"](_0x40d30c["LSwwS"](_0x40d30c["RbvOQ"](_0x40d30c["LSwwS"](_0x40d30c["HShei"](_0x40d30c["wVqcr"](_0x40d30c["HShei"](_0x40d30c["HShei"](_0x40d30c["EJeUk"], _0x40d30c["Dungu"]), "\u2022 `" + _0x294863 + " set promote <text>`\n"), "\u2022 `" + _0x294863 + " set demote <text>`\n"), "\u2022 `" + _0x294863 + " reset` (resets both)\n"), "\u2022 `" + _0x294863 + " reset promote`\n"), "\u2022 `" + _0x294863 + " reset demote`\n\n"), _0x40d30c["WCflH"]), _0x5f1dd6["promote"]), _0x40d30c["OJkoi"]), _0x40d30c["hWsPG"]), _0x5f1dd6["demote"]), _0x40d30c["OJkoi"]), _0x40d30c["JRCVQ"]), _0x40d30c["iWJnA"]));
};
