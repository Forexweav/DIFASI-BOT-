const axios = require("axios"),
  config = require("../config"),
  defaults = require("../defaults"),
  BASE = "https://apiskeith2-production-3020.up.railway.app";
async function fetchJSON(_0x32c54f, _0x4b46ec = '') {
  const _0x24aa27 = {
      'ZJCDG': function (_0x88db19, _0x2ab149) {
        return _0x88db19(_0x2ab149);
      },
      'RfhpK': "No response"
    },
    _0x577c07 = "https://apiskeith2-production-3020.up.railway.app" + _0x32c54f + (_0x4b46ec ? "?q=" + _0x24aa27["ZJCDG"](encodeURIComponent, _0x4b46ec) : ''),
    {
      data: _0x18ee0c
    } = await axios["get"](_0x577c07, {
      'timeout': 0x3a98
    });
  if (!_0x18ee0c || !_0x18ee0c["status"]) throw new Error(_0x18ee0c?.["error"] || _0x24aa27["RfhpK"]);
  return _0x18ee0c["result"];
}
async function downloadJSON(_0x56ec92, _0x37d516) {
  const _0x498d50 = {
      'CMjHb': function (_0x3797b7, _0x222d90) {
        return _0x3797b7(_0x222d90);
      },
      'AWJGn': "No response"
    },
    _0x90408e = "https://apiskeith2-production-3020.up.railway.app" + _0x56ec92 + "?url=" + _0x498d50["CMjHb"](encodeURIComponent, _0x37d516),
    {
      data: _0x50fa8d
    } = await axios["get"](_0x90408e, {
      'timeout': 0x3a98
    });
  if (!_0x50fa8d || !_0x50fa8d["status"]) throw new Error(_0x50fa8d?.["error"] || _0x498d50["AWJGn"]);
  return _0x50fa8d["result"];
}
async function downloadVideo(_0x200ebc) {
  const _0x2b3b38 = {
      'IdqyB': "arraybuffer",
      'CpQaq': "VanguardMD"
    },
    _0x1f77b6 = await axios["get"](_0x200ebc, {
      'responseType': _0x2b3b38["IdqyB"],
      'timeout': 0x1d4c0,
      'headers': {
        'User-Agent': _0x2b3b38["CpQaq"]
      }
    });
  return Buffer["from"](_0x1f77b6["data"]);
}
async function sendVideo(_0x298d2e, _0x38ec7f, _0x25d172 = '') {
  const _0x3e790a = {
      'oyzLA': "\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16",
      'eWKVb': function (_0xa28722, _0x16b595) {
        return _0xa28722 === _0x16b595;
      },
      'yqwEu': "Empty video buffer",
      'SbCCk': "video/mp4"
    },
    {
      sock: _0x128318,
      msg: _0x175fb2,
      jid: _0x537976
    } = _0x298d2e,
    _0x303d25 = config["botName"] || defaults["botName"] || _0x3e790a["oyzLA"];
  if (!_0x38ec7f || _0x3e790a["eWKVb"](_0x38ec7f["length"], 0)) throw new Error(_0x3e790a["yqwEu"]);
  await _0x128318["sendMessage"](_0x537976, {
    'video': _0x38ec7f,
    'caption': _0x25d172 ? _0x25d172 + "\n\n> _Powered by " + _0x303d25 + '_' : "> _Powered by " + _0x303d25 + '_',
    'mimetype': _0x3e790a["SbCCk"]
  }, {
    'quoted': _0x175fb2
  });
}
module["exports"] = {
  'fetchJSON': fetchJSON,
  'downloadJSON': downloadJSON,
  'downloadVideo': downloadVideo,
  'sendVideo': sendVideo
};
