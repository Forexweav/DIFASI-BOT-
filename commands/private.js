const config = require("../config");
module["exports"] = async _0x7ee8da => {
  const _0x3b21aa = {
      'onoPj': function (_0x47850b, _0x15069d) {
        return _0x47850b(_0x15069d);
      },
      'TbEbM': "\u274C Only sudo/owner can use this command!",
      'FrnIF': "private",
      'qZpUT': function (_0x4e49d3, _0x11e4c9) {
        return _0x4e49d3 + _0x11e4c9;
      },
      'edfrW': " \u2705 Bot will now respond to *owner/sudo only*\n"
    },
    {
      reply: _0x4cc09b,
      isSudo: _0x219956
    } = _0x7ee8da;
  if (!_0x219956) return _0x3b21aa["onoPj"](_0x4cc09b, _0x3b21aa["TbEbM"]);
  config["mode"] = _0x3b21aa["FrnIF"], await _0x3b21aa["onoPj"](_0x4cc09b, _0x3b21aa["qZpUT"](_0x3b21aa["edfrW"], ''));
};
