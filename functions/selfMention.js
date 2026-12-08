let BOT_LID = null;
async function getBotLid(_0x23e971) {
  const _0x3731ef = {
    'yNxij': function (_0x39ad0f, _0x1eb465) {
      return _0x39ad0f + _0x1eb465;
    },
    'ncWDf': "@s.whatsapp.net",
    'SAhJZ': function (_0xa9dec3, _0x229374) {
      return _0xa9dec3(_0x229374);
    },
    'EOJGa': function (_0x2ba244, _0x423642) {
      return _0x2ba244(_0x423642);
    },
    'gWxXv': function (_0x48f1c8, _0x2564f1) {
      return _0x48f1c8(_0x2564f1);
    }
  };
  if (BOT_LID) return BOT_LID;
  let _0x4272e9 = _0x23e971["user"]?.["lid"];
  if (!_0x4272e9) try {
    const _0x2d083c = _0x3731ef["yNxij"](_0x23e971["user"]?.['id']?.["split"](':')[0], _0x3731ef["ncWDf"]);
    _0x4272e9 = await _0x23e971["signalRepository"]["lidMapping"]["getLIDForPN"](_0x2d083c);
  } catch {}
  if (_0x4272e9) BOT_LID = _0x3731ef["SAhJZ"](String, _0x4272e9)["includes"]('@') ? _0x3731ef["EOJGa"](String, _0x4272e9) : _0x3731ef["gWxXv"](String, _0x4272e9)["split"]('@')[0] + "@lid";
  return BOT_LID;
}
module["exports"] = async (_0x13b13f, _0x35090e, _0x1c6b36, _0x17c5e1) => {
  const _0x536d73 = {
    'vMthH': "@g.us",
    'xqfsZ': function (_0x27869f, _0x40d444) {
      return _0x27869f(_0x40d444);
    },
    'GObuw': function (_0x450535, _0x47dd48) {
      return _0x450535(_0x47dd48);
    },
    'cpWgU': function (_0x60d27e, _0x177f45) {
      return _0x60d27e || _0x177f45;
    }
  };
  if (!_0x13b13f?.["endsWith"](_0x536d73["vMthH"])) return _0x35090e;
  if (_0x17c5e1 && _0x536d73["xqfsZ"](_0x17c5e1, _0x13b13f)) return _0x35090e;
  const _0x404c1a = await _0x536d73["GObuw"](getBotLid, _0x1c6b36)["catch"](() => null);
  if (!_0x404c1a) return _0x35090e;
  _0x35090e = _0x536d73["cpWgU"](_0x35090e, {}), _0x35090e["contextInfo"] = _0x35090e["contextInfo"] || {}, _0x35090e["contextInfo"]["mentionedJid"] = _0x35090e["contextInfo"]["mentionedJid"] || [];
  if (_0x35090e["contextInfo"]["mentionedJid"]["includes"](_0x404c1a)) return _0x35090e;
  return _0x35090e["contextInfo"]["mentionedJid"]["push"](_0x404c1a), _0x35090e;
};
