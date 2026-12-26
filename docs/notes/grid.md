# The HUD grid: talking about layout in lines

One spacing unit for the whole HUD so a layout can be said out loud ("pad everything one line", "line the convoy list
up with the GPS box", "speedo two lines in") and land the same on every screen.

## The unit

- **1 line = 12 HUD units.** At 3840x1600 with the in-game HUD scale at 66% that's 11.7 px; 7.9 px at 1080p, 5.3 px
  at 720p. (Units: `S = k * min(W/1920, H/1080)` px per unit, see [layout.md](layout.md).)
- Rows **R1, R2...** count up from the bottom edge, columns **C1, C2...** in from the left edge (right-side pieces count
  in from the right: C1r...). Bold line every 4.
- On any 16:9-or-wider screen the HUD is always `1080/k` units tall (1636.4 at 66%), so anything measured from the
  bottom lands at the same height everywhere; only the width changes with the aspect ratio.
- **The HUD's edges are the screen's edges.** Checked against a 3840x1600 screenshot: a minimap frame measured
  3.9 units from the left and 17.7 from the bottom (maths 4.5 / 16.5), 581 x 829 (maths 580 x 830). An older note said
  the game keeps 17.4 extra on the left; that's the telemetry page box, not the HUD. A docked radar ring measured 34 / 37
  in from the map (maths 36.8 / 36.8): the game's own radar offset is right to within the screenshot's ~2 units.
- Thin lines: 1 unit is 1 px at 4K-ish screens but half a pixel at 720p (it'll look faint). 1.5-2 units is the
  thinnest that stays crisp everywhere.

## `tools/hud_grid.py`

| Want | Command |
|---|---|
| Where every listed piece sits, in lines from its corner | `python -I tools/hud_grid.py table` |
| Grid over a screenshot (any size) | `python -I tools/hud_grid.py overlay shot.png out.png` (`--no-boxes` for grid only) |
| Grid on a blank screen | `python -I tools/hud_grid.py preview out.png` |
| Blank-screen previews, 4 screen sizes | `python -I tools/hud_grid.py previews <folder>` |
| Units <-> lines | `python -I tools/hud_grid.py lines 7 19` / `units 1 2` |

Options: `--screen WxH` (default 3840x1600 or the screenshot's size), `--scale k` (the game's HUD scale, default 0.66).
Drawing goes through ffmpeg.

## Reading voice commands

- "Pad everything one line" = every corner piece 12 units from its screen edges (map margin 12,0,0,12).
- "Line X up with Y" = same left edge (or same row) in units, after each one's scale.
- "Row 4" = bottom edge at 48 units; "two lines in" = 24 units from that edge.
- Check one screenshot through `hud_grid.py overlay` after a change.
