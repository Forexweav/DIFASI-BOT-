const fs = require('fs'),
  path = require("path"),
  {
    spawn
  } = require("child_process");
function ffmpeg(_0xf6f6b0, _0x3065c6 = [], _0x808858 = '', _0x17eb20 = '') {
  const _0x26178c = {
    'EiAYb': function (_0x2000bd, _0x324d92) {
      return _0x2000bd !== _0x324d92;
    },
    'gODcN': function (_0x190fd7, _0xd3a20a) {
      return _0x190fd7(_0xd3a20a);
    },
    'AfUPW': "../temp",
    'cJZyr': function (_0x2159c6, _0x269609) {
      return _0x2159c6 + _0x269609;
    },
    'OmFWn': function (_0x56d927, _0x50697e) {
      return _0x56d927 + _0x50697e;
    },
    'ZmCCo': function (_0xcc6610, _0x541b1f) {
      return _0xcc6610 + _0x541b1f;
    },
    'dpSdl': function (_0x40e190, _0x4f7609, _0x2fce48) {
      return _0x40e190(_0x4f7609, _0x2fce48);
    },
    'hBXxq': "ffmpeg",
    'gKkRu': "error",
    'XQOIh': "close",
    'YUpvL': function (_0x27794a, _0x51e8fa) {
      return _0x27794a(_0x51e8fa);
    }
  };
  return new Promise(async (_0x2d7152, _0x1041ba) => {
    const _0x13d803 = {
      'tEOWW': function (_0x1f0d76, _0x3dd8cd) {
        return _0x26178c["EiAYb"](_0x1f0d76, _0x3dd8cd);
      },
      'VwPnr': function (_0x47e61d, _0x387ca0) {
        return _0x26178c["gODcN"](_0x47e61d, _0x387ca0);
      },
      'aIJqe': function (_0x164ca1, _0x2a7af3) {
        return _0x26178c["gODcN"](_0x164ca1, _0x2a7af3);
      }
    };
    try {
      const _0x2bccd8 = path["join"](__dirname, _0x26178c["AfUPW"]);
      !fs["existsSync"](_0x2bccd8) && fs["mkdirSync"](_0x2bccd8, {
        'recursive': !![]
      });
      let _0x47bb53 = path["join"](_0x2bccd8, _0x26178c["cJZyr"](_0x26178c["cJZyr"](Date["now"](), '.'), _0x808858)),
        _0x288898 = _0x26178c["OmFWn"](_0x26178c["ZmCCo"](_0x47bb53, '.'), _0x17eb20);
      await fs["promises"]["writeFile"](_0x47bb53, _0xf6f6b0), _0x26178c["dpSdl"](spawn, _0x26178c["hBXxq"], ['-y', '-i', _0x47bb53, ..._0x3065c6, _0x288898])['on'](_0x26178c["gKkRu"], _0x1041ba)['on'](_0x26178c["XQOIh"], async _0x5df41b => {
        try {
          await fs["promises"]["unlink"](_0x47bb53);
          if (_0x13d803["tEOWW"](_0x5df41b, 0)) return _0x13d803["VwPnr"](_0x1041ba, _0x5df41b);
          _0x13d803["VwPnr"](_0x2d7152, await fs["promises"]["readFile"](_0x288898)), await fs["promises"]["unlink"](_0x288898);
        } catch (_0x55c012) {
          _0x13d803["aIJqe"](_0x1041ba, _0x55c012);
        }
      });
    } catch (_0x5ebbee) {
      _0x26178c["YUpvL"](_0x1041ba, _0x5ebbee);
    }
  });
}
function toAudio(_0x3bef97, _0x18368c) {
  const _0x547706 = {
    'wgWAI': function (_0x30e530, _0x455f50, _0x25122f, _0x2cf52b, _0x19f417) {
      return _0x30e530(_0x455f50, _0x25122f, _0x2cf52b, _0x19f417);
    },
    'dyTIj': "-vn",
    'Djrod': "-ac",
    'HlLnd': "-b:a",
    'eakRg': "128k",
    'NhsLd': "-ar",
    'PKZEP': "44100",
    'YBCLI': "mp3"
  };
  return _0x547706["wgWAI"](ffmpeg, _0x3bef97, [_0x547706["dyTIj"], _0x547706["Djrod"], '2', _0x547706["HlLnd"], _0x547706["eakRg"], _0x547706["NhsLd"], _0x547706["PKZEP"], '-f', _0x547706["YBCLI"]], _0x18368c, _0x547706["YBCLI"]);
}
function toPTT(_0x3295a2, _0x275f5d) {
  const _0x4532e5 = {
    'ezuIo': function (_0x5d03ff, _0xc81e, _0x21f332, _0x5dfcb1, _0x4fe3a6) {
      return _0x5d03ff(_0xc81e, _0x21f332, _0x5dfcb1, _0x4fe3a6);
    },
    'hrCbk': "-vn",
    'YKaHR': "-c:a",
    'TdBBH': "libopus",
    'GEiiS': "-b:a",
    'fRgOa': "128k",
    'Niopq': "-vbr",
    'mgUMF': "-compression_level",
    'RQjXH': "opus"
  };
  return _0x4532e5["ezuIo"](ffmpeg, _0x3295a2, [_0x4532e5["hrCbk"], _0x4532e5["YKaHR"], _0x4532e5["TdBBH"], _0x4532e5["GEiiS"], _0x4532e5["fRgOa"], _0x4532e5["Niopq"], 'on', _0x4532e5["mgUMF"], '10'], _0x275f5d, _0x4532e5["RQjXH"]);
}
function toVideo(_0x5c203b, _0x481590) {
  const _0x2b9e6d = {
    'QScZG': function (_0x1929c9, _0x1964fd, _0xda07cb, _0x1ebe5d, _0x339416) {
      return _0x1929c9(_0x1964fd, _0xda07cb, _0x1ebe5d, _0x339416);
    },
    'KOvNs': "-c:v",
    'kGNZZ': "libx264",
    'EVKhk': "-c:a",
    'JKtvB': "aac",
    'sKVUK': "-ab",
    'dPAzo': "128k",
    'XzZTX': "-ar",
    'spQxD': "44100",
    'oiekv': "-crf",
    'uzmnH': "-preset",
    'winvO': "slow",
    'DPJxr': "mp4"
  };
  return _0x2b9e6d["QScZG"](ffmpeg, _0x5c203b, [_0x2b9e6d["KOvNs"], _0x2b9e6d["kGNZZ"], _0x2b9e6d["EVKhk"], _0x2b9e6d["JKtvB"], _0x2b9e6d["sKVUK"], _0x2b9e6d["dPAzo"], _0x2b9e6d["XzZTX"], _0x2b9e6d["spQxD"], _0x2b9e6d["oiekv"], '32', _0x2b9e6d["uzmnH"], _0x2b9e6d["winvO"]], _0x481590, _0x2b9e6d["DPJxr"]);
}
module["exports"] = {
  'toAudio': toAudio,
  'toPTT': toPTT,
  'toVideo': toVideo,
  'ffmpeg': ffmpeg
};
