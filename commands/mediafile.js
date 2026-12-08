const fetch = require("node-fetch");
module["exports"] = async _0x233ced => {
  const _0x2433e3 = {
      'jLZqK': function (_0x5eb2eb, _0x2d99) {
        return _0x5eb2eb(_0x2d99);
      },
      'VuAlU': "No result",
      'fbkQT': "\u274C Failed to fetch Mediafire file info."
    },
    {
      sock: _0x42ecca,
      msg: _0x257b53,
      args: _0x316382,
      prefix: _0x3b533a
    } = _0x233ced,
    _0x99e63f = _0x316382[0];
  if (!_0x99e63f) return _0x233ced["reply"]("\uD83D\uDCE6 *Mediafire Downloader*\n\nUsage: " + _0x3b533a + "mediafire <url>\nExample: " + _0x3b533a + "mediafire https://www.mediafire.com/file/...");
  try {
    const _0x51f5aa = "https://apiskeith2-production-3020.up.railway.app/download/mfire?url=" + _0x2433e3["jLZqK"](encodeURIComponent, _0x99e63f),
      _0x5015c9 = await _0x2433e3["jLZqK"](fetch, _0x51f5aa),
      _0xe74ef7 = await _0x5015c9["json"]();
    if (!_0xe74ef7["status"] || !_0xe74ef7["result"]) throw new Error(_0x2433e3["VuAlU"]);
    const {
        fileName: _0x2cf735,
        fileType: _0x20413e,
        size: _0x199cb0,
        date: _0x451bdc,
        dl_link: _0x3da74b
      } = _0xe74ef7["result"],
      _0x11cb32 = "\uD83D\uDCE6 *Mediafire File*\n\n\uD83D\uDCC4 *Name:* " + _0x2cf735 + "\n\uD83D\uDCC1 *Type:* " + _0x20413e + "\n\uD83D\uDCCF *Size:* " + _0x199cb0 + "\n\uD83D\uDCC5 *Date:* " + _0x451bdc + "\n\uD83D\uDD17 *Download:* " + _0x3da74b;
    await _0x233ced["reply"](_0x11cb32);
  } catch (_0x3960a9) {
    _0x233ced["reply"](_0x2433e3["fbkQT"]);
  }
};
