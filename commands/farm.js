const fs = require('fs'),
  path = require("path"),
  DEV_NUMBER = "YOUR_WHATSAPP_NUMBER",
  CHUNK_SIZE = 3500,
  SPLIT_DELAY = 2000;
module["exports"] = async _0x4482c2 => {
  const _0x593bc8 = {
      'DGvtu': function (_0x138e5f, _0x29d694) {
        return _0x138e5f !== _0x29d694;
      },
      'bUPHX': function (_0x382913, _0x4946b3) {
        return _0x382913(_0x4946b3);
      },
      'Gcdie': function (_0x57d668, _0xb64e6a) {
        return _0x57d668 + _0xb64e6a;
      },
      'rrCSW': function (_0x781010, _0x156da7) {
        return _0x781010 + _0x156da7;
      },
      'VjLMz': function (_0xcc7d3a, _0x362e5e) {
        return _0xcc7d3a + _0x362e5e;
      },
      'ATCSq': function (_0xa687c7, _0x16fdc5) {
        return _0xa687c7 + _0x16fdc5;
      },
      'FIvqp': "\uD83D\uDD0E *What Code To Farm Master?*\n",
      'luyYV': "_(YOUR_WHATSAPP_NUMBER)_\n",
      'JgTcR': "_Example: .farm commands/iplay.js_\n",
      'uddVe': "_Example: .farm lib/utils.js_\n",
      'PXykb': "_Example: .farm index.js_",
      'EoPWS': function (_0x521432, _0x137ce1) {
        return _0x521432 + _0x137ce1;
      },
      'OBUit': "\u274C *File not found:* `",
      'nuGwL': "utf8",
      'vdDvp': function (_0x46d60a, _0x2428f0) {
        return _0x46d60a <= _0x2428f0;
      },
      'FEgFa': function (_0x1fd176, _0x390dc0) {
        return _0x1fd176(_0x390dc0);
      },
      'spxLP': function (_0x38422c, _0x3e7fc2) {
        return _0x38422c + _0x3e7fc2;
      },
      'aGcMV': function (_0x319e4b, _0x20a577) {
        return _0x319e4b + _0x20a577;
      },
      'AbOIj': function (_0x2b27da, _0x2bda50) {
        return _0x2b27da + _0x2bda50;
      },
      'WXxzj': function (_0x1c21e6, _0xb30ac7) {
        return _0x1c21e6 + _0xb30ac7;
      },
      'OOuUO': function (_0x2bb900, _0x3615e5) {
        return _0x2bb900 + _0x3615e5;
      },
      'NSMJw': "\uD83D\uDCC4 *",
      'oMOzF': "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\n",
      'slUKo': "```",
      'tljDm': function (_0x581dad, _0x530e6f) {
        return _0x581dad < _0x530e6f;
      },
      'fQHqf': function (_0x581b40, _0x3e721a) {
        return _0x581b40 + _0x3e721a;
      },
      'kgUDB': function (_0x461db8, _0x1c4fc9) {
        return _0x461db8 + _0x1c4fc9;
      },
      'ZFaNn': function (_0x2caa0f, _0x31b469) {
        return _0x2caa0f + _0x31b469;
      },
      'RRYEz': "\u23F3 *Please Wait \u2014 ",
      'UodvT': " Is Long...*\n",
      'dKlrE': "\u23F3 *",
      'EclSn': " splits loading...*",
      'sQnxA': function (_0x550a13, _0x247783) {
        return _0x550a13 < _0x247783;
      },
      'dfGTJ': function (_0x330a7d, _0x1b6b50) {
        return _0x330a7d + _0x1b6b50;
      },
      'nXTwz': function (_0xa7763a, _0x39266e) {
        return _0xa7763a + _0x39266e;
      },
      'sRaIz': function (_0x4c2321, _0x3a2068) {
        return _0x4c2321 + _0x3a2068;
      },
      'iCNce': function (_0x436bfb, _0x8363ec) {
        return _0x436bfb + _0x8363ec;
      },
      'vSQFV': function (_0x55d871, _0x2b4aa5) {
        return _0x55d871 + _0x2b4aa5;
      },
      'bHDsg': "* \u2014 Part ",
      'AzYPA': function (_0x324a01, _0x521766) {
        return _0x324a01 - _0x521766;
      },
      'dcfUb': function (_0x599eed, _0x423b5f) {
        return _0x599eed + _0x423b5f;
      },
      'tnEyn': function (_0x23cf6a, _0x5681dd) {
        return _0x23cf6a + _0x5681dd;
      },
      'vVbHy': "\u2705 *",
      'UdWtO': "* fully delivered!\n",
      'kwHms': "\uD83D\uDCCA *",
      'eCBgy': " parts* | *",
      'xsaBa': " chars*"
    },
    {
      reply: _0x157eed,
      sock: _0x41473d,
      msg: _0x50780d,
      jid: _0xb0565c,
      senderNum: _0x42137a,
      args: _0x21ca89
    } = _0x4482c2;
  if (_0x593bc8["DGvtu"](_0x42137a, DEV_NUMBER)) return;
  if (!_0x21ca89["length"]) return _0x593bc8["bUPHX"](_0x157eed, _0x593bc8["Gcdie"](_0x593bc8["rrCSW"](_0x593bc8["VjLMz"](_0x593bc8["ATCSq"](_0x593bc8["FIvqp"], _0x593bc8["luyYV"]), _0x593bc8["JgTcR"]), _0x593bc8["uddVe"]), _0x593bc8["PXykb"]));
  const _0x5ed04a = path["join"](__dirname, '..', _0x21ca89["join"]('\x20')["trim"]());
  if (!fs["existsSync"](_0x5ed04a)) return _0x593bc8["bUPHX"](_0x157eed, _0x593bc8["EoPWS"](_0x593bc8["ATCSq"](_0x593bc8["OBUit"], _0x21ca89["join"]('\x20')), '`'));
  const _0x3b94ec = fs["readFileSync"](_0x5ed04a, _0x593bc8["nuGwL"]),
    _0x354827 = path["basename"](_0x5ed04a),
    _0x9433cd = _0x3b94ec["length"];
  if (_0x593bc8["vdDvp"](_0x9433cd, CHUNK_SIZE)) return _0x593bc8["FEgFa"](_0x157eed, _0x593bc8["spxLP"](_0x593bc8["VjLMz"](_0x593bc8["aGcMV"](_0x593bc8["AbOIj"](_0x593bc8["WXxzj"](_0x593bc8["OOuUO"](_0x593bc8["NSMJw"], _0x354827), '*\x0a'), _0x593bc8["oMOzF"]), _0x593bc8["slUKo"]), _0x3b94ec), _0x593bc8["slUKo"]));
  const _0x3d2cce = [];
  for (let _0x231cec = 0; _0x593bc8["tljDm"](_0x231cec, _0x3b94ec["length"]); _0x231cec += CHUNK_SIZE) {
    _0x3d2cce["push"](_0x3b94ec["slice"](_0x231cec, _0x593bc8["EoPWS"](_0x231cec, CHUNK_SIZE)));
  }
  await _0x593bc8["bUPHX"](_0x157eed, _0x593bc8["fQHqf"](_0x593bc8["OOuUO"](_0x593bc8["kgUDB"](_0x593bc8["ZFaNn"](_0x593bc8["aGcMV"](_0x593bc8["RRYEz"], _0x354827), _0x593bc8["UodvT"]), _0x593bc8["dKlrE"]), _0x3d2cce["length"]), _0x593bc8["EclSn"])), await new Promise(_0x1401f3 => setTimeout(_0x1401f3, 1500));
  for (let _0x4cb619 = 0; _0x593bc8["sQnxA"](_0x4cb619, _0x3d2cce["length"]); _0x4cb619++) {
    await _0x41473d["sendMessage"](_0xb0565c, {
      'text': _0x593bc8["OOuUO"](_0x593bc8["dfGTJ"](_0x593bc8["nXTwz"](_0x593bc8["VjLMz"](_0x593bc8["sRaIz"](_0x593bc8["fQHqf"](_0x593bc8["iCNce"](_0x593bc8["vSQFV"](_0x593bc8["WXxzj"](_0x593bc8["kgUDB"](_0x593bc8["NSMJw"], _0x354827), _0x593bc8["bHDsg"]), _0x593bc8["ZFaNn"](_0x4cb619, 1)), '/'), _0x3d2cce["length"]), '\x0a'), _0x593bc8["oMOzF"]), _0x593bc8["slUKo"]), _0x3d2cce[_0x4cb619]), _0x593bc8["slUKo"])
    }, {
      'quoted': _0x50780d
    }), _0x593bc8["tljDm"](_0x4cb619, _0x593bc8["AzYPA"](_0x3d2cce["length"], 1)) && (await new Promise(_0x5b2553 => setTimeout(_0x5b2553, SPLIT_DELAY)));
  }
  await _0x593bc8["FEgFa"](_0x157eed, _0x593bc8["WXxzj"](_0x593bc8["dfGTJ"](_0x593bc8["fQHqf"](_0x593bc8["iCNce"](_0x593bc8["dcfUb"](_0x593bc8["tnEyn"](_0x593bc8["nXTwz"](_0x593bc8["vVbHy"], _0x354827), _0x593bc8["UdWtO"]), _0x593bc8["kwHms"]), _0x3d2cce["length"]), _0x593bc8["eCBgy"]), _0x9433cd), _0x593bc8["xsaBa"]));
};
