# Gauges and feeds

_These gauges predate the current HUD. For the latest build see [the current car and score layout](../hud-maker.md)._

This page covers the parts of the VHO HUD that sit around your car and your score:

- **The speedo.** I threw out the stock analog speedometer and built one combined dial: a tacho with white-to-red rev numbers that stay upright while the dial is turned 20 degrees, 186 rev tick dots and 480 minor notch dots I place myself from the game's own rev data, a thin white needle with a shadow, a slow comet that laps the rim, a big gear number in the middle, the speed in a digital font under it, little `RPM x 1000` and `MPH` / `KM/H` labels, and a red shift alert that flashes the ring and the gear. A teal glow sits behind the speed when you are in the 30 to 49 mph drift band.
- **The telemetry page.** The General page of the game's telemetry screen becomes one compact glass panel that lines up with the minimap: a rotating steering wheel, an H-pattern gear gate whose knob jumps to your gear, a slanted VIBECHECK watermark that echoes on every shift, and nine live rows (throttle, brake, clutch, e-brake, speed, RPM, power, torque, boost).
- **The skill feed.** The stock centred, shaking, italic score feed becomes a left-aligned column 440 units wide: white and silver text, dark rows, small chevrons instead of skill icons, and a banked score with a white-to-teal glow, a glint that sweeps the digits, six twinkles, 30 rising sparks and a cheer line that cycles through 70 shout-outs in five languages.
- **Name tags.** Smaller, see-through, no backing bar, plain white names that shrink when long, teal pointers for friends and convoy members, and in free roam only the name. The "action" prompt that floats over other cars is made invisible (the button still works).

Every table below lists one change per row. "Stock" is the value in the game's own file, "Modded" is what my file ships. Where a value is long, I give the part that matters.

How overrides work: each file below replaces one entry of the game's `media/UI.zip`. The game reads a loose file at `mediapc/UI/<same path>` instead of the copy inside the zip, so each mod file is a full copy of the stock file with my edits in it.

---

## 1. Speedometer

- Game file: `media/UI.zip -> Controls/HUDSpeedometerControl.xaml`
- Override: `mediapc/UI/Controls/HUDSpeedometerControl.xaml`
- What it is: the speed and rev gauge in the bottom-right corner while driving. The game feeds it the needle angle, the rev number positions, the speed digits, the gear and the shift light.

### 1a. Colours and assist icons

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Redline number colour (`A_Color_GaugeNumber_Redline`) | `#FFFF0088` (hot pink) | `#FFFFFFFF` | No pink in the stock redline colour key. My own rev numbers set their colours directly (see 1d). |
| 2 | Lit redline number colour (`A_Color_GaugeNumber_LitRedline`) | `#CDFF0088` | `#CDFFFFFF` | Same, for the lit state. |
| 3 | ABS "off" icon | `Visibility="Visible"` | `Visibility="Hidden"` | The ABS icon only shows when ABS is on. |
| 4 | TCR "off" icon | `Visible` | `Hidden` | Traction control icon only shows when it is on. |
| 5 | LC "off" icon | `Visible` | `Hidden` | Launch control icon only shows when it is on. |
| 6 | STM "off" icon | `Visible` | `Hidden` | Stability icon only shows when it is on. |

### 1b. New resources (added at the top of the analog template)

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 7 | `VCCC_Effect_SpeedoEdge` | none | `DropShadowEffect` depth 0, blur 3, black | A soft black edge around text and paths so they read over any background. Used 66 times. |
| 8 | `VCCC_Preset_SpeedoDisc` | none | roundtangle, corner radius 144 (a full circle on a 288 dial) | The dark glass face of the dial. |
| 9 | `VCCC_Preset_SpeedoRing` | none | roundtangle stroke, radius 144, thickness 0.85 | The thin outer ring. |
| 10 | 32 notch converters `VML_MinK00a` .. `VML_MinK33b` | none | `LinearTransformConverter` pairs, e.g. `K00a 0.88885 / K00b 0.22221` | Maths for the minor notches: each pair blends two neighbouring rev number positions at 1/5 steps and pushes the result out to one of 4 radii. |
| 11 | `VML_Style_RevMinor` | none | Ellipse fill `#CCFFFFFF`; `#FFE0303A` when its gap is in the redline | Minor notch dots, white, red in the redline zone. |
| 12 | `VML_RevTickK0` .. `K5` | none | scales 1.0735, 1.0824, 1.0912, 1.1, 1.1088, 1.1176 | Six radii for the main tick marks (a short dotted line outside each rev number). |
| 13 | `VML_Style_RevTick` | none | fill `#F2FFFFFF`; `#FFE0303A` on redline | Main tick dots, white, red in the redline. |
| 14 | `VCCC_Converter_GearText` | none | `0 -> R`, `1..10`, `11 -> N`, default `N` | Turns the game's gear number into the letter or number on the dial. |
| 15 | `VCCC_Style_RevNumber` | none | Horizon_A, cap height 13, `#8CFFFFFF`, lit/redline triggers | Base style for the rev numbers (font and size; the colours are set per number, see row 41). |
| 16 | `VCCC_Style_SpeedoGearFlash` / `SpeedoRingFlash` | none | opacity 0; on `IsShiftLightOn` fades 0 to 1 in 0.3 s, back to 0 in 0.3 s | The red shift alert on the gear and the ring. |
| 17 | Unused extras: `VML_Brush_SpeedReadout` (`#A4A4A4` to white), `VCCC_Preset_SpeedoGlow` (stroke r146, 6 thick), `VCCC_Style_SpeedoTipFlash` | none | defined, not referenced | Nothing. Left in from earlier looks. |

