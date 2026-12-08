'use strict';

module["exports"] = async _0xa1a03e => {
  const _0x3586d2 = {
      'fgnFY': function (_0x410737, _0x554046) {
        return _0x410737 && _0x554046;
      },
      'oDuhs': function (_0xdf30ec, _0x12f18c) {
        return _0xdf30ec(_0x12f18c);
      },
      'terbA': "\u274C Only Owner or Sudo can use this command!",
      'Ohshq': function (_0x14e9a3, _0x3fe09d) {
        return _0x14e9a3 > _0x3fe09d;
      },
      'dhWnQ': "@g.us",
      'EApLQ': function (_0xf5689b, _0x5a312d) {
        return _0xf5689b(_0x5a312d);
      },
      'fgZEc': "\u274C This command must be used in a group or with a valid Group JID.",
      'KlrLl': function (_0x4c0781, _0x12dbb3) {
        return _0x4c0781 + _0x12dbb3;
      },
      'mwGrC': function (_0x1848f8, _0x4ed606) {
        return _0x1848f8 + _0x4ed606;
      },
      'PmqkP': function (_0x46b5b9, _0x2f130d) {
        return _0x46b5b9(_0x2f130d);
      },
      'HITNS': function (_0x48e67a, _0x128c19) {
        return _0x48e67a === _0x128c19;
      },
      'CBFyQ': "senttoadmin",
      'MgyQE': "senttonotadmin",
      'uwMNj': function (_0x1dcf60, _0x18004a) {
        return _0x1dcf60(_0x18004a);
      },
      'BNXis': function (_0x290a14, _0x153779) {
        return _0x290a14(_0x153779);
      },
      'iCfEj': "\u274C No participants found matching that criteria.",
      'gopyv': function (_0x35ee3a, _0x1b0b38) {
        return _0x35ee3a(_0x1b0b38);
      },
      'gcZci': function (_0x2bc128, _0x388765) {
        return _0x2bc128(_0x388765);
      },
      'NyJcx': function (_0x1465ed, _0x408f12) {
        return _0x1465ed(_0x408f12);
      },
      'XCWpN': function (_0x551fea, _0x5d3d0d) {
        return _0x551fea + _0x5d3d0d;
      },
      'vlZhx': "[BROADCAST_CMD]",
      'WwWyv': function (_0x33a680, _0x3ba1a4) {
        return _0x33a680(_0x3ba1a4);
      },
      'ahCxA': function (_0x290cd2, _0x461696) {
        return _0x290cd2(_0x461696);
      }
    },
    {
      sock: _0x27507e,
      msg: _0x25ca74,
      jid: _0x2b118a,
      args: _0x3c1d7d,
      reply: _0x3ee2e8,
      react: _0x185167,
      command: _0x88c602,
      isSudo: _0x5be505,
      isOwner: _0x35c1d
    } = _0xa1a03e;
  if (_0x3586d2["fgnFY"](!_0x5be505, !_0x35c1d)) return _0x3586d2["oDuhs"](_0x3ee2e8, _0x3586d2["terbA"]);
  let _0x30cc92 = _0x2b118a,
    _0x442d36 = [..._0x3c1d7d];
  _0x3586d2["Ohshq"](_0x3c1d7d["length"], 0) && _0x3c1d7d[0]["endsWith"](_0x3586d2["dhWnQ"]) && (_0x30cc92 = _0x3c1d7d[0], _0x442d36 = _0x3c1d7d["slice"](1));
  if (!_0x30cc92["endsWith"](_0x3586d2["dhWnQ"])) return _0x3586d2["EApLQ"](_0x3ee2e8, _0x3586d2["fgZEc"]);
  const _0xd4a5dc = _0x442d36["join"]('\x20')["trim"]();
  if (!_0xd4a5dc) return _0x3586d2["oDuhs"](_0x3ee2e8, _0x3586d2["KlrLl"](_0x3586d2["KlrLl"](_0x3586d2["mwGrC"]("\u26A0\uFE0F *GROUP BROADCASTER* \u26A0\uFE0F\n\n", "Usage: `" + _0x88c602 + " [groupJid] <text>`\n"), "Example: `" + _0x88c602 + " Hello everyone!`\n\n"), "\uD83D\uDEA8 *WARNING:* Do NOT use this for ads, spam, or promotions. Mass messaging frequently will get your number BANNED by WhatsApp. Use responsibly!"));
  if (_0x3586d2["Ohshq"](_0xd4a5dc["length"], 200)) return _0x3586d2["PmqkP"](_0x3ee2e8, "\u274C Message is too long (" + _0xd4a5dc["length"] + "/200 chars). Keep it short to avoid spam filters.");
  await _0x3586d2["EApLQ"](_0x185167, '⏳');
  try {
    const _0x212ff2 = await _0x27507e["groupMetadata"](_0x30cc92);
    let _0x3d60a4 = _0x212ff2["participants"] || [];
    if (_0x3586d2["HITNS"](_0x88c602, _0x3586d2["CBFyQ"])) _0x3d60a4 = _0x3d60a4["filter"](_0x23f661 => _0x23f661["admin"] === "admin" || _0x23f661["admin"] === "superadmin");else _0x3586d2["HITNS"](_0x88c602, _0x3586d2["MgyQE"]) && (_0x3d60a4 = _0x3d60a4["filter"](_0x4682ee => !_0x4682ee["admin"]));
    const _0x4724ab = _0x27507e["user"]?.["lid"] || _0x27507e["user"]?.['id'];
    _0x3d60a4 = _0x3d60a4["filter"](_0x5abe29 => _0x5abe29['id'] !== _0x4724ab && _0x5abe29['id'] !== _0x27507e["user"]?.['id']);
    if (_0x3586d2["HITNS"](_0x3d60a4["length"], 0)) return await _0x3586d2["uwMNj"](_0x185167, '❌'), _0x3586d2["BNXis"](_0x3ee2e8, _0x3586d2["iCfEj"]);
    await _0x3586d2["gopyv"](_0x3ee2e8, _0x3586d2["mwGrC"](_0x3586d2["mwGrC"](_0x3586d2["KlrLl"](_0x3586d2["mwGrC"]("\u26A0\uFE0F *BROADCAST STARTED*\n\n", "\uD83C\uDFAF Target: " + _0x30cc92 + '\x0a'), "\uD83D\uDC65 Recipients: " + _0x3d60a4["length"] + " members\n\n"), "\u23F3 Sending...\n"), "*Do not turn off or Restart the bot.*"));
    let _0x1ed7a1 = 0,
      _0x3d553b = 0;
    for (const _0x106f5b of _0x3d60a4) {
      try {
        await _0x27507e["sendMessage"](_0x106f5b['id'], {
          'text': _0xd4a5dc
        }), _0x1ed7a1++;
      } catch (_0x3e7adf) {
        _0x3d553b++, console["error"]("[BROADCAST_FAIL] Could not send to " + _0x106f5b['id'] + ':', _0x3e7adf["message"]);
      }
      await new Promise(_0x52a44f => setTimeout(_0x52a44f, 4000));
    }
    return await _0x3586d2["gcZci"](_0x185167, '✅'), _0x3586d2["NyJcx"](_0x3ee2e8, _0x3586d2["XCWpN"](_0x3586d2["XCWpN"](_0x3586d2["mwGrC"]("\u2705 *BROADCAST COMPLETE*\n\n", "\uD83D\uDCEC *Successfully Sent:* 0\n"), "\u274C *Failed:* 0\n\n"), "_Remember: Spamming groups members can lead to a ban._"));
  } catch (_0x273b2c) {
    return console["error"](_0x3586d2["vlZhx"], _0x273b2c["message"]), await _0x3586d2["WwWyv"](_0x185167, '❌'), _0x3586d2["ahCxA"](_0x3ee2e8, "\u274C Failed to fetch group info or send messages.\n_" + _0x273b2c["message"] + '_');
  }
};
