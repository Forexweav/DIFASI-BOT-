const config = require("../config"),
  defaults = require("../defaults"),
  VALID = ["off", "all", "groups", "dms"];
module["exports"] = async _0x3c2dd1 => {
  const _0x3edbc9 = {
      'dfFuB': function (_0x3c5751, _0x271462) {
        return _0x3c5751(_0x271462);
      },
      'dQbHo': "\u274C Owner/sudo only!",
      'Ytwdc': "off",
      'tObxJ': function (_0x3b2732, _0x30b21a) {
        return _0x3b2732 + _0x30b21a;
      },
      'FQQhs': function (_0x173d6e, _0x301db5) {
        return _0x173d6e + _0x301db5;
      },
      'DTdxr': function (_0xc9aed1, _0x322d4e) {
        return _0xc9aed1 + _0x322d4e;
      },
      'GMjfz': function (_0x2ded59, _0xa77e12) {
        return _0x2ded59 + _0xa77e12;
      },
      'WHaYH': function (_0x9c1120, _0x5cfa39) {
        return _0x9c1120 + _0x5cfa39;
      },
      'pGgVM': function (_0x4a3169, _0x30e866) {
        return _0x4a3169 + _0x30e866;
      },
      'lYyKt': "\u2328\uFE0F *AUTO TYPE*\n",
      'zfyuN': "\uD83D\uDCCD *Current:* ",
      'zVNlY': "*Usage:* .autotype <scope>\n",
      'vXgNW': "\u2022 off    \u2014 disabled\n",
      'ckRqc': "\u2022 all    \u2014 everywhere\n",
      'sRErH': "\u2022 groups \u2014 groups only\n",
      'IZZUR': "\u2022 dms    \u2014 DMs only\n",
      'BuXCB': function (_0x27c82c, _0x4eccea) {
        return _0x27c82c !== _0x4eccea;
      },
      'dInhj': function (_0x20bb1f, _0x4878b4) {
        return _0x20bb1f === _0x4878b4;
      },
      'Pqgvj': "\u274C *OFF* \u2014 Typing indicator disabled\n",
      'tbyBN': function (_0x351fb6, _0x5c6d33) {
        return _0x351fb6 + _0x5c6d33;
      },
      'YjHkU': function (_0x5b1f9b, _0x2ab767) {
        return _0x5b1f9b + _0x2ab767;
      },
      'xHiLJ': function (_0x49e3b8, _0x3f5d03) {
        return _0x49e3b8 + _0x3f5d03;
      },
      'AZqpL': "\u2705 *",
      'QZEbd': "* \u2014 Typing in ",
      'HcoAq': "_Auto Record + RecordType disabled_\n"
    },
    {
      reply: _0x20ca25,
      args: _0x29ad6f,
      isSudo: _0x5d3d85
    } = _0x3c2dd1;
  if (!_0x5d3d85) return _0x3edbc9["dfFuB"](_0x20ca25, _0x3edbc9["dQbHo"]);
  const _0x2dd2e7 = _0x29ad6f[0]?.["toLowerCase"]();
  if (!_0x2dd2e7 || !VALID["includes"](_0x2dd2e7)) {
    const _0x50f1b5 = config["autoType"] ?? defaults["autoType"] ?? _0x3edbc9["Ytwdc"];
    return _0x3edbc9["dfFuB"](_0x20ca25, _0x3edbc9["tObxJ"](_0x3edbc9["FQQhs"](_0x3edbc9["DTdxr"](_0x3edbc9["GMjfz"](_0x3edbc9["tObxJ"](_0x3edbc9["tObxJ"](_0x3edbc9["WHaYH"](_0x3edbc9["pGgVM"](_0x3edbc9["tObxJ"](_0x3edbc9["lYyKt"], _0x3edbc9["zfyuN"]), _0x50f1b5), '\x0a'), _0x3edbc9["zVNlY"]), _0x3edbc9["vXgNW"]), _0x3edbc9["ckRqc"]), _0x3edbc9["sRErH"]), _0x3edbc9["IZZUR"]), ''));
  }
  _0x3edbc9["BuXCB"](_0x2dd2e7, _0x3edbc9["Ytwdc"]) && (config["autoRecord"] = _0x3edbc9["Ytwdc"], config["autoRecordType"] = _0x3edbc9["Ytwdc"]), config["autoType"] = _0x2dd2e7, await _0x3edbc9["dfFuB"](_0x20ca25, _0x3edbc9["tObxJ"](_0x3edbc9["tObxJ"](_0x3edbc9["lYyKt"], _0x3edbc9["dInhj"](_0x2dd2e7, _0x3edbc9["Ytwdc"]) ? _0x3edbc9["Pqgvj"] : _0x3edbc9["tObxJ"](_0x3edbc9["tbyBN"](_0x3edbc9["YjHkU"](_0x3edbc9["xHiLJ"](_0x3edbc9["xHiLJ"](_0x3edbc9["AZqpL"], _0x2dd2e7["toUpperCase"]()), _0x3edbc9["QZEbd"]), _0x2dd2e7), '\x0a'), _0x3edbc9["HcoAq"])), ''));
};
