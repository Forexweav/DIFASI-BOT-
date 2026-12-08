const {
    create,
    all
  } = require("mathjs"),
  math = create(all);
module["exports"] = async _0x2dd6bc => {
  const _0x9ef04 = {
      'bhNEh': function (_0x2ca390, _0x43a601) {
        return _0x2ca390 === _0x43a601;
      },
      'xAiGP': function (_0x2a1229, _0x53fb88) {
        return _0x2a1229(_0x53fb88);
      },
      'dKHLU': function (_0x2770de, _0x3c644d) {
        return _0x2770de + _0x3c644d;
      },
      'RHpyy': function (_0x1c1ed3, _0x6bef1e) {
        return _0x1c1ed3 + _0x6bef1e;
      },
      'sEViG': function (_0xcbc74d, _0x149924) {
        return _0xcbc74d + _0x149924;
      },
      'uXFpd': "\u274C Provide a math expression!\n\n",
      'rQyRB': "*Example:*\n",
      'yuCLG': "`.calculate`\n",
      'wqXGi': "`1+1`\n",
      'FauQz': "`2x2`\n",
      'Amgpt': "`$16X1.5-20%`",
      'cqhBq': "import",
      'wKqLE': "require",
      'dlHcJ': "process",
      'RDtXm': "eval",
      'rqpYX': "Function",
      'umjYa': "prototype",
      'Xksmz': function (_0x10dfe1, _0x5e7010) {
        return _0x10dfe1 === _0x5e7010;
      },
      'BTMuq': "number",
      'wvugz': function (_0x58863b, _0x3def1a) {
        return _0x58863b(_0x3def1a);
      },
      'mAGxH': function (_0x525339, _0x8a94cb) {
        return _0x525339 + _0x8a94cb;
      },
      'uvfnV': "\uD83E\uDDEE *CALCULATOR*\n",
      'rgrvw': "\u2705 *Result:*\n"
    },
    {
      reply: _0x546954,
      args: _0x3c18e6,
      msg: _0x2c663d,
      command: _0x399898
    } = _0x2dd6bc;
  let _0x27d269 = '';
  _0x2c663d?.["message"] && (_0x27d269 = _0x2c663d["message"]["conversation"] || _0x2c663d["message"]["extendedTextMessage"]?.["text"] || '');
  if (_0x27d269) {
    const _0x248fb7 = new RegExp("^.*?" + _0x399898 + "\\s*", 'i');
    _0x27d269 = _0x27d269["replace"](_0x248fb7, '')["trim"]();
  }
  !_0x27d269 && (_0x27d269 = _0x3c18e6["join"]('\x0a'));
  if (!_0x27d269) return _0x9ef04["xAiGP"](_0x546954, _0x9ef04["dKHLU"](_0x9ef04["RHpyy"](_0x9ef04["RHpyy"](_0x9ef04["RHpyy"](_0x9ef04["sEViG"](_0x9ef04["uXFpd"], _0x9ef04["rQyRB"]), _0x9ef04["yuCLG"]), _0x9ef04["wqXGi"]), _0x9ef04["FauQz"]), _0x9ef04["Amgpt"]));
  const _0x30f02d = _0x27d269["split"]('\x0a')["map"](_0x3b7424 => _0x3b7424["trim"]())["filter"](_0x5d5b45 => _0x5d5b45["length"] > 0),
    _0x4a22af = [];
  for (const _0x21547d of _0x30f02d) {
    try {
      const _0x106b10 = [_0x9ef04["cqhBq"], _0x9ef04["wKqLE"], _0x9ef04["dlHcJ"], _0x9ef04["RDtXm"], _0x9ef04["rqpYX"], '__', _0x9ef04["umjYa"]];
      if (_0x106b10["some"](_0x259090 => _0x21547d["includes"](_0x259090))) {
        _0x4a22af["push"]('-\x20' + _0x21547d + " = \u274C Invalid");
        continue;
      }
      const _0x2c4d52 = _0x21547d["includes"]('$');
      let _0x1f4bfd = _0x21547d["replace"](/\$/g, '')["replace"](/,/g, '')["replace"](/[xX×]/g, '*')["replace"](/÷/g, '/');
      _0x1f4bfd = _0x1f4bfd["replace"](/([+\-])\s*([0-9.]+)\s*%/g, (_0x51e871, _0x1a9906, _0x519499) => {
        const _0x299f9b = _0x9ef04["bhNEh"](_0x1a9906, '-') ? "1 - " + _0x519499 + "/100" : "1 + " + _0x519499 + "/100";
        return "* (" + _0x299f9b + ')';
      });
      const _0xdf760e = math["evaluate"](_0x1f4bfd);
      let _0x50967f = _0xdf760e;
      _0x9ef04["Xksmz"](typeof _0xdf760e, _0x9ef04["BTMuq"]) && !Number["isInteger"](_0xdf760e) && (_0x50967f = _0x9ef04["xAiGP"](Number, _0xdf760e["toFixed"](4))), _0x2c4d52 && (_0x50967f = _0x9ef04["RHpyy"]('$', _0x50967f)), _0x4a22af["push"]('-\x20' + _0x21547d + " = " + _0x50967f);
    } catch (_0xcdbb6a) {
      _0x4a22af["push"]('-\x20' + _0x21547d + " = \u274C Error");
    }
  }
  await _0x9ef04["wvugz"](_0x546954, _0x9ef04["mAGxH"](_0x9ef04["RHpyy"](_0x9ef04["uvfnV"], _0x9ef04["rgrvw"]), _0x4a22af["join"]('\x0a')));
};
