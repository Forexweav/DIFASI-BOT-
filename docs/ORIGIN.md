# Source provenance

The uploaded ZIP contains a loader. Its configured public backend supplies the actual bot package. This copy uses that backend payload as inspected, not a newly invented bot.

- Original uploaded launcher: 109,280 bytes; syntax check passed.
- Recovered payload: 942 entries, 22,117,978 bytes.
- Payload SHA-256: `b76d73d3188933cc47eccb94dd70532fd09ec14c71f92da25664d41e49a62bc4`.
- All 767 original command files retained; 766 contain code and `poststatus.js` was already empty.
- The readable snapshot replaces the encrypted virtual-filesystem launcher with its actual extracted entry. No further automatic replacement from the original author's mutable payload is performed.
- Device-session protocol prefixes and original pairing service paths are preserved.
- Original-owner state is reset, detected embedded credentials are configurable, public branding is changed, and the MIT license notice is retained.
- The payload metadata reports version 2.2.6 while the uploaded manifest reports 2.2.5; uploaded dependency pins are retained and missing declarations from the payload are added.
