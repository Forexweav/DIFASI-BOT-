'use strict';

const axios = require("axios"),
  API_BASE = "https://api.nexray.eu.cc/textpro",
  DEFAULT_TIMEOUT = 45000,
  DEFAULT_HEADERS = {
    'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    'Accept': "image/*,application/json,*/*"
  };
function extractImageUrl(_0x5ec505) {
  const _0x33b148 = {
    'IKruV': function (_0x2bbc28, _0x5574bd) {
      return _0x2bbc28 !== _0x5574bd;
    },
    'gkYVb': "object",
    'zdCRH': function (_0x31904c, _0x5c1436) {
      return _0x31904c === _0x5c1436;
    },
    'dXnio': "string",
    'ApxEB': function (_0x14c521, _0x47d387) {
      return _0x14c521 === _0x47d387;
    }
  };
  if (!_0x5ec505 || _0x33b148["IKruV"](typeof _0x5ec505, _0x33b148["gkYVb"])) return null;
  if (_0x33b148["zdCRH"](typeof _0x5ec505["result"], _0x33b148["dXnio"]) && /^https?:\/\//i["test"](_0x5ec505["result"])) return _0x5ec505["result"];
  const _0x35918f = [_0x5ec505["url"], _0x5ec505["image"], _0x5ec505["imageUrl"], _0x5ec505["image_url"], _0x5ec505["data"]?.["url"], _0x5ec505["data"]?.["image"], _0x5ec505["data"]?.["imageUrl"], _0x5ec505["data"]?.["result"], _0x5ec505["result"]?.["url"], _0x5ec505["result"]?.["image"], _0x5ec505["result"]?.["imageUrl"], _0x5ec505["result"]?.["result"], _0x5ec505["message"]?.["url"]];
  for (const _0x42c0c3 of _0x35918f) {
    if (_0x33b148["zdCRH"](typeof _0x42c0c3, _0x33b148["dXnio"]) && /^https?:\/\//i["test"](_0x42c0c3)) return _0x42c0c3;
  }
  for (const _0x2e5101 of Object["keys"](_0x5ec505)) {
    const _0x36c76c = _0x5ec505[_0x2e5101];
    if (_0x33b148["ApxEB"](typeof _0x36c76c, _0x33b148["dXnio"]) && /^https?:\/\/.+\.(png|jpe?g|webp|gif)/i["test"](_0x36c76c)) return _0x36c76c;
  }
  return null;
}
async function fetchTextPro(_0x4ae4f8, _0x36263e, _0x1355a0 = {}) {
  const _0x387b09 = {
      'pnhcI': "arraybuffer",
      'QAfmu': function (_0x8de22, _0x2a6850) {
        return _0x8de22 !== _0x2a6850;
      },
      'XkmIW': function (_0x51c3e6, _0x128f0f) {
        return _0x51c3e6(_0x128f0f);
      },
      'bwMsF': "content-type",
      'MHOTg': "image/",
      'BBSiK': "json",
      'SMNAe': "utf8",
      'IKNgg': function (_0x504ddc, _0x5c472f) {
        return _0x504ddc + _0x5c472f;
      },
      'cjiaj': "API returned malformed JSON: ",
      'LJpsJ': function (_0x1ecc81, _0x1ae11a) {
        return _0x1ecc81 === _0x1ae11a;
      },
      'CFJnK': "API reported failure",
      'gLKwL': "No image URL in API response",
      'KuHYP': function (_0x5ebc04, _0x2dad71) {
        return _0x5ebc04 !== _0x2dad71;
      },
      'XQBbu': function (_0x4c64df, _0x4c791e) {
        return _0x4c64df === _0x4c791e;
      },
      'Fxyqt': function (_0x28e0d6, _0x40c1b) {
        return _0x28e0d6 === _0x40c1b;
      },
      'beJGS': function (_0x3e6ae2, _0x5831fe) {
        return _0x3e6ae2 === _0x5831fe;
      },
      'zYHwT': function (_0x103d43, _0x313b7e) {
        return _0x103d43 === _0x313b7e;
      },
      'vCUaY': function (_0x974892, _0x5be5a6) {
        return _0x974892 === _0x5be5a6;
      },
      'sYCcJ': "RIFF",
      'qujCr': function (_0x2e430f, _0x1828a8) {
        return _0x2e430f === _0x1828a8;
      },
      'GRkUq': "WEBP",
      'pTUxJ': function (_0x56f307, _0x16b69f) {
        return _0x56f307 || _0x16b69f;
      },
      'QZLGk': function (_0x30e12c, _0x352e88) {
        return _0x30e12c(_0x352e88);
      },
      'utWjL': "No image URL"
    },
    _0x193505 = _0x1355a0["timeout"] || DEFAULT_TIMEOUT,
    _0x43986a = "https://api.nexray.eu.cc/textpro/" + _0x4ae4f8,
    _0x5769de = {
      'text': _0x36263e,
      ...(_0x1355a0["params"] || {})
    },
    _0x2b6de4 = await axios["get"](_0x43986a, {
      'params': _0x5769de,
      'responseType': _0x387b09["pnhcI"],
      'timeout': _0x193505,
      'headers': DEFAULT_HEADERS,
      'validateStatus': () => !![]
    });
  if (_0x387b09["QAfmu"](_0x2b6de4["status"], 200)) throw new Error("API returned HTTP " + _0x2b6de4["status"]);
  const _0x33bfd5 = _0x387b09["XkmIW"](String, _0x2b6de4["headers"][_0x387b09["bwMsF"]] || '')["toLowerCase"](),
    _0x1da2ac = Buffer["from"](_0x2b6de4["data"]);
  if (_0x33bfd5["startsWith"](_0x387b09["MHOTg"])) return _0x1da2ac;
  if (_0x33bfd5["includes"](_0x387b09["BBSiK"])) {
    let _0x492262;
    try {
      _0x492262 = JSON["parse"](_0x1da2ac["toString"](_0x387b09["SMNAe"]));
    } catch (_0x36d9ca) {
      throw new Error(_0x387b09["IKNgg"](_0x387b09["cjiaj"], _0x36d9ca["message"]));
    }
    if (_0x387b09["LJpsJ"](_0x492262["status"], ![])) throw new Error(_0x492262["message"] || _0x492262["error"] || _0x387b09["CFJnK"]);
    const _0x2037c3 = _0x387b09["XkmIW"](extractImageUrl, _0x492262);
    if (!_0x2037c3) throw new Error(_0x387b09["gLKwL"]);
    const _0x4b91d7 = await axios["get"](_0x2037c3, {
      'responseType': _0x387b09["pnhcI"],
      'timeout': _0x193505,
      'headers': DEFAULT_HEADERS
    });
    if (_0x387b09["KuHYP"](_0x4b91d7["status"], 200)) throw new Error("Image download failed: HTTP " + _0x4b91d7["status"]);
    return Buffer["from"](_0x4b91d7["data"]);
  }
  const _0x3bcf54 = _0x387b09["XQBbu"](_0x1da2ac[0], 137) && _0x387b09["Fxyqt"](_0x1da2ac[1], 80) && _0x387b09["beJGS"](_0x1da2ac[2], 78) && _0x387b09["zYHwT"](_0x1da2ac[3], 71),
    _0x4175cc = _0x387b09["vCUaY"](_0x1da2ac[0], 255) && _0x387b09["LJpsJ"](_0x1da2ac[1], 216) && _0x387b09["XQBbu"](_0x1da2ac[2], 255),
    _0x48a4c3 = _0x387b09["vCUaY"](_0x1da2ac["slice"](0, 4)["toString"](), _0x387b09["sYCcJ"]) && _0x387b09["qujCr"](_0x1da2ac["slice"](8, 12)["toString"](), _0x387b09["GRkUq"]);
  if (_0x387b09["pTUxJ"](_0x3bcf54, _0x4175cc) || _0x48a4c3) return _0x1da2ac;
  try {
    const _0x3f97ec = JSON["parse"](_0x1da2ac["toString"](_0x387b09["SMNAe"])),
      _0x460bae = _0x387b09["QZLGk"](extractImageUrl, _0x3f97ec);
    if (!_0x460bae) throw new Error(_0x387b09["utWjL"]);
    const _0x1a3173 = await axios["get"](_0x460bae, {
      'responseType': _0x387b09["pnhcI"],
      'timeout': _0x193505,
      'headers': DEFAULT_HEADERS
    });
    return Buffer["from"](_0x1a3173["data"]);
  } catch {
    throw new Error("Unexpected content-type and body is not an image.");
  }
}
module["exports"] = {
  'fetchTextPro': fetchTextPro,
  'extractImageUrl': extractImageUrl,
  'API_BASE': API_BASE
};
