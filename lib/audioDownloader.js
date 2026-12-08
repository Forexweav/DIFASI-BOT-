'use strict';

const axios = require("axios");
let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
const config = require("../config"),
  defaults = require("../defaults"),
  {
    toAudio
  } = require("./convert"),
  API_TIMEOUT = 30000,
  DOWNLOAD_TIMEOUT = 60000,
  SEARCH_TIMEOUT = 15000,
  SUCCESS_COOLDOWN = 2000,
  POLL_INTERVAL = 300,
  HEADERS = {
    'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    'Accept': "audio/*,video/*,application/octet-stream,*/*"
  },
  sleep = _0x175b63 => new Promise(_0x3081e9 => setTimeout(_0x3081e9, _0x175b63));
function looksLikeAudio(_0x588776) {
  const _0xcb34a5 = {
    'jCdfA': function (_0xf0cb75, _0x168c96) {
      return _0xf0cb75 < _0x168c96;
    },
    'ECxSQ': "ascii",
    'JVPWY': "ID3",
    'wvGqs': function (_0x5b65ad, _0x5ca096) {
      return _0x5b65ad === _0x5ca096;
    },
    'HTiOh': function (_0x2f37dc, _0x2694bf) {
      return _0x2f37dc === _0x2694bf;
    },
    'KfYhq': function (_0x53fae4, _0x1b73a2) {
      return _0x53fae4 & _0x1b73a2;
    },
    'sYZCn': "ftyp",
    'ViAJh': "OggS",
    'hWiys': function (_0x50c781, _0x45451c) {
      return _0x50c781 === _0x45451c;
    },
    'YxKrM': function (_0x3574af, _0x2f1726) {
      return _0x3574af === _0x2f1726;
    },
    'zwJgk': "fLaC",
    'savAx': "RIFF",
    'MzQcy': "WAVE"
  };
  if (!_0x588776 || _0xcb34a5["jCdfA"](_0x588776["length"], 4)) return ![];
  const _0x487ae4 = _0x588776["slice"](0, 12)["toString"](_0xcb34a5["ECxSQ"]),
    _0x12cfd2 = _0x588776;
  if (_0x487ae4["startsWith"](_0xcb34a5["JVPWY"])) return !![];
  if (_0xcb34a5["wvGqs"](_0x12cfd2[0], 255) && _0xcb34a5["HTiOh"](_0xcb34a5["KfYhq"](_0x12cfd2[1], 224), 224)) return !![];
  if (_0x487ae4["includes"](_0xcb34a5["sYZCn"])) return !![];
  if (_0x487ae4["startsWith"](_0xcb34a5["ViAJh"])) return !![];
  if (_0xcb34a5["hWiys"](_0x12cfd2[0], 26) && _0xcb34a5["hWiys"](_0x12cfd2[1], 69) && _0xcb34a5["YxKrM"](_0x12cfd2[2], 223) && _0xcb34a5["hWiys"](_0x12cfd2[3], 163)) return !![];
  if (_0x487ae4["startsWith"](_0xcb34a5["zwJgk"])) return !![];
  if (_0x487ae4["startsWith"](_0xcb34a5["savAx"]) && _0x487ae4["includes"](_0xcb34a5["MzQcy"])) return !![];
  return ![];
}
const PROVIDERS = [{
  'name': "wolf_net",
  async 'getInfo'(_0x2a49e5, _0x4d1692) {
    const _0x217117 = {
        'MgVry': function (_0x5caa31, _0x4a792d) {
          return _0x5caa31(_0x4a792d);
        },
        'mqHXF': "no-audio"
      },
      _0x223c41 = "https://apix.wolvarex.com/api/music/ytmp3-net-download?url=" + _0x217117["MgVry"](encodeURIComponent, _0x2a49e5) + "&provider=ytmp3&key=wxa_f_2a17b79830",
      _0x4ce89b = {
        'timeout': API_TIMEOUT,
        'headers': HEADERS
      };
    if (_0x4d1692) _0x4ce89b["signal"] = _0x4d1692;
    const {
      data: _0x210baf
    } = await axios["get"](_0x223c41, _0x4ce89b);
    if (_0x210baf && _0x210baf["success"] && _0x210baf["downloadURL"]) return {
      'downloadUrl': _0x210baf["downloadURL"],
      'title': _0x210baf["title"] || undefined,
      'duration': _0x210baf["duration"] || undefined
    };
    throw new Error(_0x217117["mqHXF"]);
  }
}, {
  'name': "nexray",
  async 'getInfo'(_0x2fa1b3, _0x291005) {
    const _0x4cda0f = {
        'InEDO': function (_0x2ac4ed, _0x2fada8) {
          return _0x2ac4ed(_0x2fada8);
        },
        'LDQah': function (_0x45e4d2, _0x33aafd) {
          return _0x45e4d2 === _0x33aafd;
        },
        'UMpQE': "no-audio"
      },
      _0x1d36bb = "https://api.nexray.eu.cc/downloader/ytmp3?url=" + _0x4cda0f["InEDO"](encodeURIComponent, _0x2fa1b3),
      _0x32a761 = {
        'timeout': API_TIMEOUT,
        'headers': HEADERS
      };
    if (_0x291005) _0x32a761["signal"] = _0x291005;
    const {
        data: _0x50a33a
      } = await axios["get"](_0x1d36bb, _0x32a761),
      _0x2e9566 = _0x50a33a && _0x50a33a["result"];
    if (_0x50a33a && _0x4cda0f["LDQah"](_0x50a33a["status"], !![]) && _0x2e9566 && _0x2e9566["url"]) return {
      'downloadUrl': _0x2e9566["url"],
      'title': _0x2e9566["title"] || undefined,
      'duration': _0x2e9566["duration"] || undefined
    };
    throw new Error(_0x4cda0f["UMpQE"]);
  }
}, {
  'name': "faa",
  async 'getInfo'(_0x5d9623, _0x50a437) {
    const _0x33da89 = {
        'amxCx': function (_0x5e0d2f, _0x5ad453) {
          return _0x5e0d2f(_0x5ad453);
        },
        'YwMkI': "no-audio"
      },
      _0x2edcc9 = "https://api-faa.my.id/faa/ytmp3?url=" + _0x33da89["amxCx"](encodeURIComponent, _0x5d9623),
      _0x4b37e2 = {
        'timeout': API_TIMEOUT,
        'headers': HEADERS
      };
    if (_0x50a437) _0x4b37e2["signal"] = _0x50a437;
    const {
        data: _0x277b13
      } = await axios["get"](_0x2edcc9, _0x4b37e2),
      _0x3ab1c0 = _0x277b13 && _0x277b13["result"];
    if (_0x277b13 && _0x277b13["status"] && _0x3ab1c0 && _0x3ab1c0["mp3"]) return {
      'downloadUrl': _0x3ab1c0["mp3"],
      'title': _0x3ab1c0["title"] || undefined,
      'duration': _0x3ab1c0["duration"] || undefined
    };
    throw new Error(_0x33da89["YwMkI"]);
  }
}, {
  'name': "princetech",
  async 'getInfo'(_0x1831e8, _0x11be3a) {
    const _0x40737c = {
        'BCNze': function (_0x737f0b, _0x388ea8) {
          return _0x737f0b(_0x388ea8);
        },
        'UvGih': "no-audio"
      },
      _0x7a7a12 = "https://api.princetechn.com/api/download/ytmp3?apikey=prince&url=" + _0x40737c["BCNze"](encodeURIComponent, _0x1831e8),
      _0x43b0ad = {
        'timeout': API_TIMEOUT,
        'headers': HEADERS
      };
    if (_0x11be3a) _0x43b0ad["signal"] = _0x11be3a;
    const {
        data: _0x2e5aac
      } = await axios["get"](_0x7a7a12, _0x43b0ad),
      _0x2b8e27 = _0x2e5aac && _0x2e5aac["result"];
    if (_0x2e5aac && _0x2e5aac["success"] && _0x2b8e27 && _0x2b8e27["downloadUrl"]) return {
      'downloadUrl': _0x2b8e27["downloadUrl"],
      'title': _0x2b8e27["title"] || undefined,
      'duration': _0x2b8e27["duration"] || undefined
    };
    throw new Error(_0x40737c["UvGih"]);
  }
}, {
  'name': "wolvarex",
  async 'getInfo'(_0x5bae89, _0x1692e3) {
    const _0x180f74 = {
        'ooRxG': function (_0x33757c, _0x1eaf56) {
          return _0x33757c(_0x1eaf56);
        },
        'biuch': "no-audio"
      },
      _0xcca8f1 = "https://apix.wolvarex.com/api/music/ytmp3-download?url=" + _0x180f74["ooRxG"](encodeURIComponent, _0x5bae89) + "&provider=ytmp3&key=wxa_f_2a17b79830",
      _0x519142 = {
        'timeout': API_TIMEOUT,
        'headers': HEADERS
      };
    if (_0x1692e3) _0x519142["signal"] = _0x1692e3;
    const {
        data: _0x1c824b
      } = await axios["get"](_0xcca8f1, _0x519142),
      _0x18f7bb = _0x1c824b && (_0x1c824b["directURL"] || _0x1c824b["downloadURL"]);
    if (_0x1c824b && _0x1c824b["success"] && _0x18f7bb) return {
      'downloadUrl': _0x18f7bb,
      'title': _0x1c824b["title"] || undefined
    };
    throw new Error(_0x180f74["biuch"]);
  }
}, {
  'name': "eliteprotech",
  async 'getInfo'(_0x45307f, _0x2aa43e) {
    const _0x2a4ae2 = {
        'zjOFb': function (_0x108420, _0x452b38) {
          return _0x108420(_0x452b38);
        },
        'aMMvX': function (_0x5bbbc6, _0x8934b9) {
          return _0x5bbbc6 === _0x8934b9;
        },
        'fjGDR': "no-audio"
      },
      _0x3fd76a = "https://eliteprotech-apis.zone.id/download/ytmp3?url=" + _0x2a4ae2["zjOFb"](encodeURIComponent, _0x45307f),
      _0x375278 = {
        'timeout': API_TIMEOUT,
        'headers': HEADERS
      };
    if (_0x2aa43e) _0x375278["signal"] = _0x2aa43e;
    const {
        data: _0x3d5fcd
      } = await axios["get"](_0x3fd76a, _0x375278),
      _0x5e92ff = _0x3d5fcd && _0x3d5fcd["download"];
    if (_0x3d5fcd && _0x2a4ae2["aMMvX"](_0x3d5fcd["status"], !![]) && _0x5e92ff && _0x5e92ff["downloadUrl"]) return {
      'downloadUrl': _0x5e92ff["downloadUrl"],
      'title': _0x5e92ff["title"] || undefined,
      'duration': _0x5e92ff["duration"] || undefined
    };
    throw new Error(_0x2a4ae2["fjGDR"]);
  }
}];
async function downloadBuffer(_0x35c678) {
  const _0x12b30f = {
      'cheoS': "arraybuffer",
      'ooiYi': function (_0x37423f, _0x5b2eca) {
        return _0x37423f * _0x5b2eca;
      },
      'FFiKm': function (_0x3c8f83, _0x5b93a8) {
        return _0x3c8f83(_0x5b93a8);
      },
      'fhPoU': "content-type",
      'DNpSS': "text/html",
      'QQRmM': "application/json",
      'bhuYK': function (_0x335fdc, _0x44447f) {
        return _0x335fdc < _0x44447f;
      },
      'PhSuo': function (_0xd027e2, _0x137c5b) {
        return _0xd027e2(_0x137c5b);
      }
    },
    _0x3ce3b6 = await axios["get"](_0x35c678, {
      'responseType': _0x12b30f["cheoS"],
      'timeout': DOWNLOAD_TIMEOUT,
      'maxContentLength': _0x12b30f["ooiYi"](_0x12b30f["ooiYi"](100, 1024), 1024),
      'maxRedirects': 0xa,
      'headers': HEADERS,
      'validateStatus': _0x392ce2 => _0x392ce2 >= 200 && _0x392ce2 < 400
    }),
    _0x47f1fb = _0x12b30f["FFiKm"](String, _0x3ce3b6["headers"][_0x12b30f["fhPoU"]] || '')["toLowerCase"](),
    _0x6db950 = Buffer["from"](_0x3ce3b6["data"]);
  if (_0x47f1fb["includes"](_0x12b30f["DNpSS"]) || _0x47f1fb["includes"](_0x12b30f["QQRmM"])) throw new Error("Provider returned " + _0x47f1fb);
  if (_0x12b30f["bhuYK"](_0x6db950["length"], 10000)) throw new Error("Buffer too small (" + _0x6db950["length"] + " bytes)");
  if (!_0x12b30f["PhSuo"](looksLikeAudio, _0x6db950)) throw new Error("Not a valid audio file (" + _0x6db950["length"] + " bytes)");
  return _0x6db950;
}
async function searchVideo(_0x2ff05c) {
  const _0x8a20eb = {
    'bXVWR': function (_0x4183c5, _0x123049) {
      return _0x4183c5(_0x123049);
    },
    'cBdoi': "VANGUARD-MD/1.0",
    'IOdMm': function (_0x3fe4af, _0x1ead68) {
      return _0x3fe4af === _0x1ead68;
    },
    'dHOZN': "audio",
    'Jbhdh': "[searchVideo] Nexray API failed, trying yt-search fallback:",
    'mSQpp': function (_0x4fe9f0, _0x12399e) {
      return _0x4fe9f0(_0x12399e);
    },
    'sluUk': "NO_RESULTS",
    'EsERa': "SEARCH_TIMEOUT"
  };
  try {
    const _0x5753bd = await Promise["race"]([axios["get"]("https://api.nexray.eu.cc/search/youtube?q=" + _0x8a20eb["bXVWR"](encodeURIComponent, _0x2ff05c), {
        'timeout': SEARCH_TIMEOUT,
        'headers': {
          'User-Agent': _0x8a20eb["cBdoi"]
        }
      }), new Promise((_0x3539ad, _0x2e93bf) => setTimeout(() => _0x2e93bf(new Error("SEARCH_TIMEOUT")), SEARCH_TIMEOUT))]),
      _0x561462 = _0x5753bd["data"],
      _0x11c0fa = _0x561462?.["result"];
    if (_0x8a20eb["IOdMm"](_0x561462?.["status"], !![]) && Array["isArray"](_0x11c0fa) && _0x11c0fa["length"]) {
      const _0x30ae9b = _0x11c0fa[0];
      if (_0x30ae9b?.["url"] || _0x30ae9b?.['id']) return {
        'videoUrl': _0x30ae9b["url"] || "https://www.youtube.com/watch?v=" + _0x30ae9b['id'],
        'title': _0x30ae9b["title"] || _0x8a20eb["dHOZN"],
        'duration': _0x30ae9b["duration"] || undefined,
        'author': _0x30ae9b["channel"] || undefined
      };
    }
  } catch (_0x562f3a) {
    console["warn"](_0x8a20eb["Jbhdh"], _0x562f3a["message"]);
  }
  if (yts) try {
    const _0x11edc8 = await Promise["race"]([_0x8a20eb["mSQpp"](yts, _0x2ff05c), new Promise((_0x5a71db, _0x3066f3) => setTimeout(() => _0x3066f3(new Error("SEARCH_TIMEOUT")), SEARCH_TIMEOUT))]);
    if (!_0x11edc8 || !_0x11edc8["videos"] || !_0x11edc8["videos"]["length"]) throw new Error(_0x8a20eb["sluUk"]);
    const _0x41729d = _0x11edc8["videos"][0];
    if (!_0x41729d || !_0x41729d["url"]) throw new Error(_0x8a20eb["sluUk"]);
    return {
      'videoUrl': _0x41729d["url"],
      'title': _0x41729d["title"] || _0x8a20eb["dHOZN"],
      'duration': _0x41729d["timestamp"] || undefined,
      'author': _0x41729d["author"] && _0x41729d["author"]["name"] || undefined
    };
  } catch (_0x5b33ad) {
    if (_0x8a20eb["IOdMm"](_0x5b33ad["message"], _0x8a20eb["EsERa"])) throw _0x5b33ad;
    throw new Error(_0x8a20eb["sluUk"]);
  }
  throw new Error(_0x8a20eb["sluUk"]);
}
const sanitizeFileName = _0x2404f0 => String(_0x2404f0 || "media")["replace"](/[\\/:*?"<>|]/g, '')["replace"](/\s+/g, '\x20')["trim"]() || "media";
function formatDuration(_0x12008a) {
  const _0x2b5d2c = {
    'rbkNq': function (_0x57d0d6, _0x3308d4) {
      return _0x57d0d6 !== _0x3308d4;
    },
    'GKGtG': function (_0x260d93, _0x486dad) {
      return _0x260d93 === _0x486dad;
    },
    'KHYGV': "string",
    'qkMls': function (_0x15296e, _0x47ea69) {
      return _0x15296e * _0x47ea69;
    },
    'Dxkqw': function (_0x1b1332, _0x988086) {
      return _0x1b1332(_0x988086);
    },
    'LCXMS': function (_0x1c5417, _0x26969d) {
      return _0x1c5417 / _0x26969d;
    },
    'tLykU': function (_0x439e9c, _0x3bfa7a) {
      return _0x439e9c(_0x3bfa7a);
    },
    'KFrcd': function (_0x57c7db, _0x2a7401) {
      return _0x57c7db % _0x2a7401;
    },
    'gOxgP': function (_0x444eb2, _0xef76c4) {
      return _0x444eb2(_0xef76c4);
    },
    'EHpSP': function (_0xbfd707, _0x3fe885) {
      return _0xbfd707 <= _0x3fe885;
    },
    'voplC': function (_0x29e960, _0x3fed77) {
      return _0x29e960 / _0x3fed77;
    }
  };
  if (!_0x12008a && _0x2b5d2c["rbkNq"](_0x12008a, 0)) return undefined;
  if (_0x2b5d2c["GKGtG"](typeof _0x12008a, _0x2b5d2c["KHYGV"])) {
    const _0x3d0bea = _0x12008a["match"](/^([\d.]+)\s*min/i);
    if (_0x3d0bea) {
      const _0x452aef = Math["round"](_0x2b5d2c["qkMls"](_0x2b5d2c["Dxkqw"](parseFloat, _0x3d0bea[1]), 60));
      return Math["floor"](_0x2b5d2c["LCXMS"](_0x452aef, 60)) + ':' + _0x2b5d2c["tLykU"](String, _0x2b5d2c["KFrcd"](_0x452aef, 60))["padStart"](2, '0');
    }
    if (_0x12008a["includes"](':')) return _0x12008a;
  }
  const _0x37963f = _0x2b5d2c["gOxgP"](Number, _0x12008a);
  if (!Number["isFinite"](_0x37963f) || _0x2b5d2c["EHpSP"](_0x37963f, 0)) return undefined;
  return Math["floor"](_0x2b5d2c["voplC"](_0x37963f, 60)) + ':' + _0x2b5d2c["tLykU"](String, Math["floor"](_0x2b5d2c["KFrcd"](_0x37963f, 60)))["padStart"](2, '0');
}
function raceFirstSuccess(_0xf18735) {
  const _0x23c222 = {
    'lTvuB': function (_0xba2b6c, _0x3d3944) {
      return _0xba2b6c === _0x3d3944;
    },
    'gGIMT': function (_0x1a8467, _0x574e5c) {
      return _0x1a8467(_0x574e5c);
    },
    'CdMst': "ALL_FAILED"
  };
  return new Promise((_0x21ac96, _0x41438a) => {
    const _0x42ac83 = {
      'qloQT': function (_0x4b46e1, _0x53394d) {
        return _0x23c222["gGIMT"](_0x4b46e1, _0x53394d);
      }
    };
    let _0x2379d5 = ![],
      _0xd24127 = 0;
    _0xf18735["forEach"](_0x5a11bb => {
      const _0x180bfe = {
        'GdwlO': function (_0x298850, _0x167840) {
          return _0x23c222["lTvuB"](_0x298850, _0x167840);
        },
        'ohJyL': function (_0x3614f5, _0x3ec329) {
          return _0x23c222["gGIMT"](_0x3614f5, _0x3ec329);
        },
        'ClUVJ': _0x23c222["CdMst"]
      };
      Promise["resolve"](_0x5a11bb)["then"](_0x51fa91 => {
        if (_0x2379d5) return;
        _0x2379d5 = !![], _0x42ac83["qloQT"](_0x21ac96, _0x51fa91);
      })["catch"](() => {
        _0xd24127++;
        if (!_0x2379d5 && _0x180bfe["GdwlO"](_0xd24127, _0xf18735["length"])) _0x180bfe["ohJyL"](_0x41438a, new Error(_0x180bfe["ClUVJ"]));
      });
    });
  });
}
async function sendAudio(_0x59f1fd, _0x1ab7b1, _0x22f276, _0x42e8f0, _0x5874f9, _0x56a4d2, _0x265af4) {
  const _0x1e0def = {
      'bXgUM': "audio",
      'LDrcg': function (_0x36020b, _0x52e8a5) {
        return _0x36020b + _0x52e8a5;
      },
      'vKhrA': function (_0x55b034, _0x1d9105) {
        return _0x55b034(_0x1d9105);
      },
      'ymrUa': ".mp3",
      'QWKdw': function (_0x4f7d98, _0x1f2c9b) {
        return _0x4f7d98 === _0x1f2c9b;
      },
      'IypcB': "document",
      'yiYuD': "audio/mpeg"
    },
    _0x22a672 = _0x5874f9["title"] || _0x1e0def["bXgUM"],
    _0x323bde = _0x1e0def["LDrcg"](_0x1e0def["vKhrA"](sanitizeFileName, _0x22a672), _0x1e0def["ymrUa"]);
  let _0x45425f = "\uD83C\uDFB5 *" + _0x22a672 + '*';
  const _0x1cc818 = _0x1e0def["vKhrA"](formatDuration, _0x5874f9["duration"]);
  if (_0x1cc818) _0x45425f += "\n\u23F1\uFE0F *Duration:* " + _0x1cc818;
  _0x45425f += "\n\n> _Powered by " + _0x56a4d2 + '_', _0x1e0def["QWKdw"](_0x265af4, _0x1e0def["IypcB"]) ? await _0x59f1fd["sendMessage"](_0x1ab7b1, {
    'document': _0x42e8f0,
    'mimetype': _0x1e0def["yiYuD"],
    'fileName': _0x323bde,
    'caption': _0x45425f
  }, {
    'quoted': _0x22f276
  }) : await _0x59f1fd["sendMessage"](_0x1ab7b1, {
    'audio': _0x42e8f0,
    'mimetype': _0x1e0def["yiYuD"],
    'ptt': ![],
    'fileName': _0x323bde,
    'caption': _0x45425f
  }, {
    'quoted': _0x22f276
  });
}
async function processSingleSong(_0x56316c, _0x50e255, _0x3c5ced, _0x2bf4cb, _0x2dc739, _0x4f7a80, _0x416e9c) {
  const _0x3e5ce0 = {
    'ZjxaL': function (_0x56e479, _0x4b623c) {
      return _0x56e479 !== _0x4b623c;
    },
    'swvzG': "audio",
    'XyZYU': function (_0x20a229, _0x134575) {
      return _0x20a229(_0x134575);
    },
    'tBeoX': function (_0x5b84d0, _0x58080f, _0x541194) {
      return _0x5b84d0(_0x58080f, _0x541194);
    },
    'sCaRZ': "mp3",
    'BUNGD': function (_0x17418f, _0x497c4f) {
      return _0x17418f < _0x497c4f;
    },
    'kuNYB': "Converted audio too small",
    'CZASm': function (_0x5bcec1, _0x5ea59c, _0x77bd6d, _0x27d435, _0x5a5b2f, _0x87b3ef, _0x16447e, _0x5ce967) {
      return _0x5bcec1(_0x5ea59c, _0x77bd6d, _0x27d435, _0x5a5b2f, _0x87b3ef, _0x16447e, _0x5ce967);
    }
  };
  let _0x320d7b, _0x429421, _0x3befa8, _0x2acd4e;
  const _0x317637 = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i["test"](_0x2bf4cb);
  if (_0x317637) {
    _0x320d7b = _0x2bf4cb, _0x429421 = _0x3e5ce0["swvzG"];
    if (_0x416e9c) await _0x3e5ce0["XyZYU"](_0x416e9c, '⌛')["catch"](() => {});
  } else {
    const _0x3daef9 = await _0x3e5ce0["XyZYU"](searchVideo, _0x2bf4cb);
    _0x320d7b = _0x3daef9["videoUrl"], _0x429421 = _0x3daef9["title"], _0x3befa8 = _0x3daef9["duration"], _0x2acd4e = _0x3daef9["author"];
    if (_0x416e9c) await _0x3e5ce0["XyZYU"](_0x416e9c, '⌛')["catch"](() => {});
  }
  let _0x353c3d = null;
  const _0x45b630 = PROVIDERS[0];
  try {
    const _0x5b0e91 = await _0x45b630["getInfo"](_0x320d7b);
    _0x353c3d = {
      'info': _0x5b0e91,
      'provider': _0x45b630["name"]
    };
  } catch (_0x5e34a8) {}
  if (!_0x353c3d) {
    const _0x3aa6f1 = PROVIDERS["map"](() => new AbortController()),
      _0x5b8f78 = PROVIDERS["map"]((_0x3d2be4, _0x1bd980) => _0x3d2be4["getInfo"](_0x320d7b, _0x3aa6f1[_0x1bd980]["signal"])["then"](_0x2fc558 => ({
        'info': _0x2fc558,
        'provider': _0x3d2be4["name"],
        'index': _0x1bd980
      })));
    _0x353c3d = await _0x3e5ce0["XyZYU"](raceFirstSuccess, _0x5b8f78), _0x3aa6f1["forEach"]((_0x4837d4, _0x31e1ab) => {
      if (_0x3e5ce0["ZjxaL"](_0x31e1ab, _0x353c3d["index"])) _0x4837d4["abort"]();
    });
  }
  if (_0x353c3d["info"]["title"]) _0x429421 = _0x353c3d["info"]["title"];
  if (_0x353c3d["info"]["duration"]) _0x3befa8 = _0x353c3d["info"]["duration"];
  const _0x2b6c5e = await _0x3e5ce0["XyZYU"](downloadBuffer, _0x353c3d["info"]["downloadUrl"]),
    _0x3472b0 = await _0x3e5ce0["tBeoX"](toAudio, _0x2b6c5e, _0x3e5ce0["sCaRZ"]);
  if (!_0x3472b0 || _0x3e5ce0["BUNGD"](_0x3472b0["length"], 5000)) throw new Error(_0x3e5ce0["kuNYB"]);
  await _0x3e5ce0["CZASm"](sendAudio, _0x56316c, _0x50e255, _0x3c5ced, _0x3472b0, {
    'title': _0x429421,
    'duration': _0x3befa8
  }, _0x4f7a80, _0x2dc739), console["log"]("[pool] \u2705 " + _0x2bf4cb + " via " + _0x353c3d["provider"]);
}
async function processMultiSong(_0x5e8bd5, _0x22dea4, _0x11bc48, _0x182d1b, _0x15540f, _0x2507e3) {
  const _0x530aac = {
      'yIHZR': function (_0x5893b9) {
        return _0x5893b9();
      },
      'tTEnn': function (_0xf61918, _0x1d82f4) {
        return _0xf61918(_0x1d82f4);
      },
      'shwBb': function (_0x37e91f, _0xec60b6, _0x552ea7) {
        return _0x37e91f(_0xec60b6, _0x552ea7);
      },
      'msUXh': function (_0xe0c4ec) {
        return _0xe0c4ec();
      },
      'pJiMe': function (_0x52e5bb, _0x4ae0da) {
        return _0x52e5bb === _0x4ae0da;
      },
      'bFeaJ': function (_0x45fc3b, _0x410cdc) {
        return _0x45fc3b === _0x410cdc;
      },
      'DpPOu': function (_0x4a2e25, _0x2face8) {
        return _0x4a2e25 === _0x2face8;
      },
      'dyIfq': function (_0x4b5cee, _0x3e4d72, _0x2e9b8c, _0x3cfae, _0x503a2a, _0x57b707, _0x2e34b6) {
        return _0x4b5cee(_0x3e4d72, _0x2e9b8c, _0x3cfae, _0x503a2a, _0x57b707, _0x2e34b6);
      },
      'ckyrH': function (_0x3a8620, _0x6b342c) {
        return _0x3a8620 === _0x6b342c;
      },
      'EOLOb': "mp3",
      'VcOEx': function (_0x3d388a, _0x58e7fb) {
        return _0x3d388a < _0x58e7fb;
      },
      'jUpIz': "Converted audio too small",
      'Vppmf': function (_0x57ad7e, _0x307543, _0x5241e5, _0x518b69, _0x2585c, _0x47906c, _0x124552, _0x32c908) {
        return _0x57ad7e(_0x307543, _0x5241e5, _0x518b69, _0x2585c, _0x47906c, _0x124552, _0x32c908);
      },
      'MNHMJ': function (_0x29a784, _0x2ac3d6) {
        return _0x29a784 - _0x2ac3d6;
      },
      'adBOV': function (_0x2cc819, _0x420257) {
        return _0x2cc819 > _0x420257;
      }
    },
    _0x12490a = {
      'success': 0x0,
      'failed': 0x0,
      'total': _0x182d1b["length"]
    },
    _0x49ad86 = _0x182d1b["map"](_0xa3eb70 => ({
      'song': _0xa3eb70,
      'tried': new Set()
    }));
  let _0x3ba6c5 = 0;
  const _0x31b0d9 = new Set();
  function _0x52dc71() {
    for (const _0x268b40 of _0x31b0d9) _0x530aac["yIHZR"](_0x268b40);
    _0x31b0d9["clear"]();
  }
  function _0xf523dd(_0x4bbb91 = POLL_INTERVAL) {
    const _0x5f3e73 = {
      'HeJsN': function (_0x11bc16) {
        return _0x530aac["msUXh"](_0x11bc16);
      }
    };
    return new Promise(_0x146c46 => {
      const _0x3a7601 = {
          'JVtMW': function (_0x17b0fa, _0x539828) {
            return _0x530aac["tTEnn"](_0x17b0fa, _0x539828);
          },
          'xkWHr': function (_0x152f52) {
            return _0x530aac["yIHZR"](_0x152f52);
          }
        },
        _0x51d4de = _0x530aac["shwBb"](setTimeout, () => {
          _0x31b0d9["delete"](_0x146c46), _0x5f3e73["HeJsN"](_0x146c46);
        }, _0x4bbb91);
      _0x31b0d9["add"](() => {
        _0x3a7601["JVtMW"](clearTimeout, _0x51d4de), _0x3a7601["xkWHr"](_0x146c46);
      });
    });
  }
  async function _0x54a46a(_0x308867) {
    while (!![]) {
      if (_0x530aac["pJiMe"](_0x49ad86["length"], 0) && _0x530aac["pJiMe"](_0x3ba6c5, 0)) return;
      if (_0x530aac["bFeaJ"](_0x49ad86["length"], 1) && _0x530aac["DpPOu"](_0x3ba6c5, 0)) {
        const _0x4a66c1 = _0x49ad86["shift"]();
        _0x3ba6c5++;
        try {
          await _0x530aac["dyIfq"](processSingleSong, _0x5e8bd5, _0x22dea4, _0x11bc48, _0x4a66c1["song"], _0x15540f, _0x2507e3), _0x12490a["success"]++;
        } catch (_0x3edf17) {
          console["error"]("[pool] \u274C last song \"" + _0x4a66c1["song"] + '\x22:', _0x3edf17["message"]), _0x12490a["failed"]++;
        }
        _0x3ba6c5--, _0x530aac["msUXh"](_0x52dc71);
        continue;
      }
      const _0x26acc1 = _0x49ad86["findIndex"](_0x1c7bd4 => !_0x1c7bd4["tried"]["has"](_0x308867["name"]));
      if (_0x530aac["ckyrH"](_0x26acc1, -1)) {
        await _0x530aac["yIHZR"](_0xf523dd);
        continue;
      }
      const _0xb2625a = _0x49ad86["splice"](_0x26acc1, 1)[0];
      _0x3ba6c5++;
      let _0x27420b = ![];
      try {
        let _0x4a21bc;
        const _0x5bf6a6 = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i["test"](_0xb2625a["song"]);
        if (_0x5bf6a6) _0x4a21bc = _0xb2625a["song"];else {
          const _0x50769d = await _0x530aac["tTEnn"](searchVideo, _0xb2625a["song"]);
          _0x4a21bc = _0x50769d["videoUrl"], _0xb2625a["_searchTitle"] = _0x50769d["title"], _0xb2625a["_searchDuration"] = _0x50769d["duration"];
        }
        const _0x2bf078 = new AbortController(),
          _0x258526 = await _0x308867["getInfo"](_0x4a21bc, _0x2bf078["signal"]),
          _0x44c750 = await _0x530aac["tTEnn"](downloadBuffer, _0x258526["downloadUrl"]),
          _0x18f0d6 = await _0x530aac["shwBb"](toAudio, _0x44c750, _0x530aac["EOLOb"]);
        if (!_0x18f0d6 || _0x530aac["VcOEx"](_0x18f0d6["length"], 5000)) throw new Error(_0x530aac["jUpIz"]);
        await _0x530aac["Vppmf"](sendAudio, _0x5e8bd5, _0x22dea4, _0x11bc48, _0x18f0d6, {
          'title': _0x258526["title"] || _0xb2625a["_searchTitle"] || _0xb2625a["song"],
          'duration': _0x258526["duration"] || _0xb2625a["_searchDuration"] || undefined
        }, _0x2507e3, _0x15540f), _0x12490a["success"]++, _0x27420b = !![], console["log"]("[pool] \u2705 \"" + _0xb2625a["song"] + "\" via " + _0x308867["name"] + '\x20(' + _0x12490a["success"] + '/' + _0x12490a["total"] + ')');
      } catch (_0x15de63) {
        _0xb2625a["tried"]["add"](_0x308867["name"]);
        const _0x43c761 = _0x530aac["MNHMJ"](PROVIDERS["length"], _0xb2625a["tried"]["size"]);
        _0x530aac["adBOV"](_0x43c761, 0) ? (_0x49ad86["push"](_0xb2625a), console["log"]("[pool] \u27F3 \"" + _0xb2625a["song"] + "\" requeued after " + _0x308867["name"] + " failed (" + _0xb2625a["tried"]["size"] + '/' + PROVIDERS["length"] + " tried) \u2014 " + _0x15de63["message"])) : (_0x12490a["failed"]++, console["log"]("[pool] \u26D4 \"" + _0xb2625a["song"] + "\" failed all providers"));
      } finally {
        _0x3ba6c5--, _0x530aac["yIHZR"](_0x52dc71);
      }
      if (_0x27420b) await _0x530aac["tTEnn"](sleep, SUCCESS_COOLDOWN);
    }
  }
  return await Promise["all"](PROVIDERS["map"](_0x33ebde => _0x54a46a(_0x33ebde))), _0x12490a;
}
module["exports"] = async (_0x438134, _0x30edf = "audio") => {
  const _0x4348fc = {
      'DOquu': function (_0x45aaa1, _0x25de72) {
        return _0x45aaa1 === _0x25de72;
      },
      'XRbYL': "none",
      'KQClx': function (_0x109f62, _0x540882) {
        return _0x109f62 === _0x540882;
      },
      'JPBKa': function (_0x39ec22, _0xa2bed6) {
        return _0x39ec22 + _0xa2bed6;
      },
      'AsmuO': "play",
      'qiQZE': function (_0x268f60, _0x505597) {
        return _0x268f60(_0x505597);
      },
      'lwUjC': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'sgCfa': function (_0x8ddc44, _0x3c729b) {
        return _0x8ddc44(_0x3c729b);
      },
      'iiKMd': "\uD83C\uDFB5 No valid song names found.",
      'sSqdo': function (_0x1a5828, _0x4d33fa) {
        return _0x1a5828 === _0x4d33fa;
      },
      'lAkdO': function (_0x52e5ce, _0x40a2a2, _0x339444, _0x37ebea, _0x4009a5, _0x37ee31, _0x2d0559, _0x4e9689) {
        return _0x52e5ce(_0x40a2a2, _0x339444, _0x37ebea, _0x4009a5, _0x37ee31, _0x2d0559, _0x4e9689);
      },
      'TNkpx': function (_0x174257, _0x40aa40) {
        return _0x174257(_0x40aa40);
      },
      'khilp': function (_0x41d377, _0x5e7f64, _0xa5bd66) {
        return _0x41d377(_0x5e7f64, _0xa5bd66);
      },
      'ycwzL': "4|0|2|1|3",
      'nGHzJ': function (_0x67dcae, _0x47d139) {
        return _0x67dcae(_0x47d139);
      },
      'nDlDr': function (_0x30df33, _0x5904b) {
        return _0x30df33 === _0x5904b;
      },
      'wmVOX': "SEARCH_TIMEOUT",
      'gHbPb': "\uD83D\uDD0D Search is slow right now. Please try again in a moment.",
      'SfHxp': function (_0x16ecbe, _0x207c98) {
        return _0x16ecbe === _0x207c98;
      },
      'gbHtf': "NO_RESULTS",
      'lFzaP': function (_0x290dd8, _0x1b9c84) {
        return _0x290dd8(_0x1b9c84);
      },
      'YLaGM': "\uD83C\uDFB5 Failed to download. Please try again later.",
      'KvMHO': "[audioDownloader]",
      'yOfQb': function (_0x546718, _0x40f781) {
        return _0x546718 > _0x40f781;
      },
      'RNKDN': function (_0x151cfb, _0x2a9e2b) {
        return _0x151cfb(_0x2a9e2b);
      },
      'JRyAb': "> \uD83D\uDDFF Farming First 10 bruhh ..",
      'vZSnI': function (_0x31dea7, _0x4ed07f, _0x107c56, _0x5cb7e1, _0x1bf1da, _0xbb5809, _0x45553f) {
        return _0x31dea7(_0x4ed07f, _0x107c56, _0x5cb7e1, _0x1bf1da, _0xbb5809, _0x45553f);
      },
      'mNFyk': function (_0x3636e0, _0x3ce325) {
        return _0x3636e0(_0x3ce325);
      },
      'sGuxP': function (_0x840850, _0x654742, _0x2657b6) {
        return _0x840850(_0x654742, _0x2657b6);
      }
    },
    {
      sock: _0x3e0626,
      msg: _0xfe1f41,
      jid: _0x1f4cf2,
      args: _0x2fc330,
      reply: _0x43a4a4,
      react: _0xed4692
    } = _0x438134,
    _0x31af96 = _0x438134["prefix"] || '.',
    _0x3cb5e8 = _0x4348fc["DOquu"](_0x31af96, _0x4348fc["XRbYL"]) || _0x4348fc["KQClx"](_0x31af96, '') ? '' : _0x31af96,
    _0x3b6dca = _0x4348fc["JPBKa"](_0x3cb5e8, _0x438134["command"] || _0x4348fc["AsmuO"]);
  let _0x537e52 = '';
  _0xfe1f41?.["message"] && (_0x537e52 = _0xfe1f41["message"]["conversation"] || _0xfe1f41["message"]["extendedTextMessage"]?.["text"] || '');
  if (_0x537e52) {
    const _0x10d1af = new RegExp("^.*?" + _0x438134["command"] + "\\s*", 'i');
    _0x537e52 = _0x537e52["replace"](_0x10d1af, '')["trim"]();
  }
  if (!_0x537e52) _0x537e52 = _0x2fc330["join"]('\x0a');
  if (!_0x537e52) return _0x4348fc["qiQZE"](_0x43a4a4, "\uD83C\uDFB5 Usage: `" + _0x3b6dca + " <song name or YouTube link>");
  const _0x576b59 = config["botName"] || defaults["botName"] || _0x4348fc["lwUjC"],
    _0x5c5d81 = _0x537e52["split"]('\x0a')["map"](_0x20a8e0 => _0x20a8e0["trim"]())["filter"](_0x4b1ba0 => _0x4b1ba0["length"] > 0);
  if (_0x4348fc["KQClx"](_0x5c5d81["length"], 0)) return _0x4348fc["sgCfa"](_0x43a4a4, _0x4348fc["iiKMd"]);
  if (_0x4348fc["sSqdo"](_0x5c5d81["length"], 1)) {
    try {
      await _0x4348fc["qiQZE"](_0xed4692, '🔍'), await _0x4348fc["lAkdO"](processSingleSong, _0x3e0626, _0x1f4cf2, _0xfe1f41, _0x5c5d81[0], _0x30edf, _0x576b59, _0xed4692), await _0x4348fc["TNkpx"](_0xed4692, '✅'), _0x4348fc["khilp"](setTimeout, () => {
        _0x3e0626["sendMessage"](_0x1f4cf2, {
          'react': {
            'text': '',
            'key': _0xfe1f41["key"]
          }
        })["catch"](() => {});
      }, 3000);
    } catch (_0x4394be) {
      const _0x4bbd7f = _0x4348fc["ycwzL"]["split"]('|');
      let _0x45c0a4 = 0;
      while (!![]) {
        switch (_0x4bbd7f[_0x45c0a4++]) {
          case '0':
            await _0x4348fc["nGHzJ"](_0xed4692, '❌');
            continue;
          case '1':
            if (_0x4348fc["nDlDr"](_0x4394be["message"], _0x4348fc["wmVOX"])) return _0x4348fc["TNkpx"](_0x43a4a4, _0x4348fc["gHbPb"]);
            continue;
          case '2':
            if (_0x4348fc["SfHxp"](_0x4394be["message"], _0x4348fc["gbHtf"])) return _0x4348fc["lFzaP"](_0x43a4a4, "\uD83D\uDD0D *Song not found*\n\nNo YouTube results for: *" + _0x5c5d81[0] + '*');
            continue;
          case '3':
            return _0x4348fc["nGHzJ"](_0x43a4a4, _0x4348fc["YLaGM"]);
          case '4':
            console["error"](_0x4348fc["KvMHO"], _0x4394be["message"]);
            continue;
        }
        break;
      }
    }
    return;
  }
  let _0x505aa9 = _0x5c5d81;
  _0x4348fc["yOfQb"](_0x5c5d81["length"], 10) ? (await _0x4348fc["RNKDN"](_0x43a4a4, _0x4348fc["JRyAb"]), _0x505aa9 = _0x5c5d81["slice"](0, 10)) : await _0x4348fc["nGHzJ"](_0x43a4a4, '>\x20' + _0x5c5d81["length"] + "\uD83D\uDDFF? , Alright Wait ...");
  await _0x4348fc["qiQZE"](_0xed4692, '⏳');
  const _0x43068f = await _0x4348fc["vZSnI"](processMultiSong, _0x3e0626, _0x1f4cf2, _0xfe1f41, _0x505aa9, _0x30edf, _0x576b59);
  return await _0x4348fc["mNFyk"](_0xed4692, '✅'), _0x4348fc["sGuxP"](setTimeout, () => {
    _0x3e0626["sendMessage"](_0x1f4cf2, {
      'react': {
        'text': '',
        'key': _0xfe1f41["key"]
      }
    })["catch"](() => {});
  }, 3000), _0x4348fc["qiQZE"](_0x43a4a4, "\u2705Success: " + _0x43068f["success"] + "\n\u2716\uFE0FFailed : " + _0x43068f["failed"]);
};