### 1c. The new dial, layer 1: road speed

The whole stock `A_ControlTemplate_AnalogSpeedometer` (288 x 288, stock gauge preset, 31 rev number pictures, picture gear, picture needle, picture digits) is replaced by my own template. Rows 18 to 33 are the pieces of that template.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 18 | Template root | Grid 288 x 288, `Margin 0,0,5,-5.5` | Grid 288 x 288, `Margin 0,0,15,-5.5` | Same size, 10 units further in from the right edge. |
| 19 | Dial face | `FZMaterialPresetAnalogGauge` (code-drawn arc) | disc `#57000000` with a left-to-right opacity mask (`#40` at 0, `#B3` at 0.55, `#FF` at 1) | A dark glass circle that fades out towards the left so the dial sits light on the screen. |
| 20 | Outer ring | arc from the gauge preset | `SpeedoRing`, `#FF000000` | A crisp black hairline rim. |
| 21 | MPH / KM/H scale | none | `RoadMPH` grid rotated -20 (tick path and labels 0 to 200, collapsed) and `RoadKMH` grid (0 to 322, collapsed) | Nothing shows: a road-speed scale I built and then switched off. Kept so it can come back. |
| 22 | Needle | `FZMaterialPresetAnalogNeedle`, 110 x 180, `Margin 0,0,-144.5,0`, with `NeedleBlur` | `Decorator x:Name="Needle"` rotated by `NeedleAngle`, inside a grid turned -20, holding two paths | A thin hand-drawn needle. |
| 23 | Needle shadow | none | `M0,0 L112,2.6 127,3.5 112,4.4 0,7 Z`, `#CE101216` | A dark shadow blade under the needle. |
| 24 | Needle blade | none | `M0,0 L112,1.6 127,2.25 112,2.9 0,4.5 Z`, `#FFF4F5F5` | The white needle itself, 127 units long with a pointed tip. |
| 25 | Speed unit label | picture texture (`SpeedUnits`) | text `MPH` (Horizon_A cap 9, tracking 0.06, `#FFD0D1D2`) at X 63.75 Y 89.2 when `IsUsingMPH`, `KM/H` at X 66.6 otherwise | A small grey unit label to the right of the speed. |
| 26 | Drift band glow | none | `SkillsLargeGlow.png`, additive, `#FF26E0C4`, 96 x 46 behind the speed | A teal glow under the speed number. |
| 27 | Drift band glow strength (MPH) | none | `MultiDataTrigger`s on speed: 0.05 at 30 mph, ramps to 0.55 at 40 mph, back down by 49 mph, off outside | The glow wakes up in the tandem speed band and is brightest at 40 mph. |
| 28 | Drift band glow strength (km/h) | none | same curve over 48 to 79 km/h, peak 0.55 at 64 | Same for km/h players. |
| 29 | Speed digits | three columns of digit pictures, leading zeros dimmed (`SpeedLessHundred` / `SpeedLessTen`) | DG5_QuartzMS, cap height 20.8, white, edge effect, 3 columns 17.6 wide each, at X 24.21 Y 84.37 | A digital-clock speed readout. All three digits always lit. |
| 30 | Per-digit nudges | none | small X offsets per glyph, e.g. the "1" at -6.930962 | The narrow "1" sits centred in its column instead of hugging the left. |
| 31 | Hub | needle cap from the preset | collapsed hub ellipse in layer 1 (the visible hub is in layer 2, row 37) | Nothing in this layer. |

