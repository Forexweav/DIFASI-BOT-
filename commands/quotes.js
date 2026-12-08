const fs = require('fs'),
  path = require("path"),
  {
    randItem
  } = require("../lib/utils"),
  {
    get
  } = require("../lib/configContext");
module["exports"] = async _0x4bddaf => {
  const _0x375d13 = {
      'gfrgU': function (_0x57e573) {
        return _0x57e573();
      },
      'RXmKF': "data",
      'psHeF': "quotes.json",
      'JVfEK': "utf8",
      'FgdaO': function (_0x10f794, _0x5e08ef) {
        return _0x10f794(_0x5e08ef);
      },
      'CmBTL': "\u274C No quotes found!"
    },
    {
      reply: _0x268b59
    } = _0x4bddaf,
    _0x190a81 = (() => {
      try {
        return _0x375d13["gfrgU"](get)["baseDir"];
      } catch (_0x3adf54) {
        return null;
      }
    })(),
    _0x39b73a = [_0x190a81 ? path["join"](_0x190a81, _0x375d13["RXmKF"], _0x375d13["psHeF"]) : null, path["join"](__dirname, '..', _0x375d13["RXmKF"], _0x375d13["psHeF"])]["filter"](Boolean);
  let _0x38d29f = [];
  for (const _0x451089 of _0x39b73a) {
    try {
      if (fs["existsSync"](_0x451089)) {
        const _0x29ce43 = JSON["parse"](fs["readFileSync"](_0x451089, _0x375d13["JVfEK"]));
        if (Array["isArray"](_0x29ce43) && _0x29ce43["length"]) {
          _0x38d29f = _0x29ce43;
          break;
        }
      }
    } catch (_0x557726) {}
  }
  if (!_0x38d29f["length"]) return _0x375d13["FgdaO"](_0x268b59, _0x375d13["CmBTL"]);
  const {
    quote: _0x5ce124,
    author: _0x2ed368
  } = _0x375d13["FgdaO"](randItem, _0x38d29f);
  await _0x375d13["FgdaO"](_0x268b59, "\uD83D\uDCAC *Quote*\n\n_\"" + _0x5ce124 + "\"_\n\n\u2014 *" + _0x2ed368 + '*');
};
