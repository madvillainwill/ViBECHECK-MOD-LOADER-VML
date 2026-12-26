# Map and navigation

_This page covers an earlier map layout. For the latest build see [current minimap options](../hud-maker.md)._

This is the full teardown of the map side of the VHO HUD. Every file I ship for the minimap, the navi rows, the compass, the car icons, the road colours, the convoy list, the convoy join card and the drift radar is compared here against the stock file it replaces. Nothing is summarised away: every block the diff finds is a row in a table below.

## What you see in game

- **The minimap** sits bottom-left, bigger (393.6 x 526 units instead of 300 x 300) and rectangular. It is solid on the left and fades to clear toward the screen centre, with a hairline black frame and small white comets that lap the frame.
- **A sharp map.** The game draws the map into an offscreen copy and the HUD then scales it up, which blurs it. I make the copy 1.375x bigger and shrink it back down, so the scale-up lands on 1:1 and the roads stay crisp.
- **A tilted camera.** The map looks across the ground at 35 degrees instead of 60, with your car in the dead centre instead of low in the frame.
- **Road colours.** Discovered asphalt is a mid grey (#70747A), dirt tracks are terrain brown (#A88258) with a solid black edge, and the real map picture (the game's own satellite-style art, level 3) sits faintly under the roads.
- **Chevron car icons.** Your car is a violet two-tone chevron drawn by the HUD itself. Friends are teal (#00B8AC), other convoy members are mint (#84F8D7) and everyone else is off-white. Drivatar racers are smaller grey chevrons. On the pause map everyone gets the same chevron.
- **Routes.** Your GPS route is violet (#A970FF); a group route is teal (#26E0C4).
- **VIBELINK navi stack.** Above the map: a VIBELINK title box, a GPS// row and a COMMS row with signal bars and a 5G tag. The ForzaLink message list opens under them as flat dark rows.
- **Compass strip.** A heading strip across the top of the screen with ticks, letters, a violet north mark and other players shown as small arrows.
- **Idle screen.** Stop the car and after a while the map plays a "SIGNAL RECALIBRATING" terminal screen with scanlines, a block cursor and a segment bar.
- **NOW ENTERING card** over the map when you cross into a new region, and a short INITIALIZING card when the HUD loads.
- **Convoy list** moved to the left column, narrower, black rows that fade like the map, a "N/12" member count, no badges.
- **Convoy join card** next to VIBELINK: one dark box, gamertag in big violet-white with a three-step afterimage, an amber flash when someone joins, "JOINED CONVOY" / "LEFT CONVOY" in small caps.
- **Drift radar** above the speedometer: a black face that darkens as cars close in, bezel ticks, and every car drawn as a chevron. A wide white rear arc at the bottom of the screen lights up in the direction of cars behind you.

## Palette

| Name | Hex | Used for |
|---|---|---|
| Violet light | #C9A6FF | Left face of your chevron, join card gamertag |
| Violet | #A970FF | Your GPS route, your arrow on the pause map |
| Violet deep | #8A4DFF | Right face of your chevron, compass north mark |
| Teal | #00B8AC | Friends |
| Route teal | #26E0C4 | Group route, out-of-session players |
| Teal light | #8EF0DF | Lit face of a friend's chevron on the radar |
| Mint | #84F8D7 | Convoy mates who are not on your friends list |
| Amber | #FFB638 / #FFC660 | The join flash on the convoy card |
| Asphalt | #70747A | Discovered roads |
| Terrain | #A88258 | Discovered dirt tracks |

## How to read the tables

- **Game path** is where the stock file lives. `media/UI.zip → X` means entry `X` inside `media/UI.zip`.
- **Ships at** is the loose override. The game reads loose files in `mediapc/` in place of the same entry in the zip.
- **Stock / Modded** are exact values from the two files. A dash means the thing does not exist on that side.
- Some pieces ship switched off (collapsed or at opacity 0). I list them anyway and say so, because they are in the file.

---

## 1. HUDAnnaControl.xaml (the minimap and navi block)

- **Game path:** `media/UI.zip → Controls/HUDAnnaControl.xaml`
- **Ships at:** `mediapc/UI/Controls/HUDAnnaControl.xaml`
- **In game:** the whole bottom-left block: minimap, ForzaLink buttons, message list, chat history, destination distance, region text.

Two copies of this file exist in the pack. The "sharp" copy installs last and wins, so that is the one documented here. The other copy is identical except for 15 lines: it has no sharp holder (the map is drawn at its plain 393.6 x 526 size), the map shade and comets use 393.6 x 526 instead of 541.2 x 723.25, it keeps a 0.75 inner hairline, and three navi fills use a simpler 0 / 0.78 / 1 fade instead of the navi fade stops below.

The diff finds 48 hunks (92 separate change blocks). Part A covers every edit to a stock value or element. Part B breaks down the new layers I added, which make up most of the 8,660 added lines.

### Part A: edits to stock values and elements

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Root margin of the control | `-4,0,0,-11` | `8.367764,0,0,7.983264` | The block sits on an even padding from the screen corner instead of hanging off it |
| 2 | Map width (`A_Double_Map_Width`) | 300 | 393.6 | Wider map |
| 3 | Map height (`A_Double_Map_Height`) | 300 | 526 | Taller, rectangular map |
| 4 | Chat history text cap height | 17 | 8.886104 | Smaller, tighter chat lines |
| 5 | Chat history item height | 28 | 25 | Rows pack closer |
| 6 | Chat history bottom offset | 14 | 46 | History sits higher, clear of the buttons |
| 7 | New-message option colour | #33FF0088 (pink) | #33E0E0E0 (grey) | No pink flash on new quick-chat options |
| 8 | New colour key `A_Color_Neon_Purple` | - | #FFD1D1D1 | Light grey used as the middle step of the region pulse (the name is legacy, the value is grey) |
| 9 | Map mask brushes next to `A_Brush_MapOpacity` | Textured mask only (`Minimap_OpacityMask.png`) | Stock brush kept, plus three gradient brushes: navi fade, map alpha and frame fade (solid 0 to 30%, then #F2, #D9, #A6, #6B, #33, #0D at 45/58/70/80/89/96%, clear at 100%) | The map, its frame and the navi boxes fade toward the screen centre with the same curve |
| 10 | Edge-arrow viewport (players off the map edge) | A 1.0, B -0.55, plus 3 triggers that squeezed it while ForzaLink or a destination was up | Fixed A 0.53, B -1.0, triggers removed | Off-screen player arrows hug the real map edge and never jump when menus open |
| 11 | North marker X converter scale | -125 | -212 | North marker tracks the bigger map |
| 12 | North marker Y converter scale | -92 | -312 | Same, vertical |
| 13 | New compass converter | - | Scale -3.611, Add -1475.5 | Turns the game's north angle into strip position: 3.611 units per degree, one full turn = 1,300 units |
| 14 | New storyboards | - | Region pulse (1.0 s, white → #D1D1D1 → white), auto-drive glow on/off (0.4 s), destination glow on/off (0.5 s), open bounce (scale 0 → 1.06 at 0.35 s → 1.0 at 0.5 s), quick-chat entrance slide (0.35 s) | The map pops open with a small overshoot; the outline pulses on region change, auto-drive and new destination |
| 15 | Map outline style triggers | None | Region, auto-drive and destination triggers added | Wires row 14's pulses to the game's events |
| 16 | Destination cutout | Visible | Collapsed | No notch cut into the map; the distance chip has its own box |
| 17 | Quick-chat container minimum width | - | 34 | The COMMS button never collapses to nothing |
| 18 | Bottom buttons alignment | Center | Left | Buttons line up with the navi column |
| 19 | Status stroke | Thickness 2, rounded, idle colour from theme | Thickness 1, square corners, idle #00000000 | Thin square outline that only shows when active |
| 20 | Stroke colour while the ANNA button is active | Theme colour | #FFE8EBEF | Silver-white outline |
| 21 | Quick-chat stroke | Visible | Opacity 0 by default | No resting outline on COMMS |
| 22 | Quick-chat stroke while active | Theme colour | #927FABB1 | A quiet grey-teal outline when COMMS is open |
| 23 | Status button text | Cap height 16 | Cap height 8.96, tracking -0.02, black text edge | Small all-caps navi lettering |
| 24 | Destination stack | Min height 24, centred, margin `0,8,0,0` | Min height 14, left, margin `14,84,0,0` | Distance chip sits inside the map's top-left |
| 25 | Destination stack while a ForzaLink page is open | Visible | Collapsed (HasPage trigger) | The chip gets out of the way of the message list |
| 26 | Destination text | Cap height 19, font Horizon_A_tf | Cap height 7.68, font Horizon_C, text edge | Small condensed distance readout |
| 27 | New link gradient presets | - | Two square presets, #E64E545C → #E6E0E0E0 and #F27A818A → #F2E0E0E0 | Available to the navi rows |
| 28 | Message row background | Glass with an image mask and 5 colour triggers | Flat square #B8050508 | Messages sit on plain dark boxes |
| 29 | Message row outline | Image-based border, dynamic and kudos colour triggers | Hairline square stroke #FF000000; triggers removed; selected rows stay #FF000000 | Thin black edge on every row, no colour flashes |
| 30 | Message row layout | Right-aligned, margins 73 and 13,0,11,0 | Stretch, margin `4,0,7,0` | Rows fill the column |
| 31 | Message list position | Centred, margin -65 | Bottom, margin -18, width 456 | List opens from the bottom of the navi stack |
| 32 | History item margin | 8 | 0 | Flush with the column edge |
| 33 | Command text | No effect | Black text edge | Readable over any map art |
| 34 | Scrolling message text | Based on the command item text | Based on HudMedium, Horizon_C, cap height 8.886104, white, left, max width 177 (was 200) | Long messages scroll in the navi font |
| 35 | Option list backdrop | Rounded glass panel | Square glass preset | Square corners to match the stack |
| 36 | Option row size | Height 41, min width 377 | Height 23, min width 0, margin `0,0,0,2` | Compact rows that fit the 152-wide column |
| 37 | Option row columns | Icon column 38, column margin 18, right icon visible | Icon column 0, margin 0, right icon collapsed | Text starts at the edge |
| 38 | Option row contents | Controller button at full size, lock icon 13 x 16 with margin 8 | Fill #E6000000 with the navi fade, a rail line, a 40 x 1 comet, the controller glyph shrunk into a 6 x 6 box at opacity 0.6, lock icon 10 x 12 with margin 4, text left | Each option is a small dark bar with a tiny key glyph |
| 39 | Option row when selected | Stock highlight | Fill #F2404448, rail stroke white, comet runs every 1.2 s | The picked row lights grey with a white rail and a running comet |
| 40 | Chat history fonts (three styles) | Horizon_A, Horizon_A, Horizon_B | Horizon_C on all three | One condensed font across the stack |
| 41 | Chat history colours and card | Highlight colour from theme, glass card only in high-contrast mode, width add 8 | Gamertag and highlight white, new white name style, card = square #A6050508 with the navi fade and a black hairline, width add 14, text margin 7, text edge on name and message | Chat cards look like the message rows |
| 42 | Map background clip height | `A_Double_Map_Width` | `A_Double_Map_Height` | Stock bug: the clip used the width for the height. Harmless on a square map, wrong on a tall one |
| 43 | Map glow clip height | `A_Double_Map_Width` | `A_Double_Map_Height` | Same fix |
| 44 | Region text | Max width 300, cap height 15 | Max width 180, cap height 9.6 | Smaller region name |
| 45 | Camera tilt (min and max elevation) | 60 / 60 | 35 / 35 | The map looks across the land more, with a visible horizon |
| 46 | Car position in the map (vertical) | -0.3 | 0 | Your car sits in the dead centre |
| 47 | Other camera values | Speed 2 to 50, distance 500 to 700, FOV 55, projection cap 2400 | Distance 400 at every speed since Build 39, the rest unchanged | The map draws 25% closer than in Build 38 (distance 500). Much closer tests, at 150 to 170 with a tight projection cap, made the game drop other players from the map inside estates, so the speed range and the cap stay stock |
| 48 | Root shake transform | Rotate and translate bound to the game's vibration values | Removed | The map no longer shakes on impacts |
| 49 | Stock button row | AnnaButton and ChatButton in a 330-wide bottom row (~92 lines in two hunks) | Removed here, rebuilt inside the navi stack (Part B) | ForzaLink and COMMS live in the stack above the map |
| 50 | Region entered text | Its own element above the map | Removed (replaced by the NOW ENTERING card) | Region names show as a card over the map |
| 51 | Minimap grid | Visibility bound to `IsMapVisible`, centred | Visibility line removed, left aligned, scale transform at 0.5,0.5, open-bounce on `IsMapVisible` | The map pops in with the bounce from row 14 |
| 52 | Legacy dark backdrop | Drawn | Kept inside an opacity 0 grid with #F2000000 | Old animation targets stay valid but draw nothing |
| 53 | Glow dock panel | Drawn | Opacity 0 | No colour wash over the map |
| 54 | Destination and status cutouts (two hunks) | Two cutout materials in each of two places | Removed | No notches in the map edge |
| 55 | Map host | `FZMaterial CaptureSubgraph="True"` with the textured opacity style | A 541.2 x 723.25 holder with a 0.727273 layout scale around the capture; inside, a plain host, a clipped grid masked by the map alpha brush, backing #FF080B10 and a #33000000 shade | Map drawn 1.375x bigger offscreen and shrunk back, so it ends up sharp; solid dark backing under it |
| 56 | Map render element | No tag | Tag added | Marker only, no visual change |
| 57 | View context lines (two hunks) | Plain | Same binding, comment added | No change: the game's view context is kept on purpose (estates need it) |
| 58 | Map frame | None | 0.75 black stroke at margin -0.75 with the frame fade, plus four 70 x 2 comets (top, right, bottom, left) | A hairline frame that fades with the map; comets lap it during the idle cycle |
| 59 | Rectangular frame comets | None | Four 38-long #F2FFFFFF comets on a 20 s loop: top 0 to 1.144 s, right 1.025 to 2.787 s, bottom 2.669 to 3.812 s, left 3.694 to 5.456 s | One white comet runs round the map every 20 s |
| 60 | Header comments | None | Comment block at the top | Notes only |

### Part B: new layers

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 61 | Shared presets | - | Square, glass square, link stroke 3.22, hairline 0.64, link hairline 1.03, rounded stack fill/stroke (4,0,0,4 and 6.435 scaled), second link stroke 3.218, two square strokes, map frame, dot, ember, glow strokes 2/5/9/14, ping ring (radius 9, 1.5 thick) | The building blocks for everything below |
| 62 | Text edge effect | - | Drop shadow, depth 0, blur 3, #FF000000 | Every navi label has a soft black edge |
| 63 | Glow effect | - | Drop shadow, depth 0, blur 10, #FF000000 | Used on the comet heads |
| 64 | Effect strength keys | - | Intensity 0.4, spark 1, signal 0, glint 0 | Spark pack on, signal and glint packs off |
| 65 | Idle "SIGNAL RECALIBRATING" screen | - | #C0050508 panel over the map, 110 scanlines (#1AFFFFFF, every 6 units), 9 x 13 block cursor, 10-segment bar (14 x 6 each), STAND BY; runs while the car is stopped on a 2,764.29 s seeded cycle | Park up and the map turns into an old terminal recalibrating; it never repeats on a short loop |
| 66 | Terminal progress line | - | Dots with percentages 0, 9, 23, 41, 58, 74, 88, 100, on the same cycle | The recalibration counts up |
| 67 | Hold after a car change | - | GPS connect sequence (GPS: OFFLINE, GPS: SYNC, GPS: FOUND) shown during a short hold, then the normal row | The GPS row "reconnects" |
| 68 | Moving state | - | Online rows switch on the moment speed is above 1 | The stack goes live as soon as you roll |
| 69 | INITIALIZING card | - | #E6000000 panel, "VIBELINK//" at 12.8 plus a 7.68 brand line, "INITIALIZING"; shows 0 to 0.54 s, fades out by 0.85 s | A short boot card when the HUD loads |
| 70 | NOW ENTERING card | - | #B8000000 over the map, "NOW ENTERING" at 7.68 in #CCFFFFFF, a 150 x 1.5 white rule, region name at cap height 16; uses the game's own region timing | Region names appear as a title card |
| 71 | Boot screen | - | VIBELINK V6.0, ACQUIRING SIGNAL / SIGNAL FOUND, a skewed (-10) VIBECHECK / CAR / CLUB mark | Ships dormant: its styles hold it at opacity 0 with no trigger |
| 72 | Load chase | - | Four edge comets on a 1.12 s run | Ships collapsed |
| 73 | Your car marker | Drawn by the map as an icon | A 56 x 56 HUD element at 168.8, 235 (the map centre), scale 1.202633 (0.962106 in Build 38) | Your arrow is pinned to the exact map centre and drawn by the HUD, so it is crisp |
| 74 | Marker halo | - | 32 x 32 #51A970FF with a radial fade | A soft violet glow under your arrow |
| 75 | Marker chevron | - | Three paths at 0.76 scale: shadow #C0000000, left face #FFC9A6FF, right face #FF8A4DFF | A two-tone violet chevron with a dark edge |
| 76 | Compass strip | - | 949 x 36 strip, scale 0.909, moved out of the map block to the top-centre of the screen (X offset set per screen shape by the installer), hidden in drone view | A heading strip across the top of the screen |
| 77 | Compass backing | - | Black square with a horizontal mask #33 → #80 → #33 | A faint dark band behind the strip |
| 78 | Compass ticks | - | 73 ticks every 54.167 units, each a 1-wide white line over a 2.6-wide black one; every third is tall (25 at 10.6, 48 at 6.6), letters S, SW, W, NW, N, NE, E, SE repeated, all scrolled by row 13's converter | A sliding scale that follows your heading |
| 79 | Compass north | - | 2.8 x 14 #FF8A4DFF centre mark; N letters (cap 16, #FFE4D6FF) shown only in a 38 to 62% window; a 175.2-wide #FFC9A6FF glow behind N | North glows violet when you face it |
| 80 | Compass players | - | A second map view (anchored, heading-rotated) with its own map profile (see section 2) | Other players show as small arrows on the strip |
| 81 | Distance chip | Plain destination text | 88 x 36 box, #E6050508 with a black hairline, the game's destination icon at 14 x 14, distance in Horizon_C 9.6 | A boxed distance readout |
| 82 | Navi stack | - | One grid for all rows, scale 1.25 x 1.118150289, offset -5.774793 / -2.241196 | The rows scale together without changing the map column |
| 83 | Signal cycle | - | 8 s loop: bar 4 drops out 2.75 to 4.75 s, bar 5 drops out 1.80 to 5.30 s | The signal bars flicker like a real phone |
| 84 | VIBELINK title box | - | 152 x 23 at 7, 4; #E6000000 fill with the navi fade, 0.72 black outline, two white sweep lines on the top and bottom edges | The header box above the rows |
| 85 | VIBELINK title text | - | Horizon_A, cap 11.5, tracking 0.08; a #8CFFFFFF glitch layer, three trailing afterimages and a black outline (8 copies at 0.55) on a 10 s slide loop | The title slides and leaves a short afterimage every 10 s |
| 86 | Title extras | - | ONLINE tag, fading title line, white tag-line comet (3 s), build tag "V6.0 / 683" (cap 4.6, #99FFFFFF) | Ship collapsed |
| 87 | GPS row | - | "GPS//" Horizon_C 9.36 white with a blinking 6 x 6 square (1.4 s, 1 → 0.15 → 1); "ACTIVE" tag collapsed | A live GPS line |
| 88 | Satellite | - | Five-frame satellite tumble (4.5 s), red satellite for the lost state | Shown only inside the GPS connect sequence |
| 89 | Box chase | - | 152 x 23 at 7, 29; a 40-long comet runs top, right, bottom on a 3 s loop; hidden while a page is open | A comet laps the COMMS box |
| 90 | COMMS button | Stock chat button in the bottom row | 728-wide button row scaled 0.6216 at 7, 29; first column 244.53; label "COMMS" at cap 14.295534 with text edge; the controller key at 0.386 scale after the label; the game's cooldown icon kept | The COMMS button with its key glyph at the end |
| 91 | COMMS fill | - | #E6000000 with the navi fade | Matches the title box |
| 92 | Signal bars | - | Five bars 4.4 wide (3, 6, 9, 12, 15 tall), #FFFFFFFF, #FFE0E0E0 and #FFD4D4D4; "5G" in Horizon_C 10.5, #FFE6EEEC | Bars and 5G on the COMMS button |
| 93 | New-message outline | Tab icon plus outline | #8694BBB7 outline that blinks with the game's own new-message animation; the tab icon is collapsed | A quiet blink on COMMS when a message arrives |
| 94 | ANNA button | In the bottom row | Kept in the second column with #E6050508 and a black hairline | Same function, new box |
| 95 | Message list | Opened beside the buttons | 152 x 151 at 7, 29, top-pinned; car header row collapsed; per-row slide-ins removed, list fades in as one | The message list drops down under COMMS |
| 96 | Chat history cards | Below the buttons | 300 x 100 at 7, 321.41 (7, 368.65 when the map is visible), max height 100, clipped | Live chat cards sit under the stack, inside the map |
| 97 | Messages grid | Present | Kept, margin 30 | No change in use |
| 98 | Collapsed sets | - | Status row (alternate layout), COMMS signal rows (SIGNAL// OFF / SYNC / UP), comms indicator, rising sparks, tag chase, pings, ticks, glint, flash, chase, corner brackets | All present, all switched off |
| 99 | Other new styles | - | Bar dips on the GPS (11 s, dips at 4.0 and 8.3 s) and COMMS (13 s) bars, satellite flash 0.6 s, link chase 4 s (-40 → 126 over 0.05 to 0.85 s), trail fade-in 0.4 to 0.9 s while moving, buttons out/in 0.25 s on a page change, fifth bar 11.3 s, satellite pan 4.5 s, dish swing 10 s, glitch 5.6 s, edge chases 2.4 s, flash 0.8 s, boot hide 0.08 to 0.20 s | The timing library behind the stack |

208 resource keys exist only in the modded file. No stock key or element name is removed.

**Numbers:** 1,805 lines stock → 10,184 lines modded. 123 lines changed, 8,660 added, 281 removed, in 48 hunks.

---

## 2. MapProfileHudAnchoredItems.xml (compass profile)

- **Game path:** `media/UI.zip → MapProfiles/MapProfileHudAnchoredItems.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapProfileHudAnchoredItems.xml`
- **In game:** map profiles for the icons pinned to the minimap edge. I add a second profile for the compass strip.

Both pack copies of this file are identical.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | New profile `vccc_compass_items` | - | HUD type, track brio, includes colourblind mode, HUD animations, shared resources, atlas locations and the HUD anchored items | The compass strip has its own map layer showing players |
| 2 | HUD-restricted size group in that profile | - | `all_sunrise_dynamic_size_1x1` = 36, `vccc_compass_boost` = 3 | Icons that use the 1x1 size draw 3x bigger on the strip. The group is restricted to HUD on purpose: a plain group loses to the shared HUD value. The boost key is declared but no symbolizer reads it yet |
| 3 | Remote player slot in that profile | - | `remote_player` x 7, y 3, 22 x 8 slots | Points the compass at the player arrow sprite |

**Numbers:** 23 lines stock → 49 lines modded. 0 changed, 26 added, 0 removed, in 1 hunk.

---

## 3. MapIncludeHudRoads.xml (minimap roads)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeHudRoads.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeHudRoads.xml`
- **In game:** road colours and widths on the driving minimap.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | New colour `vml_dirt_edge` | - | 0, 0, 0, 255 | A solid black for dirt track edges |
| 2 | Discovered road colour | 165, 165, 165 | 112, 116, 122 (#70747A) | Asphalt grey instead of a flat light grey |
| 3 | Discovered off-road colour | 255, 125, 80 (orange) | 168, 130, 88 (#A88258) | Dirt tracks read as terrain brown |
| 4 | Edge colour of the 16-wide dirt shadow band | `color_secondary_road_shadow` | `vml_dirt_edge` | Dirt tracks get a crisp black edge |

**Numbers:** 407 lines stock → 408 lines modded. 3 changed, 1 added, 0 removed.

---

## 4. MapIncludeMainRoads.xml (world and pause map roads)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeMainRoads.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeMainRoads.xml`
- **In game:** the same road rules for the big map, so both maps match.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | New colour `vml_dirt_edge` | - | 0, 0, 0, 255 | Black for dirt edges |
| 2 | Road shadow alpha | 0, 0, 0, 128 | 0, 0, 0, 255 | Roads get a solid black edge instead of a half shadow |
| 3 | Discovered road colour | 247, 247, 247 (near white) | 112, 116, 122 | Asphalt grey, matching the minimap |
| 4 | Discovered off-road colour | 255, 125, 80 | 168, 130, 88 | Terrain brown |
| 5 | Edge colour of the size 7 fade line (sort 90) | `color_secondary_road_shadow` | `vml_dirt_edge` | Black edge on that layer |

**Numbers:** 425 lines stock → 426 lines modded. 4 changed, 1 added, 0 removed.

---

## 5. MapProfileBrioHud.xml (map picture under the roads)

- **Game path:** `media/UI.zip → MapProfiles/MapProfileBrioHud.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapProfileBrioHud.xml`
- **In game:** the driving minimap's profile. Stock draws vector roads over glass only, with no map picture.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Tile resources | - | Season swap string `[season]`, size 22035, offset x -12548 z -11281, an 8 x 8 grid, texture `Data_Bound\Map_Brio_[season]\3.png` (the same values the pause map uses) | Points the minimap at the game's own level-3 map art for the current season |
| 2 | Tile layer in the fog-of-war group | - | A `tiles_fow` symbolizer at sort order 0, tinted 125, 125, 130 at alpha 176 | The real map picture shows faintly under the roads, and still respects fog of war |

**Numbers:** 115 lines stock → 116 lines modded. 1 changed, 1 added, 0 removed.

---

## 6. MapIncludeColorblindModeDefault.xml (route colours)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeColorblindModeDefault.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeColorblindModeDefault.xml`
- **In game:** route line colours with colourblind mode off.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Group route | 11, 216, 94 (green) | 38, 224, 196 (#26E0C4) | Convoy routes in teal |
| 2 | Your route | 62, 237, 255 (cyan) | 169, 112, 255 (#A970FF) | Your GPS line in violet |
| 3 | Your route end point | 62, 237, 255 | 169, 112, 255 | The destination dot matches |
| 4 | Trailing comment | - | One marker comment at the end of the file | Nothing |

**Numbers:** 43 lines stock → 44 lines modded. 3 changed, 1 added, 0 removed.

---

## 7. MapIncludeSharedResources.xml (icon sizes)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeSharedResources.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeSharedResources.xml`
- **In game:** shared sizes and offsets for every map icon, split into plain, pause and HUD groups.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | New plain resources | - | Chevron sheet path `Data_Bound\Horizon_Map\icons\MapIcons\ForteMapIconSheet.png`; full sizes 1x1 14.5, 2x2 28, 4x4 54 | My own size keys, so player icons keep a size when I shrink the shared ones |
| 2 | New pause-map sizes | - | 1x1 25, 2x2 45, 4x4 75 | Player icons on the pause map |
| 3 | New HUD sizes | - | 1x1 12, 2x2 22, 4x4 40 (the old stock HUD sizes) | Player icons on the minimap keep their stock size |
| 4 | Star and laurel offsets (HUD) | Middle z 23, left/right x ±18, laurel z 26, laurel size 19 | z 16.56, x ±12.96, laurel z 18.72, size 13.68 | Event stars shrink with the icons (x0.72) |
| 5 | Tick offsets and size (HUD) | Laurel tick z 34, barn-find z -18, gold z 24, size 17 | z 24.48, -12.96, 17.28, size 12.24 | Completion ticks shrink with the icons |
| 6 | Shared HUD icon sizes | 1x1 12, 2x2 22, 4x4 40, 4x8 80, 8x8 80 | 4.32, 7.92, 14.4, 28.8, 28.8 | Event and activity icons on the minimap are about a third of stock size, so they stop covering roads |
| 7 | Milestone offsets and size (HUD) | z 73, 73, 63, size 65 | z 52.56, 52.56, 45.36, size 46.8 | Milestone icons shrink (x0.72) |

**Numbers:** 908 lines stock → 908 lines modded. 22 changed, 0 added, 0 removed.

---

## 8. MapIncludeHudVehicles.xml (cars on the minimap)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeHudVehicles.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeHudVehicles.xml`
- **In game:** how your car, players and Drivatar racers are drawn on the driving minimap.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Chevron colours | - | Hidden (alpha 0), teal 38, 224, 196, mint 110, 231, 183, white 255, 255, 255 | The player palette |
| 2 | Chevron tint switch | - | White by default; teal for friends; mint for convoy mates (in convoy or convoy race) who are not friends | One rule picks every player's colour |
| 3 | Chevron sizes | - | 17 for everyone since Build 38 | Every car arrow is the same size, about a third bigger than in Build 37. The closer camera in Build 39 should draw them bigger still; I haven’t confirmed that in the game |
| 4 | Link skill star | 255, 255, 255, 255 | 255, 255, 255, 0 | The link skill star no longer draws over players |
| 5 | Your car's map icon size | `all_sunrise_dynamic_size_4x4` | 0.01 | The map's own arrow for you vanishes; the HUD draws yours (section 1, rows 73 to 75) |
| 6 | Your car's map icon colours | None | Both hidden | Belt and braces for row 5 |
| 7 | Drivatar racers | 2x2 drivatar sprite, faces the camera, white | 4x4 chevron sprite at size 15, turns with its heading, 200, 200, 200 at alpha 230 | Drivatar racers are smaller grey chevrons pointing where they drive |
| 8 | Remote players | Stock player sprite and size, faces the camera, white | Chevron sprite, size from row 3, turns with its heading, colour from row 2 | Players are chevrons in teal, mint or white |
| 9 | Showcase players | `all_sunrise_dynamic_size_2x2` | 11 | Keeps its size after the shared sizes shrank |

**Numbers:** 577 lines stock → 597 lines modded. 15 changed, 20 added, 0 removed.

---

## 9. MapIncludeMainVehicles.xml (cars on the pause map)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeMainVehicles.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeMainVehicles.xml`
- **In game:** cars on the world and pause map, seen from above.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Remote player size | 2x2 shared size, 4x4 in drone mode | My 2x2 size, my 4x4 in drone mode | Player icons keep a fixed size |
| 2 | Pause-map tint switch | - | White 255, 255, 255; teal 38, 224, 196 for friends; mint 110, 231, 183 for non-friend convoy mates | Same colour rules as the minimap |
| 3 | Your off-screen arrow | Shared 1x1 size, default colour | My 1x1 size, violet 169, 112, 255 | The arrow at the map edge pointing to you is violet |
| 4 | Your car icon | Shared 4x4 size, stock atlas | My 4x4 size, an extra 0.32 scale, the chevron sheet, violet 169, 112, 255 | Your car on the pause map is a violet chevron |
| 5 | Drone | Shared 4x4 size | My 4x4 size | Unchanged look, fixed size |
| 6 | Player badge background (event map) | Badge disc facing the camera, stock colour | Chevron sprite at my 4x4 size x0.32, turns with heading, both colours alpha 0 | The badge is switched off; one arrow per player, drawn by row 9 |
| 7 | Player badge foreground | Stock colour | Alpha 0 | Badge icon hidden |
| 8 | Drivatar racers | 2x2 drivatar sprite facing the camera; stock spells one colour element `ColorPrimary` (a typo) | Chevron at my 4x4 size x0.2, turns with heading, 200, 200, 200 at alpha 230 (spelling fixed) | Small grey Drivatar chevrons |
| 9 | Remote players | Stock sprite facing the camera, white | Chevron at my 4x4 size x0.32, turns with heading, colour from row 2 | Players are teal, mint or white chevrons the same size as you |
| 10 | Free-roam filter | Players shown in race, rivals and similar states only | `free_roam` added to that list | Players in free roam show on the pause map too |
| 11 | Out-of-session players | Stock sprite, white | Chevron at my 4x4 size x0.32, colour from row 2 | Same arrow as everyone else (no heading is sent, so it points north) |

**Numbers:** 377 lines stock → 397 lines modded. 40 changed, 20 added, 0 removed.

---

## 10. MapIncludeHUDAnchoredItems.xml (players past the minimap edge)

- **Game path:** `media/UI.zip → MapProfiles/MapIncludes/MapIncludeHUDAnchoredItems.xml`
- **Ships at:** `mediapc/UI/MapProfiles/MapIncludes/MapIncludeHUDAnchoredItems.xml`
- **In game:** the little arrows on the minimap edge that point at players off the map.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Remote player edge arrow size | Shared 1x1 size | Fixed 9 | Keeps a readable size after the shared sizes shrank |
| 2 | Remote player edge arrow colour | 255, 255, 255 | 128, 128, 128 | Off-map players are grey arrows |
| 3 | Out-of-session edge arrow size | Shared 1x1 size | Fixed 9 | Same |
| 4 | Out-of-session edge arrow colour | 202, 255, 2 (lime) | 38, 224, 196 (teal) | Teal instead of lime |

**Numbers:** 163 lines stock → 163 lines modded. 6 changed, 0 added, 0 removed.

---

## 11. ForteMapIconSheet.swatchbin (the chevron sprite)

- **Game paths:** `media/UI/Textures/data_bound/Horizon_Map.zip → icons/MapIcons/ForteMapIconSheet.swatchbin` and `media/UI/Textures/hires/data_bound/Horizon_Map.zip → icons/MapIcons/ForteMapIconSheet.swatchbin`
- **Ships at:** `mediapc/UI/Textures/data_bound/Horizon_Map/icons/MapIcons/ForteMapIconSheet.swatchbin` and `mediapc/UI/Textures/hires/data_bound/Horizon_Map/icons/MapIcons/ForteMapIconSheet.swatchbin`
- **In game:** the atlas every map icon is cut from. It is BC7 compressed, 1 byte per pixel, no mip levels.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | The local-player arrow cell, slot (5, 0): pixels 640 to 767 across, 0 to 127 down in the normal sheet; 1280 to 1535, 0 to 255 in the hires sheet | The stock player arrow | My chevron outline redrawn as one flat white fill with a black edge, re-encoded block by block in BC7 | Every map icon that uses this cell (players, Drivatar racers, your pause-map arrow) is my chevron. The game multiplies the white by each player's tint, so one sprite gives teal, mint, white, grey and violet |
| 2 | Everything else in the sheet | - | Byte for byte stock | All other map icons are untouched |

Why one flat fill: map icons draw small with no mip levels. A shaded two-tone version let the dark face melt into the black edge, and the chevron read as a single arm (an L). The flat fill reads as a whole chevron at any size.

**Numbers:** normal sheet 524,428 bytes, 1,024 of 32,768 BC7 blocks changed (the whole 128 x 128 cell). Hires sheet 2,097,292 bytes, 4,096 of 131,072 blocks changed (the whole 256 x 256 cell). Headers identical, file sizes identical.

---

## 12. A_Hud.xaml (HUD layout)

- **Game path:** `media/UI.zip → Scenes/Anthem/A_Hud.xaml`
- **Ships at:** `mediapc/UI/Scenes/Anthem/A_Hud.xaml`
- **In game:** the scene that places every HUD piece on screen. This is where the map block, radar, convoy list and notifications get their spots and sizes.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Radar alignment for the RightBottom setting | Right | Left (the dock below moves it) | Lets me place the docked radar exactly |
| 2 | Radar dock margin | - | `1057.947922,0,0,387.935079` | The radar's docked spot |
| 3 | Docked radar scale | - | 1.3 by default, 1.537849 when docked | Bigger radar above the speedo |
| 4 | Radar margin switch | - | Zero by default, the dock margin for RightBottom | Only the RightBottom setting moves; the game's other radar spots stay stock |
| 5 | Radar size hold | - | 1 by default, 1.1 for RightBottom | Follows the HUD size setting only while docked |
| 6 | Radar shift converter | - | Adds -904.010634 to the screen width | Anchors the docked radar to the right side on any screen width |
| 7 | Compact radar converters | - | Show only your car / show everyone but you | Used by the compact radar in row 22 |
| 8 | Rear arc converters | - | Eight distance bands (1, 1.5, 2, 3, 4, 6, 8, 12x) each mapping radar position to arc position (X scale 13 per band step, Y 7.5), plus their inverses; a filter that skips you and traffic | Drives the rear arc in row 23 |
| 9 | Night dim | Root always opacity 1 | Opacity 0.7 while your headlights are on | The whole HUD dims at night |
| 10 | Location banner | Left, bottom, margin `25,0,0,452` | Right, top, margin `0,58,7,0` | The banner moves to the top-right corner |
| 11 | Car chip | - | Top-right at `0,7,7,0`, height 26, opacity 0.85: class badge plus car short name in Horizon_A 14, tracking 0.12, white with a black edge; fades out when the map is hidden | Your car's class and name in the top-right corner |
| 12 | Radio | Default spot | Collapsed | The radio card stays off since Build 37 |
| 13 | Event score box | Stunt, rivals and ambient-event controls in the default spot | A 530 x 150 box at `19.5,350,0,0`, scaled 0.8, holding those three controls | Event scores sit in the left column |
| 14 | Info feed | Default spot | Right, top, `0,480,30,0`, scale 1.2 | Info feed in the right column |
| 15 | Size holders (top-left and XP) | - | Holders at scale 1 for the top-left column and the XP popup | Lets the installer's HUD size setting scale them from their corner |
| 16 | Skill feed | Default spot | Left, top, 235 x 260 at `19.234,60,0,0`, scale 1.105 | Skill feed slimmer, on the left column |
| 17 | Skill token and skill song | Visible | Collapsed | The spinning multiplier token is gone |
| 18 | Proximity radar | Its own grid at the game's spot | Removed here, re-added inside the radar viewport (row 21) | Same radar, new home |
| 19 | Minimap block | Plain control | Holder at scale 1.1 (from the bottom-left), the control at scale 1.25, fed three values from the speedometer: stopped (speed ≤ 1), the rev gauge numbers and headlights on | Bigger map; the map knows when you stop (idle screen) and when it is night |
| 20 | Speedometer | Stock spot and size | Named, margin `0,0,-12.6,15.52`, scale 1.44, in a holder at scale 1 from the bottom-right | Speedo on the same corner padding as the map |
| 21 | Radar viewport | - | Grid that shifts right when docked, the size hold, then the radar with converter-driven margin and scale | Puts the radar above the speedo, right edges aligned |
| 22 | Compact drift radar under the car | - | 186 x 186 grid with chevrons for every radar car (yours #8A4DFF on #FF15100B, others #F1F4F2 on #12181E) | Ships collapsed (both its setter and trigger say Collapsed); the rear arc replaced it |
| 23 | Rear arc | - | 1092 x 654 bottom-centre, 17 up from the edge, masked to the bottom 38% (clear at 61.87%, #A0 at 78.07%, solid at 97.86%); for each nearby player, eight copies of a two-tone arc (#99FFFFFF and #FFFFFFFF) shown through a soft 480 x 300 window at that car's position; only with the RightBottom radar setting | A wide white arc along the bottom of the screen lights up in the direction of cars behind you. Closer cars fall inside more of the eight bands, so they light brighter |
| 24 | Creation info | In the default list | Moved to left, bottom `561.654545,0,0,10` and collapsed | Hidden |
| 25 | Convoy list | Default spot | Holder at scale 1.1 from the bottom-left; left, bottom `9.29752,0,0,717.235924`; scale 1.242; grows upward | Since Build 38 the convoy list is a third bigger and sits right above the map, lined up with the navi boxes |
| 26 | Major notification | Default spot | Right, top `0,200,30,0`, scale 0.75 | Smaller, in the right column |
| 27 | Minor notification | In a later block | Moved here, right, top `0,120,30,0`, scale 0.75 | Smaller, in the right column |
| 28 | Announcement | Default spot | Right, top `0,40,30,0`, scale 0.75 | Smaller, top of the right column |
| 29 | XP award | Default spot | Right, top `0,400,30,0`, scale 0.75 | Smaller, under the notifications |
| 30 | Objective tracker | Visible | Collapsed | The challenge tracker is off |
| 31 | Old block of minor notification, stunt, rivals and ambient event | Present | Removed (moved to rows 13 and 27) | Nothing lost, just moved |

**Numbers:** 205 lines stock → 354 lines modded. 15 changed, 162 added, 13 removed. One line (the rear arc, row 23) is about 92,000 characters on its own.

---

## 13. A_NotificationLayer.xaml (pop-up position and FPS counter)

- **Game path:** `media/UI.zip → Scenes/Anthem/A_NotificationLayer.xaml`
- **Ships at:** `mediapc/UI/Scenes/Anthem/A_NotificationLayer.xaml`
- **In game:** the layer over the HUD that holds pop-ups like convoy joins, plus the FPS counter.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Convoy pop-up spot | Centre top, margin `0,43,0,0` | A 420 x 79 box at left, bottom `240,0,0,649.864`, faded right (solid to 55%, clear at 100%), content fitted into it | The convoy card sits right of VIBELINK, two rows tall, instead of top-centre |
| 2 | Convoy pop-up control | Default size | Right, top, max width 300, scale 1.15, soft shadow (blur 9, #24000000) | Card fills its box |
| 3 | FPS counter | Top-right, margin 5 | Bottom-right, margin `0,0,9,7.6`, cap height 11.52, opacity 0.5 | A small, faint FPS number on the corner padding |

**Numbers:** 1,020 lines stock → 1,018 lines modded. 5 changed, 0 added, 2 removed.

---

## 14. HUDMiniLeaderboardControl.xaml (convoy list)

- **Game path:** `media/UI.zip → Controls/HUDMiniLeaderboardControl.xaml`
- **Ships at:** `mediapc/UI/Controls/HUDMiniLeaderboardControl.xaml`
- **In game:** the convoy member list and the in-event mini leaderboard.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Title margin | `0,0,0,8` | `0,0,0,0` | No gap under the header |
| 2 | Row gap | `0,0,0,4` | `0,0,0,3.031068` | Tighter rows |
| 3 | Row width and convoy row width | 350 / 350 | 255 / 255 | Narrower list |
| 4 | Text width | 272 | 205 | Fits the narrower rows |
| 5 | Row height | Default | 34.352109 (new key) | Rows the same height as the navi boxes |
| 6 | Row glass colour | Theme glass | #E6000000 | Black rows |
| 7 | Header text | Cap height 20, black | Cap height 14.2, white | Smaller white header |
| 8 | Name text | Cap height 18, Horizon_A_tf | Cap height 13.5, Horizon_C | Names in the navi font |
| 9 | Name alignment | Right | Left | Names read from the left edge |
| 10 | Convoy title bar | Green panel with the member count and the "Party" title | Replaced by an empty collapsed grid; header colour #E6000000 | The green convoy header is gone |
| 11 | Icon margin | `0,0,-38,0` | `0,0,6,0` | Icons sit inside the row |
| 12 | Icon backing | #22000000, width 36 | #00000000, width 22 | No grey square behind icons |
| 13 | Icon size | 32 x 32 | 18 x 18 | Smaller icons |
| 14 | Player badges (14 places) | Visible | Collapsed | No badges next to names |
| 15 | Your own row colour (15 setters) | Theme local-player colour | #E62B2F34 | Your row is a dark slate, not a colour block |
| 16 | Name edge effect | - | Drop shadow, depth 0, blur 3, #FF000000 | Names readable over the map |
| 17 | Row fill | Theme glass | #E6000000 with the navi fade (solid to 30%, clear at 100%) | Rows fade toward the screen centre like the map |
| 18 | Row border colour | Theme glass | #00000000 | No row border |
| 19 | Rich presence, override and party icons | Visible | Collapsed | Rows are just names |
| 20 | Gamertag text | Plain | Black edge effect | Readable on any background |
| 21 | List alignment (four places) | Right | Left | The whole list grows from the left |
| 22 | Member count | In the green header | "N/12" above the list in Horizon_C 13.5, white with a black edge, only in convoy mode | A plain member count over the rows |
| 23 | Trailing comment | - | Marker comment at the end | Nothing |

**Numbers:** 1,692 lines stock → 1,669 lines modded. 58 changed, 3 added, 26 removed.

---

## 15. NotificationPopupControl.xaml (convoy join card)

- **Game path:** `media/UI.zip → Controls/NotificationPopupControl.xaml`
- **Ships at:** `mediapc/UI/Controls/NotificationPopupControl.xaml`
- **In game:** the pop-up card for convoy joins, invites and other social events.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Card size | Min height 96, min width 380, content min height 74, max width 760, max with side icon 856 | Min height 54, min/max width 296.875 on all three, content min height 54 | One box exactly one navi column wide |
| 2 | Spinner style | Dark wait spinner | Light wait spinner | Readable on a dark card |
| 3 | Title size (default and large) | 16 / 16 | 13.636 / 13.636 | Smaller title |
| 4 | Title font | Horizon_A_tf | Horizon_C, tracking -0.02 | Navi font |
| 5 | Body text colour | Theme body colour | White | White text |
| 6 | Title colour triggers | White for stunts and challenges, season colour for seasonal | Removed | One colour for every card |
| 7 | Activation text colour | Theme colour | White | White |
| 8 | Two body fonts | Horizon_B_tf | Horizon_A | Cleaner body text |
| 9 | Header icon | Collapsed by default, five triggers turned it on | Collapsed, the five "Visible" setters removed | Text-only card |
| 10 | Side icon style tag | Stock line | Same line, rewritten | No visual change |
| 11 | Accent colour | Yellow, then green / Forzathon / season / light blue / purple / teal per card type | Clear, with medium glass blur | No coloured stripe |
| 12 | Card presets | - | Square fill and a 1.136 square edge | Square box |
| 13 | Join flash | - | When a convoy card shows "Has Joined the Convoy": a pulse at 0.25 s, up to 1 at 0.42 s, 0 at 0.59 s, 0.9 at 0.76 s, 0 at 1.0 s | A quick double flash when someone joins |
| 14 | No header on convoy cards | - | Header and its grid collapse when a convoy card has its text in the top line | One clean line instead of a heading plus body |
| 15 | Body glass | Light body | Clear with medium glass blur, then collapsed | The game's light body is off so the box stays dark |
| 16 | Profile picture | Shown when downloaded | Removed | Text only |
| 17 | Three title-style fonts | Horizon_A_tf | Horizon_A | Same font family without the tabular figures |
| 18 | Top text font | Horizon_A_tf | Horizon_C | Navi font |
| 19 | Bottom text margin | `0,0,0,12` | `0,0,0,0` | Tighter |
| 20 | Body text style | Horizon_B_tf | Horizon_C, white on convoy cards | White navi text |
| 21 | Show animation | Flip in from 80 | Starts at 0: no flip, it just fades in | Calmer entrance |
| 22 | Hide animation | Flip out to -99 | Ends at 0 | Fades out in place |
| 23 | Second row height | 35 | Auto | That row only opens for the auto-drive warning |
| 24 | The box | - | Fill #C0050508, black square edge, plus an amber flash layer (#46FFB638 fill, #FFFFC660 edge) driven by row 13 | Dark box that flashes amber on a join |
| 25 | Stock white body | White panel | Collapsed | No light panel |
| 26 | Top text block | Centred, margin 14, 14 | Left, margin 12.429, 6 | Text sits on the box inset |
| 27 | Gamertag | Single line | Cap height 17, plus three violet afterimages (#FFC9A6FF): opacity 0.45 / 0.3 / 0.18, sliding 10 / 20 / 30 units over 0.30 to 0.99 s | The name lands with a short violet echo |
| 28 | Spacer | 14 | 3 | Tighter |
| 29 | Bottom text | Centred, game text | Left, cap height 7.2, #B3FFFFFF, tracking 0.12, fitted to the box; "Has Joined the Convoy" shows as JOINED CONVOY, "Has Left the Convoy" as LEFT CONVOY | Short all-caps status line |
| 30 | Header border style | Stock border | The convoy-aware header style from row 14 | Header hides on convoy cards |
| 31 | Header grid | Plain | Convoy-aware style | Same |
| 32 | Header icon | Visible | Collapsed | No icon |
| 33 | Header title margin | 70 | 12.429 | Title starts at the box inset |
| 34 | Side icon container | Visible | Collapsed | No side icon |
| 35 | Side icon | Border only | Stock border kept, icon collapsed | No side icon |

Note: the join flash and the short JOINED / LEFT labels match the English text the game sends. In other languages the card still works, it just keeps the game's own wording and skips the flash.

**Numbers:** 851 lines stock → 898 lines modded. 64 changed, 65 added, 18 removed.

---

## 16. HUDProximityBlindspotControl.xaml (drift radar face)

- **Game path:** `media/UI.zip → Controls/HUDProximityBlindspotControl.xaml`
- **Ships at:** `mediapc/UI/Controls/HUDProximityBlindspotControl.xaml`
- **In game:** the radar's background and the blind-spot warning shapes.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | New presets | - | Square panel, ring stroke (radius 93, thickness 0.83), disc (radius 93) | Shapes for the new face |
| 2 | Sweep style | - | 3 s full turn, forever | Declared but not used: no sweep on the radar |
| 3 | Radar background | Textured background (`Radar_BG.png`), markings (`Full_Radar_V1.png`) and a themed border image | A disc that is #57000000 at rest, #8C000000 when any side reports a close car, #C0000000 when any side reports a really close car, masked left to right #40 → #B3 → #FF | A black face like the speedo's, darker as cars close in |
| 4 | Bezel ticks | - | 12 ticks every 30 degrees: at 0/90/180/270 2 x 11 in #AEFFFFFF, the rest 1.5 x 6 in #5CFFFFFF | A clean instrument bezel |
| 5 | Ring | Part of the border image | Ring preset at #00000000 | Present but clear |
| 6 | Blind-spot opacity grid | Visible | Collapsed | The game's white blind-spot cones are off; the face darkening does that job |

**Numbers:** 128 lines stock → 143 lines modded. 15 changed, 22 added, 7 removed.

---

## 17. HUDProximityRadarControl.xaml (cars on the drift radar)

- **Game path:** `media/UI.zip → Controls/HUDProximityRadarControl.xaml`
- **Ships at:** `mediapc/UI/Controls/HUDProximityRadarControl.xaml`
- **In game:** the car shapes on the radar.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Header comments | - | Two comments | Nothing |
| 2 | New switches | - | Show/hide by car type (you, friend, opponent, traffic), plus light and shade colour maps (white for friends, #80FFFFFF default, #FF777777 traffic) | Lets each car type pick its chevron |
| 3 | Stock car image | Visible, coloured by car type | Collapsed | The game's rectangle cars are off |
| 4 | Friend chevron | - | Edge #C0000000, faces #FF8EF0DF and #FF26E0C4 | Friends are teal chevrons |
| 5 | Opponent chevron | - | Edge #C0000000, faces #FF9A9A9A and #FF7A7A7A | Other players are grey chevrons |
| 6 | Traffic chevron | - | Edge #C0000000, faces #FF5A5A5A and #FF444444 | Traffic is a dark chevron |
| 7 | Your chevron | - | Edge #C0000000, faces #FFC9A6FF and #FF8A4DFF | You are the same violet chevron as on the minimap |

All chevrons use the same 36 x 29.5 outline and fade with the game's per-car opacity. The game only tells the radar Player, Friendly, Opponent or Traffic, so convoy mates who are not friends show as opponents here. Two of the new switches (the own-car image switch and the light/shade maps) are declared but not used by any shape.

**Numbers:** 74 lines stock → 86 lines modded. 2 changed, 12 added, 0 removed.

---

## 18. What changed in 2.1

| # | File | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|---|
| 1 | HUDAnnaControl.xaml | `QuickChatNotificationIcon` | `Visibility="Visible"` | `Visibility="Collapsed"` | No grey tab sliding in behind the COMMS row when a quick-chat message arrives. |
| 2 | HUDAnnaControl.xaml | quick-chat outline colour | `{StaticResource A_Color_QuickChat_Dynamic}` | `#FF9B30FF` | The message cue stays, as a purple outline. |

## Totals

| File | Lines stock → modded | Changed | Added | Removed | Rows |
|---|---|---|---|---|---|
| HUDAnnaControl.xaml | 1,805 → 10,184 | 123 | 8,660 | 281 | 99 |
| MapProfileHudAnchoredItems.xml | 23 → 49 | 0 | 26 | 0 | 3 |
| MapIncludeHudRoads.xml | 407 → 408 | 3 | 1 | 0 | 4 |
| MapIncludeMainRoads.xml | 425 → 426 | 4 | 1 | 0 | 5 |
| MapProfileBrioHud.xml | 115 → 116 | 1 | 1 | 0 | 2 |
| MapIncludeColorblindModeDefault.xml | 43 → 44 | 3 | 1 | 0 | 4 |
| MapIncludeSharedResources.xml | 908 → 908 | 22 | 0 | 0 | 7 |
| MapIncludeHudVehicles.xml | 577 → 597 | 15 | 20 | 0 | 9 |
| MapIncludeMainVehicles.xml | 377 → 397 | 40 | 20 | 0 | 11 |
| MapIncludeHUDAnchoredItems.xml | 163 → 163 | 6 | 0 | 0 | 4 |
| ForteMapIconSheet.swatchbin (x2) | 1,024 + 4,096 BC7 blocks | - | - | - | 2 |
| A_Hud.xaml | 205 → 354 | 15 | 162 | 13 | 31 |
| A_NotificationLayer.xaml | 1,020 → 1,018 | 5 | 0 | 2 | 3 |
| HUDMiniLeaderboardControl.xaml | 1,692 → 1,669 | 58 | 3 | 26 | 23 |
| NotificationPopupControl.xaml | 851 → 898 | 64 | 65 | 18 | 35 |
| HUDProximityBlindspotControl.xaml | 128 → 143 | 15 | 22 | 7 | 6 |
| HUDProximityRadarControl.xaml | 74 → 86 | 2 | 12 | 0 | 7 |

"Changed" counts lines replaced one for one; "added" and "removed" count the rest. Line counts ignore line-ending style.
