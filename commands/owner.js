const fs = require('fs'),
  path = require("path"),
  {
    get
  } = require("../lib/configContext"),
  config = require("../config");
function getBaseDir() {
  const _0xcb0c77 = {
      'oyPZG': function (_0xe67b12) {
        return _0xe67b12();
      }
    },
    _0x528a22 = _0xcb0c77["oyPZG"](get);
  return _0x528a22["baseDir"] || path["join"](__dirname, '..');
}
module["exports"] = async _0x3e4328 => {
  const _0x34e142 = {
      'njIfi': function (_0x5e624b) {
        return _0x5e624b();
      },
      'fOEWK': "data",
      'HexdY': "config.json",
      'hSjbv': "utf8",
      'ucWpk': "Not Set",
      'tGboR': "YOUR_WHATSAPP_NUMBER",
      'LYtIF': function (_0x34b1f7, _0x164817) {
        return _0x34b1f7 + _0x164817;
      },
      'TUhQU': function (_0x3b3d64, _0x34aae1) {
        return _0x3b3d64 + _0x34aae1;
      },
      'mniyj': function (_0x5b54b7, _0x1d0347) {
        return _0x5b54b7 + _0x1d0347;
      },
      'FLvip': function (_0x316cc7, _0x288b38) {
        return _0x316cc7 + _0x288b38;
      },
      'CcfKK': function (_0x59953f, _0x42b569) {
        return _0x59953f + _0x42b569;
      },
      'KmmHy': function (_0xe75376, _0x20b67b) {
        return _0xe75376 + _0x20b67b;
      },
      'xdGxn': "BEGIN:VCARD\n",
      'vKDem': "VERSION:3.0\n",
      'DlMar': "END:VCARD"
    },
    {
      sock: _0x38dc82,
      jid: _0x214747,
      msg: _0x3dac8e
    } = _0x3e4328;
  let _0xacaf70 = config["MyName"] || config["ownerName"] || '',
    _0x3afbde = config["ownerNumber"] || '';
  const _0x560ac8 = path["join"](_0x34e142["njIfi"](getBaseDir), _0x34e142["fOEWK"], _0x34e142["HexdY"]);
  try {
    const _0x308048 = JSON["parse"](fs["readFileSync"](_0x560ac8, _0x34e142["hSjbv"]));
    if (!_0xacaf70) _0xacaf70 = _0x308048["MyName"] || _0x308048["ownerName"] || '';
    if (!_0x3afbde) _0x3afbde = _0x308048["MyNum"] || _0x308048["ownerNumber"] || '';
  } catch (_0x49dd62) {}
  if (!_0xacaf70) _0xacaf70 = _0x34e142["ucWpk"];
  if (!_0x3afbde) _0x3afbde = _0x34e142["tGboR"];
  const _0x30b198 = _0x3afbde["replace"](/[^0-9]/g, ''),
    _0x3ac538 = _0x3afbde["startsWith"]('+') ? _0x3afbde : _0x34e142["LYtIF"]('+', _0x3afbde),
    _0x26bd4c = _0x34e142["TUhQU"](_0x34e142["mniyj"](_0x34e142["FLvip"](_0x34e142["CcfKK"](_0x34e142["KmmHy"](_0x34e142["xdGxn"], _0x34e142["vKDem"]), "N:;" + _0xacaf70 + ";;;\n"), "FN:" + _0xacaf70 + '\x0a'), "TEL;type=CELL;type=VOICE;waid=" + _0x30b198 + ':' + _0x3ac538 + '\x0a'), _0x34e142["DlMar"]);
  await _0x38dc82["sendMessage"](_0x214747, {
    'contacts': {
      'displayName': _0xacaf70,
      'contacts': [{
        'vcard': _0x26bd4c
      }]
    }
  }, {
    'quoted': _0x3dac8e
  });
};
