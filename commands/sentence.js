const fs = require('fs')["promises"],
  path = require("path");
module["exports"] = async _0x119898 => {
  const _0x56650e = {
      'LAXID': ".js",
      'hteUA': function (_0x2d3eab, _0x5edbaa) {
        return _0x2d3eab && _0x5edbaa;
      },
      'XdLpD': "commands",
      'PaTpr': function (_0x1efc5a, _0x3c5026) {
        return _0x1efc5a(_0x3c5026);
      },
      'wJerD': "Sentence Error:"
    },
    {
      reply: _0x4e418c,
      isOwner: _0x4354a7,
      isSudo: _0x36ee08
    } = _0x119898;
  if (_0x56650e["hteUA"](!_0x4354a7, !_0x36ee08)) return;
  try {
    const _0xf34f6e = path["join"](process["cwd"](), _0x56650e["XdLpD"]),
      _0x1db10b = await fs["readdir"](_0xf34f6e),
      _0x32bc25 = _0x1db10b["filter"](_0x573858 => _0x573858["endsWith"](".js")),
      _0x1140f8 = [..._0x32bc25]["map"](_0x13f377 => _0x13f377["replace"](".js", ''))["sort"]((_0x322f66, _0x350ab) => _0x322f66["localeCompare"](_0x350ab))["join"](',\x20'),
      _0x3b2d4e = await Promise["all"](_0x32bc25["map"](async _0x3f23da => {
        const _0xca7203 = await fs["stat"](path["join"](_0xf34f6e, _0x3f23da));
        return {
          'name': _0x3f23da["replace"](_0x56650e["LAXID"], ''),
          'mtime': _0xca7203["mtime"]["getTime"]()
        };
      })),
      _0x19ae0c = _0x3b2d4e["sort"]((_0x3d4fe5, _0xc1cc5a) => _0xc1cc5a["mtime"] - _0x3d4fe5["mtime"])["map"](_0x554085 => _0x554085["name"])["join"](',\x20'),
      _0x5564f2 = "Alphabetical order\n" + _0x1140f8 + "\nLatest\n" + _0x19ae0c;
    await _0x56650e["PaTpr"](_0x4e418c, _0x5564f2);
  } catch (_0x28e9ef) {
    console["error"](_0x56650e["wJerD"], _0x28e9ef), await _0x56650e["PaTpr"](_0x4e418c, "Error: " + _0x28e9ef["message"]);
  }
};