### 1d. The new dial, layer 2: the tacho

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 32 | Tacho container | none | `Viewbox` 288 x 288 (`EngineTachDial`) over layer 1 | Holds everything rev-related. |
| 33 | Inner rings | none | three stroke rings at margins 2 / 5 / 8, radii 142 / 139 / 136, thickness 3, `#18FFFFFF`, `#0DFFFFFF`, `#06FFFFFF` | A faint bevel just inside the rim. |
| 34 | Rim comet (`VML_DialComet`) | none | ring stroke r144, 1.6 thick, `#66FFFFFF`, masked to a short arc at the top (vertical mask fades by 0.07; horizontal stops 0.32 / 0.5 / 0.53) | A short light streak on the rim. |
| 35 | Rim comet motion | none | `RotateTransform` 0 to 360 over 8 s, repeat forever, starts on load | The streak laps the dial once every 8 seconds. |
| 36 | Stock gauge, second disc and ring | gauge preset visible | kept, `Visibility="Collapsed"` | Gone. |
| 37 | Hub | none | Ellipse 22 x 22, stroke `#FFA4A7A8` 1 px, gradient `#FF3B3C3F` to `#FF242527` (0.35) to `#FF101113` | A small dark metal cap at the needle pivot, drawn under the readouts. |
| 38 | Main rev ticks | none | for each of the 31 `RPMGaugeNumbers[0..30]`: 6 dots of 2.6 px at 1.0735x to 1.1176x the number's position, grid rotated -20 | 186 dots: a dotted tick outside each rev number, white, red in the redline. |
| 39 | Minor notches | none | for each gap 1 to 30: 16 dots of 2 px (4 notches x 4 radii), shown only if the number is visible (`IsVisible`), red if `IsRedline` | 480 dots: four small notches between every pair of numbers, so the dial looks finely graduated on any car. |
| 40 | Rev numbers | 31 number pictures at the game's positions | 31 text blocks `"0"` to `"30"` at `RPMGaugeNumbers[i].XPos / YPos`, grid turned -20, each counter-rotated +20, `Margin -3,-2,-3,-2` | The numbers follow the dial round but stay upright. |
| 41 | Rev number colours | game colours (white, pink redline) | 0-4 `#E6FFFFFF`, 5 `#FFFFC2C2`, 6 `#FFFF8A8A`, 7 `#FFFF5555`, 8-30 `#FFFF2A2A` | White up to 4, then a fade through pink to full red from 8. |
| 42 | Assist icons | 4 decorators by angle | kept, `Margin 0,0,0,132` | ABS / TCR / LC / STM sit near the top of the dial (only when on, rows 3-6). |
| 43 | Stock gear pictures | `Gear` / `GearRedline` textures, 100 x 100 | kept, collapsed | Gone. |
| 44 | Gear readout | picture texture | DG5_QuartzMS cap 40, white, `VCCC_Converter_GearText` | A big digital gear number in the middle of the dial. |
| 45 | Gear position per gear | fixed | `DataTrigger`s per gear: default X 26.15 Y 43.2271, gear 1 X 18.4261, gear 10 X 18.4304 | Each gear glyph is centred by hand, so "1" and "10" do not jump sideways. |
| 46 | Gear shift flash | none | a red `#FFFF2A2A` copy of the gear on `VCCC_Style_SpeedoGearFlash` | The gear flashes red at the shift point. |
| 47 | Ring shift flash | none | full ring `#FFFF2A2A` on `VCCC_Style_SpeedoRingFlash` | The whole rim flashes red at the shift point (0.3 s in, 0.3 s out). |
| 48 | Gear flash ring | none | ring 60 x 60, r30, 3 thick, `#FFFF2A2A`, collapsed | Nothing (an earlier idea, switched off). |
| 49 | `RPM x 1000` label | none | Horizon_A cap 8, tracking 0.06, `#FFD0D1D2`, "x" with margin 2 and lifted 1.2, at X 74.5 Y 57.45 | A small grey label to the right of the gear. |
| 50 | Stock speed unit picture | `SpeedUnits` texture | kept, collapsed | Replaced by row 25. |

### 1e. Root

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 51 | Speedo shake | root `RenderTransform`: `RotateTransform Angle="{... Vibration.OffsetAngle}"` + `TranslateTransform X/Y="{... Vibration.OffsetX/Y}"` | removed | The speedo no longer shakes on bumps and landings. It stays rock steady. |

---

## 2. Telemetry page

- Game file: `media/UI.zip -> Scenes/Anthem/A_Telemetry.xaml`
- Override: `mediapc/UI/Scenes/Anthem/A_Telemetry.xaml`
- What it is: the telemetry overlay you open from the pause menu or a key. Its first page, "General", is what I rebuilt. The other pages keep their stock look.

### 2a. New resources

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `VCCC_Effect_TeleEdge` | none | drop shadow, depth 0, blur 3, black | Black edge on all panel text. |
| 2 | `VML_Effect_TeleGlow` | none | drop shadow, blur 9, `#FFA970FF` | Purple glow for the watermark. |
| 3 | `VCCC_Converter_TeleWheel` | none | `LinearTransformConverter` scale 364 | Turns `SteeringAngle` into wheel rotation degrees. |
| 4 | `VCCC_Preset_TeleGlass` | none | flat panel, `#F2050508` both stops, radius 0 | The panel's dark glass. |
| 5 | `TeleSquare`, `TeleRule` | none | square preset; rule gradient `#80FFFFFF` to `#00FFFFFF` | Divider lines that fade out to the right. |
| 6 | Wheel presets: `TeleRim`, `TeleStitch`, `TeleSpoke`, `TeleHole`, `TeleHub`, `TeleHubRing` | none | rim stroke r56, 11 thick, `#FF3A3C41` to `#FF0B0C0E`; stitch r46.6, 0.7 thick; spoke r1.5, `#FFE6E9ED` to `#FF878D94`; hole r1.7; hub r19, `#FF26282C` to `#FF0B0C0E`; hub ring r19, 1.5 thick | The parts of the drawn steering wheel. |
| 7 | Gate presets: `TeleGateDot`, `TeleGateRing` | none | dot r6.5; ring r7.5, 1.6 thick | The gear gate dots and knob ring. |
| 8 | `VCCC_Gear_Pulse` | none | scale 1 to 2.4 and opacity 0.9 to 0 over 0.45 s, `FillBehavior Stop` | A ring that pops out from the knob on each shift. |
| 9 | `VCCC_Style_TeleGateKnob` | none | opacity 0; per gear opacity 1 and a margin: R `78.5,36.5`, 1 `0.5,0.5`, 2 `0.5,36.5`, 3 `26.5,0.5`, 4 `26.5,36.5`, 5 `52.5,0.5`, 6 `52.5,36.5`, 7 `78.5,0.5`; pulse on entering each gear | The knob jumps to the slot of your current gear. |

