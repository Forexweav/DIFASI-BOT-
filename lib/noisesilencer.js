const CRYPTO_PATTERNS = [/chainKey\s*:/, /ephemeralKeyPair\s*:/, /pubKey\s*:\s*<Buffer/, /privKey\s*:\s*<Buffer/, /rootKey\s*:\s*<Buffer/, /baseKey\s*:\s*<Buffer/, /lastRemoteEphemeralKey\s*:/, /registrationId\s*:/, /currentRatchet\s*:/, /indexInfo\s*:/, /previousCounter\s*:/, /remoteIdentityKey\s*:/, /baseKeyType\s*:/, /<Buffer\s+[0-9a-f\s]{20,}>/, /messageKeys\s*:/, /used\s*:\s*\d{10,}/, /created\s*:\s*\d{10,}/],
  isCryptoNoise = _0x2e146b => {
    if (!_0x2e146b) return ![];
    const _0x2607fc = _0x2e146b["toString"]();
    return CRYPTO_PATTERNS["some"](_0x22d38e => _0x22d38e["test"](_0x2607fc));
  },
  originalStdoutWrite = process["stdout"]["write"]["bind"](process["stdout"]);
process["stdout"]["write"] = function (_0x19c934, _0x2b6836, _0x229071) {
  const _0x44206e = {
    'GQKAi': function (_0x3bf3e4, _0x2c53e4) {
      return _0x3bf3e4(_0x2c53e4);
    },
    'vsZdX': function (_0x3049c5, _0x389285) {
      return _0x3049c5 === _0x389285;
    },
    'ktpaJ': "function",
    'Vnnqo': function (_0x2aa495) {
      return _0x2aa495();
    },
    'VZJOl': function (_0x24d062, _0x133738) {
      return _0x24d062 === _0x133738;
    },
    'YSPEY': function (_0x13cc48) {
      return _0x13cc48();
    }
  };
  if (_0x44206e["GQKAi"](isCryptoNoise, _0x19c934)) {
    if (_0x44206e["vsZdX"](typeof _0x2b6836, _0x44206e["ktpaJ"])) _0x44206e["Vnnqo"](_0x2b6836);else _0x44206e["VZJOl"](typeof _0x229071, _0x44206e["ktpaJ"]) && _0x44206e["YSPEY"](_0x229071);
    return !![];
  }
  return originalStdoutWrite["call"](process["stdout"], _0x19c934, _0x2b6836, _0x229071);
};
const originalStderrWrite = process["stderr"]["write"]["bind"](process["stderr"]);
process["stderr"]["write"] = function (_0x273500, _0x1c0c97, _0x41e472) {
  const _0x1207d6 = {
    'ldCnV': function (_0x134fcd, _0x533365) {
      return _0x134fcd(_0x533365);
    },
    'qXrGA': function (_0x22d927, _0x3481d9) {
      return _0x22d927 === _0x3481d9;
    },
    'YstAm': "function",
    'eXcUN': function (_0x525e8c) {
      return _0x525e8c();
    },
    'gbOxg': function (_0x1327b2, _0x22906f) {
      return _0x1327b2 === _0x22906f;
    }
  };
  if (_0x1207d6["ldCnV"](isCryptoNoise, _0x273500)) {
    if (_0x1207d6["qXrGA"](typeof _0x1c0c97, _0x1207d6["YstAm"])) _0x1207d6["eXcUN"](_0x1c0c97);else _0x1207d6["gbOxg"](typeof _0x41e472, _0x1207d6["YstAm"]) && _0x1207d6["eXcUN"](_0x41e472);
    return !![];
  }
  return originalStderrWrite["call"](process["stderr"], _0x273500, _0x1c0c97, _0x41e472);
};
const originalConsoleLog = console["log"],
  originalConsoleError = console["error"],
  originalConsoleWarn = console["warn"],
  sanitizeArgs = _0x17cb81 => {
    const _0xe3cae2 = {
      'fPCeL': function (_0x498545, _0x5c8d98) {
        return _0x498545 === _0x5c8d98;
      },
      'aANTX': "object",
      'UPleE': "chainKey",
      'lFaYK': "ephemeralKeyPair",
      'QBptS': "pubKey",
      'XPjBj': "[Object]",
      'HgtpI': "[Circular]"
    };
    return _0x17cb81["map"](_0x126258 => {
      if (_0x126258 && _0xe3cae2["fPCeL"](typeof _0x126258, _0xe3cae2["aANTX"])) try {
        const _0x45b8b3 = JSON["stringify"](_0x126258);
        if (_0x45b8b3["includes"](_0xe3cae2["UPleE"]) || _0x45b8b3["includes"](_0xe3cae2["lFaYK"]) || _0x45b8b3["includes"](_0xe3cae2["QBptS"])) return _0xe3cae2["XPjBj"];
      } catch (_0xe99b26) {
        return _0xe3cae2["HgtpI"];
      }
      return _0x126258;
    });
  };
console["log"] = (..._0x3c2220) => originalConsoleLog["apply"](console, sanitizeArgs(_0x3c2220)), console["error"] = (..._0x584578) => originalConsoleError["apply"](console, sanitizeArgs(_0x584578)), console["warn"] = (..._0x298046) => originalConsoleWarn["apply"](console, sanitizeArgs(_0x298046)), module["exports"] = {
  'active': !![]
}, console["log"]("\uD83D\uDD07 Noise silencer activated");
