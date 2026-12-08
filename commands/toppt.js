'use strict';

const {
    downloadContentFromMessage
  } = require("@whiskeysockets/baileys"),
  ffmpeg = require("fluent-ffmpeg"),
  ffmpegPath = process["env"]["FFMPEG_PATH"] || "ffmpeg",
  {
    Readable,
    PassThrough
  } = require("stream");
ffmpeg["setFfmpegPath"](ffmpegPath);
const convertToVoiceNote = _0x47ce93 => {
  const _0x43fab2 = {
    'huEGt': "data",
    'bLavB': "end",
    'GFFst': "error",
    'rDUOu': function (_0x2951ae, _0x1fc7d9) {
      return _0x2951ae(_0x1fc7d9);
    },
    'CvETD': "libopus",
    'NAAdL': "64k",
    'oeOLd': "ogg"
  };
  return new Promise((_0x1a152a, _0x3ad3ca) => {
    const _0x58f4ca = new PassThrough(),
      _0x537b00 = [];
    _0x58f4ca['on'](_0x43fab2["huEGt"], _0x31aebd => _0x537b00["push"](_0x31aebd)), _0x58f4ca['on'](_0x43fab2["bLavB"], () => _0x1a152a(Buffer["concat"](_0x537b00))), _0x58f4ca['on'](_0x43fab2["GFFst"], _0x3ad3ca), _0x43fab2["rDUOu"](ffmpeg, Readable["from"](_0x47ce93))["noVideo"]()["audioCodec"](_0x43fab2["CvETD"])["audioChannels"](1)["audioFrequency"](48000)["audioBitrate"](_0x43fab2["NAAdL"])["format"](_0x43fab2["oeOLd"])['on'](_0x43fab2["GFFst"], _0x211571 => _0x3ad3ca(new Error("FFmpeg failed: " + _0x211571["message"])))["pipe"](_0x58f4ca, {
      'end': !![]
    });
  });
};
module["exports"] = async _0x40325d => {
  const _0x39b56b = {
      'ztoBq': function (_0x39c007, _0x4ee43e) {
        return _0x39c007(_0x4ee43e);
      },
      'FvbIB': "\uD83C\uDFA4 *To Voice Note*\n\nReply to an audio file or a video to convert it to a WhatsApp voice note.",
      'rdbJK': function (_0x22498c, _0x5e79b3) {
        return _0x22498c === _0x5e79b3;
      },
      'hxJfX': "videoMessage",
      'EIKIR': "video",
      'VGIsP': ".mp4",
      'zxOBt': function (_0x24ee72, _0x201151) {
        return _0x24ee72 === _0x201151;
      },
      'ddhZt': "audioMessage",
      'DgHWP': "audio",
      'IZACs': ".mp3",
      'ruidV': "documentMessage",
      'SzveD': "document",
      'ruhVq': "\u274C Please reply to a video or audio file (not a photo/sticker).",
      'ACPCw': "\uD83C\uDF99\uFE0F",
      'kVlBp': function (_0x1e7842, _0x15a013, _0x2ff9a7) {
        return _0x1e7842(_0x15a013, _0x2ff9a7);
      },
      'LwhVF': function (_0x3a2348, _0x5b7d54) {
        return _0x3a2348 === _0x5b7d54;
      },
      'opfqR': "Downloaded file is empty or too large.",
      'DxKqE': function (_0x3454a2, _0x121dce) {
        return _0x3454a2 === _0x121dce;
      },
      'CUFkM': "Conversion resulted in an empty file.",
      'WfIDW': "audio/ogg; codecs=opus",
      'Shvrb': "[TOPPT]",
      'VqcDU': function (_0x4c0adc, _0x1ddac6) {
        return _0x4c0adc(_0x1ddac6);
      }
    },
    {
      sock: _0x4e6fe7,
      msg: _0x7615bd,
      jid: _0x352a65,
      quoted: _0x2cc25d,
      reply: _0x308383,
      react: _0x23be56
    } = _0x40325d;
  if (!_0x2cc25d || !_0x2cc25d["message"]) return _0x39b56b["ztoBq"](_0x308383, _0x39b56b["FvbIB"]);
  let _0x8fae8c = _0x2cc25d["message"];
  if (_0x8fae8c["groupStatusMessageV2"]?.["message"]) _0x8fae8c = _0x8fae8c["groupStatusMessageV2"]["message"];
  if (_0x8fae8c["viewOnceMessageV2"]?.["message"]) _0x8fae8c = _0x8fae8c["viewOnceMessageV2"]["message"];
  const _0x280260 = Object["keys"](_0x8fae8c)[0];
  let _0x4b2af4 = null,
    _0x416048 = null,
    _0x379fd4 = '';
  if (_0x39b56b["rdbJK"](_0x280260, _0x39b56b["hxJfX"])) _0x4b2af4 = _0x8fae8c["videoMessage"], _0x416048 = _0x39b56b["EIKIR"], _0x379fd4 = _0x39b56b["VGIsP"];else {
    if (_0x39b56b["zxOBt"](_0x280260, _0x39b56b["ddhZt"])) _0x4b2af4 = _0x8fae8c["audioMessage"], _0x416048 = _0x39b56b["DgHWP"], _0x379fd4 = _0x39b56b["IZACs"];else {
      if (_0x39b56b["zxOBt"](_0x280260, _0x39b56b["ruidV"])) {
        const _0x134779 = _0x8fae8c["documentMessage"]["mimetype"] || '';
        if (_0x134779["includes"](_0x39b56b["EIKIR"])) _0x4b2af4 = _0x8fae8c["documentMessage"], _0x416048 = _0x39b56b["SzveD"], _0x379fd4 = _0x39b56b["VGIsP"];else _0x134779["includes"](_0x39b56b["DgHWP"]) && (_0x4b2af4 = _0x8fae8c["documentMessage"], _0x416048 = _0x39b56b["SzveD"], _0x379fd4 = _0x39b56b["IZACs"]);
      }
    }
  }
  if (!_0x4b2af4) return _0x39b56b["ztoBq"](_0x308383, _0x39b56b["ruhVq"]);
  await _0x39b56b["ztoBq"](_0x23be56, _0x39b56b["ACPCw"]);
  try {
    const _0x431cfc = await _0x39b56b["kVlBp"](downloadContentFromMessage, _0x4b2af4, _0x416048),
      _0x32e0b4 = [];
    for await (const _0x2c38a0 of _0x431cfc) _0x32e0b4["push"](_0x2c38a0);
    const _0x4b990e = Buffer["concat"](_0x32e0b4);
    if (!_0x4b990e || _0x39b56b["LwhVF"](_0x4b990e["length"], 0)) throw new Error(_0x39b56b["opfqR"]);
    const _0x2d4332 = await _0x39b56b["ztoBq"](convertToVoiceNote, _0x4b990e);
    if (_0x39b56b["DxKqE"](_0x2d4332["length"], 0)) throw new Error(_0x39b56b["CUFkM"]);
    await _0x4e6fe7["sendMessage"](_0x352a65, {
      'audio': _0x2d4332,
      'mimetype': _0x39b56b["WfIDW"],
      'ptt': !![]
    }, {
      'quoted': _0x7615bd
    }), await _0x39b56b["ztoBq"](_0x23be56, '✅'), _0x39b56b["kVlBp"](setTimeout, () => {
      _0x4e6fe7["sendMessage"](_0x352a65, {
        'react': {
          'text': '',
          'key': _0x7615bd["key"]
        }
      })["catch"](() => {});
    }, 3000);
  } catch (_0x4ab9db) {
    return console["error"](_0x39b56b["Shvrb"], _0x4ab9db["message"]), await _0x39b56b["VqcDU"](_0x23be56, '❌'), _0x39b56b["ztoBq"](_0x308383, "\u274C Failed to convert to voice note.\n_Reason: " + _0x4ab9db["message"] + '_');
  }
};
