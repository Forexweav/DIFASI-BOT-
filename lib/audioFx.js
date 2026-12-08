'use strict';

const {
    spawn
  } = require("child_process"),
  ffmpegPath = process["env"]["FFMPEG_PATH"] || "ffmpeg",
  {
    downloadMediaMessage
  } = require("@whiskeysockets/baileys");
module["exports"] = async function applyAudioFx(_0x3d725f, _0x4b7b51, _0x255375) {
  const _0x3940e0 = {
      'aGxFU': function (_0xc1ae3, _0x452250) {
        return _0xc1ae3 === _0x452250;
      },
      'NcFDi': function (_0x25089b, _0x49bce2) {
        return _0x25089b > _0x49bce2;
      },
      'NfZsE': "audio/mp4",
      'NdWsS': function (_0x4a83f0, _0x3e7a50) {
        return _0x4a83f0(_0x3e7a50);
      },
      'ZZgGI': "[AUDIOFX]",
      'SEzXQ': "\u274C Failed to process audio.",
      'uCcPq': function (_0xbbc5f0, _0x5622dd) {
        return _0xbbc5f0(_0x5622dd);
      },
      'iDgup': function (_0x20f459, _0x14b07b, _0xa210e4, _0x5023b6, _0x3d61f5) {
        return _0x20f459(_0x14b07b, _0xa210e4, _0x5023b6, _0x3d61f5);
      },
      'hFEkg': "buffer",
      'XDmHs': function (_0x5781b6, _0x604fe3, _0x4ed8da) {
        return _0x5781b6(_0x604fe3, _0x4ed8da);
      },
      'FVloJ': "pipe:0",
      'zOoeV': "-af",
      'RubKH': "mp3",
      'UNySX': "pipe:1",
      'eNEzd': "data",
      'ZkREw': "error",
      'BRSyU': "close",
      'RYYTV': "\u274C Error downloading audio."
    },
    {
      sock: _0x39c7c8,
      msg: _0x218514,
      jid: _0x4df6ec,
      quoted: _0x49fc1,
      reply: _0xed4db,
      react: _0x5dbfa8
    } = _0x3d725f;
  if (!_0x49fc1 || !_0x49fc1["message"]?.["audioMessage"]) return _0x3940e0["uCcPq"](_0xed4db, "\uD83C\uDFB5 Reply to a voice note or audio file to apply *" + _0x4b7b51 + "* effect.");
  await _0x3940e0["uCcPq"](_0x5dbfa8, '🎧');
  try {
    const _0x128c24 = await _0x3940e0["iDgup"](downloadMediaMessage, _0x49fc1, _0x3940e0["hFEkg"], {}, {
        'logger': console
      }),
      _0x1d029e = _0x3940e0["XDmHs"](spawn, ffmpegPath, ['-i', _0x3940e0["FVloJ"], _0x3940e0["zOoeV"], _0x255375, '-f', _0x3940e0["RubKH"], _0x3940e0["UNySX"]]),
      _0x362460 = [],
      _0x294b88 = [];
    _0x1d029e["stdout"]['on'](_0x3940e0["eNEzd"], _0x53dc0d => _0x362460["push"](_0x53dc0d)), _0x1d029e["stderr"]['on'](_0x3940e0["eNEzd"], _0x36f1af => _0x294b88["push"](_0x36f1af)), _0x1d029e["stdin"]['on'](_0x3940e0["ZkREw"], () => {}), _0x1d029e['on'](_0x3940e0["BRSyU"], async _0x639fac => {
      _0x3940e0["aGxFU"](_0x639fac, 0) && _0x3940e0["NcFDi"](_0x362460["length"], 0) ? (await _0x39c7c8["sendMessage"](_0x4df6ec, {
        'audio': Buffer["concat"](_0x362460),
        'mimetype': _0x3940e0["NfZsE"],
        'ptt': !![]
      }, {
        'quoted': _0x218514
      }), await _0x3940e0["NdWsS"](_0x5dbfa8, '✅')) : (console["error"](_0x3940e0["ZZgGI"], Buffer["concat"](_0x294b88)["toString"]()), await _0x3940e0["NdWsS"](_0x5dbfa8, '❌'), _0x3940e0["NdWsS"](_0xed4db, _0x3940e0["SEzXQ"]));
    }), _0x1d029e["stdin"]["write"](_0x128c24), _0x1d029e["stdin"]["end"]();
  } catch (_0x1db7b2) {
    console["error"](_0x3940e0["ZZgGI"], _0x1db7b2["message"]), await _0x3940e0["NdWsS"](_0x5dbfa8, '❌'), _0x3940e0["uCcPq"](_0xed4db, _0x3940e0["RYYTV"]);
  }
};
