const {
    resolveTarget
  } = require("../lib/resolveTarget"),
  {
    remDMBan
  } = require("../lib/authStore"),
  DEV = "YOUR_WHATSAPP_NUMBER";
module["exports"] = async _0x353762 => {
  const _0xb04ed8 = {
      'ucIvs': function (_0x470d02, _0x7bfa93) {
        return _0x470d02 && _0x7bfa93;
      },
      'BYGAp': function (_0x5be0e0, _0xfec99c) {
        return _0x5be0e0(_0xfec99c);
      },
      'HAffj': "\u274C *owner and sudo!*",
      'pgfAU': function (_0x3baec9, _0x48748d, _0x5b110f, _0xc85a40, _0x587710, _0x3fceb7) {
        return _0x3baec9(_0x48748d, _0x5b110f, _0xc85a40, _0x587710, _0x3fceb7);
      },
      'PxMcN': "\u274C *Cannot resolve linked device.*\n_Type number directly: .remdmban 256XXXXXXXXX_",
      'BKMvX': "\u274C *No target!* Tag, reply, or provide a number.",
      'iHcfy': function (_0x1a9716, _0x60c196) {
        return _0x1a9716 === _0x60c196;
      },
      'pgjQQ': function (_0x294e72, _0x553ab3) {
        return _0x294e72 + _0x553ab3;
      },
      'sYvqj': "\u2705 *DM BAN LIFTED*\n\uD83D\uDC64 *+",
      'NgCiu': "*\n\u2705 Unblocked from DMs",
      'TjHQq': function (_0x303da0, _0x52d8e) {
        return _0x303da0(_0x52d8e);
      },
      'Wvbyk': function (_0x3976e0, _0xb2d495) {
        return _0x3976e0(_0xb2d495);
      },
      'ldnTJ': "\u26A0\uFE0F *+",
      'LvVVh': " is not in DM ban list!*"
    },
    {
      reply: _0x20f8ab,
      args: _0x52b1b7,
      quoted: _0x3b8981,
      msg: _0x36eeee,
      sock: _0x39c411,
      jid: _0x5e449d,
      isOwner: _0x350d2c,
      isSudo: _0x449401
    } = _0x353762;
  if (_0xb04ed8["ucIvs"](!_0x350d2c, !_0x449401)) return _0xb04ed8["BYGAp"](_0x20f8ab, _0xb04ed8["HAffj"]);
  const _0xa2e0e6 = await _0xb04ed8["pgfAU"](resolveTarget, _0x52b1b7, _0x3b8981, _0x36eeee, _0x39c411, _0x5e449d);
  if (_0xa2e0e6["wasLid"]) return _0xb04ed8["BYGAp"](_0x20f8ab, _0xb04ed8["PxMcN"]);
  if (!_0xa2e0e6["num"]) return _0xb04ed8["BYGAp"](_0x20f8ab, _0xb04ed8["BKMvX"]);
  const _0x23dee4 = _0xa2e0e6["num"];
  if (_0xb04ed8["iHcfy"](_0x23dee4, DEV)) return _0xb04ed8["BYGAp"](_0x20f8ab, _0xb04ed8["pgjQQ"](_0xb04ed8["pgjQQ"](_0xb04ed8["sYvqj"], _0x23dee4), _0xb04ed8["NgCiu"]));
  const _0x53ba78 = _0xb04ed8["TjHQq"](remDMBan, _0x23dee4);
  if (!_0x53ba78) return _0xb04ed8["Wvbyk"](_0x20f8ab, _0xb04ed8["pgjQQ"](_0xb04ed8["pgjQQ"](_0xb04ed8["ldnTJ"], _0x23dee4), _0xb04ed8["LvVVh"]));
  await _0xb04ed8["TjHQq"](_0x20f8ab, _0xb04ed8["pgjQQ"](_0xb04ed8["pgjQQ"](_0xb04ed8["sYvqj"], _0x23dee4), _0xb04ed8["NgCiu"]));
};
