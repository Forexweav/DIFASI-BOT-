const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x585c7f => {
  const _0x155f3b = {
      'cfZhL': function (_0x2d40c6, _0xd02193) {
        return _0x2d40c6 === _0xd02193;
      },
      'hMSMg': "superadmin",
      'LNrOq': "\uD83D\uDC51 Owner",
      'sYCPr': "\u2B50 Admin",
      'ibiit': function (_0x59f2aa, _0x5bb5a5) {
        return _0x59f2aa + _0x5bb5a5;
      },
      'QEngw': function (_0x11f963, _0x50cf01) {
        return _0x11f963 + _0x50cf01;
      },
      'IhhLE': ": @",
      'ILqow': function (_0x1d790, _0x1ddde5) {
        return _0x1d790(_0x1ddde5);
      },
      'iYghL': "\u274C This command can only be used in groups!",
      'ncCZw': function (_0x4a5776, _0x16ba44) {
        return _0x4a5776(_0x16ba44);
      },
      'GPlcB': "\u274C No admins found in this group!",
      'xwvnX': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'LlaDs': function (_0x43e99c, _0x351e09) {
        return _0x43e99c + _0x351e09;
      },
      'ZtmOB': function (_0x19ef56, _0x2dff30) {
        return _0x19ef56 + _0x2dff30;
      },
      'WRAmL': function (_0x281172, _0x223f8b) {
        return _0x281172 + _0x223f8b;
      },
      'HkCUV': function (_0x2f1f53, _0x402ff) {
        return _0x2f1f53 + _0x402ff;
      },
      'LodxN': "\u2B50 *GROUP ADMINS*\n",
      'lqqyv': "\uD83D\uDCDB *Group:* ",
      'TmCAh': "\u2B50 *Total Admins:* ",
      'HIZPd': "> *_",
      'VcLNv': function (_0x1d50a0, _0x594a4e) {
        return _0x1d50a0(_0x594a4e);
      },
      'xNcoI': function (_0x1faadd, _0x2938db) {
        return _0x1faadd + _0x2938db;
      },
      'OcNOD': "\u274C Failed to fetch admins: "
    },
    {
      reply: _0x191939,
      sock: _0x1b8da7,
      jid: _0x274acc,
      fromGroup: _0x5e6c4d,
      msg: _0x4727ff
    } = _0x585c7f;
  if (!_0x5e6c4d) return _0x155f3b["ILqow"](_0x191939, _0x155f3b["iYghL"]);
  try {
    const _0xc44780 = await _0x1b8da7["groupMetadata"](_0x274acc),
      _0x9c53a7 = _0xc44780["participants"]["filter"](_0x377c34 => _0x377c34["admin"] === "admin" || _0x377c34["admin"] === "superadmin");
    if (!_0x9c53a7["length"]) return _0x155f3b["ncCZw"](_0x191939, _0x155f3b["GPlcB"]);
    const _0x92430d = config["botName"] || defaults["botName"] || _0x155f3b["xwvnX"],
      _0x3dae95 = _0x9c53a7["map"](_0x336078 => _0x336078['id']),
      _0x15bad8 = _0x9c53a7["map"](_0x400c89 => {
        const _0x4f675a = _0x400c89['id']["split"]('@')[0],
          _0x34d238 = _0x155f3b["cfZhL"](_0x400c89["admin"], _0x155f3b["hMSMg"]) ? _0x155f3b["LNrOq"] : _0x155f3b["sYCPr"];
        return _0x155f3b["ibiit"](_0x155f3b["ibiit"](_0x155f3b["QEngw"]('', _0x34d238), _0x155f3b["IhhLE"]), _0x4f675a);
      })["join"]('\x0a'),
      _0xfb6f7c = _0x155f3b["ibiit"](_0x155f3b["QEngw"](_0x155f3b["QEngw"](_0x155f3b["LlaDs"](_0x155f3b["ibiit"](_0x155f3b["ZtmOB"](_0x155f3b["ibiit"](_0x155f3b["ibiit"](_0x155f3b["WRAmL"](_0x155f3b["HkCUV"](_0x155f3b["QEngw"](_0x155f3b["LodxN"], _0x155f3b["lqqyv"]), _0xc44780["subject"]), '\x0a'), _0x155f3b["TmCAh"]), _0x9c53a7["length"]), '\x0a'), _0x15bad8), '\x0a'), _0x155f3b["HIZPd"]), _0x92430d), '_*');
    await _0x1b8da7["sendMessage"](_0x274acc, {
      'text': _0xfb6f7c,
      'mentions': _0x3dae95
    }, {
      'quoted': _0x4727ff
    });
  } catch (_0x4caacf) {
    await _0x155f3b["VcLNv"](_0x191939, _0x155f3b["xNcoI"](_0x155f3b["OcNOD"], _0x4caacf["message"]));
  }
};
