const axios = require("axios"),
  FormData = require("form-data"),
  fs = require('fs'),
  TelegraPh = _0x3ae5d2 => {
    const _0x2c23e0 = {
      'bdnfK': function (_0x39ecdc, _0xecf684) {
        return _0x39ecdc(_0xecf684);
      },
      'oNhpm': "File not found",
      'Hedcf': "file",
      'hlcmj': "https://telegra.ph/upload",
      'mJvNE': "POST",
      'DDreh': function (_0xae9d73, _0x5c985f) {
        return _0xae9d73(_0x5c985f);
      },
      'fEKLD': function (_0x5c282e, _0x569926) {
        return _0x5c282e + _0x569926;
      },
      'kXXqw': "https://telegra.ph",
      'VzELd': function (_0x7fc58e, _0x5ff7c9) {
        return _0x7fc58e(_0x5ff7c9);
      }
    };
    return new Promise(async (_0x23c23e, _0xc87d2f) => {
      if (!fs["existsSync"](_0x3ae5d2)) return _0x2c23e0["bdnfK"](_0xc87d2f, new Error(_0x2c23e0["oNhpm"]));
      try {
        const _0x5f3cad = new FormData();
        _0x5f3cad["append"](_0x2c23e0["Hedcf"], fs["createReadStream"](_0x3ae5d2));
        const {
          data: _0x2df688
        } = await _0x2c23e0["bdnfK"](axios, {
          'url': _0x2c23e0["hlcmj"],
          'method': _0x2c23e0["mJvNE"],
          'headers': _0x5f3cad["getHeaders"](),
          'data': _0x5f3cad
        });
        _0x2c23e0["DDreh"](_0x23c23e, _0x2c23e0["fEKLD"](_0x2c23e0["kXXqw"], _0x2df688[0]["src"]));
      } catch (_0x485abc) {
        _0x2c23e0["bdnfK"](_0xc87d2f, new Error(_0x2c23e0["VzELd"](String, _0x485abc)));
      }
    });
  },
  UploadFileUgu = _0x16bcbc => {
    const _0x14c0a3 = {
      'TuTiN': "files[]",
      'VUKVH': function (_0x2eeb8d, _0x21be42) {
        return _0x2eeb8d(_0x21be42);
      },
      'azIfM': "https://uguu.se/upload.php",
      'jZbQt': "POST",
      'MLgpf': "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      'LELuz': function (_0x7b50dc, _0x2f2df1) {
        return _0x7b50dc(_0x2f2df1);
      }
    };
    return new Promise(async (_0x3bcbc8, _0x4f985e) => {
      try {
        const _0x3e1b72 = new FormData();
        _0x3e1b72["append"](_0x14c0a3["TuTiN"], fs["createReadStream"](_0x16bcbc));
        const {
          data: _0x3c3663
        } = await _0x14c0a3["VUKVH"](axios, {
          'url': _0x14c0a3["azIfM"],
          'method': _0x14c0a3["jZbQt"],
          'headers': {
            'User-Agent': _0x14c0a3["MLgpf"],
            ..._0x3e1b72["getHeaders"]()
          },
          'data': _0x3e1b72
        });
        _0x14c0a3["VUKVH"](_0x3bcbc8, _0x3c3663["files"][0]);
      } catch (_0x5c5608) {
        _0x14c0a3["LELuz"](_0x4f985e, _0x5c5608);
      }
    });
  };
module["exports"] = {
  'TelegraPh': TelegraPh,
  'UploadFileUgu': UploadFileUgu
};
