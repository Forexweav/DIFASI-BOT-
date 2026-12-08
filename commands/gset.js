const {
    getGroupSettings,
    isBotAdmin
  } = require("../lib/utils"),
  tog = _0x383c24 => _0x383c24 ? "\u2705 ON" : "\u274C OFF";
module["exports"] = async _0x410835 => {
  const _0x20b8ee = {
      'snwsw': function (_0x4fd4f1, _0x1bb0d2) {
        return _0x4fd4f1(_0x1bb0d2);
      },
      'obJTU': "\u274C This command must be used inside a group!",
      'xandP': function (_0xdc09e0, _0xa9bfa7, _0x1539ba) {
        return _0xdc09e0(_0xa9bfa7, _0x1539ba);
      },
      'rNmnE': "\u2705 Admin",
      'GGKWL': "\u274C Not Admin",
      'SxhBS': function (_0x479687, _0x25af7c) {
        return _0x479687(_0x25af7c);
      },
      'HiZjC': function (_0x5184b6, _0x240b0f) {
        return _0x5184b6(_0x240b0f);
      },
      'sBsve': function (_0x525c5b, _0x4cc261) {
        return _0x525c5b + _0x4cc261;
      },
      'MSHxJ': " \u2014 ",
      'lHUfB': function (_0x2c4806, _0x11829d) {
        return _0x2c4806 + _0x11829d;
      },
      'RDqek': function (_0x538613, _0x20ee31) {
        return _0x538613(_0x20ee31);
      },
      'aatUk': function (_0x52db38, _0x246b02) {
        return _0x52db38 + _0x246b02;
      },
      'mdKoP': function (_0x2456ba, _0x5e47b5) {
        return _0x2456ba(_0x5e47b5);
      },
      'lFzay': " \u2014 custom \u2705",
      'KhGiH': function (_0x4dd7b7, _0xaac45c) {
        return _0x4dd7b7(_0xaac45c);
      },
      'vhMcc': function (_0x4b1d9f, _0x24470b) {
        return _0x4b1d9f + _0x24470b;
      },
      'BGNMN': function (_0x24f851, _0x56fa8d) {
        return _0x24f851 + _0x56fa8d;
      },
      'mGpiQ': "\uD83C\uDFF7\uFE0F *GROUP SETTINGS*\n",
      'ePKZA': "\uD83D\uDCDB *Name:* ",
      'YCKJR': "\uD83D\uDEE1\uFE0F *Bot Admin:* ",
      'iusDc': "\u2699\uFE0F *Settings:*\n"
    },
    {
      sock: _0x51b3fd,
      reply: _0x298309,
      jid: _0xe4a11d,
      fromGroup: _0x195dd1
    } = _0x410835;
  if (!_0x195dd1) return _0x20b8ee["snwsw"](_0x298309, _0x20b8ee["obJTU"]);
  let _0x1cf093 = _0xe4a11d;
  try {
    const _0xd043b1 = await _0x51b3fd["groupMetadata"](_0xe4a11d);
    _0x1cf093 = _0xd043b1["subject"] || _0x1cf093;
  } catch (_0x11b565) {}
  let _0x31b6b1 = '❌';
  try {
    _0x31b6b1 = (await _0x20b8ee["xandP"](isBotAdmin, _0x51b3fd, _0xe4a11d)) ? _0x20b8ee["rNmnE"] : _0x20b8ee["GGKWL"];
  } catch (_0xc9c9fa) {}
  const _0x598742 = _0x20b8ee["SxhBS"](getGroupSettings, _0xe4a11d) || {},
    _0x50f272 = ["\u2022 Anti Link:          " + _0x20b8ee["HiZjC"](tog, _0x598742["antilink"]) + (_0x598742["antilinkAction"] ? _0x20b8ee["sBsve"](_0x20b8ee["MSHxJ"], _0x598742["antilinkAction"]["toUpperCase"]()) : ''), "\u2022 Anti Media:         " + _0x20b8ee["SxhBS"](tog, _0x598742["antimedia"]) + (_0x598742["antimediaAction"] ? _0x20b8ee["lHUfB"](_0x20b8ee["MSHxJ"], _0x598742["antimediaAction"]["toUpperCase"]()) : ''), "\u2022 Anti Sticker:       " + _0x20b8ee["RDqek"](tog, _0x598742["antisticker"]) + (_0x598742["antistickerAction"] ? _0x20b8ee["lHUfB"](_0x20b8ee["MSHxJ"], _0x598742["antistickerAction"]["toUpperCase"]()) : ''), "\u2022 Anti Badword:       " + _0x20b8ee["SxhBS"](tog, _0x598742["antibadword"]) + (_0x598742["antibadwordAction"] ? _0x20b8ee["aatUk"](_0x20b8ee["MSHxJ"], _0x598742["antibadwordAction"]["toUpperCase"]()) : ''), "\u2022 Anti Group Mention: " + _0x20b8ee["mdKoP"](tog, _0x598742["antigroupmention"]) + (_0x598742["antigroupmentionAction"] ? _0x20b8ee["aatUk"](_0x20b8ee["MSHxJ"], _0x598742["antigroupmentionAction"]["toUpperCase"]()) : ''), "\u2022 Welcome:            " + _0x20b8ee["SxhBS"](tog, _0x598742["welcome"]) + (_0x598742["welcomeMsg"] ? _0x20b8ee["lFzay"] : ''), "\u2022 Goodbye:            " + _0x20b8ee["KhGiH"](tog, _0x598742["goodbye"]) + (_0x598742["goodbyeMsg"] ? _0x20b8ee["lFzay"] : '')];
  await _0x20b8ee["SxhBS"](_0x298309, _0x20b8ee["vhMcc"](_0x20b8ee["lHUfB"](_0x20b8ee["vhMcc"](_0x20b8ee["aatUk"](_0x20b8ee["vhMcc"](_0x20b8ee["sBsve"](_0x20b8ee["vhMcc"](_0x20b8ee["BGNMN"](_0x20b8ee["lHUfB"](_0x20b8ee["sBsve"](_0x20b8ee["sBsve"](_0x20b8ee["mGpiQ"], _0x20b8ee["ePKZA"]), _0x1cf093), '\x0a'), _0x20b8ee["YCKJR"]), _0x31b6b1), '\x0a'), _0x20b8ee["iusDc"]), ''), _0x50f272["join"]('\x0a')), '\x0a'), ''));
};
