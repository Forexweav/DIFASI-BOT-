const yts = require("yt-search"),
  config = require("../config"),
  defaults = require("../defaults"),
  ffmpeg = require("fluent-ffmpeg"),
  ffmpegPath = process["env"]["FFMPEG_PATH"] || "ffmpeg",
  fs = require('fs'),
  path = require("path"),
  os = require('os'),
  {
    Readable
  } = require("stream"),
  {
    fetchVideoBuffer
  } = require("../lib/videoDownloader");
ffmpeg["setFfmpegPath"](ffmpegPath);
const getYtId = _0x4967ae => (_0x4967ae["match"](/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/) || [])[1],
  isYtUrl = _0x1ef987 => /(?:https?:\/\/)?(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?v=|v\/|embed\/|shorts\/|playlist\?list=)?)([a-zA-Z0-9_-]{11})/i["test"](_0x1ef987);
module["exports"] = async _0x4a75ab => {
  const _0x17db67 = {
      'fMLoB': function (_0x5f27a4, _0x4f878d) {
        return _0x5f27a4(_0x4f878d);
      },
      'uuPSC': function (_0x528774, _0x3581fa) {
        return _0x528774 < _0x3581fa;
      },
      'UNUvk': "Output empty",
      'dzBTu': function (_0x746a82, _0x30f681) {
        return _0x746a82(_0x30f681);
      },
      'ZJdtd': "mp4",
      'mxMui': "libx264",
      'cGLwa': "aac",
      'dAYSz': "-preset ultrafast",
      'iKDQx': "-threads 2",
      'KKJRo': "-crf 28",
      'xrtcz': "-pix_fmt yuv420p",
      'BVukd': "-movflags +faststart",
      'BWLPl': "-profile:v baseline",
      'RLWAt': "-level 3.0",
      'dGquz': "-max_muxing_queue_size 1024",
      'rxXUF': "start",
      'fmnpg': "error",
      'hqMEF': "end",
      'SeyIs': function (_0x17bdad, _0x42f5c1) {
        return _0x17bdad === _0x42f5c1;
      },
      'Uunld': "none",
      'DDSFH': function (_0x39bc67, _0x1dc6db) {
        return _0x39bc67 === _0x1dc6db;
      },
      'zUrZi': function (_0x581bc8, _0xd444b4) {
        return _0x581bc8 == _0xd444b4;
      },
      'ZMCgm': function (_0x36fb48, _0x3e95a2) {
        return _0x36fb48(_0x3e95a2);
      },
      'FTKcS': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'KWXFv': "http://",
      'ORtBV': "https://",
      'jcAZH': function (_0x54ef1d, _0x2cd4f5) {
        return _0x54ef1d(_0x2cd4f5);
      },
      'UvWlJ': "\uD83D\uDD0D *Searching YouTube...*",
      'qRinG': "\u274C No videos found!",
      'EsEYt': function (_0xda1e1c, _0x51544f) {
        return _0xda1e1c(_0x51544f);
      },
      'OinKs': function (_0x2fdb6b, _0x1caea0) {
        return _0x2fdb6b(_0x1caea0);
      },
      'WQHeV': "\u274C Invalid YouTube link!",
      'svcDT': function (_0x4f18ac, _0x22cca0) {
        return _0x4f18ac(_0x22cca0);
      },
      'TeApJ': function (_0x281c48, _0x4cd034) {
        return _0x281c48 + _0x4cd034;
      },
      'hyueH': function (_0x268a89, _0x1d74ed) {
        return _0x268a89 + _0x1d74ed;
      },
      'Tefku': "https://i.ytimg.com/vi/",
      'MzBRT': "/sddefault.jpg",
      'LERXw': function (_0x4454ba, _0x238624) {
        return _0x4454ba + _0x238624;
      },
      'Rtidi': function (_0x4a0120, _0x19523e) {
        return _0x4a0120 || _0x19523e;
      },
      'xKyun': "*\n\u23F3 _Please wait..._",
      'ahxTq': function (_0x5cd598, _0x350740) {
        return _0x5cd598(_0x350740);
      },
      'AGGcA': "\u23F3 *Please wait...*",
      'XjsVW': function (_0x4fc904, _0x660175) {
        return _0x4fc904(_0x660175);
      },
      'SMHdh': function (_0x21e717, _0x28c32e) {
        return _0x21e717(_0x28c32e);
      },
      'itnvB': function (_0x258303, _0x31da47) {
        return _0x258303(_0x31da47);
      },
      'tAJmj': "\u274C Download failed: All video sources are currently down. Please try again later.",
      'lcMFO': function (_0x317bce, _0x3757fb) {
        return _0x317bce + _0x3757fb;
      },
      'WBWHK': "*\n\n> _Powered by ",
      'iSdMF': "_ \uD83D\uDD25",
      'wMxhN': "[VIDEO2] Attempting fast-path direct send...",
      'cgPlY': "video/mp4",
      'kwSMM': ".mp4",
      'dybIv': "[VIDEO2] Fast-path failed. Falling back to FFmpeg...",
      'uLrFw': "[VIDEO2_PROCESS]",
      'KWAgf': function (_0x2451da, _0x4272d0) {
        return _0x2451da(_0x4272d0);
      }
    },
    {
      sock: _0x451611,
      msg: _0x2d9248,
      jid: _0x2c9ca8,
      args: _0x5cfefa,
      reply: _0x27a210,
      prefix: _0x154511,
      command: _0x4565a3
    } = _0x4a75ab,
    _0x18b2de = _0x17db67["SeyIs"](_0x154511, _0x17db67["Uunld"]) || _0x17db67["DDSFH"](_0x154511, '') || _0x17db67["zUrZi"](_0x154511, null) ? '' : _0x154511,
    _0x44b886 = '' + _0x18b2de + _0x4565a3,
    _0x323feb = _0x5cfefa["join"]('\x20')["trim"]();
  if (!_0x323feb) return _0x17db67["ZMCgm"](_0x27a210, "\uD83D\uDCC1 *Usage:* `" + _0x44b886 + " <url or search>`\n_YouTube Link Or Video Name_");
  const _0x4a8cd3 = config["botName"] || defaults["botName"] || _0x17db67["FTKcS"];
  let _0x5bfab6 = '',
    _0x5a2e51 = '',
    _0x5ab60a = '';
  if (_0x323feb["startsWith"](_0x17db67["KWXFv"]) || _0x323feb["startsWith"](_0x17db67["ORtBV"])) _0x5bfab6 = _0x323feb;else {
    await _0x17db67["jcAZH"](_0x27a210, _0x17db67["UvWlJ"]);
    const {
      videos: _0x82f73d
    } = await _0x17db67["fMLoB"](yts, _0x323feb);
    if (!_0x82f73d?.["length"]) return _0x17db67["fMLoB"](_0x27a210, _0x17db67["qRinG"]);
    _0x5bfab6 = _0x82f73d[0]["url"], _0x5a2e51 = _0x82f73d[0]["title"], _0x5ab60a = _0x82f73d[0]["thumbnail"];
  }
  if (!_0x17db67["EsEYt"](isYtUrl, _0x5bfab6)) return _0x17db67["OinKs"](_0x27a210, _0x17db67["WQHeV"]);
  try {
    const _0xfb8392 = _0x17db67["svcDT"](getYtId, _0x5bfab6),
      _0x300873 = _0x5ab60a || (_0xfb8392 ? _0x17db67["TeApJ"](_0x17db67["hyueH"](_0x17db67["Tefku"], _0xfb8392), _0x17db67["MzBRT"]) : null);
    _0x300873 ? await _0x451611["sendMessage"](_0x2c9ca8, {
      'image': {
        'url': _0x300873
      },
      'caption': _0x17db67["TeApJ"](_0x17db67["LERXw"]('*', _0x17db67["Rtidi"](_0x5a2e51, _0x323feb)), _0x17db67["xKyun"])
    }, {
      'quoted': _0x2d9248
    }) : await _0x17db67["ahxTq"](_0x27a210, _0x17db67["AGGcA"]);
  } catch (_0x2069f3) {
    await _0x17db67["XjsVW"](_0x27a210, _0x17db67["AGGcA"]);
  }
  let _0x1b1b4e, _0x41b441;
  try {
    const _0x25de11 = await _0x17db67["SMHdh"](fetchVideoBuffer, _0x5bfab6);
    _0x1b1b4e = _0x25de11["buffer"], _0x41b441 = _0x25de11["info"];
  } catch (_0x407195) {
    return _0x17db67["itnvB"](_0x27a210, _0x17db67["tAJmj"]);
  }
  const _0x300546 = _0x41b441["title"] || _0x5a2e51 || _0x323feb,
    _0x26f2fc = _0x300546["replace"](/[^\w\s-]/g, '')["trim"](),
    _0x4b8f07 = _0x17db67["hyueH"](_0x17db67["lcMFO"](_0x17db67["LERXw"](_0x17db67["LERXw"]('*', _0x300546), _0x17db67["WBWHK"]), _0x4a8cd3), _0x17db67["iSdMF"]);
  try {
    console["log"](_0x17db67["wMxhN"]), await _0x451611["sendMessage"](_0x2c9ca8, {
      'document': _0x1b1b4e,
      'mimetype': _0x17db67["cgPlY"],
      'fileName': _0x17db67["lcMFO"](_0x26f2fc, _0x17db67["kwSMM"]),
      'caption': _0x4b8f07
    }, {
      'quoted': _0x2d9248
    });
    return;
  } catch (_0x5ae320) {
    console["log"](_0x17db67["dybIv"], _0x5ae320["message"]);
  }
  const _0x227a0e = path["join"](os["tmpdir"](), "vg_vid2_" + Date["now"]() + ".mp4");
  try {
    const _0x4a9b10 = await new Promise((_0x3d30c3, _0x38d923) => {
      const _0x402074 = Readable["from"](_0x1b1b4e);
      _0x17db67["dzBTu"](ffmpeg, _0x402074)["inputFormat"](_0x17db67["ZJdtd"])["videoCodec"](_0x17db67["mxMui"])["audioCodec"](_0x17db67["cGLwa"])["outputOptions"]([_0x17db67["dAYSz"], _0x17db67["iKDQx"], _0x17db67["KKJRo"], _0x17db67["xrtcz"], _0x17db67["BVukd"], _0x17db67["BWLPl"], _0x17db67["RLWAt"], _0x17db67["dGquz"]])["format"](_0x17db67["ZJdtd"])['on'](_0x17db67["rxXUF"], () => console["log"]("[FFMPEG] Transcoding..."))['on'](_0x17db67["fmnpg"], _0x5cccae => {
        if (fs["existsSync"](_0x227a0e)) try {
          fs["unlinkSync"](_0x227a0e);
        } catch (_0x81568d) {}
        _0x17db67["fMLoB"](_0x38d923, new Error("FFmpeg crashed: " + _0x5cccae["message"]));
      })['on'](_0x17db67["hqMEF"], () => {
        try {
          const _0x3c9946 = fs["readFileSync"](_0x227a0e);
          fs["unlinkSync"](_0x227a0e);
          if (_0x17db67["uuPSC"](_0x3c9946["length"], 1000)) return _0x17db67["fMLoB"](_0x38d923, new Error(_0x17db67["UNUvk"]));
          _0x17db67["fMLoB"](_0x3d30c3, _0x3c9946);
        } catch (_0x218f74) {
          _0x17db67["dzBTu"](_0x38d923, new Error("Read failed: " + _0x218f74["message"]));
        }
      })["saveToFile"](_0x227a0e);
    });
    await _0x451611["sendMessage"](_0x2c9ca8, {
      'document': _0x4a9b10,
      'mimetype': _0x17db67["cgPlY"],
      'fileName': _0x17db67["LERXw"](_0x26f2fc, _0x17db67["kwSMM"]),
      'caption': _0x4b8f07
    }, {
      'quoted': _0x2d9248
    });
  } catch (_0x49f0c5) {
    return console["error"](_0x17db67["uLrFw"], _0x49f0c5["message"]), _0x17db67["KWAgf"](_0x27a210, "\u274C Failed to process video.\n_Reason: " + _0x49f0c5["message"] + '_');
  }
};