### 2b. Page chrome

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 10 | Progress bar fill (`PART_Indicator`) | `#ff0088` | `#6B7178` | Bars on the other telemetry pages are steel grey instead of pink. |
| 11 | General state: page menu | opacity 1 | opacity 0 | The page selector pill is hidden on the General page. |
| 12 | General state: bottom bar | opacity 1 | opacity 0 | Button hints hidden on the General page. |
| 13 | Hidden-to-General transition: menu | 1 at 0.2 s | 0 at 0.2 s | Same when the page opens. |
| 14 | Hidden-to-General transition: bottom bar | 1 at 0.2 s | 0 at 0.2 s | Same. |
| 15 | Header pill | `Color="A_Color_White"` | `#66000000`, `GlassRoundtangle` radius 25, blur Medium, opacity bound to the menu's opacity | On the other pages the pill is dark blurred glass; on General it disappears with the menu. |

### 2c. The General panel

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 16 | `GeneralPanel` height | `Height="614"` | removed | The panel sizes to my content. |
| 17 | Stock General content | power / torque / boost columns, RPM + handbrake, gear + clutch, `SteeringRange.png` 224 x 146 with a pink `SteeringIndicator.png` (scale 91), throttle / brake, speed, dividers | replaced | Everything below. |
| 18 | UI-scale holder | none | Grid `Margin -72,-215,-82,-132` with a `ScaleTransform` 1 / 1, inner `Margin 72,215,82,132` | A hook my installer uses to keep the panel the same size at any in-game UI scale. |
| 19 | Position | centred in the page | Left / Bottom, `Margin -81.84,0,0,-104.78` + `TranslateTransform X -984.5 Y 296.6` | Pushed past the page's 16:9 box into the bottom-left of the screen, over the minimap's spot. The installer rewrites X per screen shape. |
| 20 | Panel size | none | Grid 257.5 x 343.4, `LayoutTransform` scale 2.0985 | Exactly the minimap's footprint on screen. |
| 21 | Value templates | none | `VCCC_Template_TeleValueAmber` (FastTextBlock, size 15, Horizon_C, right-aligned, `#FFFFFFFF`, edge) and `VCCC_Template_TeleValue` (same, `#FFD8DCE1`) | White and light silver value text. |
| 22 | Glass backing | none | `TeleGlass` with a right-edge mask (solid to 0.78, `#A6` at 1) | A near-black panel that softens at its right edge. |
| 23 | Corner brackets | none | four white 10.72 x 1.19 bars, collapsed | Nothing (switched off). |
| 24 | Title | none | right-aligned: `VIBELINK` white + `LIVE STATS` `#FFA970FF` (Horizon_C cap 5.689, tracking -0.02) | A small header in the top-right of the panel. |
| 25 | Live dot | none | 3 x 3 `#FFA970FF` dot, opacity 1 to 0.15 at 0.7 s to 1 at 1.4 s, forever | A purple "recording" dot that blinks beside the title. |
| 26 | Title flicker | none | 8 s loop: 0.25 at 7.55 s, 1 at 7.65, 0.4 at 7.75, 0.85 at 7.9, 1 at 8 | The header glitches briefly once every 8 seconds, like an old screen. |
| 27 | Steering wheel | stock range picture + pink indicator | 112 x 112 drawn wheel, keeps `x:Name="Grid_SteeringIndicatorContainer"`, rotates by `SteeringAngle` x 364 | A real-looking wheel that turns with your steering. |
| 28 | Wheel parts | none | two spokes (91 x 8.4 and 10.08 x 45.5), 9 holes 3.4 `#FF0B0C0E`, rim 112, stitch ring 93.2 `#59FFFFFF`, top marker 6 x 11 `#FF6B7178`, hub 38 + ring `#99C9CED4` | Rim with stitching, drilled spokes, a straight-ahead marker. |
| 29 | Hub badge | none | block-letter wordmark built from 16 rectangles `#FFF2F4F6`, scale 0.0592 | A tiny badge in the hub. |
| 30 | Gear gate | none | 94 x 56, scale 1.3: rails `#59FFFFFF` (78 x 1.4 plus four 1.4 x 36), 8 dots 13 px `#FF141517` labelled R, 1-7 (Horizon_C cap 4.622, `#CCFFFFFF`) | An H-pattern shifter gate beside the wheel. |
| 31 | Gate knob | none | two `TeleGateRing`s (`#FFFFFFFF`, and `#40FFFFFF` with margin 2) on `VCCC_Style_TeleGateKnob` | The knob sits in your current gear and pops on each shift (rows 8-9). |
| 32 | Watermark | none | `VIBECHECK`, Horizon_A cap 30, tracking 0.02, `#FFA970FF`, skew X -14, rotated -90, glow at 0.3 | A tall slanted purple wordmark down the side of the panel. |
| 33 | Watermark pulse | none | 0.6 to 0.3 over 0.6 s on every gear value (R, N, 1-10) | It brightens on every shift. |
| 34 | Watermark echoes | none | three copies `#FFC9A6FF`, hidden; on every gear change they slide 9 / 18 / 27 units and fade from 0.45 / 0.30 / 0.18 over 0.55 s, starting 0 / 0.07 / 0.14 s | A three-step afterimage streaks off the wordmark when you shift. |
| 35 | `TUNING` tag | none | Horizon_A cap 11, tracking 0.3, white at 0.7, same slant, at X 62 Y 25 | A small slanted tag beside the watermark. |
| 36 | Data rows, pedals | stock throttle / brake / clutch / handbrake blocks | rows 19 high, labels Horizon_C cap 6.4 `#B3FFFFFF`: THROTTLE (`AccelMeter`), BRAKE FORCE (`BrakeMeter`), CLUTCH (`ClutchMeter`), E-BRAKE (`HandBrakeMeter`), values white | Four pedal rows. |
| 37 | Data rows, speed | stock speed block | SPEED (`Speed` + `SpeedUnit`, unit margin 5) and RPM (`RPM`), white | Two rows after a divider. |
| 38 | Data rows, engine | stock power / torque / boost columns | POWER (`EnginePower`), TORQUE (`EngineTorque`), BOOST (`Boost`) in `#D8DCE1` | Three rows after a second divider. |
| 39 | Dividers | stock dividers | `TeleRule` 1 px, margins `0,0,0,4` then `0,6,0,6` | Thin rules that fade to the right. |

