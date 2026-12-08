const fetch = require("node-fetch");
module["exports"] = async _0x37878e => {
  const _0x245695 = {
      'uTxPC': function (_0x2b98f4, _0x2d6eef) {
        return _0x2b98f4(_0x2d6eef);
      },
      'ChyMI': function (_0x2ba26b, _0x2fe3e4) {
        return _0x2ba26b(_0x2fe3e4);
      },
      'WujGP': "Failed to fetch video",
      'jcXiL': "\u274C Could not download that Twitter video. Make sure the link is correct."
    },
    {
      sock: _0x432b8e,
      msg: _0x3a81ec,
      args: _0x41c217,
      prefix: _0x505723
    } = _0x37878e,
    _0x375c59 = _0x41c217[0];
  if (!_0x375c59) return _0x37878e["reply"]("\uD83D\uDCE5 *Twitter Downloader*\n\nUsage: " + _0x505723 + "twitter <url>\nExample: " + _0x505723 + "twitter https://twitter.com/...");
  try {
    const _0x545744 = "https://apiskeith2-production-3020.up.railway.app/download/twitter?url=" + _0x245695["uTxPC"](encodeURIComponent, _0x375c59),
      _0x4d3104 = await _0x245695["ChyMI"](fetch, _0x545744),
      _0xbe6c2e = await _0x4d3104["json"]();
    if (!_0xbe6c2e["status"] || !_0xbe6c2e["result"]) throw new Error(_0x245695["WujGP"]);
    await _0x432b8e["sendMessage"](_0x3a81ec["key"]["remoteJid"], {
      'video': {
        'url': _0xbe6c2e["result"]
      },
      'caption': "\uD83C\uDFAC *Twitter Video*\n\uD83D\uDD17 " + _0x375c59
    }, {
      'quoted': _0x3a81ec
    });
  } catch (_0xded15b) {
    _0x37878e["reply"](_0x245695["jcXiL"]);
  }
};
