const axios = require("axios"),
  path = require("path");
module["exports"] = async _0x75b1ba => {
  const _0x53f402 = {
      'WqCzV': function (_0x27b10d, _0x58b7ec) {
        return _0x27b10d && _0x58b7ec;
      },
      'VItfk': function (_0x212af8, _0x50b788) {
        return _0x212af8(_0x50b788);
      },
      'MilSX': "\u274C *Access Denied:* Remote streaming is restricted.",
      'ldVei': "http",
      'iPmWt': function (_0x2313c, _0x1d2b2a) {
        return _0x2313c + _0x1d2b2a;
      },
      'TFsUc': function (_0x36099e, _0x196d5f) {
        return _0x36099e + _0x196d5f;
      },
      'ebPYu': function (_0x4d7435, _0x5650ff) {
        return _0x4d7435 + _0x5650ff;
      },
      'PFUKI': function (_0x3a3796, _0x1b461f) {
        return _0x3a3796 + _0x1b461f;
      },
      'pjnTE': function (_0x16bad7, _0xbe995) {
        return _0x16bad7(_0xbe995);
      },
      'xEiQJ': "\u26A1 *Establishing secure stream connection...*",
      'SPlSr': "content-type",
      'TRjNE': "content-length",
      'BLzfJ': "vanguard_file",
      'vHRjG': function (_0x4cef73, _0x50fc66) {
        return _0x4cef73 > _0x50fc66;
      },
      'MBtbg': function (_0x1a499b, _0x178544) {
        return _0x1a499b(_0x178544);
      },
      'fdPHF': function (_0x29e216, _0x41f2aa) {
        return _0x29e216 * _0x41f2aa;
      },
      'ZBcpg': function (_0x234849, _0x4cbc9c) {
        return _0x234849 * _0x4cbc9c;
      },
      'kJJSq': "\u274C *Limit Exceeded:* File is too large to stream (>100MB).",
      'ROsFe': function (_0x4539f1, _0x1a12aa) {
        return _0x4539f1 + _0x1a12aa;
      },
      'UfFxn': function (_0x373de5, _0x2e243b) {
        return _0x373de5 + _0x2e243b;
      },
      'SwmtT': function (_0x16c019, _0x5085d4) {
        return _0x16c019 + _0x5085d4;
      },
      'sHGJr': function (_0x343c37, _0x1e765a) {
        return _0x343c37 / _0x1e765a;
      },
      'sqQFQ': function (_0x1db0fb, _0x4c5ee6) {
        return _0x1db0fb / _0x4c5ee6;
      },
      'zqksW': " MB",
      'ELKUc': "Unknown",
      'ZqtZw': "image",
      'bHwRG': "video",
      'aOnph': "audio",
      'iXYDz': "audio/mpeg",
      'lKFjU': ".mp3",
      'RyXOt': function (_0x230d4b, _0x1a0480) {
        return _0x230d4b || _0x1a0480;
      },
      'uBNug': "application/octet-stream",
      'vxgOZ': "Stream Error:",
      'QFmJy': function (_0x399e05, _0x13a61d) {
        return _0x399e05(_0x13a61d);
      }
    },
    {
      sock: _0x5da652,
      jid: _0x2ea9bc,
      msg: _0x5960ac,
      args: _0x2d7176,
      isOwner: _0x18ac47,
      isSudo: _0x4adfbc,
      reply: _0x61d937,
      prefix: _0x3eec1d,
      command: _0x33c0cb
    } = _0x75b1ba;
  if (_0x53f402["WqCzV"](!_0x18ac47, !_0x4adfbc)) return _0x53f402["VItfk"](_0x61d937, _0x53f402["MilSX"]);
  const _0x1badc9 = _0x2d7176[0]?.["trim"]();
  if (!_0x1badc9 || !_0x1badc9["startsWith"](_0x53f402["ldVei"])) return _0x53f402["VItfk"](_0x61d937, _0x53f402["iPmWt"](_0x53f402["iPmWt"](_0x53f402["TFsUc"](_0x53f402["ebPYu"](_0x53f402["PFUKI"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDEF0\uFE0F *VANGUARD STREAMER*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "*Usage:* `" + _0x3eec1d + _0x33c0cb + " <url>`\n"), "*Example:* `" + _0x3eec1d + _0x33c0cb + " https://uguu.se/file.mp4`\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7"));
  await _0x53f402["pjnTE"](_0x61d937, _0x53f402["xEiQJ"]);
  try {
    const _0x52211f = await axios["head"](_0x1badc9),
      _0x128570 = _0x52211f["headers"][_0x53f402["SPlSr"]] || '',
      _0x2911b7 = _0x52211f["headers"][_0x53f402["TRjNE"]],
      _0x3aaae3 = path["basename"](new URL(_0x1badc9)["pathname"]) || _0x53f402["BLzfJ"];
    if (_0x2911b7 && _0x53f402["vHRjG"](_0x53f402["MBtbg"](parseInt, _0x2911b7), _0x53f402["fdPHF"](_0x53f402["ZBcpg"](100, 1024), 1024))) return _0x53f402["MBtbg"](_0x61d937, _0x53f402["kJJSq"]);
    const _0x2aa900 = _0x53f402["ROsFe"](_0x53f402["PFUKI"](_0x53f402["UfFxn"](_0x53f402["SwmtT"](_0x53f402["PFUKI"](_0x53f402["TFsUc"](_0x53f402["UfFxn"]("\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n", "\u2503 \uD83D\uDEF0\uFE0F *INCOMING STREAM*\n"), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "\u2503 \uD83D\uDCDB *File:* " + _0x3aaae3 + '\x0a'), "\u2503 \uD83C\uDF10 *Type:* " + _0x128570 + '\x0a'), "\u2503 \uD83D\uDCCA *Size:* " + (_0x2911b7 ? _0x53f402["TFsUc"](_0x53f402["sHGJr"](_0x53f402["sqQFQ"](_0x2911b7, 1024), 1024)["toFixed"](2), _0x53f402["zqksW"]) : _0x53f402["ELKUc"]) + '\x0a'), "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n"), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 is on Fire \uD83D\uDD25_"),
      _0x4a97c8 = {
        'url': _0x1badc9
      },
      _0x3d79f8 = {
        'quoted': _0x5960ac,
        'caption': _0x2aa900
      };
    if (_0x128570["includes"](_0x53f402["ZqtZw"])) await _0x5da652["sendMessage"](_0x2ea9bc, {
      'image': _0x4a97c8,
      'caption': _0x2aa900
    }, {
      'quoted': _0x5960ac
    });else {
      if (_0x128570["includes"](_0x53f402["bHwRG"])) await _0x5da652["sendMessage"](_0x2ea9bc, {
        'video': _0x4a97c8,
        'caption': _0x2aa900
      }, {
        'quoted': _0x5960ac
      });else _0x128570["includes"](_0x53f402["aOnph"]) ? await _0x5da652["sendMessage"](_0x2ea9bc, {
        'audio': _0x4a97c8,
        'mimetype': _0x53f402["iXYDz"],
        'ptt': _0x1badc9["includes"](_0x53f402["lKFjU"]) ? ![] : !![]
      }, {
        'quoted': _0x5960ac
      }) : await _0x5da652["sendMessage"](_0x2ea9bc, {
        'document': _0x4a97c8,
        'fileName': _0x3aaae3,
        'mimetype': _0x53f402["RyXOt"](_0x128570, _0x53f402["uBNug"]),
        'caption': _0x2aa900
      }, {
        'quoted': _0x5960ac
      });
    }
  } catch (_0x7954eb) {
    console["error"](_0x53f402["vxgOZ"], _0x7954eb), await _0x53f402["QFmJy"](_0x61d937, "\u274C *Stream Failed:* " + _0x7954eb["message"] + "\n_Ensure the link is direct and still active._");
  }
};