### 2d. End of file

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 40 | Two comments appended after the root | none | two XML comments | Nothing. Build notes only. |

---

## 3. Skill feed

- Game file: `media/UI.zip -> Controls/HUDSkillControl.xaml`
- Override: `mediapc/UI/Controls/HUDSkillControl.xaml`
- What it is: the drift / skill chain HUD. It shows each skill as it lands, the running chain score and multiplier, and the final score when the chain banks.

### 3a. Layout

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Control root | `Margin 0,80,0,0`, centred | `Margin 0,6,0,0`, left-aligned | The feed starts at the top of its slot and hangs from the left edge. |
| 2 | Main column | `StackPanel` centred | `HorizontalAlignment Left`, `VerticalAlignment Top`, `Width 440`, `Margin 0,6,-205,0` | One 440-unit column with a single left edge. |
| 3 | Order | chain score on top, skill rows under it | skill rows first, chain score + multiplier under them (`TopBounds` moved after the rows) | The newest skill sits on top, your running total under it. |
| 4 | Skill row window (`BottomBounds`) | height 64, `Margin 0,-8,0,0` | height 48, margin 0 | A tighter row stack. |
| 5 | Row slide distance | `A_Double_SkillsPanel_Negative/PositiveYOffset` -64 / 64 | -48 / 48 | Matches the tighter window. |
| 6 | Skill row content alignment | `A_Style_StackPanel_Skill` centred, `Margin 8,3` | left, `Margin 0,3` | Rows start at the column edge. |
| 7 | Layout comment | none | one comment before `OuterPanel` | Nothing (note). |

### 3b. Skill rows

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 8 | Row backing (A and B) | none | `SkillComboBacking` preset, `#C0000000`, height 30, `Margin 0,0,-60,0`, mask solid to 0.78 then clear | A dark row bar behind each skill that fades out on the right. |
| 9 | Row fit (A and B) | none | `Viewbox MaxWidth 440`, `StretchDirection DownOnly`, left | A long skill name plus score shrinks to fit instead of running off. |
| 10 | Skill icons (A and B) | `SkillIconA` / `SkillIconB` visible | `Collapsed` | The coloured skill icons are gone. |
| 11 | Chevron (A and B) | none | path `M0,0 L5,0 L12,8 L5,16 L0,16 L7,8 Z`, `#FFE9EBEE`, `Margin 4,0,0,0` | A small white chevron leads each row. |
| 12 | Skill name colour | per skill style (`UISkillStyleToTextColor`) | `#FFFFFFFF` | All skill names white. |
| 13 | Skill name case | as written | `A_StringToUpper` converter | All caps. |
| 14 | Skill text size and font (`A_Style_FZTextBlock_SkillBase`) | cap height 20 | cap height 18, Horizon_C | Slightly smaller, condensed. |
| 15 | Skill score colour | per skill style | `#FFFFFFFF` | White row scores. |
| 16 | Skill score font (A and B) | style font | `FontFamily="Moire"` | Row scores in the game's Moire digital face. |
| 17 | Skill panel backing colour | per skill style | `A_Color_Transparent` | The stock coloured lozenge is gone (my row bar from row 8 replaces it). |
| 18 | Score panel backing colour | per skill style | `A_Color_Transparent` | Same for the score side. |
| 19 | Backing heights and margins | height 37, margins `12,0,0,0` / `0,0,12,0` | height 30, margins 0 | Fits the 30-unit rows. |
| 20 | Link-skill badge (`A_Style_FZMaterial_LinkIcon`) | shown per skill style | `Collapsed` | No link badge on rows. |
| 21 | Row glow (`SkillPanelGlow`) | centred, tint colour | origin `0,0.5`, 110 x 24, left, `#FFE0E0E0` | A soft white flash from the left end of a new row. |
| 22 | Resting state while a skill is new (`SkillNewA/B`, 2 hunks) | the row not in use is parked 64 units away | parked at 0 and set to opacity 0 | The spare row is invisible instead of hiding off to the side. |
| 23 | Resting state while a skill expires (`SkillExpiringA/B`, 2 hunks) | same | same | Same while the last skill fades. |
| 24 | First skill of a chain (`Transition_HiddenToSkillNewA/B`, 6 hunks) | the row slides in from 64 units with an 8-unit overshoot over 0.3 s | both keyframes 0 | The first row appears in place. |
| 25 | Next skill (`Transition_AnyToSkillNewA/B`, 4 hunks) | new row slides in while the old one slides 64 units away | offsets 0; old row fades 1 to 0 and new row 0 to 1 over 0.15 s | One row crossfades into the next instead of sliding. |

