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
const getYtId = _0x1e88a1 => (_0x1e88a1["match"](/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/) || [])[1],
  isYtUrl = _0x544a5a => /(?:https?:\/\/)?(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?v=|v\/|embed\/|shorts\/|playlist\?list=)?)([a-zA-Z0-9_-]{11})/i["test"](_0x544a5a);
module["exports"] = async _0x3bb5d6 => {
  const _0x2a63dd = {
      'eNfQx': function (_0x1e5475, _0x70e041) {
        return _0x1e5475(_0x70e041);
      },
      'EqZhp': function (_0x3f4848, _0x1690df) {
        return _0x3f4848 < _0x1690df;
      },
      'SAFbB': function (_0x2bc37c, _0x44de3a) {
        return _0x2bc37c(_0x44de3a);
      },
      'ONBZm': "Output empty",
      'LDqsl': function (_0x2e5a5f, _0x36e331) {
        return _0x2e5a5f(_0x36e331);
      },
      'wSCBw': function (_0xb6d8a4, _0x35e5ba) {
        return _0xb6d8a4(_0x35e5ba);
      },
      'VCtvF': "mp4",
      'iCVKL': "libx264",
      'BfyzL': "aac",
      'XZXdq': "-preset ultrafast",
      'hYTxv': "-threads 2",
      'tZHux': "-crf 28",
      'Yuols': "-pix_fmt yuv420p",
      'ppBXx': "-movflags +faststart",
      'MEZzv': "-profile:v baseline",
      'cgsOS': "-level 3.0",
      'IAhGO': "-max_muxing_queue_size 1024",
      'EsMkO': "start",
      'cmTaB': "error",
      'kleaY': "end",
      'DGXeY': function (_0x44bf76, _0x233dfc) {
        return _0x44bf76 === _0x233dfc;
      },
      'nceWF': "none",
      'bOJEa': function (_0x133949, _0x4d2785) {
        return _0x133949 === _0x4d2785;
      },
      'VOhAW': function (_0xc1fed, _0xe205f9) {
        return _0xc1fed == _0xe205f9;
      },
      'jTGgs': function (_0x2148f8, _0x3c3b7d) {
        return _0x2148f8(_0x3c3b7d);
      },
      'ZeYVi': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'Tzjdr': "http://",
      'HDzdd': "https://",
      'tJSnJ': function (_0x3c66a2, _0x5e2260) {
        return _0x3c66a2(_0x5e2260);
      },
      'dhPiB': "\uD83D\uDD0D *Searching YouTube...*",
      'VspGZ': "\u274C No videos found!",
      'tRjdX': function (_0x4ef9a7, _0x30dd60) {
        return _0x4ef9a7(_0x30dd60);
      },
      'jnWAe': "\u274C Invalid YouTube link!",
      'LQuCU': function (_0x2c8264, _0x4f682f) {
        return _0x2c8264 + _0x4f682f;
      },
      'IuVSa': "https://i.ytimg.com/vi/",
      'HooIk': "/sddefault.jpg",
      'sATQt': function (_0x5dd34a, _0x1fa017) {
        return _0x5dd34a + _0x1fa017;
      },
      'caHXU': function (_0x14ae3d, _0x36132e) {
        return _0x14ae3d || _0x36132e;
      },
      'MpwVZ': "*\n\u23F3 _Please wait..._",
      'hMLpC': "\u23F3 *Please wait...*",
      'yhQnC': function (_0x5decaa, _0x5634c0) {
        return _0x5decaa(_0x5634c0);
      },
      'dQUzU': function (_0x3d54ae, _0x85381) {
        return _0x3d54ae(_0x85381);
      },
      'EdXlF': "\u274C Download failed: All video sources are currently down. Please try again later.",
      'XpTqi': function (_0x328352, _0x1321e6) {
        return _0x328352 + _0x1321e6;
      },
      'QRyru': function (_0x965d20, _0xc2314c) {
        return _0x965d20 + _0xc2314c;
      },
      'QGfPz': "*\n\n> _Powered by ",
      'CZFOj': "_ \uD83D\uDD25",
      'kmBxn': "[VIDEO] Attempting fast-path direct send...",
      'TtUCb': "video/mp4",
      'PZDbH': ".mp4",
      'zfTrh': "[VIDEO] Fast-path failed. Falling back to FFmpeg...",
      'junCc': "[VIDEO_PROCESS]",
      'XPHkG': function (_0x1e7d04, _0x22b1f7) {
        return _0x1e7d04(_0x22b1f7);
      }
    },
    {
      sock: _0x4010c4,
      msg: _0x32295c,
      jid: _0x22da57,
      args: _0x479b2e,
      reply: _0x4ce044,
      prefix: _0x26343b,
      command: _0x25cf67
    } = _0x3bb5d6,
    _0xb038fe = _0x2a63dd["DGXeY"](_0x26343b, _0x2a63dd["nceWF"]) || _0x2a63dd["bOJEa"](_0x26343b, '') || _0x2a63dd["VOhAW"](_0x26343b, null) ? '' : _0x26343b,
    _0x14139c = '' + _0xb038fe + _0x25cf67,
    _0x2b72c9 = _0x479b2e["join"]('\x20')["trim"]();
  if (!_0x2b72c9) return _0x2a63dd["jTGgs"](_0x4ce044, "\uD83C\uDFAC *Usage:* `" + _0x14139c + " <url or search>`\n_YouTube Link Or Video Name_");
  const _0x1b7836 = config["botName"] || defaults["botName"] || _0x2a63dd["ZeYVi"];
  let _0x2586fd = '',
    _0x546936 = '',
    _0x1733df = '';
  if (_0x2b72c9["startsWith"](_0x2a63dd["Tzjdr"]) || _0x2b72c9["startsWith"](_0x2a63dd["HDzdd"])) _0x2586fd = _0x2b72c9;else {
    await _0x2a63dd["tJSnJ"](_0x4ce044, _0x2a63dd["dhPiB"]);
    const {
      videos: _0xf95e92
    } = await _0x2a63dd["wSCBw"](yts, _0x2b72c9);
    if (!_0xf95e92?.["length"]) return _0x2a63dd["LDqsl"](_0x4ce044, _0x2a63dd["VspGZ"]);
    _0x2586fd = _0xf95e92[0]["url"], _0x546936 = _0xf95e92[0]["title"], _0x1733df = _0xf95e92[0]["thumbnail"];
  }
  if (!_0x2a63dd["tRjdX"](isYtUrl, _0x2586fd)) return _0x2a63dd["LDqsl"](_0x4ce044, _0x2a63dd["jnWAe"]);
  try {
    const _0x563238 = _0x2a63dd["jTGgs"](getYtId, _0x2586fd),
      _0x10570e = _0x1733df || (_0x563238 ? _0x2a63dd["LQuCU"](_0x2a63dd["LQuCU"](_0x2a63dd["IuVSa"], _0x563238), _0x2a63dd["HooIk"]) : null);
    _0x10570e ? await _0x4010c4["sendMessage"](_0x22da57, {
      'image': {
        'url': _0x10570e
      },
      'caption': _0x2a63dd["sATQt"](_0x2a63dd["LQuCU"]('*', _0x2a63dd["caHXU"](_0x546936, _0x2b72c9)), _0x2a63dd["MpwVZ"])
    }, {
      'quoted': _0x32295c
    }) : await _0x2a63dd["wSCBw"](_0x4ce044, _0x2a63dd["hMLpC"]);
  } catch (_0xf5c780) {
    await _0x2a63dd["wSCBw"](_0x4ce044, _0x2a63dd["hMLpC"]);
  }
  let _0x53fac1, _0x5da91a;
  try {
    const _0x742e40 = await _0x2a63dd["yhQnC"](fetchVideoBuffer, _0x2586fd);
    _0x53fac1 = _0x742e40["buffer"], _0x5da91a = _0x742e40["info"];
  } catch (_0x44211a) {
    return _0x2a63dd["dQUzU"](_0x4ce044, _0x2a63dd["EdXlF"]);
  }
  const _0x205619 = _0x5da91a["title"] || _0x546936 || _0x2b72c9,
    _0x18f3de = _0x205619["replace"](/[^\w\s-]/g, '')["trim"](),
    _0xfd298 = _0x2a63dd["XpTqi"](_0x2a63dd["XpTqi"](_0x2a63dd["XpTqi"](_0x2a63dd["QRyru"]('*', _0x205619), _0x2a63dd["QGfPz"]), _0x1b7836), _0x2a63dd["CZFOj"]);
  try {
    console["log"](_0x2a63dd["kmBxn"]), await _0x4010c4["sendMessage"](_0x22da57, {
      'video': _0x53fac1,
      'mimetype': _0x2a63dd["TtUCb"],
      'fileName': _0x2a63dd["LQuCU"](_0x18f3de, _0x2a63dd["PZDbH"]),
      'caption': _0xfd298
    }, {
      'quoted': _0x32295c
    });
    return;
  } catch (_0x183b46) {
    console["log"](_0x2a63dd["zfTrh"], _0x183b46["message"]);
  }
  const _0x4081c2 = path["join"](os["tmpdir"](), "vg_vid_" + Date["now"]() + ".mp4");
  try {
    const _0xbe2eb1 = await new Promise((_0x14de52, _0x21459f) => {
      const _0x36412b = {
          'liuuM': function (_0x20fc68, _0x5dab66) {
            return _0x2a63dd["eNfQx"](_0x20fc68, _0x5dab66);
          },
          'UPiMI': function (_0x474287, _0x38c996) {
            return _0x2a63dd["EqZhp"](_0x474287, _0x38c996);
          },
          'Xaolj': function (_0x4e12ed, _0x329061) {
            return _0x2a63dd["SAFbB"](_0x4e12ed, _0x329061);
          },
          'diqpI': _0x2a63dd["ONBZm"],
          'ZpIQD': function (_0x2b64b3, _0x58e41b) {
            return _0x2a63dd["LDqsl"](_0x2b64b3, _0x58e41b);
          }
        },
        _0x2535db = Readable["from"](_0x53fac1);
      _0x2a63dd["wSCBw"](ffmpeg, _0x2535db)["inputFormat"](_0x2a63dd["VCtvF"])["videoCodec"](_0x2a63dd["iCVKL"])["audioCodec"](_0x2a63dd["BfyzL"])["outputOptions"]([_0x2a63dd["XZXdq"], _0x2a63dd["hYTxv"], _0x2a63dd["tZHux"], _0x2a63dd["Yuols"], _0x2a63dd["ppBXx"], _0x2a63dd["MEZzv"], _0x2a63dd["cgsOS"], _0x2a63dd["IAhGO"]])["format"](_0x2a63dd["VCtvF"])['on'](_0x2a63dd["EsMkO"], () => console["log"]("[FFMPEG] Transcoding..."))['on'](_0x2a63dd["cmTaB"], _0x497735 => {
        if (fs["existsSync"](_0x4081c2)) try {
          fs["unlinkSync"](_0x4081c2);
        } catch (_0x225d34) {}
        _0x36412b["liuuM"](_0x21459f, new Error("FFmpeg crashed: " + _0x497735["message"]));
      })['on'](_0x2a63dd["kleaY"], () => {
        try {
          const _0x52b309 = fs["readFileSync"](_0x4081c2);
          fs["unlinkSync"](_0x4081c2);
          if (_0x36412b["UPiMI"](_0x52b309["length"], 1000)) return _0x36412b["Xaolj"](_0x21459f, new Error(_0x36412b["diqpI"]));
          _0x36412b["Xaolj"](_0x14de52, _0x52b309);
        } catch (_0x5b8215) {
          _0x36412b["ZpIQD"](_0x21459f, new Error("Read failed: " + _0x5b8215["message"]));
        }
      })["saveToFile"](_0x4081c2);
    });
    await _0x4010c4["sendMessage"](_0x22da57, {
      'video': _0xbe2eb1,
      'mimetype': _0x2a63dd["TtUCb"],
      'fileName': _0x2a63dd["QRyru"](_0x18f3de, _0x2a63dd["PZDbH"]),
      'caption': _0xfd298
    }, {
      'quoted': _0x32295c
    });
  } catch (_0x86f184) {
    return console["error"](_0x2a63dd["junCc"], _0x86f184["message"]), _0x2a63dd["XPHkG"](_0x4ce044, "\u274C Failed to process video.\n_Reason: " + _0x86f184["message"] + '_');
  }
};
