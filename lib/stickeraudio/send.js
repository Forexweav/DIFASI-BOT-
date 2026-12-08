'use strict';

const crypto = require("crypto"),
  {
    proto,
    prepareWAMessageMedia,
    generateWAMessageFromContent
  } = require("@whiskeysockets/baileys");
function patchProtobuf(_0x4b1dda) {
  const _0x49507e = {
      'NCTcC': function (_0x2cf528, _0x1481e5) {
        return _0x2cf528 === _0x1481e5;
      },
      'wmnvc': "function",
      'bSxhv': function (_0x1d1933, _0x541eb7) {
        return _0x1d1933 === _0x541eb7;
      }
    },
    _0x5b410f = _0x4b1dda?.["Message"];
  if (!_0x5b410f || _0x5b410f["__audioStickerPatched"]) return;
  if (_0x5b410f["StickerMessage"]) {
    const _0x1854dd = _0x5b410f["StickerMessage"]["encode"];
    _0x5b410f["StickerMessage"]["encode"] = function (_0x5a3980, _0x341da7) {
      const _0x2fa628 = _0x5a3980?.["audioMessage"];
      if (_0x2fa628) delete _0x5a3980["audioMessage"];
      const _0x446d8e = _0x1854dd["call"](this, _0x5a3980, _0x341da7);
      return _0x2fa628 && _0x5b410f["AudioMessage"] && (_0x5a3980["audioMessage"] = _0x2fa628, _0x5b410f["AudioMessage"]["encode"](_0x2fa628, _0x446d8e["uint32"](210)["fork"]())["ldelim"]()), _0x446d8e;
    };
    const _0x40dda3 = _0x5b410f["StickerMessage"]["fromObject"];
    _0x49507e["NCTcC"](typeof _0x40dda3, _0x49507e["wmnvc"]) && (_0x5b410f["StickerMessage"]["fromObject"] = function (_0x413443) {
      const _0x5cd1a7 = _0x40dda3["call"](this, _0x413443);
      return _0x413443?.["audioMessage"] && (_0x5cd1a7["audioMessage"] = _0x5b410f["AudioMessage"]?.["fromObject"] ? _0x5b410f["AudioMessage"]["fromObject"](_0x413443["audioMessage"]) : _0x413443["audioMessage"]), _0x5cd1a7;
    });
  }
  const _0x72fe8b = _0x5b410f["encode"];
  _0x5b410f["encode"] = function (_0x3d97fb, _0x466059) {
    const _0x4bfe1c = _0x3d97fb?.["audioStickerMessage"];
    _0x4bfe1c && (delete _0x3d97fb["stickerMessage"], delete _0x3d97fb["audioStickerMessage"]);
    const _0x2bf35d = _0x72fe8b["call"](this, _0x3d97fb, _0x466059);
    return _0x4bfe1c && _0x5b410f["FutureProofMessage"] && (_0x3d97fb["audioStickerMessage"] = _0x4bfe1c, _0x5b410f["FutureProofMessage"]["encode"](_0x4bfe1c, _0x2bf35d["uint32"](1074)["fork"]())["ldelim"]()), _0x2bf35d;
  };
  const _0x5d71f2 = _0x5b410f["fromObject"];
  _0x49507e["bSxhv"](typeof _0x5d71f2, _0x49507e["wmnvc"]) && (_0x5b410f["fromObject"] = function (_0x412aff) {
    const _0x5621e4 = _0x5d71f2["call"](this, _0x412aff);
    if (_0x412aff?.["audioStickerMessage"]) {
      const _0x10bb9b = _0x412aff["audioStickerMessage"]["message"] || _0x412aff["audioStickerMessage"],
        _0x898f20 = _0x412aff["audioStickerMessage"]["message"]?.["stickerMessage"]?.["audioMessage"];
      if (_0x10bb9b?.["stickerMessage"] && _0x898f20) _0x10bb9b["stickerMessage"]["audioMessage"] = _0x898f20;
      _0x5621e4["audioStickerMessage"] = {
        'message': _0x10bb9b
      }, delete _0x5621e4["stickerMessage"];
      if (_0x10bb9b) Object["setPrototypeOf"](_0x5621e4, _0x10bb9b);
    }
    return _0x5621e4;
  }), _0x5b410f["__audioStickerPatched"] = !![];
}
async function sendSoundSticker(_0x179310, _0x4baec3, _0x27337a, _0x5bfc3a, _0x207a53, _0x1da974) {
  const _0x456334 = {
      'bmfPL': function (_0x67ff5a, _0x49b264) {
        return _0x67ff5a * _0x49b264;
      },
      'Dgpcb': function (_0x17b5bb, _0x167cd2) {
        return _0x17b5bb > _0x167cd2;
      },
      'zIHyx': function (_0x2494ea, _0x489783) {
        return _0x2494ea / _0x489783;
      },
      'qcnBi': function (_0x444aaf, _0x45443b) {
        return _0x444aaf !== _0x45443b;
      },
      'isiGa': "function",
      'tPtPD': "This Baileys build does not expose waUploadToServer.",
      'VrfPy': "ANIM",
      'xrdZL': function (_0x4372a2, _0x3b9425, _0x2985bb) {
        return _0x4372a2(_0x3b9425, _0x2985bb);
      },
      'aSqxD': function (_0x1799cf, _0x2467d8) {
        return _0x1799cf(_0x2467d8);
      },
      'PiqwT': function (_0xf2d680, _0x5bc956, _0x287a71) {
        return _0xf2d680(_0x5bc956, _0x287a71);
      },
      'Ckmuw': "audio/ogg; codecs=opus",
      'sKByZ': function (_0x1af0e3, _0x75e29) {
        return _0x1af0e3 || _0x75e29;
      }
    },
    _0x27e4a4 = Buffer["byteLength"](_0x27337a),
    _0x4848b5 = _0x456334["bmfPL"](500, 1024);
  if (_0x456334["Dgpcb"](_0x27e4a4, _0x4848b5)) throw new Error("Sticker is too large (" + Math["ceil"](_0x456334["zIHyx"](_0x27e4a4, 1024)) + " KB). Maximum allowed is 500 KB.");
  if (_0x456334["qcnBi"](typeof _0x179310["waUploadToServer"], _0x456334["isiGa"])) throw new Error(_0x456334["tPtPD"]);
  const _0x5e3a26 = _0x27337a["includes"](Buffer["from"](_0x456334["VrfPy"])),
    _0x3895eb = await _0x456334["xrdZL"](prepareWAMessageMedia, {
      'sticker': _0x27337a,
      'isAnimated': _0x5e3a26
    }, {
      'upload': _0x179310["waUploadToServer"]
    });
  _0x3895eb["stickerMessage"]["isAnimated"] = _0x456334["aSqxD"](Boolean, _0x5e3a26);
  const {
    audioMessage: _0x7cc7ad
  } = await _0x456334["PiqwT"](prepareWAMessageMedia, {
    'audio': _0x5bfc3a,
    'mimetype': _0x456334["Ckmuw"],
    'ptt': !![]
  }, {
    'upload': _0x179310["waUploadToServer"]
  });
  return _0x7cc7ad["seconds"] = Math["max"](1, Math["min"](60, Math["round"](_0x456334["sKByZ"](_0x207a53, 5)))), _0x7cc7ad["ptt"] = !![], _0x7cc7ad["mimetype"] = _0x456334["Ckmuw"], !_0x7cc7ad["waveform"]?.["length"] && (_0x7cc7ad["waveform"] = Buffer["from"](Array["from"]({
    'length': 0x40
  }, (_0x451d45, _0x1052cb) => 18 + _0x5bfc3a[(_0x1052cb * 19 + 7) % _0x5bfc3a["length"]] % 76))), _0x456334["aSqxD"](patchProtobuf, proto), _0x3895eb["stickerMessage"]["audioMessage"] = _0x7cc7ad, await _0x179310["relayMessage"](_0x4baec3, {
    '__proto__': _0x3895eb,
    'audioStickerMessage': {
      'message': _0x3895eb
    },
    'messageContextInfo': {
      'messageSecret': crypto["randomBytes"](32)
    }
  }, {
    'quoted': _0x456334["sKByZ"](_0x1da974, undefined)
  }), _0x3895eb;
}
module["exports"] = {
  'sendSoundSticker': sendSoundSticker
};
