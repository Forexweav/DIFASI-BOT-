const axios = require("axios"),
  pkg = require("api-qasim");
module["exports"] = async _0x1ba248 => {
  const _0xe4394f = {
      'RNHyK': function (_0xf428b0, _0x352760) {
        return _0xf428b0 + _0x352760;
      },
      'pyPYm': "messages.upsert",
      'JmIbP': function (_0x9a743, _0x542b82) {
        return _0x9a743 !== _0x542b82;
      },
      'oTWyZ': function (_0xf1c13f, _0x2fcb6e) {
        return _0xf1c13f(_0x2fcb6e);
      },
      'hPxzE': function (_0x148696, _0x5bfb2f) {
        return _0x148696(_0x5bfb2f);
      },
      'QYmAv': function (_0x5f5c7f, _0x174a2f) {
        return _0x5f5c7f < _0x174a2f;
      },
      'MYDhs': function (_0x121e81, _0x402d57) {
        return _0x121e81 > _0x402d57;
      },
      'vSyir': function (_0x2b8e72, _0x49158b) {
        return _0x2b8e72 - _0x49158b;
      },
      'XzJdv': "Download link expired or invalid.",
      'nLzsY': function (_0x59fd14, _0x44c9de) {
        return _0x59fd14 + _0x44c9de;
      },
      'vRIhN': function (_0x434501, _0x25e032) {
        return _0x434501 + _0x25e032;
      },
      'sWmWo': function (_0xd3db4c, _0x3cdf44) {
        return _0xd3db4c + _0x3cdf44;
      },
      'llzgW': function (_0x3c4018, _0x432955) {
        return _0x3c4018 + _0x432955;
      },
      'deaLU': function (_0x1ea420, _0x53828f) {
        return _0x1ea420 + _0x53828f;
      },
      'MNdqO': "application/vnd.android.package-archive",
      'mVOcT': function (_0x48d507, _0x19dc75) {
        return _0x48d507(_0x19dc75);
      },
      'icgSv': function (_0x499b00, _0x2bc4b5) {
        return _0x499b00 + _0x2bc4b5;
      },
      'Wcltl': function (_0x5b35cd, _0xe9a561) {
        return _0x5b35cd(_0xe9a561);
      },
      'stsvX': "\uD83D\uDD0E *Scanning servers for APK files...*",
      'UPsZz': function (_0xfd291f, _0x34ab85) {
        return _0xfd291f === _0x34ab85;
      },
      'xSGbt': "\u274C *Error:* No APKs found for that query.",
      'dcQhj': function (_0x44849e, _0x3281b7, _0xb44a9b) {
        return _0x44849e(_0x3281b7, _0xb44a9b);
      },
      'KvEuq': function (_0x38a190, _0x306a38) {
        return _0x38a190 * _0x306a38;
      },
      'sUBKB': "APK Plugin Error:",
      'zkUbH': "\u274C *System Error:* Failed to process APK request."
    },
    {
      sock: _0x2834c9,
      jid: _0x46de46,
      msg: _0x5cf482,
      args: _0x4fc901,
      prefix: _0xaab449,
      command: _0x5b6383,
      reply: _0x34e151
    } = _0x1ba248,
    _0x3de1a8 = _0x4fc901["join"]('\x20')["trim"]();
  if (!_0x3de1a8) return _0xe4394f["hPxzE"](_0x34e151, _0xe4394f["llzgW"](_0xe4394f["icgSv"](_0xe4394f["sWmWo"](_0xe4394f["llzgW"](_0xe4394f["RNHyK"]('\x0a', "\uD83D\uDCF1 *VANGUARD APK DL*\n"), '\x0a'), "*Usage:* `" + _0xaab449 + _0x5b6383 + " <app_name>`\n"), "*Example:* `" + _0xaab449 + _0x5b6383 + " Telegram`\n"), ''));
  await _0xe4394f["Wcltl"](_0x34e151, _0xe4394f["stsvX"]);
  try {
    const _0x2687e7 = await pkg["apksearch"](_0x3de1a8);
    if (!_0x2687e7?.["data"] || _0xe4394f["UPsZz"](_0x2687e7["data"]["length"], 0)) return _0xe4394f["oTWyZ"](_0x34e151, _0xe4394f["xSGbt"]);
    const _0x38f1f4 = _0x2687e7["data"],
      _0x19bc2d = _0x38f1f4[0];
    let _0x2eb517 = '\x0a';
    _0x2eb517 += "\uD83D\uDCF1 *APK SEARCH RESULTS*\n", _0x2eb517 += '\x0a', _0x2eb517 += "\uD83C\uDFAF *Query:* " + _0x3de1a8 + '\x0a', _0x2eb517 += "\uD83D\uDCA1 *Action:* Reply with a number (1-" + _0x38f1f4["length"] + ')\x0a', _0x2eb517 += '\x0a', _0x38f1f4["forEach"]((_0x43a4c8, _0x179a7d) => {
      _0x2eb517 += '*' + _0xe4394f["RNHyK"](_0x179a7d, 1) + ".* " + _0x43a4c8["judul"] + '\x0a', _0x2eb517 += "\u2514 \uD83D\uDC68\u200D\uD83D\uDCBB *Dev:* " + _0x43a4c8["dev"] + " | \u2B50 " + _0x43a4c8["rating"] + '\x0a';
    }), _0x2eb517 += "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Archive_";
    const _0x4be1f6 = await _0x2834c9["sendMessage"](_0x46de46, {
        'image': {
          'url': _0x19bc2d["thumb"]
        },
        'caption': _0x2eb517
      }, {
        'quoted': _0x5cf482
      }),
      _0x8a64ff = _0xe4394f["dcQhj"](setTimeout, async () => {
        _0x2834c9['ev']["off"](_0xe4394f["pyPYm"], _0xf26b92);
      }, _0xe4394f["KvEuq"](_0xe4394f["KvEuq"](5, 60), 1000)),
      _0xf26b92 = async ({
        messages: _0x38ae3f
      }) => {
        const _0x177a0b = _0x38ae3f[0];
        if (!_0x177a0b?.["message"] || _0xe4394f["JmIbP"](_0x177a0b["key"]["remoteJid"], _0x46de46)) return;
        const _0x494424 = _0x177a0b["message"]?.["extendedTextMessage"]?.["contextInfo"];
        if (!_0x494424?.["stanzaId"] || _0xe4394f["JmIbP"](_0x494424["stanzaId"], _0x4be1f6["key"]['id'])) return;
        const _0x4e8eae = _0x177a0b["message"]["conversation"] || _0x177a0b["message"]["extendedTextMessage"]?.["text"] || '',
          _0x182f92 = _0xe4394f["oTWyZ"](parseInt, _0x4e8eae["trim"]());
        if (_0xe4394f["hPxzE"](isNaN, _0x182f92) || _0xe4394f["QYmAv"](_0x182f92, 1) || _0xe4394f["MYDhs"](_0x182f92, _0x38f1f4["length"])) return;
        _0xe4394f["hPxzE"](clearTimeout, _0x8a64ff), _0x2834c9['ev']["off"](_0xe4394f["pyPYm"], _0xf26b92);
        const _0x38e13a = _0x38f1f4[_0xe4394f["vSyir"](_0x182f92, 1)];
        await _0xe4394f["hPxzE"](_0x34e151, "\u2B07\uFE0F *Downloading:* " + _0x38e13a["judul"] + "\n*Status:* Please wait...");
        try {
          const _0x2dcfb1 = "https://discardapi.dpdns.org/api/apk/dl/android1?apikey=guru&url=" + _0xe4394f["hPxzE"](encodeURIComponent, _0x38e13a["link"]),
            _0x52d987 = await axios["get"](_0x2dcfb1),
            _0x30c3df = _0x52d987["data"]?.["result"];
          if (!_0x30c3df?.["url"]) throw new Error(_0xe4394f["XzJdv"]);
          const _0x53580f = _0x30c3df["name"]["replace"](/[^\w.-]/g, '_'),
            _0x3f5c9f = _0xe4394f["nLzsY"](_0xe4394f["vRIhN"](_0xe4394f["RNHyK"](_0xe4394f["sWmWo"](_0xe4394f["llzgW"](_0xe4394f["deaLU"](_0xe4394f["vRIhN"]('\x0a', "\uD83D\uDCE6 *APK DOWNLOAD READY*\n"), '\x0a'), "\uD83D\uDCDB *Name:* " + _0x30c3df["name"] + '\x0a'), "\u2696\uFE0F *Size:* " + _0x30c3df["size"] + '\x0a'), "\uD83D\uDCF1 *Req:* " + _0x30c3df["requirement"] + '\x0a'), '\x0a'), "> _\u256D\u2534\uD835\uDC6B\uD835\uDC70\uD835\uDC6D\uD835\uDC68\uD835\uDC7A\uD835\uDC70 \uD835\uDC69\u274D\uD835\uDC7B\uD83E\uDD16 Reality_");
          await _0x2834c9["sendMessage"](_0x46de46, {
            'document': {
              'url': _0x30c3df["url"]
            },
            'fileName': _0x53580f + ".apk",
            'mimetype': _0xe4394f["MNdqO"],
            'caption': _0x3f5c9f
          }, {
            'quoted': _0x177a0b
          });
        } catch (_0x4972fa) {
          await _0xe4394f["mVOcT"](_0x34e151, "\u274C *Download Failed:* " + _0x4972fa["message"]);
        }
      };
    _0x2834c9['ev']['on'](_0xe4394f["pyPYm"], _0xf26b92);
  } catch (_0x157748) {
    console["error"](_0xe4394f["sUBKB"], _0x157748), await _0xe4394f["Wcltl"](_0x34e151, _0xe4394f["zkUbH"]);
  }
};
