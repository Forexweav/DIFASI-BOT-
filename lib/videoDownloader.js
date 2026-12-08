'use strict';

const axios = require("axios"),
  API_TIMEOUT = 30000,
  DL_TIMEOUT = 60000,
  MAX_SIZE = 83886080,
  HEADERS = {
    'User-Agent': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    'Accept': "application/json, text/plain, */*"
  },
  PROVIDERS = [{
    'name': "wolvarex",
    async 'getInfo'(_0x49f1ef, _0x4ccb31) {
      const _0x31a27d = {
          'PZwsK': function (_0x154b92, _0x563649) {
            return _0x154b92(_0x563649);
          },
          'voMio': "Video",
          'eBqpr': "wolvarex failed"
        },
        _0x5cefa5 = "https://apix.wolvarex.com/download/mp4?url=" + _0x31a27d["PZwsK"](encodeURIComponent, _0x49f1ef) + "&provider=savetube&key=wxa_f_2a17b79830",
        {
          data: _0x1afccc
        } = await axios["get"](_0x5cefa5, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x4ccb31
        });
      if (_0x1afccc && _0x1afccc["success"] && _0x1afccc["downloadUrl"]) return {
        'download': _0x1afccc["downloadUrl"],
        'title': _0x1afccc["title"] || _0x31a27d["voMio"],
        'thumbnail': _0x1afccc["thumbnail"]
      };
      throw new Error(_0x31a27d["eBqpr"]);
    }
  }, {
    'name': "princetechn",
    async 'getInfo'(_0xe6b35a, _0x1aa2ab) {
      const _0x23ff58 = {
          'zQXFb': function (_0x569dff, _0x5bf2b2) {
            return _0x569dff(_0x5bf2b2);
          },
          'UgKpa': "Video",
          'Kdubi': "princetechn failed"
        },
        _0x1ec402 = "https://api.princetechn.com/api/download/ytv?apikey=prince&url=" + _0x23ff58["zQXFb"](encodeURIComponent, _0xe6b35a),
        {
          data: _0x39fcb2
        } = await axios["get"](_0x1ec402, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x1aa2ab
        });
      if (_0x39fcb2 && _0x39fcb2["success"] && _0x39fcb2["result"] && _0x39fcb2["result"]["downloadUrl"]) return {
        'download': _0x39fcb2["result"]["downloadUrl"],
        'title': _0x39fcb2["result"]["title"] || _0x23ff58["UgKpa"],
        'thumbnail': _0x39fcb2["result"]["thumbnail"]
      };
      throw new Error(_0x23ff58["Kdubi"]);
    }
  }, {
    'name': "faa",
    async 'getInfo'(_0x34f807, _0x257fdc) {
      const _0x1e6d56 = {
          'PYigB': function (_0x41e3ee, _0x25f2c8) {
            return _0x41e3ee(_0x25f2c8);
          },
          'UHQhX': "Video",
          'LChEw': "faa failed"
        },
        _0x14b056 = "https://api-faa.my.id/faa/ytmp4?url=" + _0x1e6d56["PYigB"](encodeURIComponent, _0x34f807),
        {
          data: _0x416fe2
        } = await axios["get"](_0x14b056, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x257fdc
        });
      if (_0x416fe2 && _0x416fe2["status"] && _0x416fe2["result"] && _0x416fe2["result"]["download_url"]) return {
        'download': _0x416fe2["result"]["download_url"],
        'title': _0x416fe2["result"]["title"] || _0x1e6d56["UHQhX"]
      };
      throw new Error(_0x1e6d56["LChEw"]);
    }
  }, {
    'name': "nexray_savetube",
    async 'getInfo'(_0x2cdf52, _0x2a8210) {
      const _0x21972b = {
          'EbTeZ': function (_0x3d7350, _0x183455) {
            return _0x3d7350(_0x183455);
          },
          'elIwj': "Video",
          'qrFtd': "nexray_savetube failed"
        },
        _0x30857c = "https://api.nexray.eu.cc/downloader/savetube?url=" + _0x21972b["EbTeZ"](encodeURIComponent, _0x2cdf52) + "&quality=720",
        {
          data: _0x16bfd9
        } = await axios["get"](_0x30857c, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x2a8210
        });
      if (_0x16bfd9 && _0x16bfd9["status"] && _0x16bfd9["result"] && _0x16bfd9["result"]["url"]) return {
        'download': _0x16bfd9["result"]["url"],
        'title': _0x16bfd9["result"]["title"] || _0x21972b["elIwj"],
        'thumbnail': _0x16bfd9["result"]["thumbnail"]
      };
      throw new Error(_0x21972b["qrFtd"]);
    }
  }, {
    'name': "yupra",
    async 'getInfo'(_0xd335, _0xf805ea) {
      const _0x5931b3 = {
          'kNqSm': function (_0x1cab42, _0x5a473e) {
            return _0x1cab42(_0x5a473e);
          },
          'QLhGG': "Video",
          'RQXdm': "yupra failed"
        },
        _0x4b1feb = "https://api.yupra.my.id/api/downloader/ytmp4?url=" + _0x5931b3["kNqSm"](encodeURIComponent, _0xd335),
        {
          data: _0x426826
        } = await axios["get"](_0x4b1feb, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0xf805ea
        });
      if (_0x426826 && _0x426826["success"] && _0x426826["data"] && _0x426826["data"]["download_url"]) return {
        'download': _0x426826["data"]["download_url"],
        'title': _0x426826["data"]["title"] || _0x5931b3["QLhGG"]
      };
      throw new Error(_0x5931b3["RQXdm"]);
    }
  }, {
    'name': "okatsu",
    async 'getInfo'(_0x4948e8, _0x516d22) {
      const _0x40a01f = {
          'MuUOs': function (_0x495961, _0x4ddecf) {
            return _0x495961(_0x4ddecf);
          },
          'mytoL': "Video",
          'TRdCI': "okatsu failed"
        },
        _0x184f85 = "https://okatsu-rolezapiiz.vercel.app/downloader/ytmp4?url=" + _0x40a01f["MuUOs"](encodeURIComponent, _0x4948e8),
        {
          data: _0x29a2df
        } = await axios["get"](_0x184f85, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x516d22
        });
      if (_0x29a2df && _0x29a2df["result"] && _0x29a2df["result"]["mp4"]) return {
        'download': _0x29a2df["result"]["mp4"],
        'title': _0x29a2df["result"]["title"] || _0x40a01f["mytoL"]
      };
      throw new Error(_0x40a01f["TRdCI"]);
    }
  }, {
    'name': "eliteprotech",
    async 'getInfo'(_0x49f922, _0x415b72) {
      const _0x35180a = {
          'ZhfqA': function (_0xcbb1fe, _0x30df19) {
            return _0xcbb1fe(_0x30df19);
          },
          'iFzaC': function (_0x4ed7d2, _0x1f0167) {
            return _0x4ed7d2 === _0x1f0167;
          },
          'IRRqd': "Video",
          'EfDAI': "eliteprotech failed"
        },
        _0x500fbe = "https://eliteprotech-apis.zone.id/download/ytmp4?url=" + _0x35180a["ZhfqA"](encodeURIComponent, _0x49f922),
        {
          data: _0x56ba16
        } = await axios["get"](_0x500fbe, {
          'timeout': API_TIMEOUT,
          'headers': HEADERS,
          'signal': _0x415b72
        });
      if (_0x56ba16 && _0x35180a["iFzaC"](_0x56ba16["status"], !![]) && _0x56ba16["result"] && _0x56ba16["result"]["url"]) return {
        'download': _0x56ba16["result"]["url"],
        'title': _0x56ba16["result"]["title"] || _0x35180a["IRRqd"]
      };
      throw new Error(_0x35180a["EfDAI"]);
    }
  }];