### 3c. Chain score and multiplier

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 26 | Chain block shake | `RotateTransform Angle={NoiseOffsetAngle}` + `TranslateTransform X/Y={NoiseOffsetX/Y}` | removed (empty transforms) | The chain score no longer jitters. Scale pulses stay. |
| 27 | Chain block slant | `A_SkewTransform_HUD_Italics` | removed | Upright text. |
| 28 | Chain layout | horizontal, centred: score then multiplier, `Margin 0,12,0,12` | vertical, left: multiplier on top, score under it, `Margin 5,2,0,0`, inside a `Viewbox MaxWidth 440` | A compact stack under the rows. |
| 29 | Multiplier spacing | `Margin 14,0,0,0` before the "X" | `0,0,1,0`; multiplier grid `Margin 0,0,0,6` | Tight "X12" with a small gap below. |
| 30 | Multiplier colour | `A_Color_HUD_Text` | style `#FFA3AAB3`; the element itself sets `#FFE0E0E0` + edge, which wins | Light silver multiplier. |
| 31 | Multiplier size | style cap height default; 39 in skill songs | cap 22; 36 in skill songs | Smaller. |
| 32 | Multiplier font | style font | `Moire` | Digital face. |
| 33 | "X" style (`A_Style_FZTextBlock_X`) | `A_Color_HUD_Text`, cap 25, 29 in skill songs | `#FFA3AAB3`, cap 22, 27 in songs; element sets `#FFE0E0E0` + edge | Smaller silver "X". |
| 34 | Chain score style (`A_Style_FZTextBlock_Chain_Score`) | inherits score size and colour; 39 in skill songs | cap 26, `#FFFFFFFF`; 36 in songs | White running total. |
| 35 | Chain score font | style font | `Moire` + edge | Digital face with a black edge. |
| 36 | Multiplier glow | centred, `Margin -40,0,-40,0`, tint colour | left, origin `0,0.5`, `Margin 0,0,-80,0`, `#FFE0E0E0` | The multiplier flash grows from its left edge, white. |
| 37 | Chain multiplier backing margin | `14,-6,-9,-6` | `-6,-6,-6,-6` | Even padding round the skill-song backing. |
| 38 | Chain slide-ins (same hunks as row 24) | `ChainScorePanel` / `ChainMultiplier` slide in from 64 with an 8-unit overshoot | 0 | The total and multiplier appear in place, matching the rows. |

