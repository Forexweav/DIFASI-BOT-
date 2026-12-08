const config = require("../config");
module["exports"] = async _0x5ed793 => {
  const _0x24d5a5 = {
      'FgMif': function (_0x7dbb, _0x2d2aa3) {
        return _0x7dbb(_0x2d2aa3);
      },
      'ssaps': "\u274C Only sudo/owner can use this command!",
      'viBwK': function (_0x1acd1d, _0x5c38c6) {
        return _0x1acd1d(_0x5c38c6);
      },
      'qvfEh': "\u274C Provide a new bot name!\n_Example: .setbotname \u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16_",
      'ruyir': function (_0x32747c, _0x20fb19) {
        return _0x32747c > _0x20fb19;
      },
      'jutuc': function (_0x23ba50, _0x5c600a) {
        return _0x23ba50(_0x5c600a);
      },
      'sVBDi': "\u274C Name too long! Maximum 30 characters.",
      'wcCpF': function (_0x84318d, _0x2349d7) {
        return _0x84318d(_0x2349d7);
      },
      'ZPrmy': function (_0x5cc374, _0xe5b751) {
        return _0x5cc374 + _0xe5b751;
      },
      'mremW': function (_0x279147, _0x504a31) {
        return _0x279147 + _0x504a31;
      },
      'gXxKP': function (_0x1f0d95, _0x4e14ae) {
        return _0x1f0d95 + _0x4e14ae;
      },
      'mSRyR': function (_0x406942, _0x29cd8d) {
        return _0x406942 + _0x29cd8d;
      },
      'DjrSk': "\uD83E\uDD16 *BOT NAME UPDATED*\n",
      'UbniH': "\uD83D\uDCDD *Old:* ",
      'Obedg': "\u2705 *New:* "
    },
    {
      reply: _0x3c857c,
      args: _0x56e00f,
      isSudo: _0xb6e80f
    } = _0x5ed793;
  if (!_0xb6e80f) return _0x24d5a5["FgMif"](_0x3c857c, _0x24d5a5["ssaps"]);
  const _0x3ba278 = _0x56e00f["join"]('\x20')["trim"]();
  if (!_0x3ba278) return _0x24d5a5["viBwK"](_0x3c857c, _0x24d5a5["qvfEh"]);
  if (_0x24d5a5["ruyir"](_0x3ba278["length"], 30)) return _0x24d5a5["jutuc"](_0x3c857c, _0x24d5a5["sVBDi"]);
  const _0xf487bc = config["botName"];
  config["botName"] = _0x3ba278, await _0x24d5a5["wcCpF"](_0x3c857c, _0x24d5a5["ZPrmy"](_0x24d5a5["mremW"](_0x24d5a5["ZPrmy"](_0x24d5a5["gXxKP"](_0x24d5a5["mSRyR"](_0x24d5a5["DjrSk"], _0x24d5a5["UbniH"]), _0xf487bc), '\x0a'), _0x24d5a5["Obedg"]), _0x3ba278));
};
