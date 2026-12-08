let currentToken = '',
  currentSessionId = '',
  currentPhone = '',
  currentPairMode = "phone",
  qrPoller = null,
  lastQrVersion = -1,
  finishFired = ![];
const _locks = Object["create"](null);
async function withBusy(_0x43bdde, _0x51e599, _0x4ae94f) {
  const _0x477d36 = {
    'mrllK': "btn-busy",
    'whrhn': function (_0x2409a8) {
      return _0x2409a8();
    },
    'rFCro': function (_0x3cf928, _0x2ff21d) {
      return _0x3cf928 != _0x2ff21d;
    }
  };
  if (_locks[_0x43bdde]) return;
  _locks[_0x43bdde] = !![];
  const _0x243286 = document["getElementById"](_0x43bdde),
    _0x2395f6 = _0x243286 ? _0x243286["innerHTML"] : null;
  if (_0x243286) {
    _0x243286["classList"]["add"](_0x477d36["mrllK"]), _0x243286["disabled"] = !![];
    if (_0x51e599) _0x243286["innerHTML"] = _0x51e599;
  }
  try {
    return await _0x477d36["whrhn"](_0x4ae94f);
  } finally {
    _locks[_0x43bdde] = ![];
    if (_0x243286) {
      _0x243286["classList"]["remove"](_0x477d36["mrllK"]), _0x243286["disabled"] = ![];
      if (_0x477d36["rFCro"](_0x2395f6, null)) _0x243286["innerHTML"] = _0x2395f6;
    }
  }
}
async function checkToken() {
  const _0x24cb9e = {
    'QXSeZ': "token",
    'Ayjwc': function (_0x3162a2, _0x5259bd, _0x5b6fdb) {
      return _0x3162a2(_0x5259bd, _0x5b6fdb);
    },
    'MnAyE': "Please enter your token",
    'WsEWO': "error",
    'OvzPI': function (_0x25ee6b) {
      return _0x25ee6b();
    },
    'zOveM': function (_0x5bd85d, _0x55588b, _0x22b414) {
      return _0x5bd85d(_0x55588b, _0x22b414);
    },
    'aZrrF': "/check",
    'NFMMp': "POST",
    'aJSNa': "application/json",
    'MZaCW': function (_0x54cb99, _0x505799) {
      return _0x54cb99 === _0x505799;
    },
    'ODCeh': "NOT_FOUND",
    'qfiQx': function (_0x308ba6, _0x59383e, _0x3499bd) {
      return _0x308ba6(_0x59383e, _0x3499bd);
    },
    'BoyVx': "Token doesn't exist. Contact master or cross-check and try again.",
    'Yeiss': "LIVE",
    'oPwZy': "success",
    'imwOK': function (_0x5c5fb3, _0x2da28f) {
      return _0x5c5fb3 === _0x2da28f;
    },
    'uvuCG': "LOGGEDOUT",
    'qNeXu': "info",
    'uEbWo': function (_0x4b3702) {
      return _0x4b3702();
    },
    'eIoMg': function (_0x4a3639, _0x119fde, _0x5bf1c0) {
      return _0x4a3639(_0x119fde, _0x5bf1c0);
    },
    'ddqjX': function (_0x14f25e, _0x3c18a6) {
      return _0x14f25e + _0x3c18a6;
    },
    'cMdoh': "Server error: ",
    'RECOu': function (_0x2c03dd, _0xe13417, _0x27b783, _0x1fc590) {
      return _0x2c03dd(_0xe13417, _0x27b783, _0x1fc590);
    },
    'yHnTs': "checkBtn",
    'qdtGq': "\uD83D\uDD0D Checking\u2026"
  };
  return _0x24cb9e["RECOu"](withBusy, _0x24cb9e["yHnTs"], _0x24cb9e["qdtGq"], async () => {
    const _0x11cf0e = document["getElementById"](_0x24cb9e["QXSeZ"])["value"]["trim"]();
    if (!_0x11cf0e) {
      _0x24cb9e["Ayjwc"](showStatus, _0x24cb9e["MnAyE"], _0x24cb9e["WsEWO"]);
      return;
    }
    currentToken = _0x11cf0e, _0x24cb9e["OvzPI"](resetPairUi), _0x24cb9e["OvzPI"](hideStatus);
    try {
      const _0x5cb5b = await _0x24cb9e["zOveM"](fetch, _0x24cb9e["aZrrF"], {
          'method': _0x24cb9e["NFMMp"],
          'headers': {
            'Content-Type': _0x24cb9e["aJSNa"]
          },
          'body': JSON["stringify"]({
            'token': _0x11cf0e
          })
        }),
        _0x545e20 = await _0x5cb5b["json"]();
      if (_0x24cb9e["MZaCW"](_0x545e20["status"], _0x24cb9e["ODCeh"])) {
        _0x24cb9e["qfiQx"](showStatus, _0x545e20["message"] || _0x24cb9e["BoyVx"], _0x24cb9e["WsEWO"]);
        return;
      }
      if (_0x24cb9e["MZaCW"](_0x545e20["status"], _0x24cb9e["Yeiss"])) _0x24cb9e["Ayjwc"](showStatus, "\u2705 Bot is LIVE\nBot ID: " + _0x545e20["botId"] + "\nIf you want to re-pair, continue below.", _0x24cb9e["oPwZy"]), _0x24cb9e["OvzPI"](showPairSection);else _0x24cb9e["imwOK"](_0x545e20["status"], _0x24cb9e["uvuCG"]) ? (_0x24cb9e["Ayjwc"](showStatus, "\u26A0\uFE0F Bot is logged out\nBot ID: " + _0x545e20["botId"] + "\nPair to bring it back online.", _0x24cb9e["qNeXu"]), _0x24cb9e["OvzPI"](showPairSection)) : (_0x24cb9e["qfiQx"](showStatus, "Status: " + _0x545e20["status"], _0x24cb9e["qNeXu"]), _0x24cb9e["uEbWo"](showPairSection));
    } catch (_0x48cf29) {
      _0x24cb9e["eIoMg"](showStatus, _0x24cb9e["ddqjX"](_0x24cb9e["cMdoh"], _0x48cf29["message"]), _0x24cb9e["WsEWO"]);
    }
  });
}
function setPairMode(_0x517aef) {
  const _0x51c397 = {
      'Adlhb': "3|6|4|1|0|5|2",
      'DjWuM': "phoneBlock",
      'pMpQL': "hidden",
      'bPxwr': function (_0x3972fe, _0x58f483) {
        return _0x3972fe !== _0x58f483;
      },
      'ajqzy': "phone",
      'ZyzSR': "toggleQr",
      'gGumh': "active",
      'raixS': function (_0x19da59, _0x3cf7d8) {
        return _0x19da59 === _0x3cf7d8;
      },
      'gWjmp': function (_0x9bd723) {
        return _0x9bd723();
      },
      'XplTe': "togglePhone",
      'CsvLs': function (_0x462961, _0xa948e7) {
        return _0x462961 === _0xa948e7;
      },
      'hfQLt': "qrBlock"
    },
    _0x3f8748 = _0x51c397["Adlhb"]["split"]('|');
  let _0x318325 = 0;
  while (!![]) {
    switch (_0x3f8748[_0x318325++]) {
      case '0':
        document["getElementById"](_0x51c397["DjWuM"])["classList"]["toggle"](_0x51c397["pMpQL"], _0x51c397["bPxwr"](_0x517aef, _0x51c397["ajqzy"]));
        continue;
      case '1':
        document["getElementById"](_0x51c397["ZyzSR"])["classList"]["toggle"](_0x51c397["gGumh"], _0x51c397["raixS"](_0x517aef, 'qr'));
        continue;
      case '2':
        _0x51c397["gWjmp"](resetPairUi);
        continue;
      case '3':
        if (_0x51c397["raixS"](_0x517aef, currentPairMode)) return;
        continue;
      case '4':
        document["getElementById"](_0x51c397["XplTe"])["classList"]["toggle"](_0x51c397["gGumh"], _0x51c397["CsvLs"](_0x517aef, _0x51c397["ajqzy"]));
        continue;
      case '5':
        document["getElementById"](_0x51c397["hfQLt"])["classList"]["toggle"](_0x51c397["pMpQL"], _0x51c397["bPxwr"](_0x517aef, 'qr'));
        continue;
      case '6':
        currentPairMode = _0x517aef;
        continue;
    }
    break;
  }
}
async function requestPair() {
  const _0x5f5695 = {
    'Bquyh': "phone",
    'ElyQu': function (_0x3b03fa, _0x193fb3) {
      return _0x3b03fa < _0x193fb3;
    },
    'fcanx': function (_0x2190f0, _0x19f20e, _0x5a6a2c) {
      return _0x2190f0(_0x19f20e, _0x5a6a2c);
    },
    'VBfxs': "Please enter a valid phone number",
    'ghvoq': "error",
    'MYWXI': function (_0x16ff81) {
      return _0x16ff81();
    },
    'zmTtA': "pairResult",
    'WIiGi': "/pair",
    'rGdvo': "POST",
    'bjTmU': "application/json",
    'FVgYA': function (_0xb145c4) {
      return _0xb145c4();
    },
    'rgJjl': function (_0x5bea3e, _0x210408, _0x5792b7) {
      return _0x5bea3e(_0x210408, _0x5792b7);
    },
    'xymNv': "Pairing failed",
    'wapZo': function (_0x331e17, _0x20c180) {
      return _0x331e17 + _0x20c180;
    },
    'XxPVV': "Server error: ",
    'jeBuD': function (_0xa1be00, _0x34f1bb, _0x34adbd, _0x516526) {
      return _0xa1be00(_0x34f1bb, _0x34adbd, _0x516526);
    },
    'NfGAd': "pairBtn",
    'wKwxV': "\uD83D\uDD11 Requesting\u2026"
  };
  return _0x5f5695["jeBuD"](withBusy, _0x5f5695["NfGAd"], _0x5f5695["wKwxV"], async () => {
    const _0x29e628 = document["getElementById"](_0x5f5695["Bquyh"])["value"]["trim"]();
    if (!_0x29e628 || _0x5f5695["ElyQu"](_0x29e628["length"], 9)) {
      _0x5f5695["fcanx"](showStatus, _0x5f5695["VBfxs"], _0x5f5695["ghvoq"]);
      return;
    }
    currentPhone = _0x29e628, finishFired = ![], _0x5f5695["MYWXI"](hideStatus), document["getElementById"](_0x5f5695["zmTtA"])["innerHTML"] = '';
    try {
      const _0x31b069 = await _0x5f5695["fcanx"](fetch, _0x5f5695["WIiGi"], {
          'method': _0x5f5695["rGdvo"],
          'headers': {
            'Content-Type': _0x5f5695["bjTmU"]
          },
          'body': JSON["stringify"]({
            'token': currentToken,
            'phone': _0x29e628
          })
        }),
        _0xed9c58 = await _0x31b069["json"]();
      _0xed9c58["success"] ? (currentSessionId = _0xed9c58["sessionId"], _0x5f5695["FVgYA"](pollForCode)) : _0x5f5695["rgJjl"](showStatus, _0xed9c58["error"] || _0x5f5695["xymNv"], _0x5f5695["ghvoq"]);
    } catch (_0x4eb1d6) {
      _0x5f5695["fcanx"](showStatus, _0x5f5695["wapZo"](_0x5f5695["XxPVV"], _0x4eb1d6["message"]), _0x5f5695["ghvoq"]);
    }
  });
}
function pollForCode() {
  const _0x342457 = {
      'VcTGl': function (_0x40cd2b, _0x2b6f1f) {
        return _0x40cd2b(_0x2b6f1f);
      },
      'KvOPf': function (_0x103840, _0x1f8fad) {
        return _0x103840(_0x1f8fad);
      },
      'vvAcq': "copyPairBtn",
      'QaMjy': "pairCodeValue",
      'opdGv': function (_0x54639b, _0x393840) {
        return _0x54639b && _0x393840;
      },
      'ycpNo': "click",
      'hALCE': "pairResult",
      'hmfqi': "<p style=\"color:#555\"><span class=\"inline-spinner\"></span>Waiting for code\u2026</p>",
      'keGVK': function (_0x3d4e13, _0x5d262e, _0x34407) {
        return _0x3d4e13(_0x5d262e, _0x34407);
      }
    },
    _0x1e33bf = document["getElementById"](_0x342457["hALCE"]);
  _0x1e33bf["innerHTML"] = _0x342457["hmfqi"];
  let _0x1800eb = ![];
  const _0x397c7f = _0x342457["keGVK"](setInterval, async () => {
    if (_0x1800eb) return;
    try {
      const _0x5b70da = await _0x342457["VcTGl"](fetch, "/code/"),
        _0x695c04 = await _0x5b70da["json"]();
      if (_0x695c04["code"]) {
        _0x1800eb = !![], _0x342457["VcTGl"](clearInterval, _0x397c7f), _0x1e33bf["innerHTML"] = "\n          <div class=\"code-box\" id=\"pairCodeValue\">" + _0x342457["KvOPf"](escapeHtml, _0x695c04["code"]) + "</div>\n          <button class=\"copy-btn\" id=\"copyPairBtn\" type=\"button\">\uD83D\uDCCB Copy Code</button>\n          <div class=\"hint\">Paste this in WhatsApp \u2192 Linked Devices \u2192 Link with phone number</div>\n        ";
        const _0x56eb14 = document["getElementById"](_0x342457["vvAcq"]),
          _0xed6db0 = document["getElementById"](_0x342457["QaMjy"]);
        if (_0x342457["opdGv"](_0x56eb14, _0xed6db0)) {
          const _0x4c1563 = _0xed6db0["textContent"]["trim"]();
          _0x56eb14["addEventListener"](_0x342457["ycpNo"], () => copyText(_0x4c1563, _0x56eb14));
        }
        _0x342457["VcTGl"](fireFinish, currentPhone);
      } else _0x695c04["error"] && (_0x1800eb = !![], _0x342457["KvOPf"](clearInterval, _0x397c7f), _0x1e33bf["innerHTML"] = "<p style=\"color:#b91c1c\">" + _0x342457["VcTGl"](escapeHtml, _0x695c04["error"]) + "</p>");
    } catch (_0x548fa8) {}
  }, 3000);
}
async function requestPairQr() {
  const _0x1c5561 = {
    'LYTrU': function (_0x2b5de7) {
      return _0x2b5de7();
    },
    'NNkGx': "qrBox",
    'kZQZp': "hidden",
    'dXtxw': function (_0x19b811, _0x411265, _0x5186b5) {
      return _0x19b811(_0x411265, _0x5186b5);
    },
    'vKVTZ': "/pair-qr",
    'hjAUh': "POST",
    'IrgPQ': "application/json",
    'eZMVf': function (_0x37bd63, _0x33d09e) {
      return _0x37bd63(_0x33d09e);
    },
    'WDaGi': "QR pairing failed",
    'roQVP': "error",
    'KqOvx': function (_0x1dc94a, _0x23d6eb) {
      return _0x1dc94a + _0x23d6eb;
    },
    'bvsYI': "Server error: ",
    'fAAmX': function (_0x32fb35, _0x2e7dd8, _0x43f05c, _0x3ce640) {
      return _0x32fb35(_0x2e7dd8, _0x43f05c, _0x3ce640);
    },
    'gHpTB': "qrGenBtn",
    'dEJWT': "\uD83D\uDCF1 Generating\u2026"
  };
  return _0x1c5561["fAAmX"](withBusy, _0x1c5561["gHpTB"], _0x1c5561["dEJWT"], async () => {
    finishFired = ![], lastQrVersion = -1, _0x1c5561["LYTrU"](hideStatus), document["getElementById"](_0x1c5561["NNkGx"])["classList"]["add"](_0x1c5561["kZQZp"]);
    try {
      const _0x3dbcac = await _0x1c5561["dXtxw"](fetch, _0x1c5561["vKVTZ"], {
          'method': _0x1c5561["hjAUh"],
          'headers': {
            'Content-Type': _0x1c5561["IrgPQ"]
          },
          'body': JSON["stringify"]({
            'token': currentToken
          })
        }),
        _0x3c5d6f = await _0x3dbcac["json"]();
      if (_0x3c5d6f["success"]) {
        currentSessionId = _0x3c5d6f["sessionId"];
        if (qrPoller) _0x1c5561["eZMVf"](clearInterval, qrPoller);
        qrPoller = _0x1c5561["dXtxw"](setInterval, pollQr, 2000), _0x1c5561["LYTrU"](pollQr);
      } else _0x1c5561["dXtxw"](showStatus, _0x3c5d6f["error"] || _0x1c5561["WDaGi"], _0x1c5561["roQVP"]);
    } catch (_0xfd0d44) {
      _0x1c5561["dXtxw"](showStatus, _0x1c5561["KqOvx"](_0x1c5561["bvsYI"], _0xfd0d44["message"]), _0x1c5561["roQVP"]);
    }
  });
}
async function pollQr() {
  const _0x5e4e64 = {
    'lhddX': function (_0x3fc4f3, _0x461c8c) {
      return _0x3fc4f3(_0x461c8c);
    },
    'TlHHF': function (_0x19b3b4, _0x3279c5) {
      return _0x19b3b4 === _0x3279c5;
    },
    'vSxjX': function (_0x17892f, _0x1eb09e) {
      return _0x17892f === _0x1eb09e;
    },
    'ISNUB': "already_paired",
    'JRktQ': "3|1|4|0|2|5",
    'MHhhU': function (_0x2314a4, _0xca71d, _0x1c6bb3) {
      return _0x2314a4(_0xca71d, _0x1c6bb3);
    },
    'OVIHd': "\u2705 Paired successfully. Bot is starting...",
    'QrfHb': "success",
    'GuWpY': "qrBox",
    'yoIZp': "hidden",
    'jpnnV': function (_0x5c2dbf, _0x306008) {
      return _0x5c2dbf !== _0x306008;
    },
    'vFCEM': "qrImage",
    'TKynm': function (_0x2dae90, _0x379b98, _0x436d84) {
      return _0x2dae90(_0x379b98, _0x436d84);
    },
    'CAqot': "error"
  };
  if (!currentSessionId) return;
  try {
    const _0x8da11a = await _0x5e4e64["lhddX"](fetch, "/qr/");
    if (_0x5e4e64["TlHHF"](_0x8da11a["status"], 202)) return;
    const _0x41ab84 = await _0x8da11a["json"]();
    if (_0x5e4e64["vSxjX"](_0x41ab84["status"], _0x5e4e64["ISNUB"])) {
      const _0x42990c = _0x5e4e64["JRktQ"]["split"]('|');
      let _0x990d1b = 0;
      while (!![]) {
        switch (_0x42990c[_0x990d1b++]) {
          case '0':
            _0x5e4e64["MHhhU"](showStatus, _0x5e4e64["OVIHd"], _0x5e4e64["QrfHb"]);
            continue;
          case '1':
            qrPoller = null;
            continue;
          case '2':
            if (!finishFired) _0x5e4e64["lhddX"](fireFinish, null);
            continue;
          case '3':
            _0x5e4e64["lhddX"](clearInterval, qrPoller);
            continue;
          case '4':
            document["getElementById"](_0x5e4e64["GuWpY"])["classList"]["add"](_0x5e4e64["yoIZp"]);
            continue;
          case '5':
            return;
        }
        break;
      }
    }
    _0x41ab84['qr'] && _0x5e4e64["jpnnV"](_0x41ab84["qrVersion"], lastQrVersion) && (lastQrVersion = _0x41ab84["qrVersion"], document["getElementById"](_0x5e4e64["vFCEM"])["src"] = _0x41ab84['qr'], document["getElementById"](_0x5e4e64["GuWpY"])["classList"]["remove"](_0x5e4e64["yoIZp"])), _0x41ab84["error"] && (_0x5e4e64["lhddX"](clearInterval, qrPoller), qrPoller = null, _0x5e4e64["TKynm"](showStatus, _0x41ab84["error"], _0x5e4e64["CAqot"]));
  } catch (_0x14cfc1) {}
}
function fireFinish(_0x47fddf) {
  const _0xc7413f = {
    'rmHul': function (_0x31f6fa, _0x5e7793, _0x192ddc) {
      return _0x31f6fa(_0x5e7793, _0x192ddc);
    },
    'vEaDE': "/finish",
    'BLesf': "POST",
    'hifHw': "application/json",
    'QzwnA': function (_0x27fb29, _0x56da11) {
      return _0x27fb29 || _0x56da11;
    }
  };
  if (finishFired) return;
  finishFired = !![], _0xc7413f["rmHul"](fetch, _0xc7413f["vEaDE"], {
    'method': _0xc7413f["BLesf"],
    'headers': {
      'Content-Type': _0xc7413f["hifHw"]
    },
    'body': JSON["stringify"]({
      'token': currentToken,
      'sessionId': currentSessionId,
      'phone': _0xc7413f["QzwnA"](_0x47fddf, null)
    })
  })["catch"](() => {});
}
function resetPairUi() {
  const _0xf1ffb7 = {
    'hjyIh': function (_0x154d61, _0x5264c8) {
      return _0x154d61(_0x5264c8);
    },
    'QZqZM': "pairResult",
    'cwemt': "qrBox",
    'pmhvi': "hidden",
    'rpqOu': "qrImage"
  };
  qrPoller && (_0xf1ffb7["hjyIh"](clearInterval, qrPoller), qrPoller = null);
  lastQrVersion = -1, finishFired = ![], currentSessionId = '', currentPhone = '';
  const _0x21cc80 = document["getElementById"](_0xf1ffb7["QZqZM"]);
  if (_0x21cc80) _0x21cc80["innerHTML"] = '';
  const _0x271ebb = document["getElementById"](_0xf1ffb7["cwemt"]);
  if (_0x271ebb) _0x271ebb["classList"]["add"](_0xf1ffb7["pmhvi"]);
  const _0x1ba54d = document["getElementById"](_0xf1ffb7["rpqOu"]);
  if (_0x1ba54d) _0x1ba54d["src"] = '';
}
async function copyText(_0x3542fa, _0x26bd3d) {
  const _0xcc0e10 = {
      'NERNs': "vg-copied",
      'gwtkI': "vg-failed",
      'VZiOz': "textarea",
      'hQLwi': "readonly",
      'qteDF': "fixed",
      'cslPp': "-9999px",
      'eZkor': "copy",
      'SLYLG': "execCommand copy returned false",
      'RNHCY': "\u2705 Copied!",
      'bjViN': function (_0xec8b4a, _0x5aee82, _0x482e70) {
        return _0xec8b4a(_0x5aee82, _0x482e70);
      },
      'lLQyy': "Copy failed:",
      'amMVj': "\u274C Copy failed"
    },
    _0x4d10c7 = _0x26bd3d["textContent"],
    _0x3eb151 = () => {
      _0x26bd3d["classList"]["remove"](_0xcc0e10["NERNs"], _0xcc0e10["gwtkI"]), _0x26bd3d["textContent"] = _0x4d10c7;
    };
  try {
    if (navigator["clipboard"] && window["isSecureContext"]) await navigator["clipboard"]["writeText"](_0x3542fa);else {
      const _0xf3ab3f = document["createElement"](_0xcc0e10["VZiOz"]);
      _0xf3ab3f["value"] = _0x3542fa, _0xf3ab3f["setAttribute"](_0xcc0e10["hQLwi"], ''), _0xf3ab3f["style"]["position"] = _0xcc0e10["qteDF"], _0xf3ab3f["style"]["top"] = '0', _0xf3ab3f["style"]["left"] = _0xcc0e10["cslPp"], document["body"]["appendChild"](_0xf3ab3f), _0xf3ab3f["select"](), _0xf3ab3f["setSelectionRange"](0, _0x3542fa["length"]);
      const _0x5ed7a2 = document["execCommand"](_0xcc0e10["eZkor"]);
      document["body"]["removeChild"](_0xf3ab3f);
      if (!_0x5ed7a2) throw new Error(_0xcc0e10["SLYLG"]);
    }
    _0x26bd3d["classList"]["add"](_0xcc0e10["NERNs"]), _0x26bd3d["textContent"] = _0xcc0e10["RNHCY"], _0xcc0e10["bjViN"](setTimeout, _0x3eb151, 1800);
  } catch (_0x592428) {
    console["warn"](_0xcc0e10["lLQyy"], _0x592428), _0x26bd3d["classList"]["add"](_0xcc0e10["gwtkI"]), _0x26bd3d["textContent"] = _0xcc0e10["amMVj"], _0xcc0e10["bjViN"](setTimeout, _0x3eb151, 2200);
  }
}
function showStatus(_0x338342, _0x550026) {
  const _0x157af9 = {
      'mfMXA': "statusMessage",
      'OPnSG': function (_0x22b9a9, _0xcda9ad) {
        return _0x22b9a9(_0xcda9ad);
      },
      'JhRFu': "<br>",
      'CgiQX': "hidden"
    },
    _0x1b7bec = document["getElementById"](_0x157af9["mfMXA"]);
  _0x1b7bec["innerHTML"] = _0x157af9["OPnSG"](String, _0x338342)["replace"](/\n/g, _0x157af9["JhRFu"]), _0x1b7bec["className"] = "status " + _0x550026, _0x1b7bec["classList"]["remove"](_0x157af9["CgiQX"]);
}
function hideStatus() {
  const _0x14f2c2 = {
    'LlZuS': "statusMessage",
    'KAVSp': "hidden"
  };
  document["getElementById"](_0x14f2c2["LlZuS"])["classList"]["add"](_0x14f2c2["KAVSp"]);
}
function showPairSection() {
  const _0x126279 = {
    'BxNMb': "pairSection",
    'Iqhfb': "hidden"
  };
  document["getElementById"](_0x126279["BxNMb"])["classList"]["remove"](_0x126279["Iqhfb"]);
}
function escapeHtml(_0x3254e8) {
  const _0x1fc88d = {
    'dbKnh': function (_0x501f40, _0x578c54) {
      return _0x501f40(_0x578c54);
    },
    'oPNQq': "&amp;",
    'OsNwW': "&lt;",
    'KYaWM': "&gt;",
    'StYPd': "&quot;",
    'mOLdY': "&#39;"
  };
  return _0x1fc88d["dbKnh"](String, _0x3254e8)["replace"](/&/g, _0x1fc88d["oPNQq"])["replace"](/</g, _0x1fc88d["OsNwW"])["replace"](/>/g, _0x1fc88d["KYaWM"])["replace"](/"/g, _0x1fc88d["StYPd"])["replace"](/'/g, _0x1fc88d["mOLdY"]);
}
