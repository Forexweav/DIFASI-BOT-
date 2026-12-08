const {
    exec
  } = require("child_process"),
  fs = require('fs'),
  path = require("path");
module["exports"] = async _0x43d0aa => {
  const _0x4e36c2 = {
      'mBrVH': function (_0x1aa639, _0x3d3d6f) {
        return _0x1aa639 + _0x3d3d6f;
      },
      'nFJsk': function (_0x1127a4, _0x93b377) {
        return _0x1127a4 || _0x93b377;
      },
      'VExAG': function (_0x43ef7d, _0x880055) {
        return _0x43ef7d(_0x880055);
      },
      'YTslu': "\u274C Push timed out after 5 minutes.",
      'jHjCG': function (_0x366d3e, _0x2bf986) {
        return _0x366d3e + _0x2bf986;
      },
      'tntsE': "\u274C *Push Failed*\n\n",
      'TkFkb': function (_0x4f3f95, _0x174997) {
        return _0x4f3f95 > _0x174997;
      },
      'vvCSs': function (_0x321cf8, _0x4dbdbd) {
        return _0x321cf8 + _0x4dbdbd;
      },
      'xwxts': "\u2705 *PUSH SUCCESSFUL*\n\n",
      'tvmcy': function (_0x3bdac8, _0x4b9feb) {
        return _0x3bdac8(_0x4b9feb);
      },
      'iuzfw': "\u2705 *Push completed successfully.*\n_Check your GitHub repo to verify._",
      'upRXp': function (_0x2cb059, _0x5926c4) {
        return _0x2cb059 === _0x5926c4;
      },
      'zywjr': "none",
      'KPzHo': function (_0x32460f, _0x10d085) {
        return _0x32460f(_0x10d085);
      },
      'cmjak': "\u274C Owner only!",
      'gqnZJ': "\u274C This command only works on the Master bot.",
      'fRGfl': "developer.js",
      'FbcXQ': "\u274C `developer.js` not found. You are likely running the production build.",
      'eulLk': "\uD83D\uDE80 *Starting Push Process...*\n_This may take a minute to obfuscate and upload._",
      'jmRee': function (_0x211959, _0x42dc5e, _0x3c9c90, _0x44a933) {
        return _0x211959(_0x42dc5e, _0x3c9c90, _0x44a933);
      },
      'vLmxJ': "node developer.js push"
    },
    {
      reply: _0x1a9479,
      isOwner: _0x3a04d1,
      isMaster: _0x24bc56,
      prefix: _0x28b84d,
      command: _0x42f8e6
    } = _0x43d0aa,
    _0x33f391 = _0x4e36c2["upRXp"](_0x28b84d, _0x4e36c2["zywjr"]) || _0x4e36c2["upRXp"](_0x28b84d, '') ? '' : _0x28b84d;
  if (!_0x3a04d1) return _0x4e36c2["KPzHo"](_0x1a9479, _0x4e36c2["cmjak"]);
  if (!_0x24bc56) return _0x4e36c2["VExAG"](_0x1a9479, _0x4e36c2["gqnZJ"]);
  const _0x175403 = path["join"](__dirname, '..', _0x4e36c2["fRGfl"]);
  if (!fs["existsSync"](_0x175403)) return _0x4e36c2["tvmcy"](_0x1a9479, _0x4e36c2["FbcXQ"]);
  await _0x4e36c2["KPzHo"](_0x1a9479, _0x4e36c2["eulLk"]), _0x4e36c2["jmRee"](exec, _0x4e36c2["vLmxJ"], {
    'cwd': path["join"](__dirname, '..'),
    'timeout': 0x493e0
  }, async (_0x44bed2, _0x2867cf, _0x3d1c1d) => {
    const _0x512a9d = _0x4e36c2["mBrVH"](_0x4e36c2["nFJsk"](_0x2867cf, ''), _0x4e36c2["nFJsk"](_0x3d1c1d, ''));
    if (_0x44bed2 && _0x44bed2["killed"]) return _0x4e36c2["VExAG"](_0x1a9479, _0x4e36c2["YTslu"]);
    const _0x1be0ae = _0x512a9d["replace"](/\x1B\[\d+m/g, '');
    if (_0x44bed2) {
      const _0x5afa0f = _0x1be0ae["split"]('\x0a')["filter"](_0x2422f5 => _0x2422f5["includes"]('❌') || _0x2422f5["includes"]("Error") || _0x2422f5["includes"]("failed"));
      return _0x4e36c2["VExAG"](_0x1a9479, _0x4e36c2["jHjCG"](_0x4e36c2["tntsE"], _0x5afa0f["length"] ? _0x5afa0f["join"]('\x0a') : _0x44bed2["message"]));
    }
    const _0x267cbb = _0x1be0ae["split"]('\x0a')["filter"](_0x40e60d => _0x40e60d["includes"]("PUSH COMPLETE") || _0x40e60d["includes"]("Commit:") || _0x40e60d["includes"]("Blob:") || _0x40e60d["includes"]("Failures:"));
    _0x4e36c2["TkFkb"](_0x267cbb["length"], 0) ? await _0x4e36c2["VExAG"](_0x1a9479, _0x4e36c2["vvCSs"](_0x4e36c2["xwxts"], _0x267cbb["map"](_0x38295b => _0x38295b["replace"]("[DEV]", '')["trim"]())["join"]('\x0a'))) : await _0x4e36c2["tvmcy"](_0x1a9479, _0x4e36c2["iuzfw"]);
  });
};
