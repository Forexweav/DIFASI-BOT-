const {
  readData,
  randItem
} = require("../lib/utils");
module["exports"] = async _0xb5aa1d => {
  const _0x34a378 = {
      'HCkez': function (_0x5166c1, _0x336da3) {
        return _0x5166c1(_0x336da3);
      },
      'ksbEl': "memes.json",
      'jROxl': "\u274C No memes found!",
      'FgPwO': function (_0x244874, _0x575789) {
        return _0x244874(_0x575789);
      }
    },
    {
      reply: _0x392f47
    } = _0xb5aa1d,
    _0x3dea17 = _0x34a378["HCkez"](readData, _0x34a378["ksbEl"]);
  if (!_0x3dea17["length"]) return _0x34a378["HCkez"](_0x392f47, _0x34a378["jROxl"]);
  const {
    meme: _0x2008ff
  } = _0x34a378["FgPwO"](randItem, _0x3dea17);
  await _0x34a378["HCkez"](_0x392f47, "\uD83D\uDE02 *Meme*\n\n" + _0x2008ff);
};