function raceFirstSuccess(_0x2f262e) {
  const _0xe516ca = {
    'wYHIf': function (_0x1192ab, _0xcd2d68) {
      return _0x1192ab(_0xcd2d68);
    },
    'wQOfd': function (_0x429d97, _0x58c2c9) {
      return _0x429d97 === _0x58c2c9;
    },
    'gWRhn': function (_0x4d3925, _0x373b11) {
      return _0x4d3925(_0x373b11);
    },
    'GDEVd': "ALL_FAILED"
  };
  return new Promise((_0xea2212, _0x2de894) => {
    const _0x41f470 = {
      'KiPzb': function (_0x2bf7c3, _0x2b6e24) {
        return _0xe516ca["wYHIf"](_0x2bf7c3, _0x2b6e24);
      },
      'IgZmH': function (_0x159ba7, _0x33f4e9) {
        return _0xe516ca["wQOfd"](_0x159ba7, _0x33f4e9);
      },
      'ZMyfQ': function (_0x4bf689, _0x2e97db) {
        return _0xe516ca["gWRhn"](_0x4bf689, _0x2e97db);
      },
      'wqgAX': _0xe516ca["GDEVd"]
    };
    let _0x4af1bc = ![],
      _0x3327cd = 0;
    _0x2f262e["forEach"](_0x4a7df5 => {
      const _0x58bb73 = {
        'zYCzm': function (_0x3ac544, _0x36dd02) {
          return _0x41f470["KiPzb"](_0x3ac544, _0x36dd02);
        },
        'SbDUr': function (_0x2a3dea, _0x5c5059) {
          return _0x41f470["IgZmH"](_0x2a3dea, _0x5c5059);
        },
        'nySza': function (_0x2a5f45, _0x51163a) {
          return _0x41f470["ZMyfQ"](_0x2a5f45, _0x51163a);
        },
        'HVvxA': _0x41f470["wqgAX"]
      };
      Promise["resolve"](_0x4a7df5)["then"](_0x16a2cf => {
        if (_0x4af1bc) return;
        _0x4af1bc = !![], _0x58bb73["zYCzm"](_0xea2212, _0x16a2cf);
      })["catch"](() => {
        _0x3327cd++, !_0x4af1bc && _0x58bb73["SbDUr"](_0x3327cd, _0x2f262e["length"]) && _0x58bb73["nySza"](_0x2de894, new Error(_0x58bb73["HVvxA"]));
      });
    });
  });
}
async function raceProviders(_0x36c514, _0x97377e = new Set()) {
  const _0x1ab352 = {
      'rCnBR': function (_0x231345, _0xf3b01c) {
        return _0x231345 !== _0xf3b01c;
      },
      'bnUrP': "ALL_FAILED",
      'hRAJO': function (_0x6e0269, _0x50493e) {
        return _0x6e0269(_0x50493e);
      }
    },
    _0x19fcd1 = PROVIDERS["filter"](_0x3c36c3 => !_0x97377e["has"](_0x3c36c3["name"]));
  if (!_0x19fcd1["length"]) throw new Error(_0x1ab352["bnUrP"]);
  const _0xbeb3da = _0x19fcd1["map"](() => new AbortController()),
    _0x39e18a = _0x19fcd1["map"]((_0x521836, _0x3fed31) => _0x521836["getInfo"](_0x36c514, _0xbeb3da[_0x3fed31]["signal"])["then"](_0x21b85c => ({
      'info': _0x21b85c,
      'provider': _0x521836["name"],
      'index': _0x3fed31
    }))),
    _0x227813 = await _0x1ab352["hRAJO"](raceFirstSuccess, _0x39e18a);
  return _0xbeb3da["forEach"]((_0x2a87a5, _0xc6831d) => {
    if (_0x1ab352["rCnBR"](_0xc6831d, _0x227813["index"])) _0x2a87a5["abort"]();
  }), _0x227813;
}
async function fetchVideoBuffer(_0x281eed) {
  const _0x1a5359 = {
      'etTaB': function (_0x5df10c, _0x5cebc6) {
        return _0x5df10c < _0x5cebc6;
      },
      'htlAP': function (_0x34e9cd, _0xccb1bd, _0x197cea) {
        return _0x34e9cd(_0xccb1bd, _0x197cea);
      },
      'YbdKl': "arraybuffer",
      'YmQOw': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      'ZhtXe': "*/*",
      'wcVDR': "utf8",
      'kiwVV': "<!doctype html>",
      'ejzbG': "<html",
      'PNqrv': "HTML page instead of video",
      'eDevv': "File is too small (corrupted)",
      'KeGbJ': function (_0x922cc4, _0x50a5c7) {
        return _0x922cc4 > _0x50a5c7;
      },
      'jfjnE': "ftyp",
      'rXGnl': "Not a valid MP4 file",
      'ByYzM': "ALL_FAILED"
    },
    _0x534e6b = new Set();
  while (_0x1a5359["etTaB"](_0x534e6b["size"], PROVIDERS["length"])) {
    let _0x177b68;
    try {
      _0x177b68 = await _0x1a5359["htlAP"](raceProviders, _0x281eed, _0x534e6b);
    } catch (_0x3a9af5) {
      break;
    }
    try {
      console["log"]("[VIDEO_DL] Testing download from " + _0x177b68["provider"] + "...");
      const _0x56e36c = await axios["get"](_0x177b68["info"]["download"], {
          'responseType': _0x1a5359["YbdKl"],
          'timeout': DL_TIMEOUT,
          'maxContentLength': MAX_SIZE,
          'headers': {
            'User-Agent': _0x1a5359["YmQOw"],
            'Accept': _0x1a5359["ZhtXe"]
          }
        }),
        _0x669b7b = Buffer["from"](_0x56e36c["data"]);
      if (_0x669b7b["toString"](_0x1a5359["wcVDR"], 0, 200)["toLowerCase"]()["includes"](_0x1a5359["kiwVV"]) || _0x669b7b["toString"](_0x1a5359["wcVDR"], 0, 200)["toLowerCase"]()["includes"](_0x1a5359["ejzbG"])) throw new Error(_0x1a5359["PNqrv"]);
      if (_0x1a5359["etTaB"](_0x669b7b["length"], 10000)) throw new Error(_0x1a5359["eDevv"]);
      const _0x4acb04 = _0x1a5359["KeGbJ"](_0x669b7b["indexOf"](_0x1a5359["jfjnE"]), 0) && _0x1a5359["etTaB"](_0x669b7b["indexOf"](_0x1a5359["jfjnE"]), 20);
      if (!_0x4acb04) throw new Error(_0x1a5359["rXGnl"]);
      return {
        'buffer': _0x669b7b,
        'info': _0x177b68["info"]
      };
    } catch (_0x18919a) {
      console["error"]("[VIDEO_DL] Provider " + _0x177b68["provider"] + " buffer failed: " + _0x18919a["message"]), _0x534e6b["add"](_0x177b68["provider"]);
    }
  }
  throw new Error(_0x1a5359["ByYzM"]);
}
module["exports"] = {
  'fetchVideoBuffer': fetchVideoBuffer
};
