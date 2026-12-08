const {
    processMedia
  } = require("../lib/convertStudio"),
  fs = require('fs'),
  os = require('os'),
  path = require("path"),
  {
    exec
  } = require("child_process"),
  {
    promisify
  } = require("util"),
  execAsync = promisify(exec);
async function execute(_0x460640) {
  const _0x679b1f = {
      'QAUmx': function (_0x189954, _0x331fa8, _0x18df71) {
        return _0x189954(_0x331fa8, _0x18df71);
      },
      'KoBIQ': "tomp3",
      'YsYDa': function (_0x5e135d, _0x3dfbe8) {
        return _0x5e135d(_0x3dfbe8);
      },
      'UCkNp': "audio.mp3"
    },
    _0x5852c0 = await _0x679b1f["QAUmx"](processMedia, _0x460640, _0x679b1f["KoBIQ"]);
  if (!_0x5852c0) return;
  try {
    let _0x5d2344 = _0x5852c0["seconds"] || 0;
    if (!_0x5d2344 && _0x5852c0["buffer"]) {
      const _0x405869 = path["join"](os["tmpdir"](), "tomp3_" + Date["now"]() + ".mp3");
      try {
        fs["writeFileSync"](_0x405869, _0x5852c0["buffer"]);
        const {
          stdout: _0x40f455
        } = await _0x679b1f["YsYDa"](execAsync, "ffprobe -v error -show_entries format=duration -of csv=p=0 \"" + _0x405869 + '\x22');
        _0x5d2344 = Math["floor"](_0x679b1f["YsYDa"](parseFloat, _0x40f455) || 0);
      } catch {}
      try {
        fs["unlinkSync"](_0x405869);
      } catch {}
    }
    await _0x460640["sock"]["sendMessage"](_0x460640["jid"], {
      'audio': _0x5852c0["buffer"],
      'mimetype': _0x5852c0["mimetype"],
      'fileName': _0x679b1f["UCkNp"],
      'seconds': _0x5d2344,
      'ptt': ![]
    }, {
      'quoted': _0x460640["msg"]
    });
  } catch (_0x16561b) {
    await _0x460640["reply"]("\u274C Failed to send audio: " + _0x16561b["message"]);
  }
}
module["exports"] = execute, module["exports"]["execute"] = execute, module["exports"]["name"] = "tomp3", module["exports"]["aliases"] = ["toaudio", "tomp3audio"], module["exports"]["category"] = "tools";
