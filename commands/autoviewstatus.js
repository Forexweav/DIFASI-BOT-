const config = require("../config");
module["exports"] = async _0x590983 => {
  const _0x503f61 = {
      'XSoxA': function (_0x737e6d, _0x10d4f4) {
        return _0x737e6d(_0x10d4f4);
      },
      'WhgWN': "\u274C Only sudo/owner can use this command!",
      'xwjWP': "off",
      'rVWxZ': function (_0x11ba29, _0x525d75) {
        return _0x11ba29(_0x525d75);
      },
      'cdyVc': function (_0x304d27, _0x35d30a) {
        return _0x304d27 + _0x35d30a;
      },
      'mZxrt': function (_0x2098f0, _0x1d4589) {
        return _0x2098f0 + _0x1d4589;
      },
      'dHBIS': function (_0x51317c, _0x299fca) {
        return _0x51317c + _0x299fca;
      },
      'qftoo': function (_0x427a0b, _0xce82e3) {
        return _0x427a0b + _0xce82e3;
      },
      'CtghO': "\uD83D\uDC41\uFE0F *AUTO VIEW STATUS*\n",
      'LZaFt': "\u274C Usage: *.autoviewstatus on/off*\n",
      'prppQ': "\uD83D\uDCCD *Current:* ",
      'TyIhy': "OFF",
      'RdZaL': function (_0x3c7da3, _0x1e3b63) {
        return _0x3c7da3 === _0x1e3b63;
      },
      'bVYZh': function (_0x5d9d71, _0x51f2b3) {
        return _0x5d9d71(_0x51f2b3);
      },
      'dYMrL': "\u2705 *ON* \u2014 Bot will automatically view all statuses\n",
      'PHkTm': "\u274C *OFF* \u2014 Statuses will not be auto-viewed\n"
    },
    {
      reply: _0x305f68,
      args: _0x5d888b,
      isSudo: _0x461dd1
    } = _0x590983;
  if (!_0x461dd1) return _0x503f61["XSoxA"](_0x305f68, _0x503f61["WhgWN"]);
  const _0x5758a4 = _0x5d888b[0]?.["toLowerCase"]();
  if (!_0x5758a4 || !['on', _0x503f61["xwjWP"]]["includes"](_0x5758a4)) return _0x503f61["rVWxZ"](_0x305f68, _0x503f61["cdyVc"](_0x503f61["cdyVc"](_0x503f61["mZxrt"](_0x503f61["dHBIS"](_0x503f61["qftoo"](_0x503f61["CtghO"], _0x503f61["LZaFt"]), _0x503f61["prppQ"]), config["autoViewStatus"] ? 'ON' : _0x503f61["TyIhy"]), '\x0a'), ''));
  config["autoViewStatus"] = _0x503f61["RdZaL"](_0x5758a4, 'on'), await _0x503f61["bVYZh"](_0x305f68, _0x503f61["cdyVc"](_0x503f61["qftoo"](_0x503f61["CtghO"], config["autoViewStatus"] ? _0x503f61["dYMrL"] : _0x503f61["PHkTm"]), ''));
};
