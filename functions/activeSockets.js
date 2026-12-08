const registry = new Map();
function register(_0x5f4866, _0x287e50, _0x335b13, _0x545f16) {
  const _0x9bc8fa = {
    'BetuP': function (_0x25303e, _0x1a362a) {
      return _0x25303e || _0x1a362a;
    }
  };
  if (_0x9bc8fa["BetuP"](!_0x5f4866, !_0x287e50)) return;
  registry["set"](_0x5f4866, {
    'sock': _0x287e50,
    'kind': _0x335b13,
    'sessionDir': _0x545f16,
    'registeredAt': Date["now"]()
  });
}
function unregister(_0x36bb64) {
  registry["delete"](_0x36bb64);
}
function get(_0x1d1c8e) {
  return registry["get"](_0x1d1c8e) || null;
}
function list() {
  return Array["from"](registry["entries"]())["map"](([_0x3b7fa6, _0xd51ba3]) => ({
    'botId': _0x3b7fa6,
    ..._0xd51ba3
  }));
}
async function shutdown(_0x366bbf, {
  logout = !![]
} = {}) {
  const _0x2106f1 = {
      'rDNvV': function (_0x4779a1, _0x3bb746) {
        return _0x4779a1 === _0x3bb746;
      },
      'KOlfs': "function",
      'aQuWw': function (_0x4f86e3, _0x42b2ea) {
        return _0x4f86e3 === _0x42b2ea;
      }
    },
    _0x2df3f6 = registry["get"](_0x366bbf);
  if (!_0x2df3f6) return ![];
  registry["delete"](_0x366bbf);
  const {
    sock: _0x16f6fa
  } = _0x2df3f6;
  try {
    logout && _0x2106f1["rDNvV"](typeof _0x16f6fa["logout"], _0x2106f1["KOlfs"]) && (await _0x16f6fa["logout"]());
  } catch (_0x2097b3) {}
  try {
    if (_0x16f6fa['ws'] && _0x2106f1["aQuWw"](_0x16f6fa['ws']["readyState"], 1)) _0x16f6fa['ws']["close"]();
  } catch (_0x5d84f9) {}
  try {
    if (_0x2106f1["aQuWw"](typeof _0x16f6fa["end"], _0x2106f1["KOlfs"])) await _0x16f6fa["end"]();
  } catch (_0x49f51c) {}
  try {
    _0x16f6fa['ev'] && _0x16f6fa['ev']["removeAllListeners"] && _0x16f6fa['ev']["removeAllListeners"]();
  } catch (_0x8b94b7) {}
  return !![];
}
module["exports"] = {
  'register': register,
  'unregister': unregister,
  'get': get,
  'list': list,
  'shutdown': shutdown
};
