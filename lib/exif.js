const fs = require('fs'),
  {
    tmpdir
  } = require('os'),
  crypto = require("crypto"),
  ff = require("fluent-ffmpeg"),
  webp = require("node-webpmux"),
  path = require("path");
ff["setFfmpegPath"]("/usr/bin/ffmpeg"), ff["setFfprobePath"]("/usr/bin/ffprobe");
async function imageToWebp(_0x2ea0a8) {
  const _0x1a11fb = {
      'kNEwv': function (_0x3cd0b8, _0x4e66db) {
        return _0x3cd0b8(_0x4e66db);
      },
      'WXIaI': "error",
      'YxLkK': "end",
      'LZHSH': "-vcodec",
      'lmiNz': "libwebp",
      'ICwMy': "-vf",
      'PcLba': "scale='min(512,iw)':min(512,ih):force_original_aspect_ratio=decrease,fps=15,pad=512:512:-1:-1:color=white@0.0,split[a][b];[a]palettegen=reserve_transparent=on:transparency_color=ffffff[p];[b][p]paletteuse",
      'dQETo': "webp",
      'cUhtM': function (_0x27df92) {
        return _0x27df92();
      }
    },
    _0x59beb1 = path["join"](_0x1a11fb["cUhtM"](tmpdir), crypto["randomBytes"](6)["readUIntLE"](0, 6)["toString"](36) + ".webp"),
    _0x51abaa = path["join"](_0x1a11fb["cUhtM"](tmpdir), crypto["randomBytes"](6)["readUIntLE"](0, 6)["toString"](36) + ".jpg");
  fs["writeFileSync"](_0x51abaa, _0x2ea0a8), await new Promise((_0x594071, _0x562fdb) => {
    _0x1a11fb["kNEwv"](ff, _0x51abaa)['on'](_0x1a11fb["WXIaI"], _0x562fdb)['on'](_0x1a11fb["YxLkK"], () => _0x594071(!![]))["addOutputOptions"]([_0x1a11fb["LZHSH"], _0x1a11fb["lmiNz"], _0x1a11fb["ICwMy"], _0x1a11fb["PcLba"]])["toFormat"](_0x1a11fb["dQETo"])["save"](_0x59beb1);
  });
  const _0xfd6f23 = fs["readFileSync"](_0x59beb1);
  return fs["unlinkSync"](_0x59beb1), fs["unlinkSync"](_0x51abaa), _0xfd6f23;
}
async function videoToWebp(_0x27e381) {
  const _0x3c039f = {
      'qrhIf': function (_0x2bf55d, _0x5bac0c) {
        return _0x2bf55d(_0x5bac0c);
      },
      'SYSRN': "error",
      'XCrJN': "end",
      'PADuj': "-vcodec",
      'ORWWR': "libwebp",
      'MjJLt': "-vf",
      'uGIDe': "scale='min(512,iw)':min(512,ih):force_original_aspect_ratio=decrease,fps=15,pad=512:512:-1:-1:color=white@0.0,split[a][b];[a]palettegen=reserve_transparent=on:transparency_color=ffffff[p];[b][p]paletteuse",
      'kSQPu': "-loop",
      'iZOaR': "-ss",
      'ttZlN': "00:00:00",
      'bywQs': "00:00:08",
      'PRXKd': "-preset",
      'uGYqa': "default",
      'VaSRh': "-an",
      'NSNxC': "-vsync",
      'fsKkD': "webp",
      'AWGZX': function (_0x15093a) {
        return _0x15093a();
      },
      'gqScg': function (_0x241486) {
        return _0x241486();
      }
    },
    _0x14de60 = path["join"](_0x3c039f["AWGZX"](tmpdir), crypto["randomBytes"](6)["readUIntLE"](0, 6)["toString"](36) + ".webp"),
    _0x1f6b7c = path["join"](_0x3c039f["gqScg"](tmpdir), crypto["randomBytes"](6)["readUIntLE"](0, 6)["toString"](36) + ".mp4");
  fs["writeFileSync"](_0x1f6b7c, _0x27e381), await new Promise((_0x123655, _0x255f9b) => {
    _0x3c039f["qrhIf"](ff, _0x1f6b7c)['on'](_0x3c039f["SYSRN"], _0x255f9b)['on'](_0x3c039f["XCrJN"], () => _0x123655(!![]))["addOutputOptions"]([_0x3c039f["PADuj"], _0x3c039f["ORWWR"], _0x3c039f["MjJLt"], _0x3c039f["uGIDe"], _0x3c039f["kSQPu"], '0', _0x3c039f["iZOaR"], _0x3c039f["ttZlN"], '-t', _0x3c039f["bywQs"], _0x3c039f["PRXKd"], _0x3c039f["uGYqa"], _0x3c039f["VaSRh"], _0x3c039f["NSNxC"], '0'])["toFormat"](_0x3c039f["fsKkD"])["save"](_0x14de60);
  });
  const _0x5ca0a8 = fs["readFileSync"](_0x14de60);
  return fs["unlinkSync"](_0x14de60), fs["unlinkSync"](_0x1f6b7c), _0x5ca0a8;
}
async function writeExif(_0x57826c, _0x3257e4, _0x36a5b1) {
  const _0x33a434 = {
    'YbnVx': function (_0x5c6b9a, _0x1d02b9) {
      return _0x5c6b9a(_0x1d02b9);
    },
    'jFpQw': function (_0x2c3be4) {
      return _0x2c3be4();
    },
    'ukXWr': function (_0x8be76e) {
      return _0x8be76e();
    },
    'olgtT': "hex",
    'zbpgn': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
    'lGmWW': "YOUR_NAME",
    'blSuh': "utf-8"
  };
  let _0x4f164c = _0x3257e4 ? await _0x33a434["YbnVx"](videoToWebp, _0x57826c) : await _0x33a434["YbnVx"](imageToWebp, _0x57826c);
  const _0xef30c7 = path["join"](_0x33a434["jFpQw"](tmpdir), crypto["randomBytes"](6)["readUIntLE"](0, 6)["toString"](36) + ".webp"),
    _0x2a0d1b = path["join"](_0x33a434["ukXWr"](tmpdir), crypto["randomBytes"](6)["readUIntLE"](0, 6)["toString"](36) + ".webp");
  fs["writeFileSync"](_0xef30c7, _0x4f164c);
  if (_0x36a5b1["packname"] || _0x36a5b1["author"]) {
    const _0x4ee407 = new webp["Image"](),
      _0x5e2d0b = {
        'sticker-pack-id': "VANGUARD-MD-" + crypto["randomBytes"](4)["toString"](_0x33a434["olgtT"]),
        'sticker-pack-name': _0x36a5b1["packname"] || _0x33a434["zbpgn"],
        'sticker-pack-publisher': _0x36a5b1["author"] || _0x33a434["lGmWW"],
        'emojis': _0x36a5b1["categories"] ? _0x36a5b1["categories"] : ['🤖', '🗿']
      },
      _0x94dbc8 = Buffer["from"]([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]),
      _0x49a393 = Buffer["from"](JSON["stringify"](_0x5e2d0b), _0x33a434["blSuh"]),
      _0x24de49 = Buffer["concat"]([_0x94dbc8, _0x49a393]);
    _0x24de49["writeUIntLE"](_0x49a393["length"], 14, 4), await _0x4ee407["load"](_0xef30c7), fs["unlinkSync"](_0xef30c7), _0x4ee407["exif"] = _0x24de49, await _0x4ee407["save"](_0x2a0d1b);
    const _0x5b096a = fs["readFileSync"](_0x2a0d1b);
    return fs["unlinkSync"](_0x2a0d1b), _0x5b096a;
  }
  return _0x4f164c;
}
module["exports"] = {
  'writeExif': writeExif
};
