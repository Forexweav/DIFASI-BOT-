const fetch = require("node-fetch"),
  FormData = require("form-data"),
  FileType = require("file-type"),
  fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("./configContext");
function getTmpDir() {
  const _0x270a99 = {
      'jhKSM': function (_0x13a57b) {
        return _0x13a57b();
      },
      'lmEBy': "tmp"
    },
    _0x29ff25 = _0x270a99["jhKSM"](get)["baseDir"] || path["join"](__dirname, '..'),
    _0x206b25 = path["join"](_0x29ff25, _0x270a99["lmEBy"]);
  if (!fs["existsSync"](_0x206b25)) fs["mkdirSync"](_0x206b25, {
    'recursive': !![]
  });
  return _0x206b25;
}
async function uploadImage(_0x26cb56) {
  const _0x26887d = {
    'oOZns': function (_0x21b02a) {
      return _0x21b02a();
    },
    'EPDVJ': function (_0x2d5219, _0x52ccc5) {
      return _0x2d5219 || _0x52ccc5;
    },
    'PNAnG': "png",
    'kKmkM': "image/png",
    'QbkOX': "files[]",
    'mkKqH': function (_0x4651fd, _0x3943c5, _0x1249d4) {
      return _0x4651fd(_0x3943c5, _0x1249d4);
    },
    'xYaJh': "https://qu.ax/upload.php",
    'udgBI': "POST",
    'EYjIw': "file",
    'EUmzS': function (_0x202a56, _0x319645, _0x28ef0f) {
      return _0x202a56(_0x319645, _0x28ef0f);
    },
    'yAhWH': "https://telegra.ph/upload",
    'srhuK': function (_0x1a2d6c, _0x30247a) {
      return _0x1a2d6c + _0x30247a;
    },
    'KlHNp': "https://telegra.ph",
    'MIsZa': "Failed to upload image to both services",
    'WLSAv': "Upload error:"
  };
  try {
    const _0x27862d = _0x26887d["oOZns"](getTmpDir),
      _0x2abca0 = await FileType["fromBuffer"](_0x26cb56),
      {
        ext: _0x43de8d,
        mime: _0x4d7ab9
      } = _0x26887d["EPDVJ"](_0x2abca0, {
        'ext': _0x26887d["PNAnG"],
        'mime': _0x26887d["kKmkM"]
      }),
      _0x115e1d = path["join"](_0x27862d, "temp_" + Date["now"]() + '.' + _0x43de8d);
    fs["writeFileSync"](_0x115e1d, _0x26cb56);
    const _0x55b698 = new FormData();
    _0x55b698["append"](_0x26887d["QbkOX"], fs["createReadStream"](_0x115e1d));
    const _0x46b2d3 = await _0x26887d["mkKqH"](fetch, _0x26887d["xYaJh"], {
      'method': _0x26887d["udgBI"],
      'body': _0x55b698,
      'headers': _0x55b698["getHeaders"]()
    });
    fs["unlinkSync"](_0x115e1d);
    const _0x3024d1 = await _0x46b2d3["json"]();
    if (_0x3024d1 && _0x3024d1["success"]) return _0x3024d1["files"][0]["url"];else {
      const _0x4db932 = new FormData();
      _0x4db932["append"](_0x26887d["EYjIw"], _0x26cb56, {
        'filename': "upload." + _0x43de8d,
        'contentType': _0x4d7ab9
      });
      const _0x5f05db = await _0x26887d["EUmzS"](fetch, _0x26887d["yAhWH"], {
          'method': _0x26887d["udgBI"],
          'body': _0x4db932
        }),
        _0xa55622 = await _0x5f05db["json"]();
      if (_0xa55622[0]?.["src"]) return _0x26887d["srhuK"](_0x26887d["KlHNp"], _0xa55622[0]["src"]);
      throw new Error(_0x26887d["MIsZa"]);
    }
  } catch (_0xa27d62) {
    console["error"](_0x26887d["WLSAv"], _0xa27d62);
    throw _0xa27d62;
  }
}
module["exports"] = {
  'uploadImage': uploadImage
};
