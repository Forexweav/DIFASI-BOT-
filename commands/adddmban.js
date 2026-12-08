const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    addDMBan,
    matchDMBan
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0xe4eb51 => {
  const _0x50cdf2 = {
      'crWoj': function (_0x1f3837, _0x27ef3d) {
        return _0x1f3837 && _0x27ef3d;
      },
      'nTdkG': function (_0x42d1fe, _0x1819d4) {
        return _0x42d1fe(_0x1819d4);
      },
      'qpmma': "\u274C *owner and sudo!*",
      'YnqIY': function (_0x59e4e1, _0x2a310c, _0x14ce54, _0x4f43fe, _0x66cdd2, _0x1052a9) {
        return _0x59e4e1(_0x2a310c, _0x14ce54, _0x4f43fe, _0x66cdd2, _0x1052a9);
      },
      'pWaFR': function (_0x2b8c95, _0x4a8b62) {
        return _0x2b8c95(_0x4a8b62);
      },
      'nvxXY': "\u274C *Cannot resolve linked device.*\n_Type number directly: .adddmban 256XXXXXXXXX_",
      'wFeza': function (_0x3fe8df, _0x1e9c44) {
        return _0x3fe8df(_0x1e9c44);
      },
      'TkbrO': "\u274C *No target!* Tag, reply, or provide a number.",
      'ijVWt': function (_0x40d3b6, _0x23abcc) {
        return _0x40d3b6 === _0x23abcc;
      },
      'mztGo': "\u274C Failed : Cannot Define Properties of Ctx vanguard.js 417",
      'Egzoi': function (_0x252212, _0x3fd3ba) {
        return _0x252212(_0x3fd3ba);
      },
      'JzRZd': function (_0x5bae9d, _0x471362) {
        return _0x5bae9d + _0x471362;
      },
      'OKgyg': "@s.whatsapp.net",
      'wSPMd': function (_0x398845, _0x139ba3) {
        return _0x398845 + _0x139ba3;
      },
      'VfIuh': function (_0x4412b1, _0x2d88fd) {
        return _0x4412b1 + _0x2d88fd;
      },
      'oJRlo': "\u26A0\uFE0F *+",
      'bKOWu': " is already DM banned!*",
      'ueZLo': function (_0x2bdd86, _0x116d90) {
        return _0x2bdd86(_0x116d90);
      },
      'AsmLh': function (_0x5c7c47, _0x3ecffa) {
        return _0x5c7c47 + _0x3ecffa;
      },
      'Bwxtq': function (_0x403a71, _0x294a64) {
        return _0x403a71 + _0x294a64;
      },
      'pKzuI': function (_0x8219c5, _0x361be2) {
        return _0x8219c5 + _0x361be2;
      },
      'ErhjT': function (_0x44670f, _0x1e9222) {
        return _0x44670f + _0x1e9222;
      },
      'nCQtB': function (_0x2f37f4, _0x3bfcc8) {
        return _0x2f37f4 + _0x3bfcc8;
      },
      'hgRNv': function (_0x513755, _0x1778c8) {
        return _0x513755 + _0x1778c8;
      },
      'ZcgwF': "\uD83D\uDD28 *DM BANNED*\n",
      'FPuZT': "\uD83D\uDC64 *+",
      'jCqKq': "\uD83D\uDEAB Blocked *in DMs only*\n",
      'mnbtQ': "\u2705 Still blocked in groups if gban set\n"
    },
    {
      reply: _0x17714d,
      args: _0x2958dd,
      quoted: _0x4a54bb,
      msg: _0x3bcf4a,
      sock: _0x2f3c00,
      jid: _0x5564bb,
      isOwner: _0x4cf8be,
      isSudo: _0x1f0abd
    } = _0xe4eb51;
  if (_0x50cdf2["crWoj"](!_0x4cf8be, !_0x1f0abd)) return _0x50cdf2["nTdkG"](_0x17714d, _0x50cdf2["qpmma"]);
  const _0x314a32 = await _0x50cdf2["YnqIY"](resolveTarget, _0x2958dd, _0x4a54bb, _0x3bcf4a, _0x2f3c00, _0x5564bb);
  if (_0x314a32["wasLid"]) return _0x50cdf2["pWaFR"](_0x17714d, _0x50cdf2["nvxXY"]);
  if (!_0x314a32["num"]) return _0x50cdf2["wFeza"](_0x17714d, _0x50cdf2["TkbrO"]);
  const _0x23fb76 = _0x314a32["num"];
  if (_0x50cdf2["ijVWt"](_0x23fb76, DEV)) return _0x50cdf2["nTdkG"](_0x17714d, _0x50cdf2["mztGo"]);
  if (_0x50cdf2["Egzoi"](matchDMBan, _0x50cdf2["JzRZd"](_0x23fb76, _0x50cdf2["OKgyg"]))) return _0x50cdf2["Egzoi"](_0x17714d, _0x50cdf2["wSPMd"](_0x50cdf2["VfIuh"](_0x50cdf2["oJRlo"], _0x23fb76), _0x50cdf2["bKOWu"]));
  const _0xf4a068 = _0x50cdf2["Egzoi"](addDMBan, _0x23fb76);
  if (!_0xf4a068) return _0x50cdf2["ueZLo"](_0x17714d, _0x50cdf2["AsmLh"](_0x50cdf2["Bwxtq"](_0x50cdf2["oJRlo"], _0x23fb76), _0x50cdf2["bKOWu"]));
  await _0x50cdf2["ueZLo"](_0x17714d, _0x50cdf2["JzRZd"](_0x50cdf2["pKzuI"](_0x50cdf2["ErhjT"](_0x50cdf2["nCQtB"](_0x50cdf2["pKzuI"](_0x50cdf2["hgRNv"](_0x50cdf2["ZcgwF"], _0x50cdf2["FPuZT"]), _0x23fb76), '*\x0a'), _0x50cdf2["jCqKq"]), _0x50cdf2["mnbtQ"]), ''));
};
