const config = require("../config");
module["exports"] = async _0x39305a => {
  const _0x3aa41a = {
      'UKWwa': function (_0x586389, _0x3a9fe7) {
        return _0x586389(_0x3a9fe7);
      },
      'cKMzJ': "\u274C Only sudo/owner can use this command!",
      'DoluG': function (_0x11f824, _0x48ac4f) {
        return _0x11f824(_0x48ac4f);
      },
      'qqsfo': "\u274C Provide a new bot name!\n_Example: .botname \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_",
      'lNtOg': function (_0x588ba2, _0x2d16dc) {
        return _0x588ba2 > _0x2d16dc;
      },
      'vzkVj': function (_0x58833e, _0x1db35c) {
        return _0x58833e(_0x1db35c);
      },
      'HcvwB': "\u274C Name too long! Maximum 30 characters.",
      'DlWRb': function (_0x1806fd, _0x38bdfe) {
        return _0x1806fd(_0x38bdfe);
      },
      'wUycl': function (_0x3b7ceb, _0x38a6ed) {
        return _0x3b7ceb + _0x38a6ed;
      },
      'ZUMXp': function (_0x392aae, _0x3bf650) {
        return _0x392aae + _0x3bf650;
      },
      'HFWZl': "\uD83E\uDD16 *BOT NAME UPDATED*\n",
      'xZAFp': "\uD83D\uDCDD *Old:* ",
      'ZHaCE': "\u2705 *New:* "
    },
    {
      reply: _0x5eafe3,
      args: _0x417f93,
      isSudo: _0x41789f
    } = _0x39305a;
  if (!_0x41789f) return _0x3aa41a["UKWwa"](_0x5eafe3, _0x3aa41a["cKMzJ"]);
  const _0x4a9aa0 = _0x417f93["join"]('\x20')["trim"]();
  if (!_0x4a9aa0) return _0x3aa41a["DoluG"](_0x5eafe3, _0x3aa41a["qqsfo"]);
  if (_0x3aa41a["lNtOg"](_0x4a9aa0["length"], 30)) return _0x3aa41a["vzkVj"](_0x5eafe3, _0x3aa41a["HcvwB"]);
  const _0x1ec9d5 = config["botName"];
  config["botName"] = _0x4a9aa0, await _0x3aa41a["DlWRb"](_0x5eafe3, _0x3aa41a["wUycl"](_0x3aa41a["wUycl"](_0x3aa41a["wUycl"](_0x3aa41a["wUycl"](_0x3aa41a["ZUMXp"](_0x3aa41a["HFWZl"], _0x3aa41a["xZAFp"]), _0x1ec9d5), '\x0a'), _0x3aa41a["ZHaCE"]), _0x4a9aa0));
};
