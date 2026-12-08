const fs = require('fs'),
  path = require("path");
module["exports"] = async _0x1d58a4 => {
  const _0x123389 = {
      'HkoOa': "composing",
      'RYLTe': "data",
      'okxUf': "jokes.json",
      'WFhkF': "paused",
      'GaKCt': function (_0xd77ef2, _0xc82119) {
        return _0xd77ef2(_0xc82119);
      },
      'EtIxx': "\u274C Error` jokes not found.",
      'hpCJt': "utf8",
      'FLcQU': function (_0x58bf86, _0x32d255) {
        return _0x58bf86 === _0x32d255;
      },
      'MezoE': "\u274C No jokes found in the database.",
      'JZSay': function (_0x5c2508, _0x10d779) {
        return _0x5c2508 * _0x10d779;
      },
      'JfXuT': "Invalid JSON format inside jokes.json",
      'bAoYT': function (_0x3d26b7, _0x2dcc2d, _0x4d5c67) {
        return _0x3d26b7(_0x2dcc2d, _0x4d5c67);
      },
      'RIelv': "[JOKE_CMD]",
      'ZLIzm': function (_0x2d2cbf, _0x560afb) {
        return _0x2d2cbf(_0x560afb);
      },
      'ARVLQ': "\u274C Failed to read jokes. Ensure the JSON format is correct."
    },
    {
      reply: _0x5f13f4,
      sock: _0x36f5c7,
      jid: _0x13fa4c,
      msg: _0x53a254
    } = _0x1d58a4;
  await _0x36f5c7["sendPresenceUpdate"](_0x123389["HkoOa"], _0x13fa4c);
  try {
    const _0x1e047b = path["join"](__dirname, '..', _0x123389["RYLTe"], _0x123389["okxUf"]);
    if (!fs["existsSync"](_0x1e047b)) return await _0x36f5c7["sendPresenceUpdate"](_0x123389["WFhkF"], _0x13fa4c), _0x123389["GaKCt"](_0x5f13f4, _0x123389["EtIxx"]);
    const _0x362d08 = fs["readFileSync"](_0x1e047b, _0x123389["hpCJt"]),
      _0x4e6178 = JSON["parse"](_0x362d08);
    if (!Array["isArray"](_0x4e6178) || _0x123389["FLcQU"](_0x4e6178["length"], 0)) return await _0x36f5c7["sendPresenceUpdate"](_0x123389["WFhkF"], _0x13fa4c), _0x123389["GaKCt"](_0x5f13f4, _0x123389["MezoE"]);
    const _0x170168 = Math["floor"](_0x123389["JZSay"](Math["random"](), _0x4e6178["length"])),
      _0xf33f8e = _0x4e6178[_0x170168]["joke"];
    if (!_0xf33f8e) throw new Error(_0x123389["JfXuT"]);
    const _0x2427dd = "\uD83D\uDE02 *Joke of the moment*\n\n" + _0xf33f8e;
    await _0x36f5c7["sendPresenceUpdate"](_0x123389["WFhkF"], _0x13fa4c), await _0x123389["bAoYT"](_0x5f13f4, _0x2427dd, {
      'quoted': _0x53a254
    });
  } catch (_0xefbfbc) {
    return console["error"](_0x123389["RIelv"], _0xefbfbc["message"]), await _0x36f5c7["sendPresenceUpdate"](_0x123389["WFhkF"], _0x13fa4c), _0x123389["ZLIzm"](_0x5f13f4, _0x123389["ARVLQ"]);
  }
};
