module["exports"] = async _0x4e7782 => {
  const _0x2448ff = {
      'DdVCY': function (_0x1f9c14, _0x391839) {
        return _0x1f9c14(_0x391839);
      },
      'EtMdU': "\u274C This command can only be used in groups!",
      'ccTfR': function (_0x21d78e, _0x12e4a8) {
        return _0x21d78e + _0x12e4a8;
      },
      'itRce': function (_0x6434da, _0x23b181) {
        return _0x6434da + _0x23b181;
      },
      'bwOMb': function (_0x2d4db8, _0x257a88) {
        return _0x2d4db8 + _0x257a88;
      },
      'SPOId': function (_0x43dc69, _0x30dabb) {
        return _0x43dc69 + _0x30dabb;
      },
      'jziqn': function (_0x1d9c63, _0x598352) {
        return _0x1d9c63 + _0x598352;
      },
      'IIkCV': function (_0x53fc64, _0x2183f7) {
        return _0x53fc64 + _0x2183f7;
      },
      'thBaW': function (_0x4d18ee, _0x210317) {
        return _0x4d18ee + _0x210317;
      },
      'thYvf': function (_0x5191ef, _0x477436) {
        return _0x5191ef + _0x477436;
      },
      'nukmV': "\u256D\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'HVBHB': "\u2503 \uD83D\uDC65 *GROUP MEMBERS*\n",
      'pHPqP': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7\n",
      'OoWKS': "\u2503 \uD83D\uDCDB *Group:* ",
      'VaUGs': "\u2503 \uD83D\uDC64 *Total Members:* ",
      'JWkTa': "\u2503 \uD83D\uDC51 *Super Admins:* ",
      'gpdke': "\u2503 \u2B50 *Admins:* ",
      'ymhcJ': "\u2503 \uD83D\uDE4B *Regular:* ",
      'QmLxa': "\u2570\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2501\u22B7",
      'cKtyJ': function (_0x3b71d0, _0x51b35c) {
        return _0x3b71d0(_0x51b35c);
      },
      'ipnHz': "\u274C Failed to fetch group info: "
    },
    {
      reply: _0x477c3a,
      sock: _0x36cf53,
      jid: _0x590ece,
      fromGroup: _0x5ed462
    } = _0x4e7782;
  if (!_0x5ed462) return _0x2448ff["DdVCY"](_0x477c3a, _0x2448ff["EtMdU"]);
  try {
    const _0x342a96 = await _0x36cf53["groupMetadata"](_0x590ece),
      _0x32a906 = _0x342a96["participants"],
      _0x79f676 = _0x32a906["filter"](_0xadcbc6 => _0xadcbc6["admin"] === "admin" || _0xadcbc6["admin"] === "superadmin"),
      _0x317dda = _0x32a906["filter"](_0x3ef36e => _0x3ef36e["admin"] === "superadmin"),
      _0x5bb8f7 = _0x32a906["filter"](_0x1972c4 => !_0x1972c4["admin"]);
    await _0x2448ff["DdVCY"](_0x477c3a, _0x2448ff["ccTfR"](_0x2448ff["ccTfR"](_0x2448ff["ccTfR"](_0x2448ff["itRce"](_0x2448ff["bwOMb"](_0x2448ff["ccTfR"](_0x2448ff["SPOId"](_0x2448ff["jziqn"](_0x2448ff["itRce"](_0x2448ff["ccTfR"](_0x2448ff["IIkCV"](_0x2448ff["ccTfR"](_0x2448ff["SPOId"](_0x2448ff["thBaW"](_0x2448ff["itRce"](_0x2448ff["IIkCV"](_0x2448ff["bwOMb"](_0x2448ff["thBaW"](_0x2448ff["jziqn"](_0x2448ff["thYvf"](_0x2448ff["nukmV"], _0x2448ff["HVBHB"]), _0x2448ff["pHPqP"]), _0x2448ff["nukmV"]), _0x2448ff["OoWKS"]), _0x342a96["subject"]), '\x0a'), '┃\x0a'), _0x2448ff["VaUGs"]), _0x32a906["length"]), '\x0a'), _0x2448ff["JWkTa"]), _0x317dda["length"]), '\x0a'), _0x2448ff["gpdke"]), _0x79f676["length"]), '\x0a'), _0x2448ff["ymhcJ"]), _0x5bb8f7["length"]), '\x0a'), _0x2448ff["QmLxa"]));
  } catch (_0x415afd) {
    await _0x2448ff["cKtyJ"](_0x477c3a, _0x2448ff["thBaW"](_0x2448ff["ipnHz"], _0x415afd["message"]));
  }
};
