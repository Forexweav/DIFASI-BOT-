const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module["exports"] = async _0x374111 => {
  const _0xed6273 = {
      'YqFkA': function (_0x37cb4e, _0x38691a) {
        return _0x37cb4e(_0x38691a);
      },
      'Lnadn': "\u274C Command Restricted to Owner/sudo only!",
      'kAzFA': "\u274C _That is not an Image ,Reply to an image!_",
      'ALqrg': function (_0x15dc6d, _0x3d278a, _0x20ece8) {
        return _0x15dc6d(_0x3d278a, _0x20ece8);
      },
      'HJYUL': "image",
      'imcxx': function (_0x2d4c2d, _0x525330) {
        return _0x2d4c2d(_0x525330);
      },
      'SrgjT': "\u2705 _Profile Photo updated Successfully!_",
      'udqTT': function (_0x5e2932, _0x300036) {
        return _0x5e2932 + _0x300036;
      },
      'hIWbE': "\u274C Failed to update profile photo: "
    },
    {
      sock: _0x4b662c,
      reply: _0x2e9534,
      quoted: _0x3a4499,
      isSudo: _0x5ab3c5
    } = _0x374111;
  if (!_0x5ab3c5) return _0xed6273["YqFkA"](_0x2e9534, _0xed6273["Lnadn"]);
  const _0x1f678a = _0x3a4499?.["message"]?.["imageMessage"];
  if (!_0x1f678a) return _0xed6273["YqFkA"](_0x2e9534, _0xed6273["kAzFA"]);
  try {
    const _0x107410 = await _0xed6273["ALqrg"](downloadContentFromMessage, _0x1f678a, _0xed6273["HJYUL"]),
      _0x38b2fe = [];
    for await (const _0x123de7 of _0x107410) _0x38b2fe["push"](_0x123de7);
    const _0x515492 = Buffer["concat"](_0x38b2fe);
    await _0x4b662c["updateProfilePicture"](_0x4b662c["user"]['id'], _0x515492), await _0xed6273["imcxx"](_0x2e9534, _0xed6273["SrgjT"]);
  } catch (_0x2d6dea) {
    await _0xed6273["imcxx"](_0x2e9534, _0xed6273["udqTT"](_0xed6273["hIWbE"], _0x2d6dea["message"]));
  }
};
