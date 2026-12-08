'use strict';

const path = require("path"),
  {
    MAX_SECONDS,
    downloadMedia,
    toOpus,
    stickerFromBuffer,
    addStickerExif
  } = require("../lib/stickeraudio/media"),
  {
    sendSoundSticker
  } = require("../lib/stickeraudio/send"),
  AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|amr|wma|3gp)$/i;
function unwrap(_0x156dd5) {
  const _0x4df206 = {
    'hhcez': function (_0x29b65b, _0x1fbf46) {
      return _0x29b65b || _0x1fbf46;
    },
    'xMHsm': function (_0x48396a, _0x41411b) {
      return _0x48396a < _0x41411b;
    },
    'YCQPx': function (_0x24945d, _0x2e39d3) {
      return _0x24945d === _0x2e39d3;
    },
    'TTxys': "ephemeralMessage",
    'KTfLp': function (_0x14e02b, _0xf6d06b) {
      return _0x14e02b === _0xf6d06b;
    },
    'nLsYG': "viewOnceMessage",
    'goLBU': function (_0x239230, _0x10e5a1) {
      return _0x239230 === _0x10e5a1;
    },
    'DhgHA': "viewOnceMessageV2",
    'vvdRi': "viewOnceMessageV2Extension",
    'aCIEk': "documentWithCaptionMessage"
  };
  let _0x56816f = _0x4df206["hhcez"](_0x156dd5, {});
  for (let _0x55c4eb = 0; _0x4df206["xMHsm"](_0x55c4eb, 5); _0x55c4eb++) {
    const _0x342b8c = Object["keys"](_0x56816f)[0];
    if (_0x4df206["YCQPx"](_0x342b8c, _0x4df206["TTxys"]) || _0x4df206["KTfLp"](_0x342b8c, _0x4df206["nLsYG"]) || _0x4df206["goLBU"](_0x342b8c, _0x4df206["DhgHA"]) || _0x4df206["YCQPx"](_0x342b8c, _0x4df206["vvdRi"]) || _0x4df206["goLBU"](_0x342b8c, _0x4df206["aCIEk"])) _0x56816f = _0x56816f[_0x342b8c]?.["message"] || _0x56816f[_0x342b8c] || {};else break;
  }
  return _0x56816f;
}
function mediaInfo(_0x48ef8d) {
  const _0x441093 = {
      'bEoDf': function (_0x57db66, _0x4b57f5) {
        return _0x57db66(_0x4b57f5);
      },
      'fzKCZ': "videoMessage",
      'UYPwP': "video",
      'hgoGD': "documentMessage",
      'xhvcM': "document",
      'tsENi': function (_0x4f5999, _0x1aa554) {
        return _0x4f5999 === _0x1aa554;
      },
      'ZNWgq': function (_0x4f76d9, _0x4727a4) {
        return _0x4f76d9(_0x4727a4);
      },
      'muyRm': "video/"
    },
    _0x10d740 = _0x441093["bEoDf"](unwrap, _0x48ef8d);
  for (const [_0x106ba8, _0x2e76c9] of [[_0x441093["fzKCZ"], _0x441093["UYPwP"]], [_0x441093["hgoGD"], _0x441093["xhvcM"]]]) {
    const _0x4eb48c = _0x10d740[_0x106ba8];
    if (!_0x4eb48c) continue;
    if (_0x441093["tsENi"](_0x2e76c9, _0x441093["xhvcM"])) {
      const _0x33323d = _0x441093["bEoDf"](String, _0x4eb48c["mimetype"] || '')["toLowerCase"](),
        _0x5ef01e = _0x441093["ZNWgq"](String, _0x4eb48c["fileName"] || '');
      if (_0x33323d["startsWith"](_0x441093["muyRm"]) || /\.(mp4|mkv|avi|mov)$/i["test"](_0x5ef01e)) return {
        'type': _0x441093["UYPwP"],
        'downloadType': _0x441093["xhvcM"],
        'media': _0x4eb48c,
        'message': _0x10d740
      };
      return {
        'type': _0x441093["xhvcM"],
        'downloadType': _0x441093["xhvcM"],
        'media': _0x4eb48c,
        'message': _0x10d740
      };
    }
    return {
      'type': _0x2e76c9,
      'downloadType': _0x2e76c9,
      'media': _0x4eb48c,
      'message': _0x10d740
    };
  }
  return null;
}
module["exports"] = async function sa2Handler(_0x485338) {
  const _0x105712 = {
      'bOAnK': function (_0x28b3b3, _0x3d4fee) {
        return _0x28b3b3(_0x3d4fee);
      },
      'ObPUQ': function (_0x25161f, _0x2cd773) {
        return _0x25161f(_0x2cd773);
      },
      'aZMGi': function (_0xb9f5e9, _0x2c2cae) {
        return _0xb9f5e9 || _0x2c2cae;
      },
      'DCrZR': function (_0x173056, _0x3b1246) {
        return _0x173056 !== _0x3b1246;
      },
      'PqNxR': "video",
      'tdzam': function (_0x4ab0e1, _0x2aa1f6) {
        return _0x4ab0e1(_0x2aa1f6);
      },
      'ovXHR': "\u274C Please reply to a video. This command only accepts video inputs to extract its own audio.",
      'dZLbr': function (_0x47c692, _0x2cf875) {
        return _0x47c692 === _0x2cf875;
      },
      'FgWQr': function (_0x32b636, _0x354125) {
        return _0x32b636?.(_0x354125);
      },
      'TZiNN': function (_0x617597, _0x5bbcee, _0x4c04f2) {
        return _0x617597(_0x5bbcee, _0x4c04f2);
      },
      'NdMAO': function (_0xab9542, _0x59f19d, _0x3bc661, _0x25fcad) {
        return _0xab9542(_0x59f19d, _0x3bc661, _0x25fcad);
      },
      'niyDK': function (_0x53bacc, _0x5328b9) {
        return _0x53bacc === _0x5328b9;
      },
      'ApEqb': "document",
      'CYYzq': "mp4",
      'HNLMm': function (_0x2dd8e7, _0x30ca6b, _0x50adc2, _0x44340e) {
        return _0x2dd8e7(_0x30ca6b, _0x50adc2, _0x44340e);
      },
      'Echeg': "../config",
      'FXDyq': function (_0x3df851, _0x56701d, _0x58121a, _0x2ab519, _0x5d7d6e, _0x37183f, _0x2c7af2) {
        return _0x3df851(_0x56701d, _0x58121a, _0x2ab519, _0x5d7d6e, _0x37183f, _0x2c7af2);
      },
      'ropoM': "[SA2] Could not delete source video:",
      'ZuZOB': function (_0xf5e3c8, _0x3c76af) {
        return _0xf5e3c8?.(_0x3c76af);
      },
      'gobro': "[SA2] Error:",
      'kblkQ': function (_0x48478b, _0x264487) {
        return _0x48478b(_0x264487);
      }
    },
    {
      sock: _0x2b4ecb,
      msg: _0x55589e,
      jid: _0x230c1e,
      quoted: _0x2842b5,
      reply: _0x59a1f2,
      react: _0x5ec508,
      sender: _0x43a6a9
    } = _0x485338,
    _0x49981b = _0x105712["bOAnK"](mediaInfo, _0x55589e["message"]),
    _0x4e749b = _0x2842b5?.["message"] ? _0x105712["ObPUQ"](mediaInfo, _0x2842b5["message"]) : null,
    _0x270c05 = _0x105712["aZMGi"](_0x49981b, _0x4e749b);
  if (!_0x270c05 || _0x105712["DCrZR"](_0x270c05["type"], _0x105712["PqNxR"])) return _0x105712["tdzam"](_0x59a1f2, _0x105712["ovXHR"]);
  let _0x5c5128 = null;
  if (_0x105712["dZLbr"](_0x49981b?.["type"], _0x105712["PqNxR"])) _0x5c5128 = _0x55589e["key"];else _0x105712["dZLbr"](_0x4e749b?.["type"], _0x105712["PqNxR"]) && _0x2842b5 && (_0x5c5128 = _0x2842b5["key"] || {
    'remoteJid': _0x230c1e,
    'id': _0x2842b5["stanzaId"],
    'participant': _0x2842b5["participant"],
    'fromMe': ![]
  });
  try {
    await _0x105712["FgWQr"](_0x5ec508, '⏳');
    const _0x3b365c = await _0x105712["TZiNN"](downloadMedia, _0x270c05["media"], _0x270c05["downloadType"]),
      _0x3ed2d5 = await _0x105712["NdMAO"](toOpus, _0x3b365c, _0x105712["niyDK"](_0x270c05["downloadType"], _0x105712["ApEqb"]) ? _0x105712["CYYzq"] : _0x105712["CYYzq"], MAX_SECONDS),
      _0x5751f6 = await _0x105712["HNLMm"](stickerFromBuffer, _0x3b365c, _0x105712["PqNxR"], _0x3ed2d5["seconds"]),
      _0x3c3bfc = _0x105712["FgWQr"](require, _0x105712["Echeg"]),
      _0x234660 = await _0x105712["HNLMm"](addStickerExif, _0x5751f6, _0x3c3bfc["stickerPackname"] || _0x3c3bfc["sticker_packname"] || _0x3c3bfc["packname"] || _0x3c3bfc["botName"], _0x3c3bfc["stickerAuthor"] || _0x3c3bfc["sticker_author"] || _0x3c3bfc["author"] || _0x3c3bfc["botName"]);
    await _0x105712["FXDyq"](sendSoundSticker, _0x2b4ecb, _0x230c1e, _0x234660, _0x3ed2d5["buffer"], _0x3ed2d5["seconds"], _0x55589e);
    if (_0x5c5128) try {
      await _0x2b4ecb["sendMessage"](_0x230c1e, {
        'delete': _0x5c5128
      });
    } catch (_0x5044a6) {
      console["warn"](_0x105712["ropoM"], _0x5044a6["message"]);
    }
    await _0x105712["ZuZOB"](_0x5ec508, '✅');
  } catch (_0x1e69e8) {
    console["error"](_0x105712["gobro"], _0x1e69e8?.["stack"] || _0x1e69e8);
    try {
      if (_0x5ec508) await _0x105712["kblkQ"](_0x5ec508, '❌');
    } catch {}
    await _0x105712["ZuZOB"](_0x59a1f2, "\u274C Failed to create sound sticker.\n" + _0x105712["ObPUQ"](String, _0x1e69e8?.["message"] || _0x1e69e8)["slice"](0, 500));
  }
};
