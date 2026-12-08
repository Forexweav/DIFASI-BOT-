const {
  jidToNum
} = require("../lib/utils");
module["exports"] = async _0xef2f04 => {
  const _0x2b41d3 = {
      'mHolO': function (_0xae7b82, _0x5140e3) {
        return _0xae7b82 && _0x5140e3;
      },
      'qbxkF': function (_0x49d07d, _0x1b9bf4) {
        return _0x49d07d(_0x1b9bf4);
      },
      'czZhr': "\u274C Only owner and sudo users can use this command!",
      'eKvIk': function (_0x2770d4, _0xc844b8) {
        return _0x2770d4(_0xc844b8);
      },
      'SwrkG': "\u274C Mention or reply to someone to unblock!\n_Example: .unblock @user_",
      'CAiPL': function (_0x53e0b1, _0x406648) {
        return _0x53e0b1 + _0x406648;
      },
      'rRHba': function (_0x2c0dd5, _0x315a49) {
        return _0x2c0dd5 + _0x315a49;
      },
      'mWxps': "\u274E _@",
      'HmwTV': " is already not blocked_",
      'sTXen': "unblock",
      'VKpGd': function (_0x260e2a, _0x1ed172) {
        return _0x260e2a + _0x1ed172;
      },
      'ZiBHW': " \uD83D\uDC64 @",
      'OonUC': " has been unblocked\n",
      'VOqyo': function (_0xa662d6, _0x4dbcc3) {
        return _0xa662d6 + _0x4dbcc3;
      },
      'LTsdm': "\u274C Failed to unblock: "
    },
    {
      reply: _0x10b73c,
      sock: _0x1120fe,
      mentions: _0x59ba30,
      quoted: _0x408d3c,
      isOwner: _0x517b19,
      isSudo: _0x352bc1
    } = _0xef2f04;
  if (_0x2b41d3["mHolO"](!_0x517b19, !_0x352bc1)) return _0x2b41d3["qbxkF"](_0x10b73c, _0x2b41d3["czZhr"]);
  let _0x39b33c = _0x59ba30?.[0] || null;
  if (!_0x39b33c && _0x408d3c?.["sender"]) _0x39b33c = _0x408d3c["sender"];
  if (!_0x39b33c) return _0x2b41d3["eKvIk"](_0x10b73c, _0x2b41d3["SwrkG"]);
  const _0x38e997 = _0x2b41d3["eKvIk"](jidToNum, _0x39b33c);
  try {
    const _0x103c44 = await _0x1120fe["fetchBlocklist"](),
      _0x33ce6b = _0x103c44["some"](_0x29a6f6 => _0x29a6f6["replace"](/:[0-9]+@/, '@') === _0x39b33c["replace"](/:[0-9]+@/, '@'));
    if (!_0x33ce6b) return _0x2b41d3["qbxkF"](_0x10b73c, {
      'text': _0x2b41d3["CAiPL"](_0x2b41d3["rRHba"](_0x2b41d3["mWxps"], _0x38e997), _0x2b41d3["HmwTV"]),
      'mentions': [_0x39b33c]
    });
    await _0x1120fe["updateBlockStatus"](_0x39b33c, _0x2b41d3["sTXen"]), await _0x2b41d3["eKvIk"](_0x10b73c, {
      'text': _0x2b41d3["CAiPL"](_0x2b41d3["CAiPL"](_0x2b41d3["VKpGd"](_0x2b41d3["ZiBHW"], _0x38e997), _0x2b41d3["OonUC"]), ''),
      'mentions': [_0x39b33c]
    });
  } catch (_0x20957e) {
    await _0x2b41d3["qbxkF"](_0x10b73c, _0x2b41d3["VOqyo"](_0x2b41d3["LTsdm"], _0x20957e["message"]));
  }
};
