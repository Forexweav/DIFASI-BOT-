const config = require("../config"),
  defaults = require("../defaults");
module["exports"] = async _0x35d7eb => {
  const _0x1ca97d = {
      'hDkPm': "@s.whatsapp.net",
      'HVbxT': function (_0x137f1d, _0x50893c) {
        return _0x137f1d + _0x50893c;
      },
      'ifGWc': function (_0x558a65, _0x5b6996) {
        return _0x558a65 + _0x5b6996;
      },
      'MUMrd': ". +",
      'AmVMb': function (_0x127ad4, _0x168a55) {
        return _0x127ad4(_0x168a55);
      },
      'XDieY': "\u274C Only sudo/owner can use this command!",
      'LcpfH': function (_0x4716dc, _0x38f45e) {
        return _0x4716dc(_0x38f45e);
      },
      'TXZYg': "\u23F3 *Fetching block list...*",
      'lNYlD': function (_0x4ef531, _0x2bca2d) {
        return _0x4ef531 === _0x2bca2d;
      },
      'eOfZL': function (_0x4af56b, _0x410bac) {
        return _0x4af56b + _0x410bac;
      },
      'DSVcs': "\uD83D\uDEAB *BLOCKED NUMBERS*\n",
      'sedqe': "\u2705 No blocked numbers!\n",
      'nGdiX': function (_0x204c23, _0x5304bd) {
        return _0x204c23(_0x5304bd);
      },
      'sFKiE': "\uD83D\uDCCA *Total:* ",
      'tMGdG': " blocked\n",
      'clpbl': function (_0x13343c, _0x18ea27) {
        return _0x13343c(_0x18ea27);
      },
      'tSXOg': "\u274C Failed to fetch block list: "
    },
    {
      reply: _0x166e51,
      sock: _0x9ae68b,
      isSudo: _0x419d0c
    } = _0x35d7eb;
  if (!_0x419d0c) return _0x1ca97d["AmVMb"](_0x166e51, _0x1ca97d["XDieY"]);
  await _0x1ca97d["LcpfH"](_0x166e51, _0x1ca97d["TXZYg"]);
  try {
    const _0x409f63 = await _0x9ae68b["fetchBlocklist"]();
    if (!_0x409f63 || _0x1ca97d["lNYlD"](_0x409f63["length"], 0)) return _0x1ca97d["AmVMb"](_0x166e51, _0x1ca97d["ifGWc"](_0x1ca97d["eOfZL"](_0x1ca97d["DSVcs"], _0x1ca97d["sedqe"]), ''));
    const _0x1d19bd = _0x409f63["map"]((_0x59c24b, _0x3d78d0) => {
      const _0x398c1d = _0x59c24b["replace"](_0x1ca97d["hDkPm"], '');
      return _0x1ca97d["HVbxT"](_0x1ca97d["HVbxT"](_0x1ca97d["HVbxT"]('', _0x1ca97d["ifGWc"](_0x3d78d0, 1)), _0x1ca97d["MUMrd"]), _0x398c1d);
    })["join"]('\x0a');
    await _0x1ca97d["nGdiX"](_0x166e51, _0x1ca97d["eOfZL"](_0x1ca97d["ifGWc"](_0x1ca97d["ifGWc"](_0x1ca97d["HVbxT"](_0x1ca97d["HVbxT"](_0x1ca97d["ifGWc"](_0x1ca97d["DSVcs"], _0x1ca97d["sFKiE"]), _0x409f63["length"]), _0x1ca97d["tMGdG"]), _0x1d19bd), '\x0a'), ''));
  } catch (_0x454a4f) {
    await _0x1ca97d["clpbl"](_0x166e51, _0x1ca97d["eOfZL"](_0x1ca97d["tSXOg"], _0x454a4f["message"]));
  }
};
