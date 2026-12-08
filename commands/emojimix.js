const axios = require("axios"),
  fs = require('fs'),
  path = require("path"),
  {
    exec
  } = require("child_process"),
  {
    tmpdir
  } = require('os'),
  TENOR_KEY = "" + "" + (process.env["TENOR_API_KEY"] || "") + "";
module["exports"] = async _0x13885d => {
  const _0x32ec65 = {
      'pKhPi': function (_0x3b3a76, _0x2973cb, _0x24a2a2) {
        return _0x3b3a76(_0x2973cb, _0x24a2a2);
      },
      'eMgyZ': function (_0x17da8a, _0x10cde6) {
        return _0x17da8a(_0x10cde6);
      },
      'ZTejS': function (_0x1da028, _0xaea073) {
        return _0x1da028 + _0xaea073;
      },
      'XLDiy': "\uD83C\uDFB4 *EMOJIMIX*\n",
      'vyDMC': "_Usage: .emojimix \uD83D\uDE0E+\uD83E\uDD70_\n",
      'vcoAu': "_Separate emojis with a + sign_\n",
      'HuFoE': function (_0x15fe15, _0x3ef4a5) {
        return _0x15fe15 + _0x3ef4a5;
      },
      'nBRzw': function (_0x4f0746, _0x5ae7b2) {
        return _0x4f0746 + _0x5ae7b2;
      },
      'aZJfI': "\u2733\uFE0F Separate emojis with a *+* sign\n",
      'kbDKR': "_Example: .emojimix \uD83D\uDE0E+\uD83E\uDD70_\n",
      'uYVkt': function (_0x2f5e56, _0x551d6a) {
        return _0x2f5e56 || _0x551d6a;
      },
      'dJvEQ': function (_0xc3a4cb, _0x42b6a8) {
        return _0xc3a4cb + _0x42b6a8;
      },
      'Ynyiu': function (_0x273c50, _0x539a5f) {
        return _0x273c50 + _0x539a5f;
      },
      'xnduF': "\u274C Please provide two emojis!\n",
      'Hqtgm': function (_0x2f5426) {
        return _0x2f5426();
      },
      'itkXB': function (_0x2666c7) {
        return _0x2666c7();
      },
      'LgaoL': function (_0x2bc102, _0x413548) {
        return _0x2bc102 + _0x413548;
      },
      'VuDPc': function (_0x1d470, _0x6271af) {
        return _0x1d470(_0x6271af);
      },
      'cSRnx': function (_0xb99cce, _0x58b2c5) {
        return _0xb99cce(_0x58b2c5);
      },
      'UliLp': function (_0x243c40, _0x46728e) {
        return _0x243c40(_0x46728e);
      },
      'aGupx': "\u274C These emojis cannot be mixed! Try different ones. \uD83C\uDFB4",
      'HBIUy': "arraybuffer",
      'pKBPi': function (_0x26b42c, _0x59904e) {
        return _0x26b42c + _0x59904e;
      },
      'uMnLY': function (_0x48d6d4, _0x24e8a5) {
        return _0x48d6d4 + _0x24e8a5;
      },
      'BVXDp': "\u274C Failed to mix emojis!\n",
      'PdKOF': "_Make sure you are using valid emojis_\n"
    },
    {
      sock: _0x2579b1,
      msg: _0x12611e,
      jid: _0x1fb279,
      args: _0x255a08,
      reply: _0x26ee56
    } = _0x13885d,
    _0x426552 = _0x255a08["join"]('\x20')["trim"]();
  if (!_0x426552) return _0x32ec65["eMgyZ"](_0x26ee56, _0x32ec65["ZTejS"](_0x32ec65["ZTejS"](_0x32ec65["ZTejS"](_0x32ec65["XLDiy"], _0x32ec65["vyDMC"]), _0x32ec65["vcoAu"]), ''));
  if (!_0x426552["includes"]('+')) return _0x32ec65["eMgyZ"](_0x26ee56, _0x32ec65["HuFoE"](_0x32ec65["ZTejS"](_0x32ec65["nBRzw"](_0x32ec65["XLDiy"], _0x32ec65["aZJfI"]), _0x32ec65["kbDKR"]), ''));
  const [_0x47ff01, _0x24046e] = _0x426552["split"]('+')["map"](_0x3f2b4a => _0x3f2b4a["trim"]());
  if (_0x32ec65["uYVkt"](!_0x47ff01, !_0x24046e)) return _0x32ec65["eMgyZ"](_0x26ee56, _0x32ec65["dJvEQ"](_0x32ec65["HuFoE"](_0x32ec65["Ynyiu"](_0x32ec65["XLDiy"], _0x32ec65["xnduF"]), _0x32ec65["kbDKR"]), ''));
  const _0x1f3e89 = Date["now"](),
    _0x198ca6 = path["join"](_0x32ec65["Hqtgm"](tmpdir), "vanguard_emojimix_" + _0x1f3e89 + ".png"),
    _0x4d04f1 = path["join"](_0x32ec65["itkXB"](tmpdir), "vanguard_emojimix_" + _0x1f3e89 + ".webp");
  try {
    const {
      data: _0x285352
    } = await axios["get"](_0x32ec65["dJvEQ"](_0x32ec65["ZTejS"](_0x32ec65["LgaoL"]("" + "https://tenor.googleapis.com/v2/featured?key=" + (process.env["TENOR_API_KEY"] || "") + "", "&contentfilter=high&media_filter=png_transparent"), "&component=proactive&collection=emoji_kitchen_v5"), "&q=" + _0x32ec65["VuDPc"](encodeURIComponent, _0x47ff01) + '_' + _0x32ec65["cSRnx"](encodeURIComponent, _0x24046e)), {
      'timeout': 0x3a98
    });
    if (!_0x285352["results"]?.["length"]) return _0x32ec65["UliLp"](_0x26ee56, _0x32ec65["aGupx"]);
    const _0x3df03c = _0x285352["results"][0]["url"],
      {
        data: _0x4a5198
      } = await axios["get"](_0x3df03c, {
        'responseType': _0x32ec65["HBIUy"],
        'timeout': 0x3a98
      });
    fs["writeFileSync"](_0x198ca6, Buffer["from"](_0x4a5198)), await new Promise((_0x66d2ee, _0x59ac35) => {
      _0x32ec65["pKhPi"](exec, "ffmpeg -y -i \"" + _0x198ca6 + "\" -vf \"scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000\" \"" + _0x4d04f1 + '\x22', _0xc1a148 => _0xc1a148 ? _0x59ac35(_0xc1a148) : _0x66d2ee());
    });
    const _0x1a9f91 = fs["readFileSync"](_0x4d04f1);
    await _0x2579b1["sendMessage"](_0x1fb279, {
      'sticker': _0x1a9f91
    }, {
      'quoted': _0x12611e
    });
  } catch (_0x47430f) {
    await _0x32ec65["eMgyZ"](_0x26ee56, _0x32ec65["dJvEQ"](_0x32ec65["pKBPi"](_0x32ec65["uMnLY"](_0x32ec65["pKBPi"](_0x32ec65["XLDiy"], _0x32ec65["BVXDp"]), _0x32ec65["PdKOF"]), _0x32ec65["kbDKR"]), ''));
  } finally {
    try {
      fs["unlinkSync"](_0x198ca6);
    } catch (_0x502459) {}
    try {
      fs["unlinkSync"](_0x4d04f1);
    } catch (_0x3d67cb) {}
  }
};
