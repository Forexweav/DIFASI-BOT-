const fetch = require("node-fetch");
module["exports"] = async _0x3328a6 => {
  const _0x169b7c = {
      'rmqSE': function (_0x485838, _0x2c3049) {
        return _0x485838(_0x2c3049);
      },
      'YkrKl': "No result",
      'iFLDq': "\u274C No media found at that link.",
      'hhBaa': "\u274C Failed to download Pinterest content."
    },
    {
      sock: _0x20357e,
      msg: _0x3ae491,
      args: _0x265233,
      prefix: _0x5f5482
    } = _0x3328a6,
    _0x3143b2 = _0x265233[0];
  if (!_0x3143b2) return _0x3328a6["reply"]("\uD83D\uDCCC *Pinterest Downloader*\n\nUsage: " + _0x5f5482 + "pinterest <url>\nExample: " + _0x5f5482 + "pinterest https://pin.it/...");
  try {
    const _0x52f566 = "https://apiskeith2-production-3020.up.railway.app/download/pindl3?url=" + _0x169b7c["rmqSE"](encodeURIComponent, _0x3143b2),
      _0x18e35c = await _0x169b7c["rmqSE"](fetch, _0x52f566),
      _0x52f43a = await _0x18e35c["json"]();
    if (!_0x52f43a["status"] || !_0x52f43a["result"]) throw new Error(_0x169b7c["YkrKl"]);
    const {
      image: _0x4772a5,
      video: _0x148f60,
      thumb: _0x3af311
    } = _0x52f43a["result"];
    if (_0x148f60) await _0x20357e["sendMessage"](_0x3ae491["key"]["remoteJid"], {
      'video': {
        'url': _0x148f60
      },
      'caption': "\uD83D\uDCCC *Pinterest Video*"
    }, {
      'quoted': _0x3ae491
    });else _0x4772a5 ? await _0x20357e["sendMessage"](_0x3ae491["key"]["remoteJid"], {
      'image': {
        'url': _0x4772a5
      },
      'caption': "\uD83D\uDCCC *Pinterest Image*"
    }, {
      'quoted': _0x3ae491
    }) : _0x3328a6["reply"](_0x169b7c["iFLDq"]);
  } catch (_0x23488b) {
    _0x3328a6["reply"](_0x169b7c["hhBaa"]);
  }
};
