const config = require("../config"),
  defaults = require("../defaults"),
  fs = require('fs'),
  path = require("path"),
  VALID = ["off", "chat", "private"];
module["exports"] = async _0x55a0ee => {
  const _0x1493f6 = {
      'KiJVB': function (_0x10b5e6, _0x518b01) {
        return _0x10b5e6(_0x518b01);
      },
      'ZWfFI': "\u274C Owner/sudo only!",
      'PwyBn': "off",
      'YNrMK': function (_0x32f252, _0x1ac254) {
        return _0x32f252(_0x1ac254);
      },
      'hJnPv': function (_0x519732, _0x3811a0) {
        return _0x519732 + _0x3811a0;
      },
      'QomdN': function (_0x51b2d1, _0x2c708f) {
        return _0x51b2d1 + _0x2c708f;
      },
      'SGxeI': function (_0x2dd1ea, _0x581e2b) {
        return _0x2dd1ea + _0x581e2b;
      },
      'xQmxG': function (_0x43062e, _0x17d853) {
        return _0x43062e + _0x17d853;
      },
      'BVjsH': "\uD83D\uDC41\uFE0F *ANTI VIEW-ONCE*\n",
      'wEUyn': "\uD83D\uDCCD *Current:* ",
      'mltMM': "*Usage:* .antivv <mode>\n",
      'vJwiI': "\u2022 off     \u2014 disabled\n",
      'lNMLi': "\u2022 chat    \u2014 reveal in same chat\n",
      'DroWz': "\u2022 private \u2014 send to owner DM only\n",
      'BgYnw': "data",
      'nEvuQ': "config.json",
      'zLZnp': "utf8",
      'XdEAS': "[ANTIVV] Failed to persist:",
      'PwqWL': function (_0x14ac3c, _0x1e891a) {
        return _0x14ac3c === _0x1e891a;
      },
      'qlvEZ': "chat",
      'VkPrv': function (_0x5157b8, _0x55592e) {
        return _0x5157b8(_0x55592e);
      },
      'arLta': function (_0x442ace, _0x1ebba2) {
        return _0x442ace + _0x1ebba2;
      },
      'gLyjJ': function (_0x5cdae4, _0x2ced8a) {
        return _0x5cdae4 + _0x2ced8a;
      },
      'GxjQV': "\u274C *OFF* \u2014 View-once protection disabled\n",
      'RougM': function (_0x5d2cef, _0x5abd55) {
        return _0x5d2cef + _0x5abd55;
      },
      'hDmxd': function (_0x4ae04c, _0x525240) {
        return _0x4ae04c + _0x525240;
      },
      'EVcxZ': "* \u2014 ",
      'VCiux': function (_0x1184c6, _0x42ec3d) {
        return _0x1184c6 === _0x42ec3d;
      },
      'tBrwg': "Revealing in same chat\n",
      'jWbOX': "Sending to owner DM\n"
    },
    {
      reply: _0x2dfcfb,
      args: _0x54279d,
      isSudo: _0x50abfc
    } = _0x55a0ee;
  if (!_0x50abfc) return _0x1493f6["KiJVB"](_0x2dfcfb, _0x1493f6["ZWfFI"]);
  const _0x49d0a7 = _0x54279d[0]?.["toLowerCase"]();
  if (!_0x49d0a7 || !VALID["includes"](_0x49d0a7)) {
    const _0x5f1dc2 = config["antiViewOnce"] ?? defaults["antiViewOnce"] ?? _0x1493f6["PwyBn"];
    return _0x1493f6["YNrMK"](_0x2dfcfb, _0x1493f6["hJnPv"](_0x1493f6["QomdN"](_0x1493f6["QomdN"](_0x1493f6["QomdN"](_0x1493f6["QomdN"](_0x1493f6["SGxeI"](_0x1493f6["xQmxG"](_0x1493f6["BVjsH"], _0x1493f6["wEUyn"]), _0x5f1dc2), '\x0a'), _0x1493f6["mltMM"]), _0x1493f6["vJwiI"]), _0x1493f6["lNMLi"]), _0x1493f6["DroWz"]));
  }
  config["antiViewOnce"] = _0x49d0a7;
  try {
    const _0x301012 = path["join"](__dirname, '..', _0x1493f6["BgYnw"], _0x1493f6["nEvuQ"]),
      _0xf115c4 = JSON["parse"](fs["readFileSync"](_0x301012, _0x1493f6["zLZnp"]));
    _0xf115c4["antiViewOnce"] = _0x49d0a7, fs["writeFileSync"](_0x301012, JSON["stringify"](_0xf115c4, null, 2), _0x1493f6["zLZnp"]);
  } catch (_0x4aa101) {
    console["error"](_0x1493f6["XdEAS"], _0x4aa101["message"]);
  }
  const _0x2494e5 = _0x1493f6["PwqWL"](_0x49d0a7, _0x1493f6["PwyBn"]) ? '❌' : _0x1493f6["PwqWL"](_0x49d0a7, _0x1493f6["qlvEZ"]) ? '💬' : '🔒';
  await _0x1493f6["VkPrv"](_0x2dfcfb, _0x1493f6["arLta"](_0x1493f6["gLyjJ"](_0x1493f6["BVjsH"], _0x1493f6["PwqWL"](_0x49d0a7, _0x1493f6["PwyBn"]) ? _0x1493f6["GxjQV"] : _0x1493f6["xQmxG"](_0x1493f6["RougM"](_0x1493f6["hDmxd"](_0x1493f6["gLyjJ"](_0x2494e5, '\x20*'), _0x49d0a7["toUpperCase"]()), _0x1493f6["EVcxZ"]), _0x1493f6["VCiux"](_0x49d0a7, _0x1493f6["qlvEZ"]) ? _0x1493f6["tBrwg"] : _0x1493f6["jWbOX"])), ''));
};
