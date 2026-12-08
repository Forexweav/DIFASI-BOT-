const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module["exports"] = async _0x212d1a => {
  const _0x127e0c = {
      'skwVr': function (_0x10b8c3, _0xb807fa) {
        return _0x10b8c3(_0xb807fa);
      },
      'bSjTi': "\u274C This command can only be used in groups!",
      'psYbN': function (_0x1bfeae, _0x6a7c41, _0x1c49fb, _0x15e4d3) {
        return _0x1bfeae(_0x6a7c41, _0x1c49fb, _0x15e4d3);
      },
      'JIWmL': function (_0x1a13ad, _0x20d666) {
        return _0x1a13ad && _0x20d666;
      },
      'Jkxyr': function (_0xe39b7f, _0x59736c) {
        return _0xe39b7f(_0x59736c);
      },
      'ZxIid': "\u274C Only admins can use this command!",
      'PkdlN': function (_0x330eb2, _0x59bea7, _0x27a756) {
        return _0x330eb2(_0x59bea7, _0x27a756);
      },
      'EkLZF': function (_0x53c789, _0xe12b68) {
        return _0x53c789(_0xe12b68);
      },
      'vVuuR': "\u274C I need to be an admin to reset the group link!",
      'ORAHG': function (_0x523a22, _0x223904) {
        return _0x523a22 + _0x223904;
      },
      'jJtxc': function (_0x362133, _0x4ea2f4) {
        return _0x362133 + _0x4ea2f4;
      },
      'kTXBJ': function (_0x288978, _0x3408d3) {
        return _0x288978 + _0x3408d3;
      },
      'UiFyQ': "\uD83D\uDD17 *LINK RESET*\n",
      'amzrs': "\u2705 Group link successfully reset!\n\n",
      'xjmCv': "\uD83D\uDCCC *New Link:*\n",
      'nmHuT': "https://chat.whatsapp.com/",
      'LkalU': function (_0x537c40, _0x231095) {
        return _0x537c40(_0x231095);
      },
      'SKpxp': "\u274C Failed to reset group link!\n_"
    },
    {
      reply: _0x28a5cb,
      sock: _0x86bcca,
      jid: _0xbe5bca,
      sender: _0x51f1a6,
      fromGroup: _0x36d5fd,
      isSudo: _0x3b0133
    } = _0x212d1a;
  if (!_0x36d5fd) return _0x127e0c["skwVr"](_0x28a5cb, _0x127e0c["bSjTi"]);
  const _0x47c339 = await _0x127e0c["psYbN"](isSenderAdmin, _0x86bcca, _0xbe5bca, _0x51f1a6);
  if (_0x127e0c["JIWmL"](!_0x3b0133, !_0x47c339)) return _0x127e0c["Jkxyr"](_0x28a5cb, _0x127e0c["ZxIid"]);
  const _0x28b492 = await _0x127e0c["PkdlN"](isBotAdmin, _0x86bcca, _0xbe5bca);
  if (!_0x28b492) return _0x127e0c["EkLZF"](_0x28a5cb, _0x127e0c["vVuuR"]);
  try {
    const _0x25964f = await _0x86bcca["groupRevokeInvite"](_0xbe5bca);
    await _0x127e0c["skwVr"](_0x28a5cb, _0x127e0c["ORAHG"](_0x127e0c["ORAHG"](_0x127e0c["jJtxc"](_0x127e0c["kTXBJ"](_0x127e0c["UiFyQ"], _0x127e0c["amzrs"]), _0x127e0c["xjmCv"]), _0x127e0c["nmHuT"]), _0x25964f));
  } catch (_0x294587) {
    await _0x127e0c["LkalU"](_0x28a5cb, _0x127e0c["ORAHG"](_0x127e0c["jJtxc"](_0x127e0c["SKpxp"], _0x294587["message"]), '_'));
  }
};
