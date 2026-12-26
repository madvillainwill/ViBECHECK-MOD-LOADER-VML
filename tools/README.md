# FH6 file tools

I use these Python scripts to inspect the game archives, check my edits and preview map textures. You can run VHO without them.

- Use Python 3.10 or newer. Run a script with `python -I tools/<name>.py`.
- Install `numpy` for textures and `scipy` for `menu_music_swap.py`. Audio previews use `ffmpeg` on your PATH.
- To select an install, set `FH6_GAME_PATH` to the folder containing `forzahorizon6.exe` or its parent. Otherwise `game_finder.py` checks Xbox and Steam libraries.

## Game archives

The game's zips aren't normal zips: every entry's data starts on a 4096-byte boundary, padded through a private
`0x1123` extra field. A zip from a normal tool crashes the game when the menus load.

| Tool | What it does |
|---|---|
| `zip_forge.py` | Rebuilds a game zip in its exact layout (order, dates, alignment, extra fields), swapping only the entries you name. `--selftest` round-trips a stock archive and must come back byte-identical. |
| `zip_xray.py` | Dumps the layout of a game zip per entry: method, sizes, data offset, alignment, extra fields. |
| `zip_diff.py` | Lists the entries whose content differs between two zips; after an edit it should list only what you changed. |
| `zip_check.py` | Checks a zip the way the game will see it: alignment, the `0x1123` field, CRCs, and that XAML/XML entries still parse where the stock copy does. |

## Textures

The UI and map textures are `swatchbin` files holding BC7 or BC1 blocks.

| Tool | What it does |
|---|---|
| `bc7.py` | A small BC7 codec in numpy: decodes modes 4-6, encodes modes 5 and 6, and greys blocks without leaving the compressed domain. `python -I tools/bc7.py` runs its self-test. |
| `bc1.py` | BC1 encode/decode in numpy, used for map tiles. |
| `swatch_to_dds.py` | Reads the `swatchbin` header and wraps the pixels in a DDS header so other tools can open them. |
| `swatch_preview.py` | Renders a region of a BC7 sheet to PNG (colour over a checkerboard, alpha beside it). |
| `chevron_painter.py` | Draws a new player chevron with signed-distance shapes and re-encodes only that cell of the map icon sheet; every other block stays byte-identical. |
| `map_mipmaker.py` | Adds a full chain of smaller copies to map tiles so a zoomed-out map stops shimmering (the game ships none, and its map renderer does sample them). |
| `map_coords.py` | World metres to map texels to tile file names, worked out from the game's own map numbers. |

## Audio

| Tool | What it does |
|---|---|
| `bank_xray.py` | Walks an FMOD `.bank`: the RIFF chunk tree, then the FSB5 sample bank inside it. |
| `menu_music_swap.py` | Swaps the start-menu music: keeps the stock bank's metadata, drops in a PCM16 FSB5 with the new track and fixes the sizes and pointers by hand, so the game's own fade on Continue still works. |

## Layout

| Tool | What it does |
|---|---|
| `hud_grid.py` | The HUD grid (one line = 12 game units from the screen corners): prints where each piece sits in lines and draws the grid over a screenshot or a blank screen at several resolutions. See [notes/grid.md](../docs/notes/grid.md) and [notes/layout.md](../docs/notes/layout.md). |

## Validator

`preflight.py` and the `checks/` package check every file a mod ships against the game's own copy before it goes
anywhere near the game: game zips must rebuild byte for byte and keep every stock entry, textures and Bink videos must
keep a layout the game's own files have, FMOD banks must hold together, XAML must still parse wherever the stock copy
does, and every resource a menu file uses must exist in the UI the game would build. Each rule passes on every stock
file, so a FAIL means the file is broken, not that the rule is picky.

| Module | Checks |
|---|---|
| `checks/zips.py` | game zip layout, round trip, stock entries kept, third-party loader manifests |
| `checks/textures.py` | `swatchbin` headers, sizes, mip chains |
| `checks/videos.py` | Bink 2 headers and frame index |
| `checks/banks.py` | FMOD bank RIFF tree, FSB5 contents, GUID clashes |
| `checks/xaml.py` | XAML parsing against stock, resource references across the whole UI |
| `checks/stock.py` | finds the game's original of any mod file (loose or inside an archive) |
| `checks/config.py` | my installer's own config, language files and PowerShell scripts |

The validator is written for my modding workspace (mods laid out like the game's `Content` folder under `mods/<Mod>/`,
plus my installer's scripts), so it is here to read more than to run as is. The format modules are usable on their
own.
