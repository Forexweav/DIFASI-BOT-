const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x19dedb => {
  const _0x5807e5 = {
      'SmxRB': function (_0x500b4f, _0x48bcf1) {
        return _0x500b4f(_0x48bcf1);
      },
      'qfsvT': "\u274C This command only works inside a group.",
      'CrtZT': "\u274C Reply to a Group Status message to delete it.",
      'WJAYu': function (_0x335c1b, _0x2f6e06) {
        return _0x335c1b(_0x2f6e06);
      },
      'WhBWE': "\u274C The replied message is not a Group Status.",
      'ODyDu': function (_0x6cced9, _0x2db5fd, _0x5ad34d) {
        return _0x6cced9(_0x2db5fd, _0x5ad34d);
      },
      'jyPGx': "\u274C I must be an admin in this group to delete statuses.",
      'EnnGc': function (_0x4b8f6a, _0x12d9db, _0x52ecc3, _0x20ec41) {
        return _0x4b8f6a(_0x12d9db, _0x52ecc3, _0x20ec41);
      },
      'qIelx': function (_0xdb1c32, _0x1a63d4) {
        return _0xdb1c32(_0x1a63d4);
      },
      'ZCRZW': "\u274C Only group admins or the bot owner can delete statuses.",
      'TwdoH': function (_0x149e87, _0x1ed4b0) {
        return _0x149e87 > _0x1ed4b0;
      },
      'GRryv': "\u274C Could not determine the author of this status.",
      'geYMZ': "\u274C Could not determine the message ID to delete.",
      'vKvKh': function (_0x11c8ba, _0x17c7b0) {
        return _0x11c8ba(_0x17c7b0);
      },
      'xZtrV': "\u2705 Group status delete request sent. If it doesn't disappear, WhatsApp ignored it (too old or expired).",
      'UaAgk': "[DELGROUPSTATUS ERROR]",
      'NjCRK': function (_0x45979d, _0x1f952b) {
        return _0x45979d(_0x1f952b);
      },
      'tkdgW': "\u274C Failed to delete status."
    },
    {
      sock: _0x2c34c7,
      msg: _0x10109c,
      jid: _0x5d50f6,
      reply: _0x21913e,
      quoted: _0x439dd2,
      fromGroup: _0x1666d9,
      isSudo: _0x4b4b40,
      sender: _0x1c2606
    } = _0x19dedb;
  if (!_0x1666d9) return _0x5807e5["SmxRB"](_0x21913e, _0x5807e5["qfsvT"]);
  if (!_0x439dd2?.["message"]) return _0x5807e5["SmxRB"](_0x21913e, _0x5807e5["CrtZT"]);
  const _0x12472a = _0x439dd2["message"]["groupStatusMessageV2"];
  if (!_0x12472a?.["message"]) return _0x5807e5["WJAYu"](_0x21913e, _0x5807e5["WhBWE"]);
  const _0x227336 = await _0x5807e5["ODyDu"](isBotAdmin, _0x2c34c7, _0x5d50f6);
  if (!_0x227336) return _0x5807e5["WJAYu"](_0x21913e, _0x5807e5["jyPGx"]);
  if (!_0x4b4b40) {
    const _0x39a0dd = await _0x5807e5["EnnGc"](isSenderAdmin, _0x2c34c7, _0x5d50f6, _0x1c2606);
    if (!_0x39a0dd) return _0x5807e5["qIelx"](_0x21913e, _0x5807e5["ZCRZW"]);
  }
  let _0x675526 = null;
  const _0x1b2967 = _0x12472a["message"];
  for (const _0x1d29b9 of Object["keys"](_0x1b2967)) {
    const _0x1d2b07 = _0x1b2967[_0x1d29b9]?.["contextInfo"];
    if (_0x5807e5["TwdoH"](_0x1d2b07?.["statusAttributions"]?.["length"], 0)) {
      _0x675526 = _0x1d2b07["statusAttributions"][0]["groupStatus"]?.["authorJid"];
      if (_0x675526) break;
    }
  }
  const _0x2ef0f6 = _0x439dd2["sender"] || _0x439dd2["key"]?.["participant"];
  !_0x675526 && (_0x675526 = _0x2ef0f6);
  if (!_0x675526) return _0x5807e5["WJAYu"](_0x21913e, _0x5807e5["GRryv"]);
  const _0x543b06 = _0x439dd2["stanzaId"] || _0x439dd2["key"]?.['id'];
  if (!_0x543b06) return _0x5807e5["qIelx"](_0x21913e, _0x5807e5["geYMZ"]);
  const _0x6bcf41 = {
    'remoteJid': _0x5d50f6,
    'fromMe': ![],
    'id': _0x543b06,
    'participant': _0x675526
  };
  try {
    await _0x2c34c7["sendMessage"](_0x5d50f6, {
      'delete': _0x6bcf41
    }), await _0x5807e5["vKvKh"](_0x21913e, _0x5807e5["xZtrV"]), await _0x2c34c7["sendMessage"](_0x5d50f6, {
      'delete': _0x10109c["key"]
    })["catch"](() => {});
  } catch (_0x91514b) {
    console["error"](_0x5807e5["UaAgk"], _0x91514b), await _0x5807e5["NjCRK"](_0x21913e, _0x5807e5["tkdgW"]);
  }
};
