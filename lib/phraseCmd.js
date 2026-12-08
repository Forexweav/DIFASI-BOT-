const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext"),
  FORBIDDEN = ["phrasecommand", "dev", "pcommand"],
  VALID_PHRASE = /^[A-Za-z]{1,10}$/;
function getBaseDir() {
  const _0x3d1403 = {
      'tnVFk': function (_0x4083d9) {
        return _0x4083d9();
      }
    },
    _0x2e77e0 = _0x3d1403["tnVFk"](get);
  return _0x2e77e0["baseDir"] || path["join"](__dirname, '..');
}
function getDbDir() {
  const _0x17b056 = {
    'ZobXB': function (_0x2e1281) {
      return _0x2e1281();
    },
    'TFYnV': "src",
    'THObt': "phrases"
  };
  return path["join"](_0x17b056["ZobXB"](getBaseDir), _0x17b056["TFYnV"], _0x17b056["THObt"]);
}
function getDbFile() {
  const _0x2242b4 = {
    'wDjaY': function (_0x3d090e) {
      return _0x3d090e();
    },
    'cMqxN': "phraseDb.json"
  };
  return path["join"](_0x2242b4["wDjaY"](getDbDir), _0x2242b4["cMqxN"]);
}
function isValidPhrase(_0x5d14e0) {
  const _0x5b1a0c = {
    'kPKNG': function (_0x525d3e, _0xb2bead) {
      return _0x525d3e === _0xb2bead;
    },
    'bmnQY': "string"
  };
  return _0x5b1a0c["kPKNG"](typeof _0x5d14e0, _0x5b1a0c["bmnQY"]) && VALID_PHRASE["test"](_0x5d14e0);
}
function loadDb() {
  const _0x20755c = {
    'XLXXy': function (_0x2eaaa0) {
      return _0x2eaaa0();
    },
    'Bmaxt': "utf8"
  };
  try {
    const _0x23077c = _0x20755c["XLXXy"](getDbFile);
    if (!fs["existsSync"](_0x23077c)) return {};
    return JSON["parse"](fs["readFileSync"](_0x23077c, _0x20755c["Bmaxt"]));
  } catch (_0xfdf47f) {
    return {};
  }
}
function saveDb(_0x57cafc) {
  const _0x5ee049 = {
    'faMfS': function (_0x2be0d8) {
      return _0x2be0d8();
    },
    'nkHUw': function (_0x56bfa4) {
      return _0x56bfa4();
    },
    'gnfpn': "[PHRASE_CMD] save error:"
  };
  try {
    const _0x5adb8b = _0x5ee049["faMfS"](getDbDir);
    fs["mkdirSync"](_0x5adb8b, {
      'recursive': !![]
    }), fs["writeFileSync"](_0x5ee049["nkHUw"](getDbFile), JSON["stringify"](_0x57cafc, null, 2));
  } catch (_0x47582d) {
    console["error"](_0x5ee049["gnfpn"], _0x47582d["message"]);
  }
}
function addPhrase(_0xed6d1f, _0x17d398) {
  const _0x33dda4 = {
    'AquEE': function (_0x5ef55b, _0x22434d) {
      return _0x5ef55b(_0x22434d);
    },
    'LROFw': "Phrase must be 1\u201110 letters (A\u2011Z, a\u2011z) only. No numbers, symbols, or fancy fonts.",
    'Qqyek': function (_0x50f6f4) {
      return _0x50f6f4();
    },
    'hquqv': function (_0x1aae68, _0x8a6ac4) {
      return _0x1aae68(_0x8a6ac4);
    }
  };
  if (!_0x33dda4["AquEE"](isValidPhrase, _0xed6d1f)) return {
    'error': _0x33dda4["LROFw"]
  };
  const _0x51b98a = _0xed6d1f["toLowerCase"](),
    _0xbce945 = _0x33dda4["Qqyek"](loadDb);
  if (_0xbce945[_0x51b98a]) return {
    'error': "Phrase already mapped (" + _0xbce945[_0x51b98a]["original"] + " \u2192 " + _0xbce945[_0x51b98a]["command"] + ').'
  };
  if (Object["values"](_0xbce945)["some"](_0x24174d => _0x24174d["command"] === _0x17d398)) return {
    'error': "Command already taken by another phrase."
  };
  return _0xbce945[_0x51b98a] = {
    'original': _0xed6d1f,
    'command': _0x17d398
  }, _0x33dda4["hquqv"](saveDb, _0xbce945), {
    'success': !![],
    'original': _0xed6d1f,
    'command': _0x17d398
  };
}
function delPhrase(_0x1571b7) {
  const _0x5b163a = {
      'Haldv': function (_0x29c7fa) {
        return _0x29c7fa();
      },
      'HLFoP': function (_0x10363a, _0x2bfa86) {
        return _0x10363a(_0x2bfa86);
      }
    },
    _0x577b76 = _0x5b163a["Haldv"](loadDb),
    _0x1a5405 = _0x1571b7["toLowerCase"]();
  if (_0x577b76[_0x1a5405]) return delete _0x577b76[_0x1a5405], _0x5b163a["HLFoP"](saveDb, _0x577b76), !![];
  return ![];
}
function listPhrases() {
  const _0x4d1c4c = {
      'ALymH': function (_0x3554ae) {
        return _0x3554ae();
      }
    },
    _0xd02d8c = _0x4d1c4c["ALymH"](loadDb);
  return Object["entries"](_0xd02d8c)["map"](([_0x123a90, _0x10d4f9]) => ({
    'original': _0x10d4f9["original"],
    'command': _0x10d4f9["command"],
    'norm': _0x123a90
  }));
}
function clearPhrases() {
  const _0x4d4d0f = {
    'ysLTr': function (_0x45b078, _0x21dc1c) {
      return _0x45b078(_0x21dc1c);
    }
  };
  return _0x4d4d0f["ysLTr"](saveDb, {}), !![];
}
function getPhraseCommand(_0x1f7622) {
  const _0x481196 = {
      'vkagi': function (_0x500a98) {
        return _0x500a98();
      }
    },
    _0x96b363 = _0x481196["vkagi"](loadDb);
  return _0x96b363[_0x1f7622]?.["command"] || null;
}
module["exports"] = {
  'isValidPhrase': isValidPhrase,
  'addPhrase': addPhrase,
  'delPhrase': delPhrase,
  'listPhrases': listPhrases,
  'clearPhrases': clearPhrases,
  'getPhraseCommand': getPhraseCommand,
  'FORBIDDEN': FORBIDDEN
};
