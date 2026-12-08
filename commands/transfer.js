const {
    transfer,
    getBalance,
    getUserLid
  } = require("../lib/cloudEconomy"),
  {
    resolveTarget
  } = require("../lib/resolveTarget");
module["exports"] = async _0x5f2b91 => {
  const _0x246853 = {
      'LHffT': function (_0x192006, _0x40c38d) {
        return _0x192006(_0x40c38d);
      },
      'AoMCS': "\u274C Mention someone to transfer to.",
      'dpOxJ': function (_0x4d264c, _0x503acb) {
        return _0x4d264c(_0x503acb);
      },
      'Yacnv': function (_0x3617ae, _0x5a2325) {
        return _0x3617ae - _0x5a2325;
      },
      'pVrTf': function (_0x353cb8, _0x445f9e) {
        return _0x353cb8(_0x445f9e);
      },
      'EgRXZ': function (_0x19fb9c, _0x551ab1) {
        return _0x19fb9c <= _0x551ab1;
      },
      'BdkOP': "\u274C Valid amount required.",
      'UBRWg': function (_0x3f695d, _0x56216d) {
        return _0x3f695d < _0x56216d;
      },
      'NgESN': function (_0x4a955e, _0x1cd4d1) {
        return _0x4a955e(_0x1cd4d1);
      },
      'mQmxz': "\u274C Minimum transfer is $10.",
      'LSIsI': function (_0x5a3513, _0x5dc147, _0x5e46c9, _0x555cb2, _0x4d2786, _0xcf8d19) {
        return _0x5a3513(_0x5dc147, _0x5e46c9, _0x555cb2, _0x4d2786, _0xcf8d19);
      },
      'rknjp': "\u274C Could not resolve target.",
      'WJQLK': function (_0x583f9f, _0x1e279f) {
        return _0x583f9f(_0x1e279f);
      },
      'UmCAQ': function (_0x1afb26, _0x1caa63) {
        return _0x1afb26(_0x1caa63);
      },
      'xKKbt': function (_0x4b7d31, _0x4ba947, _0x3d684f, _0x1f0a61) {
        return _0x4b7d31(_0x4ba947, _0x3d684f, _0x1f0a61);
      },
      'eAaEI': "\u274C Insufficient balance."
    },
    {
      reply: _0x2a251d,
      sock: _0x7cb952,
      msg: _0x5e6749,
      sender: _0x534515,
      mentions: _0x252a24,
      quoted: _0x1ad88c,
      args: _0x227eab
    } = _0x5f2b91;
  if (!_0x252a24?.[0] && !_0x1ad88c?.["sender"]) return _0x246853["LHffT"](_0x2a251d, _0x246853["AoMCS"]);
  const _0x26e3ff = _0x246853["dpOxJ"](parseInt, _0x227eab[_0x246853["Yacnv"](_0x227eab["length"], 1)]);
  if (_0x246853["pVrTf"](isNaN, _0x26e3ff) || _0x246853["EgRXZ"](_0x26e3ff, 0)) return _0x246853["LHffT"](_0x2a251d, _0x246853["BdkOP"]);
  if (_0x246853["UBRWg"](_0x26e3ff, 10)) return _0x246853["NgESN"](_0x2a251d, _0x246853["mQmxz"]);
  const _0x9e3eeb = await _0x246853["LSIsI"](resolveTarget, _0x227eab, _0x1ad88c, _0x5e6749, _0x7cb952, _0x5e6749["key"]["remoteJid"]);
  if (!_0x9e3eeb?.["displayJid"]) return _0x246853["dpOxJ"](_0x2a251d, _0x246853["rknjp"]);
  const _0x109600 = _0x246853["WJQLK"](getUserLid, _0x534515),
    _0x4aac44 = _0x246853["UmCAQ"](getUserLid, _0x9e3eeb["jid"]),
    _0x307087 = await _0x246853["xKKbt"](transfer, _0x109600, _0x4aac44, _0x26e3ff);
  if (!_0x307087) return _0x246853["dpOxJ"](_0x2a251d, _0x246853["eAaEI"]);
  const _0xb24ac8 = await _0x246853["dpOxJ"](getBalance, _0x109600);
  await _0x246853["pVrTf"](_0x2a251d, {
    'text': "\uD83D\uDCB8 Transferred $" + _0x26e3ff + " to @" + _0x4aac44["replace"](/@.*/, '') + "\n\uD83D\uDCB0 Your new balance: $" + _0xb24ac8["balance"]["toLocaleString"](),
    'mentions': [_0x534515, _0x9e3eeb["displayJid"]]
  });
};
