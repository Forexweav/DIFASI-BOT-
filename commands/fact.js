const fs = require('fs'),
  path = require("path");
module["exports"] = async _0x168ff1 => {
  const _0x4999c0 = {
      'oHFDA': "data",
      'hoPXd': "facts.json",
      'gkkSp': function (_0x5026b0, _0x216fce) {
        return _0x5026b0(_0x216fce);
      },
      'HsgHi': "\u274C  Error Facts not found.",
      'pqtcR': "utf8",
      'UqaVy': function (_0x3df998, _0x5ef5f7) {
        return _0x3df998 === _0x5ef5f7;
      },
      'UxrsK': function (_0x689835, _0x597f07) {
        return _0x689835(_0x597f07);
      },
      'wHXNZ': "\u274C No facts found in the database.",
      'upZHO': function (_0x5d64a0, _0x5daae2) {
        return _0x5d64a0 * _0x5daae2;
      },
      'Ojmdb': "Invalid JSON format inside facts.json",
      'mzuLd': "[FACT_CMD]",
      'JOXOw': "\u274C Failed to read facts. Ensure the JSON format is correct."
    },
    {
      reply: _0x35d5ec
    } = _0x168ff1;
  try {
    const _0x1a98b3 = path["join"](__dirname, '..', _0x4999c0["oHFDA"], _0x4999c0["hoPXd"]);
    if (!fs["existsSync"](_0x1a98b3)) return _0x4999c0["gkkSp"](_0x35d5ec, _0x4999c0["HsgHi"]);
    const _0x566459 = fs["readFileSync"](_0x1a98b3, _0x4999c0["pqtcR"]),
      _0x5e6827 = JSON["parse"](_0x566459);
    if (!Array["isArray"](_0x5e6827) || _0x4999c0["UqaVy"](_0x5e6827["length"], 0)) return _0x4999c0["UxrsK"](_0x35d5ec, _0x4999c0["wHXNZ"]);
    const _0x2f0331 = Math["floor"](_0x4999c0["upZHO"](Math["random"](), _0x5e6827["length"])),
      _0x368f66 = _0x5e6827[_0x2f0331]["fact"];
    if (!_0x368f66) throw new Error(_0x4999c0["Ojmdb"]);
    await _0x4999c0["gkkSp"](_0x35d5ec, "\uD83E\uDDE0 *Random Fact*\n\n" + _0x368f66);
  } catch (_0x5bd8ee) {
    return console["error"](_0x4999c0["mzuLd"], _0x5bd8ee["message"]), _0x4999c0["UxrsK"](_0x35d5ec, _0x4999c0["JOXOw"]);
  }
};
