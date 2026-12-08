'use strict';

const bare = _0x342822 => typeof _0x342822 === "string" ? _0x342822["replace"](/:\d+@/, '@') : _0x342822,
  isLid = _0x5c554c => typeof _0x5c554c === "string" && _0x5c554c["endsWith"]("@lid"),
  isPn = _0x24d91f => typeof _0x24d91f === "string" && _0x24d91f["endsWith"]("@s.whatsapp.net"),
  user = _0x3a7b11 => typeof _0x3a7b11 === "string" ? _0x3a7b11["split"]('@')[0]["split"](':')[0] : '',
  sleep = _0x30f9bf => new Promise(_0x1d566a => setTimeout(_0x1d566a, _0x30f9bf));
function createStatusViewer(_0x356cef, _0x52ea83 = {}) {
  const _0x66ddff = {
      'WSZXh': "[STATUS]",
      'JMAdq': function (_0x4b4565, _0x1eeb2c) {
        return _0x4b4565(_0x1eeb2c);
      },
      'GXdvm': function (_0x22eb08, _0x194adb, _0x3c2f1e) {
        return _0x22eb08(_0x194adb, _0x3c2f1e);
      },
      'LWRMy': function (_0x15c40d, _0x1dcc94) {
        return _0x15c40d < _0x1dcc94;
      },
      'ZAAdI': function (_0x283fee, _0x35ed3e) {
        return _0x283fee - _0x35ed3e;
      },
      'MSIxz': function (_0xad005c, _0x14b276) {
        return _0xad005c && _0x14b276;
      },
      'WeNpM': function (_0x4e1a88, _0x5ec1c6) {
        return _0x4e1a88 && _0x5ec1c6;
      },
      'DVZkh': function (_0x421a74, _0x21f349) {
        return _0x421a74(_0x21f349);
      },
      'MKSFV': "status@broadcast",
      'PCjZY': "read",
      'JGTSO': "read-self",
      'wNCvl': function (_0x44a5c1, _0x92d21f) {
        return _0x44a5c1(_0x92d21f);
      },
      'QNTJw': function (_0x121441, _0x5933cd) {
        return _0x121441(_0x5933cd);
      },
      'XoPjY': "mixed",
      'FONER': "direct",
      'itXKn': function (_0x18c28e, _0x578453) {
        return _0x18c28e(_0x578453);
      },
      'Lcurl': function (_0x2d75aa, _0x256d44) {
        return _0x2d75aa(_0x256d44);
      },
      'nwhJN': function (_0x4a557b, _0x59b9ea) {
        return _0x4a557b(_0x59b9ea);
      },
      'ajrRK': function (_0x3f2927, _0x13df41) {
        return _0x3f2927(_0x13df41);
      },
      'QIWzt': function (_0x3069da, _0x128b0d, _0x53f659) {
        return _0x3069da(_0x128b0d, _0x53f659);
      },
      'QCNPT': "onReceived threw:",
      'HUptC': function (_0x91ac8c, _0x46334e) {
        return _0x91ac8c(_0x46334e);
      },
      'FFnZp': function (_0x403787, _0x6b4b4d, _0x37d28f, _0x635c89, _0x24c97b) {
        return _0x403787(_0x6b4b4d, _0x37d28f, _0x635c89, _0x24c97b);
      },
      'fGUXw': function (_0x17e760, _0x3ef791) {
        return _0x17e760 * _0x3ef791;
      },
      'jBEfJ': function (_0x3c8c50, _0x316c1b) {
        return _0x3c8c50(_0x316c1b);
      },
      'jCopr': "n/a",
      'jagRg': function (_0x488f58, _0x3d97f3) {
        return _0x488f58 || _0x3d97f3;
      },
      'EcVls': function (_0x44f8d3, _0x5171e2, _0x38e3cc) {
        return _0x44f8d3(_0x5171e2, _0x38e3cc);
      },
      'bSuMh': function (_0x1f5360, _0x993b5f, _0x4e028d) {
        return _0x1f5360(_0x993b5f, _0x4e028d);
      },
      'OKMYp': "error",
      'OHTRG': function (_0x190a5f, _0x302c8d) {
        return _0x190a5f(_0x302c8d);
      },
      'kBIdy': function (_0x8e8dc5, _0x4afb16) {
        return _0x8e8dc5 === _0x4afb16;
      },
      'FEwCi': function (_0x46975e, _0x5a4b1e) {
        return _0x46975e(_0x5a4b1e);
      },
      'rvuDH': function (_0x44fa9c, _0x5682bd) {
        return _0x44fa9c !== _0x5682bd;
      },
      'qDPEz': function (_0x59cf9b, _0x456db5) {
        return _0x59cf9b !== _0x456db5;
      },
      'DisSH': "status",
      'qAKSG': "message",
      'XYpbb': "reaction",
      'uwCqU': "dropped: no participant",
      'NtcnG': "CB:ack,class:message"
    },
    _0x1c6654 = {
      'getConfig': () => ({
        'enabled': !![],
        'react': ![],
        'emojis': ['💚']
      }),
      'onReceived': null,
      'batchMs': 0xbb8,
      'resendAfter': [45000, 300000],
      'readSelf': !![],
      'dedupeMs': _0x66ddff["fGUXw"](30, 60000),
      'debug': ![],
      ..._0x52ea83
    },
    _0x3eea5e = (..._0x2ebd9f) => {
      if (_0x1c6654["debug"]) console["log"](_0x66ddff["WSZXh"], ..._0x2ebd9f);
    },
    _0x8fd401 = new Set(),
    _0x370ecd = [];
  let _0xb9cbcd = null;
  const _0x2a9e18 = new Map();
  try {
    _0x356cef['ws']['on'](_0x66ddff["NtcnG"], _0x147643 => {
      const _0x203b7e = _0x147643?.["attrs"]?.['id'];
      if (!_0x203b7e) return;
      _0x2a9e18["set"](_0x203b7e, _0x147643["attrs"]["error"] ? _0x66ddff["JMAdq"](String, _0x147643["attrs"]["error"]) : null), _0x66ddff["GXdvm"](setTimeout, () => _0x2a9e18["delete"](_0x203b7e), 60000)["unref"]?.();
    });
  } catch {}
  async function _0x196b54(_0x177edb, _0x392a85 = 3500) {
    const _0x1f1e1c = Date["now"]();
    while (_0x177edb && _0x66ddff["LWRMy"](_0x66ddff["ZAAdI"](Date["now"](), _0x1f1e1c), _0x392a85)) {
      if (_0x2a9e18["has"](_0x177edb)) return {
        'got': !![],
        'error': _0x2a9e18["get"](_0x177edb)
      };
      await _0x66ddff["JMAdq"](sleep, 120);
    }
    return {
      'got': ![],
      'error': null
    };
  }
  async function _0x4a5e74(_0x5d4759, _0x17041e) {
    const _0x8db85b = [_0x5d4759, _0x17041e]["filter"](Boolean)["map"](bare);
    let _0x2bc701 = _0x8db85b["find"](isLid) || null,
      _0x208aa9 = _0x8db85b["find"](isPn) || null;
    const _0x24b77f = _0x356cef["signalRepository"]?.["lidMapping"];
    try {
      if (_0x66ddff["MSIxz"](_0x2bc701, !_0x208aa9)) {
        const _0x3c6d55 = await _0x24b77f?.["getPNForLID"]?.(_0x2bc701);
        if (_0x3c6d55) _0x208aa9 = _0x66ddff["JMAdq"](bare, _0x3c6d55);
      } else {
        if (_0x66ddff["WeNpM"](_0x208aa9, !_0x2bc701)) {
          const _0x1c52f6 = await _0x24b77f?.["getLIDForPN"]?.(_0x208aa9);
          if (_0x1c52f6) _0x2bc701 = _0x66ddff["DVZkh"](bare, _0x1c52f6);
        }
      }
    } catch {}
    return {
      'lid': _0x2bc701,
      'pn': _0x208aa9
    };
  }
  async function _0x75a7b2(_0x4b5360, _0x4becec) {
    let _0x1a83eb = ![];
    for (const _0x1a97f8 of _0x4becec) {
      const _0x4b9484 = {
        'remoteJid': _0x66ddff["MKSFV"],
        'id': _0x4b5360,
        'participant': _0x1a97f8,
        'fromMe': ![]
      };
      try {
        await _0x356cef["readMessages"]([_0x4b9484]), _0x1a83eb = !![];
      } catch {
        try {
          await _0x356cef["sendReceipt"](_0x66ddff["MKSFV"], _0x1a97f8, [_0x4b5360], _0x66ddff["PCjZY"]), _0x1a83eb = !![];
        } catch {}
      }
      if (_0x1c6654["readSelf"]) try {
        await _0x356cef["sendReceipt"](_0x66ddff["MKSFV"], _0x1a97f8, [_0x4b5360], _0x66ddff["JGTSO"]);
      } catch {}
    }
    return _0x1a83eb;
  }
  async function _0x3e64b1(_0x526c8b, _0x365c77, _0x2cf307, _0x205049) {
    const _0xa25bd3 = _0x66ddff["wNCvl"](bare, _0x356cef["user"]?.['id']),
      _0x5eab1a = _0x66ddff["wNCvl"](bare, _0x356cef["user"]?.["lid"]),
      _0x2afa90 = _0x3204c7 => isLid(_0x3204c7) ? _0x5eab1a || _0xa25bd3 : _0xa25bd3 || _0x5eab1a,
      _0x205f68 = [...new Set([_0x66ddff["QNTJw"](bare, _0x365c77), _0x2cf307["lid"], _0x2cf307['pn']]["filter"](Boolean))],
      _0x3c42d6 = _0x205f68["map"](_0x385e71 => ({
        'name': isLid(_0x385e71) ? "lid" : 'pn',
        'to': "status@broadcast",
        'participant': _0x385e71,
        'list': [...new Set([_0x385e71, _0x2afa90(_0x385e71)]["filter"](Boolean))]
      }));
    _0x3c42d6["push"]({
      'name': _0x66ddff["XoPjY"],
      'to': _0x66ddff["MKSFV"],
      'participant': _0x66ddff["DVZkh"](bare, _0x365c77),
      'list': [...new Set([..._0x205f68, _0xa25bd3, _0x5eab1a]["filter"](Boolean))]
    }), _0x3c42d6["push"]({
      'name': _0x66ddff["FONER"],
      'to': _0x2cf307['pn'] || _0x2cf307["lid"] || _0x66ddff["itXKn"](bare, _0x365c77),
      'participant': _0x66ddff["JMAdq"](bare, _0x365c77),
      'list': null
    });
    for (const _0x44634d of _0x3c42d6) {
      try {
        const _0x3d6dc5 = {
            'remoteJid': _0x66ddff["MKSFV"],
            'id': _0x526c8b,
            'participant': _0x44634d["participant"],
            'fromMe': ![]
          },
          _0x5a6493 = await _0x356cef["sendMessage"](_0x44634d['to'], {
            'react': {
              'text': _0x205049,
              'key': _0x3d6dc5
            }
          }, _0x44634d["list"] ? {
            'statusJidList': _0x44634d["list"]
          } : undefined),
          _0xa7fa2d = await _0x66ddff["Lcurl"](_0x196b54, _0x5a6493?.["key"]?.['id']);
        if (_0xa7fa2d["got"] && _0xa7fa2d["error"]) {
          _0x66ddff["JMAdq"](_0x3eea5e, "react via " + _0x44634d["name"] + " rejected (" + _0xa7fa2d["error"] + ')');
          continue;
        }
        return _0x66ddff["nwhJN"](_0x3eea5e, "reacted " + _0x205049 + " via " + _0x44634d["name"]), !![];
      } catch (_0x53fc3a) {
        _0x66ddff["ajrRK"](_0x3eea5e, "react via " + _0x44634d["name"] + " failed: " + _0x53fc3a["message"]);
      }
    }
    return ![];
  }
  async function _0x4a4fd1(_0x4ff2cd, _0x348cca) {
    const {
        id: _0x571d9d,
        participant: _0x5c46e7,
        alt: _0x219b84,
        msg: _0x473471
      } = _0x4ff2cd,
      _0x39ed4b = await _0x66ddff["QIWzt"](_0x4a5e74, _0x5c46e7, _0x219b84),
      _0x2ba0c1 = [...new Set([_0x66ddff["QNTJw"](bare, _0x5c46e7), _0x39ed4b["lid"], _0x39ed4b['pn']]["filter"](Boolean))];
    if (_0x1c6654["onReceived"]) try {
      await _0x1c6654["onReceived"]({
        'id': _0x571d9d,
        'participant': _0x5c46e7,
        'alt': _0x219b84,
        'msg': _0x473471
      });
    } catch (_0x5b6a2b) {
      _0x66ddff["GXdvm"](_0x3eea5e, _0x66ddff["QCNPT"], _0x5b6a2b["message"]);
    }
    const _0x2ca19f = await _0x66ddff["QIWzt"](_0x75a7b2, _0x571d9d, _0x2ba0c1);
    for (const _0x127150 of _0x1c6654["resendAfter"]) {
      _0x66ddff["GXdvm"](setTimeout, () => _0x75a7b2(_0x571d9d, _0x2ba0c1)["catch"](() => {}), _0x127150)["unref"]?.();
    }
    let _0x2b7eb9 = ![];
    if (_0x348cca["react"]) {
      await _0x66ddff["HUptC"](sleep, 800);
      const _0xa7792d = _0x348cca["emojis"]?.["length"] ? _0x348cca["emojis"] : ['💚'];
      _0x2b7eb9 = await _0x66ddff["FFnZp"](_0x3e64b1, _0x571d9d, _0x5c46e7, _0x39ed4b, _0xa7792d[Math["floor"](_0x66ddff["fGUXw"](Math["random"](), _0xa7792d["length"]))]);
    }
    return _0x66ddff["jBEfJ"](_0x3eea5e, "done " + _0x571d9d + " from " + _0x5c46e7 + ": viewed=" + _0x2ca19f + " reacted=" + (_0x348cca["react"] ? _0x2b7eb9 : _0x66ddff["jCopr"])), _0x66ddff["jagRg"](_0x2ca19f, _0x2b7eb9);
  }
  async function _0x47d774() {
    _0xb9cbcd = null;
    const _0x487196 = _0x370ecd["splice"](0, _0x370ecd["length"]),
      _0xa7e3ff = _0x1c6654["getConfig"]() || {};
    if (!_0xa7e3ff["enabled"]) return;
    for (const _0x725a3c of _0x487196) {
      _0x8fd401["add"](_0x725a3c['id']), _0x66ddff["GXdvm"](setTimeout, () => _0x8fd401["delete"](_0x725a3c['id']), _0x1c6654["dedupeMs"])["unref"]?.();
      try {
        const _0x1fea0b = await _0x66ddff["EcVls"](_0x4a4fd1, _0x725a3c, _0xa7e3ff);
        if (!_0x1fea0b) _0x8fd401["delete"](_0x725a3c['id']);
      } catch (_0x3da9f0) {
        _0x8fd401["delete"](_0x725a3c['id']), _0x66ddff["bSuMh"](_0x3eea5e, _0x66ddff["OKMYp"], _0x3da9f0["message"]);
      }
      await _0x66ddff["QNTJw"](sleep, 400);
    }
  }
  function _0x51fa43(_0x2cbac1) {
    const _0xccb789 = _0x1c6654["getConfig"]() || {};
    if (!_0xccb789["enabled"]) return;
    if (_0x8fd401["has"](_0x2cbac1['id']) || _0x370ecd["some"](_0x585150 => _0x585150['id'] === _0x2cbac1['id'])) return;
    const _0x1b72dd = _0x66ddff["OHTRG"](user, _0x2cbac1["participant"]);
    if (_0x1b72dd && (_0x66ddff["kBIdy"](_0x1b72dd, _0x66ddff["FEwCi"](user, _0x356cef["user"]?.['id'])) || _0x66ddff["kBIdy"](_0x1b72dd, _0x66ddff["DVZkh"](user, _0x356cef["user"]?.["lid"])))) return;
    _0x370ecd["push"](_0x2cbac1);
    if (!_0xb9cbcd) _0xb9cbcd = _0x66ddff["bSuMh"](setTimeout, _0x47d774, _0x1c6654["batchMs"]);
  }
  return {
    'handleMessage'(_0x97842c) {
      try {
        const _0x13632b = _0x97842c?.["key"];
        if (!_0x13632b || _0x66ddff["rvuDH"](_0x13632b["remoteJid"], _0x66ddff["MKSFV"]) || _0x13632b["fromMe"] || !_0x13632b['id']) return;
        const _0x48146c = _0x13632b["participant"] || _0x13632b["remoteJid"];
        if (!_0x48146c || _0x66ddff["kBIdy"](_0x48146c, _0x66ddff["MKSFV"])) return;
        const _0x307d9a = _0x13632b["participantAlt"] && _0x66ddff["rvuDH"](_0x13632b["participantAlt"], _0x48146c) ? _0x13632b["participantAlt"] : undefined;
        _0x66ddff["OHTRG"](_0x51fa43, {
          'id': _0x13632b['id'],
          'participant': _0x48146c,
          'alt': _0x307d9a,
          'msg': _0x97842c
        });
      } catch {}
    },
    'handleStatusNode'(_0x4925cd) {
      try {
        if (!_0x4925cd || _0x66ddff["qDPEz"](_0x4925cd["tag"], _0x66ddff["DisSH"]) && _0x66ddff["rvuDH"](_0x4925cd["tag"], _0x66ddff["qAKSG"])) return;
        const _0x500531 = _0x4925cd["attrs"] || {};
        if (_0x66ddff["rvuDH"](_0x500531["from"], _0x66ddff["MKSFV"]) || !_0x500531['id']) return;
        if (_0x66ddff["kBIdy"](_0x500531["type"], _0x66ddff["XYpbb"])) return;
        const _0x1e49e8 = _0x500531["participant"] || _0x500531["participant_lid"] || _0x500531["participant_pn"];
        if (!_0x1e49e8) {
          _0x66ddff["EcVls"](_0x3eea5e, _0x66ddff["uwCqU"], JSON["stringify"](_0x500531));
          return;
        }
        const _0xb239d9 = [_0x500531["participant_pn"], _0x500531["participant_lid"]]["find"](_0x2b4ff9 => _0x2b4ff9 && _0x2b4ff9 !== _0x1e49e8);
        _0x66ddff["jBEfJ"](_0x51fa43, {
          'id': _0x500531['id'],
          'participant': _0x1e49e8,
          'alt': _0xb239d9,
          'msg': null
        });
      } catch {}
    },
    'handleKey'(_0x522083) {
      try {
        if (!_0x522083 || _0x66ddff["rvuDH"](_0x522083["remoteJid"], _0x66ddff["MKSFV"]) || _0x522083["fromMe"] || !_0x522083['id']) return;
        const _0x47eab8 = _0x522083["participant"] || _0x522083["participantAlt"];
        if (!_0x47eab8) return;
        _0x66ddff["FEwCi"](_0x51fa43, {
          'id': _0x522083['id'],
          'participant': _0x47eab8,
          'alt': _0x66ddff["rvuDH"](_0x522083["participantAlt"], _0x47eab8) ? _0x522083["participantAlt"] : undefined,
          'msg': null
        });
      } catch {}
    }
  };
}
module["exports"] = {
  'createStatusViewer': createStatusViewer
};
