const {
    fetchJSON,
    downloadVideo,
    sendVideo
  } = require("../lib/videoHelper"),
  {
    isSenderAdmin
  } = require("../lib/utils");
module["exports"] = async _0x299b50 => {
  const _0x578b13 = {
      'TSyhu': function (_0x1c4b9c, _0x1a235e) {
        return _0x1c4b9c && _0x1a235e;
      },
      'zUEUM': function (_0x31cddd, _0x1f505f, _0x1c6da3, _0x22d91f) {
        return _0x31cddd(_0x1f505f, _0x1c6da3, _0x22d91f);
      },
      'lKCMT': function (_0x18e869, _0xaec9ae) {
        return _0x18e869(_0xaec9ae);
      },
      'SbCDY': "\u274C Only admins/sudo can use video commands in groups.",
      'nwXoP': function (_0x30c81d, _0x300a10) {
        return _0x30c81d(_0x300a10);
      },
      'AfFad': "hentai video",
      'WwEMy': function (_0x4a3561, _0x304df1) {
        return _0x4a3561(_0x304df1);
      },
      'PeeAB': function (_0x2e457f, _0x66de43) {
        return _0x2e457f < _0x66de43;
      },
      'QJCBw': "Invalid index. Provide a number or a video URL.",
      'pOQND': "/dl/hentaivid",
      'OBdyL': function (_0x69abc3, _0x55d155) {
        return _0x69abc3 === _0x55d155;
      },
      'ARUnX': "No videos available",
      'iulYl': function (_0x1c2633, _0x5e0ce4) {
        return _0x1c2633 - _0x5e0ce4;
      },
      'ClcHU': "Index out of range.",
      'NuCgz': "No download URL found for this video.",
      'zlvnh': function (_0x53c3ab, _0xa278f2) {
        return _0x53c3ab(_0xa278f2);
      },
      'OMwxc': function (_0x3f42d7, _0x547d56) {
        return _0x3f42d7(_0x547d56);
      },
      'IxREy': function (_0x130cb9, _0x1013d7, _0x55600f, _0x236bbd) {
        return _0x130cb9(_0x1013d7, _0x55600f, _0x236bbd);
      },
      'wtmWf': function (_0x2bc222, _0x24f239, _0x414031) {
        return _0x2bc222(_0x24f239, _0x414031);
      },
      'vWRaV': function (_0x415093, _0x433617) {
        return _0x415093(_0x433617);
      }
    },
    {
      args: _0x290126,
      reply: _0x304b20,
      react: _0x3ea1f7,
      prefix: _0x4a777e,
      fromGroup: _0x3e835f,
      isOwner: _0x43bbee,
      isSudo: _0x4b6659,
      sock: _0x3e2bb9,
      jid: _0x4d06ca,
      sender: _0xc79393
    } = _0x299b50;
  if (_0x578b13["TSyhu"](_0x3e835f, !_0x43bbee) && !_0x4b6659) {
    const _0x3f2c16 = await _0x578b13["zUEUM"](isSenderAdmin, _0x3e2bb9, _0x4d06ca, _0xc79393)["catch"](() => ![]);
    if (!_0x3f2c16) return _0x578b13["lKCMT"](_0x304b20, _0x578b13["SbCDY"]);
  }
  const _0x3186cc = _0x290126[0]?.["trim"]();
  if (!_0x3186cc) return _0x578b13["lKCMT"](_0x304b20, "\uD83D\uDCE5 Usage: " + _0x4a777e + "hentaidl <index or video_url>\nGet the index from " + _0x4a777e + "hentai");
  await _0x578b13["nwXoP"](_0x3ea1f7, '⏳');
  try {
    let _0xd5f989 = null,
      _0x4f7b33 = _0x578b13["AfFad"];
    if (/^https?:\/\//i["test"](_0x3186cc)) _0xd5f989 = _0x3186cc;else {
      const _0x96c1fc = _0x578b13["WwEMy"](parseInt, _0x3186cc);
      if (_0x578b13["nwXoP"](isNaN, _0x96c1fc) || _0x578b13["PeeAB"](_0x96c1fc, 1)) throw new Error(_0x578b13["QJCBw"]);
      const _0x9e3537 = await _0x578b13["nwXoP"](fetchJSON, _0x578b13["pOQND"]);
      if (!Array["isArray"](_0x9e3537) || _0x578b13["OBdyL"](_0x9e3537["length"], 0)) throw new Error(_0x578b13["ARUnX"]);
      const _0x247693 = _0x9e3537[_0x578b13["iulYl"](_0x96c1fc, 1)];
      if (!_0x247693) throw new Error(_0x578b13["ClcHU"]);
      _0x4f7b33 = _0x247693["title"] || _0x4f7b33, _0xd5f989 = _0x247693["media"]?.["video_url"] || _0x247693["media"]?.["fallback_url"];
      if (!_0xd5f989) throw new Error(_0x578b13["NuCgz"]);
    }
    await _0x578b13["zlvnh"](_0x304b20, "\uD83C\uDFAC *" + _0x4f7b33 + "*\n\uD83D\uDCE5 Downloading...");
    const _0x200219 = await _0x578b13["OMwxc"](downloadVideo, _0xd5f989);
    await _0x578b13["IxREy"](sendVideo, _0x299b50, _0x200219, "\uD83C\uDFAC " + _0x4f7b33), await _0x578b13["zlvnh"](_0x3ea1f7, '✅'), _0x578b13["wtmWf"](setTimeout, () => _0x3e2bb9["sendMessage"](_0x4d06ca, {
      'react': {
        'text': '',
        'key': _0x299b50["msg"]["key"]
      }
    })["catch"](() => {}), 3000);
  } catch (_0x43de72) {
    await _0x578b13["WwEMy"](_0x3ea1f7, '❌'), await _0x578b13["vWRaV"](_0x304b20, '❌\x20' + _0x43de72["message"]);
  }
};
