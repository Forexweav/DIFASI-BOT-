const fs = require('fs'),
  path = require("path"),
  {
    execFile
  } = require("child_process"),
  {
    get
  } = require("./configContext");
function getTmpDir() {
  const _0x29ea88 = {
      'fcgUy': function (_0x41e80b) {
        return _0x41e80b();
      },
      'WvLyr': "tmp"
    },
    _0x27d1e3 = _0x29ea88["fcgUy"](get)["baseDir"] || path["join"](__dirname, '..'),
    _0x90f7ef = path["join"](_0x27d1e3, _0x29ea88["WvLyr"]);
  if (!fs["existsSync"](_0x90f7ef)) fs["mkdirSync"](_0x90f7ef, {
    'recursive': !![]
  });
  return _0x90f7ef;
}
const execFileAsync = (_0xedfbe1, _0x89a89f) => new Promise((_0x5c9f67, _0x30d117) => {
  const _0x464daa = {
    'xUGFM': function (_0x1c8ce4, _0x15bc62) {
      return _0x1c8ce4(_0x15bc62);
    },
    'ZTeBW': function (_0x43da27) {
      return _0x43da27();
    },
    'IjRZR': function (_0x683100, _0x2a91b3, _0x3d9058, _0x2be812, _0x549291) {
      return _0x683100(_0x2a91b3, _0x3d9058, _0x2be812, _0x549291);
    }
  };
  _0x464daa["IjRZR"](execFile, _0xedfbe1, _0x89a89f, {
    'windowsHide': !![]
  }, _0x9e8f75 => {
    if (_0x9e8f75) return _0x464daa["xUGFM"](_0x30d117, _0x9e8f75);
    _0x464daa["ZTeBW"](_0x5c9f67);
  });
});
async function toAudio(_0x41693f, _0x3676a5 = "m4a") {
  const _0x495dfa = {
      'RSgLI': function (_0x219095) {
        return _0x219095();
      },
      'ymRhi': function (_0xb69e0f, _0xa53eaa, _0x4b7605) {
        return _0xb69e0f(_0xa53eaa, _0x4b7605);
      },
      'Yutnv': "ffmpeg",
      'ZDwra': "-vn",
      'rnhMz': "-acodec",
      'JhGbQ': "libmp3lame",
      'QaOJS': "-ab",
      'AxhaO': "192k"
    },
    _0x2647f8 = _0x495dfa["RSgLI"](getTmpDir),
    _0x2ea998 = Date["now"]() + '_' + Math["random"]()["toString"](16)["slice"](2),
    _0x340b3f = path["join"](_0x2647f8, _0x2ea998 + '.' + _0x3676a5),
    _0x2da0c6 = path["join"](_0x2647f8, _0x2ea998 + ".mp3");
  fs["writeFileSync"](_0x340b3f, _0x41693f);
  try {
    return await _0x495dfa["ymRhi"](execFileAsync, _0x495dfa["Yutnv"], ['-y', '-i', _0x340b3f, _0x495dfa["ZDwra"], _0x495dfa["rnhMz"], _0x495dfa["JhGbQ"], _0x495dfa["QaOJS"], _0x495dfa["AxhaO"], _0x2da0c6]), fs["readFileSync"](_0x2da0c6);
  } finally {
    try {
      fs["unlinkSync"](_0x340b3f);
    } catch {}
    try {
      fs["unlinkSync"](_0x2da0c6);
    } catch {}
  }
}
module["exports"] = {
  'toAudio': toAudio
};
