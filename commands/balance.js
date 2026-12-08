const {
    getBalance,
    getUserLid
  } = require("../lib/cloudEconomy"),
  {
    resolveTarget
  } = require("../lib/resolveTarget");
module["exports"] = async _0x44c02c => {
  const _0x2b2b58 = {
      'DTZVD': function (_0x1c7281, _0x443914) {
        return _0x1c7281(_0x443914);
      },
      'hhRLt': function (_0xd7a995, _0x7298f7, _0x4efccb, _0x5ad269, _0x276655, _0x4d3e65) {
        return _0xd7a995(_0x7298f7, _0x4efccb, _0x5ad269, _0x276655, _0x4d3e65);
      },
      'adTtN': function (_0x348497, _0x3d0d46) {
        return _0x348497 + _0x3d0d46;
      },
      'qUnTv': "\uD83D\uDCA1 Earn with .daily and .work"
    },
    {
      reply: _0x333d42,
      sock: _0x460f23,
      msg: _0x591566,
      sender: _0x5b7770,
      mentions: _0x21c62b,
      quoted: _0x5e88cd,
      args: _0x35cc0c
    } = _0x44c02c;
  let _0x3a09e3 = _0x2b2b58["DTZVD"](getUserLid, _0x5b7770),
    _0x54bb03 = _0x5b7770,
    _0x15ea5a = !![];
  if (_0x21c62b?.[0] || _0x5e88cd?.["sender"]) {
    const _0x2d3642 = await _0x2b2b58["hhRLt"](resolveTarget, _0x35cc0c, _0x5e88cd, _0x591566, _0x460f23, _0x591566["key"]["remoteJid"]);
    _0x2d3642?.["displayJid"] && (_0x3a09e3 = _0x2b2b58["DTZVD"](getUserLid, _0x2d3642["jid"]), _0x54bb03 = _0x2d3642["displayJid"], _0x15ea5a = ![]);
  }
  const _0x42578f = await _0x2b2b58["DTZVD"](getBalance, _0x3a09e3),
    _0x4a23b5 = _0x3a09e3["replace"](/@.*/, '');
  await _0x2b2b58["DTZVD"](_0x333d42, {
    'text': _0x2b2b58["adTtN"]("\uD83D\uDCB0 Balance: $" + _0x42578f["balance"]["toLocaleString"]() + '\x0a', _0x15ea5a ? _0x2b2b58["qUnTv"] : '@' + _0x4a23b5),
    'mentions': [_0x54bb03]
  });
};
