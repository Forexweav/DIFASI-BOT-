const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x484897 => {
  const _0x4b51fb = {
      'CDHMo': function (_0xe90284, _0x2dd427) {
        return _0xe90284(_0x2dd427);
      },
      'medto': "\u274C Owner/Sudo only!",
      'xEHcl': function (_0x19bf84, _0x268caa) {
        return _0x19bf84 === _0x268caa;
      },
      'dYqml': "none",
      'qjGJP': "off",
      'ZuzXf': "always",
      'mtZov': function (_0x88224c, _0x176242) {
        return _0x88224c + _0x176242;
      },
      'CqScj': "\u2699\uFE0F *PROMOTE/DEMOTE EVENTS*\n",
      'WLWwc': "*Options:*\n",
      'sqwmZ': function (_0x1960a8, _0x3da5bd) {
        return _0x1960a8 + _0x3da5bd;
      }
    },
    {
      reply: _0x39623a,
      args: _0x379ffb,
      isSudo: _0x2d3c0f,
      prefix: _0x5c6a5f,
      command: _0x151754
    } = _0x484897;
  if (!_0x2d3c0f) return _0x4b51fb["CDHMo"](_0x39623a, _0x4b51fb["medto"]);
  const _0x28e682 = _0x4b51fb["xEHcl"](_0x5c6a5f, _0x4b51fb["dYqml"]) || _0x4b51fb["xEHcl"](_0x5c6a5f, '') ? '' : _0x5c6a5f,
    _0x1e2b76 = '' + _0x28e682 + _0x151754,
    _0x1298e4 = _0x379ffb[0]?.["toLowerCase"]();
  if (!_0x1298e4 || !['on', _0x4b51fb["qjGJP"], _0x4b51fb["ZuzXf"]]["includes"](_0x1298e4)) {
    const _0x448dd9 = config["groupevents"] || defaults["groupevents"] || 'on';
    return _0x4b51fb["CDHMo"](_0x39623a, _0x4b51fb["mtZov"](_0x4b51fb["mtZov"](_0x4b51fb["mtZov"](_0x4b51fb["mtZov"](_0x4b51fb["mtZov"](_0x4b51fb["mtZov"](_0x4b51fb["CqScj"], "\uD83D\uDCCD *Current:* " + _0x448dd9["toUpperCase"]() + '\x0a\x0a'), _0x4b51fb["WLWwc"]), "\u2022 `" + _0x1e2b76 + " on` \u2014 Normal (Only sends if bot is admin)\n"), "\u2022 `" + _0x1e2b76 + " off` \u2014 Silences promote/demote banners\n"), "\u2022 `" + _0x1e2b76 + " always` \u2014 Sends even if bot is not admin\n\n"), "\uD83D\uDCAC Customize text: `" + _0x28e682 + "groupeventsmsg`"));
  }
  return config["groupevents"] = _0x1298e4, _0x4b51fb["CDHMo"](_0x39623a, _0x4b51fb["sqwmZ"]("\u2705 *PROMOTE/DEMOTE EVENTS UPDATED*\n", "State set to: *" + _0x1298e4["toUpperCase"]() + '*'));
};
