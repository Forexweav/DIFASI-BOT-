'use strict';

const CHANNEL_JID = process.env["NEWSLETTER_ID"] || "",
  EMOJIS = ['🩷', '🩵', '💚', '🖤', '💖', '❤️', "\u2764\uFE0F\u200D\uD83D\uDD25", '🤍', '💙', '🧡', '💜', '🤎', '💟'];
module["exports"] = async (_0x382b27, _0x78192d) => {
  const _0x24521e = {
    'cIUdl': function (_0xc60e0, _0x13e929) {
      return _0xc60e0 !== _0x13e929;
    },
    'jeqLg': function (_0x53f22e, _0x46ece3) {
      return _0x53f22e * _0x46ece3;
    },
    'FfEHm': function (_0x48586c, _0x5275d8) {
      return _0x48586c(_0x5275d8);
    },
    'HueEI': "[MYCHANNEL ERROR]"
  };
  try {
    if (!_0x78192d?.["key"]) return;
    const _0x36c079 = _0x78192d["key"]["remoteJid"];
    if (_0x24521e["cIUdl"](_0x36c079, CHANNEL_JID)) return;
    if (_0x78192d["key"]["fromMe"]) return;
    const _0x428867 = _0x78192d["key"]["server_id"] || _0x78192d["key"]['id'];
    if (!_0x428867) return;
    const _0x2641df = EMOJIS[Math["floor"](_0x24521e["jeqLg"](Math["random"](), EMOJIS["length"]))];
    await new Promise(_0x210a84 => setTimeout(_0x210a84, 1500)), await _0x382b27["newsletterReactMessage"](_0x36c079, _0x24521e["FfEHm"](String, _0x428867), _0x2641df), console["log"]("\uF31D Reacted To Channel With " + _0x2641df);
  } catch (_0x51a132) {
    console["log"](_0x24521e["HueEI"], _0x51a132?.["message"] || _0x51a132);
  }
};