### 3d. Banked (final) score

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 39 | Score style size (`A_Style_FZTextBlock_Score`) | cap 34 | cap 32 | Base style slightly smaller. |
| 40 | Final score block | `Margin 0,44,0,0`, centred, origin `0.5,0.5` | `Margin 0,38,0,0`, left / top, origin `0,0.5` | The banked score lands at the left edge of the column. |
| 41 | "New PB" line | cap 19, `Margin 0,24,0,8`, centred | cap 21, `Margin 0,0,0,4`, left | A bigger personal-best line right above the score. |
| 42 | Final score text | cap 34, italic skew, style colour | cap 23, `Moire`, `#FFFFFFFF`, `VML_Effect_ScoreViolet` (blur 18, `#FFA970FF`), no skew | A white digital score with a soft purple glow. |
| 43 | Teal overlay | none | a second copy `#FF8EF0DF` with `VML_Effect_ScoreTeal` (blur 14, `#FF26E0C4`), masked clear at 0.15 to solid at 0.9 across | The score shades from white on the left to teal on the right. |
| 44 | Glint | none | additive bar 7 x 40, `#CCFFFFFF`, rotated 22, soft top and bottom ends, clipped to the digits | A light streak across the digits. |
| 45 | Glint motion (`VCCC_Style_ScoreGlint`) | none | X -80 to 80 in 0.32 s, opacity up to 0.85 at 0.16 s, loop 1.6 s | The streak sweeps the score every 1.6 seconds. |
| 46 | Twinkles | none | six 14 x 14 four-point stars (two bars 14 x 1.6 + a 3 x 3 centre), at offsets around the score, teal / purple / white / silver | Little star glints around the banked score. |
| 47 | Twinkle timing (`ScoreTwinkle0`..`5`) | none | each pops scale 0 to 1 in 0.15 s and fades by 0.42 s, starts staggered 0 / 0.22 / 0.44 / 0.66 / 0.88 / 1.10 s, 1.4 s loop | The stars fire one after another round the score. |
| 48 | Sparks, row 1 (`ScoreSpark0`..`9`) | none | ten 3-4 px additive dots, white / silver, 16 units apart; each rises 30 / 38 / 46 units over 0.74 s and fades; staggered starts; 2.0 s loop | Sparks rising off the score. |
| 49 | Sparks, row 2 (`VML_SparkB0`..`9`) | none | ten 5-6 px dots, 10 units higher; same rise, 2.3 s loop | A second, larger layer. |
| 50 | Sparks, row 3 (`VML_SparkC0`..`9`) | none | ten 4-5 px dots, 20 units higher; 2.7 s loop | A third layer. The three loop lengths never line up, so the sparks never repeat the same pattern. |
| 51 | Cheer line | none | flat banner 380 wide under the score, Horizon_C cap 17.5, tracking 0.06, `#FFD8DCE1` + edge | A shout-out under your banked score. |
| 52 | Cheer text (`VML_Style_CheerText`) | none | 70 lines, one every 2.2 s, 154 s loop: English, German, French, Spanish and Japanese ("YEAH!", "MATHEMATICAL!", "BELIEVE IT!", "RUN IT BACK!" ...) | It always cycles behind the hidden panel, so whatever line is up when you bank reads as random. |
| 53 | Cheer echoes (`CheerEchoA` / `B`) | none | two copies (`#FFA3AAB3`, `#FF6B7178`) that start at 0.6 / 0.4 and slide 12 units left as they fade, 0.35 s apart, 0.7 s loop | A grey afterimage trails off the cheer. |
| 54 | Final score glow | centred, tint colour, origin `0.5,0.5` | top / left, `Margin 0,28,0,0`, origin `0,0.5`, `#FFE0E0E0` | The bank flash is white and comes from the left. |
| 55 | Bank flash size | `A_Double_BankFlash_Scale` 8 | 2.75 | A much smaller burst. |
| 56 | Bank pop | score scales in from 3.5 (4 keyframes) | from 1.8 | A gentler pop when the score banks. |
| 57 | Unused resources | none | `VCCC_Effect_ScorePink` (blur 24), `VCCC_Effect_ScoreEdge` (blur 3, used), `VML_Effect_SkillViolet` (blur 10, `#FF8A4DFF`), `VML_Effect_SkillCyan` (blur 8, `#FF1FA8C0`), `VCCC_Style_ScoreLine0`..`5` | Only the edge effect is used. The others are left from earlier colour passes. |

---

## 4. Skill song bar

- Game file: `media/UI.zip -> Controls/HUDSkillSongControl.xaml`
- Override: `mediapc/UI/Controls/HUDSkillSongControl.xaml`
- What it is: the progress bar shown during a skill song.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Position | `Margin 0,-6,0,0` | `Margin 0,0,0,0` | Sits flush at the top of its slot. |
| 2 | Alignment | `HorizontalAlignment Center` | `Left` | Lines up with the left-hand skill column. |
| 3 | Fill colour | `#FFFFF200` (yellow) | `#FFC9A6FF` (soft purple) | A purple progress fill. |

## 5. Skill token

- Game file: `media/UI.zip -> Controls/HUDSkillTokenControl.xaml`
- Override: `mediapc/UI/Controls/HUDSkillTokenControl.xaml`
- What it is: the spinning multiplier token above the score.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Position | `Margin 0,37,0,0` | `Margin 0,43,0,0` | 6 units lower. |
| 2 | Alignment | `Center` | `Left` | Lines up with the left-hand column. |

---

## 6. Name tags over other cars

- Game file: `media/UI.zip -> Scenes/Anthem/AR_OpponentLabel.xaml`
- Override: `mediapc/UI/Scenes/Anthem/AR_OpponentLabel.xaml`
- What it is: the floating gamertag label over other players' cars.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Label size | `ScaleTransform` 1.3 | 0.64 | Less than half the stock size. |
| 2 | Opacity | 1 | 0.7 on the label body | See-through tags. |
| 3 | Offset | none | `TranslateTransform Y="150"` on the label body | The label sits 150 units lower, closer to the car. |
| 4 | Left boxes (prestige / wristband icons) | always | `Collapsed` when `CarLabelSessionMode` is `Freeroam` | No side icons in free roam. |
| 5 | Right box | always | `Collapsed` in free roam | Same. |
| 6 | Trim strip | shown unless interacting | `Collapsed` | Gone. |
| 7 | Interaction highlight stroke | shown while interacting | `Collapsed` | Gone. |
| 8 | Far-away pointer (`Arrow.png`, 164 x 164) | game colour | style: `#FF26E0C4` when `IsInConvoy` or `IsFriend` | Friends and convoy members get a teal pointer. |
| 9 | Name backing bar (`LightweightBackground`) | visible | `Visibility="Collapsed"` | No bar behind the name. |
| 10 | Name | drop-shadow copy (`Margin 7,7`, `A_Color_DropShadow`) + name in the style colour | shadow copy removed; name `#FFFFFFFF`, tracking 0.12, inside a `Viewbox` `MaxWidth 520`, `DownOnly`, opacity 1 for everyone | A clean white name in the same lettering as the map. Long gamertags shrink to fit instead of running wide. |
| 11 | Player badge (`PlayerAdornmentControl`) | always | wrapped in a `Decorator`, `Collapsed` in free roam | No badge in free roam; it comes back in events. |

