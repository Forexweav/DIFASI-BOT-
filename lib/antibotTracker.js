class AntiBotTracker {
  constructor() {
    this["participants"] = new Map();
  }
  ["handlePresence"](_0x3bc782) {
    const _0x1c88e0 = {
        'JSiOr': function (_0x35eaa2, _0x57ea11) {
          return _0x35eaa2 === _0x57ea11;
        },
        'DDpHn': "composing",
        'nrlHJ': function (_0x1f81c9, _0x2f2051) {
          return _0x1f81c9 === _0x2f2051;
        },
        'SuqYd': "recording",
        'FKrEC': "paused"
      },
      _0x512b0b = _0x3bc782["presences"];
    if (!_0x512b0b) return;
    for (const [_0xd23366, _0xfdaaee] of Object["entries"](_0x512b0b)) {
      const _0x2c9bd9 = _0xfdaaee["lastKnownPresence"],
        _0x12c71a = Date["now"]();
      let _0x26bf25 = this["participants"]["get"](_0xd23366);
      !_0x26bf25 && (_0x26bf25 = {
        'typingStart': 0x0,
        'recordingStart': 0x0,
        'ghostStrikes': 0x0
      }, this["participants"]["set"](_0xd23366, _0x26bf25));
      if (_0x1c88e0["JSiOr"](_0x2c9bd9, _0x1c88e0["DDpHn"])) _0x26bf25["typingStart"] = _0x12c71a;else {
        if (_0x1c88e0["nrlHJ"](_0x2c9bd9, _0x1c88e0["SuqYd"])) _0x26bf25["recordingStart"] = _0x12c71a;else {
          if (_0x1c88e0["JSiOr"](_0x2c9bd9, _0x1c88e0["FKrEC"])) {} else _0x26bf25["typingStart"] = 0, _0x26bf25["recordingStart"] = 0;
        }
      }
    }
  }
  ["getStatus"](_0x399f5d) {
    const _0x503bcf = {
        'sKDKO': function (_0x3a09ce, _0x52c4dd) {
          return _0x3a09ce > _0x52c4dd;
        },
        'PrCfy': function (_0x5a9f5e, _0x357726) {
          return _0x5a9f5e < _0x357726;
        },
        'rIUHR': function (_0x5fc4d3, _0x16437c) {
          return _0x5fc4d3 - _0x16437c;
        },
        'cEPCK': function (_0x26fd35, _0xb5d1e) {
          return _0x26fd35 < _0xb5d1e;
        }
      },
      _0x3494ba = this["participants"]["get"](_0x399f5d);
    if (!_0x3494ba) return {
      'typing': ![],
      'recording': ![],
      'ghostStrikes': 0x0
    };
    const _0x5cc995 = Date["now"](),
      _0x207b9f = _0x503bcf["sKDKO"](_0x3494ba["typingStart"], 0) && _0x503bcf["PrCfy"](_0x503bcf["rIUHR"](_0x5cc995, _0x3494ba["typingStart"]), 10000),
      _0x6ddd9a = _0x503bcf["sKDKO"](_0x3494ba["recordingStart"], 0) && _0x503bcf["cEPCK"](_0x503bcf["rIUHR"](_0x5cc995, _0x3494ba["recordingStart"]), 10000);
    return {
      'typing': _0x207b9f,
      'recording': _0x6ddd9a,
      'ghostStrikes': _0x3494ba["ghostStrikes"]
    };
  }
  ["addGhostStrike"](_0x4dd815) {
    let _0x134da4 = this["participants"]["get"](_0x4dd815);
    return !_0x134da4 ? (_0x134da4 = {
      'typingStart': 0x0,
      'recordingStart': 0x0,
      'ghostStrikes': 0x1
    }, this["participants"]["set"](_0x4dd815, _0x134da4)) : _0x134da4["ghostStrikes"]++, _0x134da4["ghostStrikes"];
  }
  ["resetGhostStrikes"](_0x3b39e0) {
    const _0x58f4f7 = this["participants"]["get"](_0x3b39e0);
    if (_0x58f4f7) _0x58f4f7["ghostStrikes"] = 0;
  }
}
module["exports"] = AntiBotTracker;
