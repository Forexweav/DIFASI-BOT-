const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    remGBan
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x542682 => {
  const _0x142003 = {
      'QTkwz': function (_0x813274, _0x40423b) {
        return _0x813274 && _0x40423b;
      },
      'MgpUc': function (_0x31fbd0, _0x3c28b7) {
        return _0x31fbd0(_0x3c28b7);
      },
      'rKMcR': "\u274C *owner and sudo!*",
      'gGatp': function (_0x3a886c, _0x2826e6, _0x4562c5, _0x2feeac, _0xd58233, _0x43819d) {
        return _0x3a886c(_0x2826e6, _0x4562c5, _0x2feeac, _0xd58233, _0x43819d);
      },
      'Lezba': function (_0x1d2d39, _0x5e4a3c) {
        return _0x1d2d39(_0x5e4a3c);
      },
      'qHCNM': "\u274C *Cannot resolve linked device.*\n_Type number directly: .remgban 256XXXXXXXXX_",
      'WEbBg': function (_0x669393, _0x222a24) {
        return _0x669393(_0x222a24);
      },
      'VlwJN': "\u274C *No target!* Tag, reply, or provide a number.",
      'NOBOf': function (_0xba23bc, _0x170ad3) {
        return _0xba23bc === _0x170ad3;
      },
      'vDQCo': function (_0x518001, _0x4e5285) {
        return _0x518001 + _0x4e5285;
      },
      'nJNAb': "\u2705 *GROUP BAN LIFTED*\n\uD83D\uDC64 *+",
      'cYAKD': "*\n\u2705 Unblocked from groups",
      'AbbDW': function (_0x5b47fb, _0x3e0eb5) {
        return _0x5b47fb(_0x3e0eb5);
      },
      'gsMRq': function (_0x8b0198, _0x5eb62b) {
        return _0x8b0198(_0x5eb62b);
      },
      'Vfhar': function (_0x5e7f48, _0x34e6c2) {
        return _0x5e7f48 + _0x34e6c2;
      },
      'anxyx': "\u26A0\uFE0F *+",
      'azCdn': " is not in group ban list!",
      'afRAo': function (_0x1da4d3, _0x1b04f5) {
        return _0x1da4d3 + _0x1b04f5;
      }
    },
    {
      reply: _0x3abe04,
      args: _0x1955c8,
      quoted: _0xfcc77f,
      msg: _0x2482e0,
      sock: _0x66b21c,
      jid: _0x14c89d,
      isOwner: _0x122a88,
      isSudo: _0x2b0f0c
    } = _0x542682;
  if (_0x142003["QTkwz"](!_0x122a88, !_0x2b0f0c)) return _0x142003["MgpUc"](_0x3abe04, _0x142003["rKMcR"]);
  const _0x2cb582 = await _0x142003["gGatp"](resolveTarget, _0x1955c8, _0xfcc77f, _0x2482e0, _0x66b21c, _0x14c89d);
  if (_0x2cb582["wasLid"]) return _0x142003["Lezba"](_0x3abe04, _0x142003["qHCNM"]);
  if (!_0x2cb582["num"]) return _0x142003["WEbBg"](_0x3abe04, _0x142003["VlwJN"]);
  const _0x247dfb = _0x2cb582["num"];
  if (_0x142003["NOBOf"](_0x247dfb, DEV)) return _0x142003["WEbBg"](_0x3abe04, _0x142003["vDQCo"](_0x142003["vDQCo"](_0x142003["nJNAb"], _0x247dfb), _0x142003["cYAKD"]));
  const _0x49a8fd = _0x142003["AbbDW"](remGBan, _0x247dfb);
  if (!_0x49a8fd) return _0x142003["gsMRq"](_0x3abe04, _0x142003["vDQCo"](_0x142003["Vfhar"](_0x142003["anxyx"], _0x247dfb), _0x142003["azCdn"]));
  await _0x142003["gsMRq"](_0x3abe04, _0x142003["afRAo"](_0x142003["vDQCo"](_0x142003["nJNAb"], _0x247dfb), _0x142003["cYAKD"]));
};