## 7. The "action" prompt over other cars

- Game file: `media/UI.zip -> Scenes/Anthem/AR_RaceEncounterActivation.xaml`
- Override: `mediapc/UI/Scenes/Anthem/AR_RaceEncounterActivation.xaml`
- What it is: the button glyph and text ("challenge", difficulty) that floats over a car you can race.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Prompt grid | `<UniformGrid Rows="2">` | `<UniformGrid Rows="2" Opacity="0" IsHitTestVisible="False">` | The prompt is invisible. The button still starts the race; nothing is removed from the game's logic. |

---

## 8. What changed in 2.1

These rows come on top of the sections above (which describe 2.0).

### 8a. Speedometer, redrawn after a reference layout

| # | Change | 2.0 | 2.1 | What you see in game |
|---|---|---|---|---|
| 1 | Dial turn (5 dial frames) | rotated -20° | rotated +5° | The whole scale sits 25° further clockwise: 0 at the lower left, the empty gap centred at the bottom right. The 31 rev numbers counter-turn so they stay upright. |
| 2 | Major ticks | radius 146-152, dot 2.6 | radius 143-152, dot 2.0 | Longer, thinner dashes. |
| 3 | Minor ticks | 4 notches per gap | 1 half-step notch, radius 148-152, dot 1.5 | Cleaner scale. |
| 4 | RPM x 1000 label (10 transforms) | `X="74.5" Y="57.45"` | `X="0" Y="21.4"` | Centred under the hub (same lettering, cap 8). |
| 5 | Gear, speed digits + glow, MPH, KM/H | as 2.0 | moved -28.6 / +10.4 units | The readout block follows the turned dial. Text boxes checked against each other: no overlaps. |

### 8b. Name tags: no camera icon

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `PhotoIcon` in `AR_OpponentLabel.xaml` | style shows it when `IsPhotoNeeded` | `Visibility="Collapsed"` | No camera icon over cars you have not photographed yet. |

### 8c. A_Hud.xaml: XP pop-up and event score beside the skill feed

| # | Change | 2.0 | 2.1 | What you see in game |
|---|---|---|---|---|
| 1 | `VCCC_EventScore` (drift zone / online event score) | `Margin="19.5,350,0,0"` (under the skill feed) | `Margin="291,60,0,0"` | Right of the skill feed, level with its top (feed right edge 279, gap 12). |
| 2 | `HUDCurrencyAwardControl` (XP pop-up) | Right / Top, `Margin="0,400,30,0"`, origin 1,0 | Left / Top, `Margin="291,192,0,0"`, origin 0,0, scale 0.75 kept | Under the event score, beside the skill feed, instead of floating mid-right. |

---

## Totals

Line counts are physical lines. A changed line counts once in "added" and once in "removed". Several of my lines in the speedo are long single-line blocks (the 31 rev numbers, 186 ticks and 480 notches are written out in full), so the speedo's line count understates how much is in it.

| File | Stock lines | Modded lines | Added | Removed | Changed (paired) | Diff hunks | Rows above |
|---|---|---|---|---|---|---|---|
| `Controls/HUDSpeedometerControl.xaml` | 2,625 | 2,681 | 296 | 240 | 234 | 7 | 51 |
| `Scenes/Anthem/A_Telemetry.xaml` | 2,420 | 2,510 | 188 | 98 | 98 | 9 | 40 |
| `Controls/HUDSkillControl.xaml` | 1,325 | 2,451 | 1,286 | 160 | 80 | 51 | 57 |
| `Controls/HUDSkillSongControl.xaml` | 201 | 201 | 3 | 3 | 3 | 2 | 3 |
| `Controls/HUDSkillTokenControl.xaml` | 653 | 653 | 2 | 2 | 2 | 1 | 2 |
| `Scenes/Anthem/AR_OpponentLabel.xaml` | 587 | 634 | 69 | 22 | 22 | 10 | 11 |
| `Scenes/Anthem/AR_RaceEncounterActivation.xaml` | 144 | 144 | 1 | 1 | 1 | 1 | 1 |
| **Total** | **7,955** | **9,274** | **1,845** | **526** | **440** | **81** | **165** |

Every diff hunk in these seven files is covered by a row above. Where one row covers several hunks (the A and B skill rows, the 14 slide keyframe hunks in rows 22 to 25, the four bank-pop keyframes in row 56), it says so.
