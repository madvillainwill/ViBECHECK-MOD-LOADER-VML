# Menus and boot

_These notes cover the older menus. For the latest build see [the menu and startup options](../README.md)._

This page covers the menu and start-up side of VHO, from when it was still called VML Lite: the **DARK GRADIENT MENUS** theme, the launch splash, the quiet boot, the silent start menu, the weather fix, the menu video, the loading videos and the loading logo.

Every XAML file here was compared line by line against the game's own copy inside `media/UI.zip` (line endings normalised first, so nothing hides in whitespace). Each table row is one real change. Colours are written the way the game writes them: `#AARRGGBB`, so `#D9000000` is black at 85%.

How the override works: the game checks `mediapc/` before it opens its own archives. A loose file at `mediapc/UI/<path>` replaces the entry `<path>` inside `media/UI.zip`, and only that entry. Everything I did not touch still comes from the game. Nothing in this pack edits the game's archives.

My palette, so the tables read faster:

| Name | Value | Used for |
|---|---|---|
| Near-black | `#FF1A1D21` | tabs, buttons, list rows |
| Deep steel | `#FF2B2F34` | tiles, dark accents |
| Steel | `#FF4E545C` | selected tiles, highlight panels |
| Steel (upgrades) | `#FF5C626A` | upgrade grid tiles |
| Mid silver | `#FFA3AAB3` | edges, sub headings, tab names |
| Silver | `#FFD8DCE1` | accent text and icons |
| Teal | `#FF26E0C4` | bottom of the menu gradient, friendly radar cars |
| Violet | `#FFA970FF` | focus outline, top of the menu gradient |

---

## Part 1: DARK GRADIENT MENUS

Fifteen files. The game's menus are white tiles with black text and a yellow-green accent. I flipped them: dark glass and black panels, white and silver text, one violet focus outline, and a violet-to-teal gradient down every list. The car select screen got the biggest rebuild.

### 1. Global_Colors.xaml

`media/UI.zip → Resources/Anthem/Global_Colors.xaml`
Override: `mediapc/UI/Resources/Anthem/Global_Colors.xaml`

The game's master colour table. Most screens pull their accents from here, so one swap here changes dozens of screens.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Marker comment added at the top | - | `<!-- Black Ice: menu panels darkened -->` | Nothing. Lets me spot my copy at a glance. |
| 2 | `H_Color_Primary_Purple` | `#FF341735` | `#FF2B2F34` | Purple accents go deep steel. |
| 3 | `H_Color_Primary_Pink` | `#FFff0088` | `#FFD8DCE1` | Hot pink accents go silver. |
| 4 | `H_Color_Primary_Yellow` | `#FFfff200` | `#FFD8DCE1` | Yellow accents go silver. |
| 5 | `H_Color_Primary_Blue` | `#FF03317a` | `#FF2B2F34` | Navy accents go deep steel. |
| 6 | `H_Color_Primary_LightBlue` | `#FF38e9fc` | `#FFD8DCE1` | Cyan accents go silver. |
| 7 | `H_Color_Primary_Green` | `#FFcaff02` | `#FFD8DCE1` | The game's signature yellow-green goes silver everywhere it is used directly. |
| 8 | `H_Color_TabBar_Button` | `{StaticResource H_Color_Primary_White}` | `#FF1A1D21` | Tab bars across the menus go near-black instead of white. |
| 9 | `H_Color_Secondary_Positive` | `#CAFF02` | `#D8DCE1` | "Positive" numbers (gains, upgrades) read silver, not lime. |
| 10 | `A_Color_Astra_Black` | `#FF1C1C1C` | `#FF000000` | Pure black. |
| 11 | `A_Color_OptionsItem_EnabledNotFocused` | `{StaticResource H_Color_Primary_Black}` | `{StaticResource H_Color_Primary_White}` | Settings text that is not focused is white, so it reads on the dark rows. (The two lines also lost a trailing space.) |
| 12 | `A_Color_ScreenTitle_IconBackground` | `#FF00B592` | `#FF4E545C` | Screen title icon box goes steel, not teal-green. |
| 13 | `A_Color_Infographics_Background` | `#FF00B592` | `#FF4E545C` | Infographic panels steel. |
| 14 | `A_Color_InactiveTitle_Background` | `#D0212121` | `#DC000000` | Inactive title bars a touch darker, true black. |
| 15 | `A_Color_Tile_Background` | `#FFFFFFFF` | `#FF2B2F34` | The big one: menu tiles are deep steel instead of white. |
| 16 | `A_Color_Tile_FloatingIcon_Background` | `#FF00B592` | `#FF4E545C` | Floating tile icons sit on steel. |
| 17 | `A_Color_Tile_Text_Alternate` | `#FF00B592` | `#FFD8DCE1` | Alternate tile text silver. |
| 18 | `A_Color_Tile_Text_Alternate_Eliminator` | `#FFFF40A9` | `#FFD8DCE1` | Eliminator tile text silver, not pink. |
| 19 | `A_Color_Header_Text` | `{StaticResource H_Color_Primary_Black}` | `{StaticResource H_Color_Primary_White}` | Headers in white. |
| 20 | `A_Color_GlossyBlack` | `#FF212121` | `#FF000000` | Glossy panels true black. |
| 21 | `A_Color_Fans_Text` | `#FF1FCAFF` | `#FFD8DCE1` | Fan counts silver. |
| 22 | `A_Color_Tile_Selected` | `#FFFF3302` | `#FF4E545C` | Selected tile goes steel, not orange-red. |
| 23 | `A_Color_SmallTile_Icon` | `#FFFF3302` | `#FFD8DCE1` | Small tile icons silver. |
| 24 | `A_Color_TileSelected_Background` | `#FFff4800` | `#FF4E545C` | Selected tile background steel. |
| 25 | `A_Color_Spinner_ArrowUnselected` | `{StaticResource H_Color_Primary_Pink}` | `{StaticResource H_Color_Primary_White}` | Option arrows (`<` `>`) white instead of pink. Inline note added. |
| 26 | `A_Color_Spinner_ArrowSelected` | `{StaticResource H_Color_Primary_Pink}` | `{StaticResource H_Color_Primary_White}` | Same for the focused row. Inline note added. |
| 27 | `A_Color_Opaque_Highlight` | `#FF00B592` | `#FF4E545C` | Solid highlights steel. |
| 28 | `A_Color_Acrylic_Highlight` | `#FFff4800` | `#FF4E545C` | Glass highlights steel. |
| 29 | `A_Color_Acrylic_HighlightEdge` | `#FFFF5500` | `#FFA3AAB3` | Their edge mid silver. |
| 30 | `A_Color_Acrylic_Fans` | `#FF2781BA` | `#FFA3AAB3` | Fan panels mid silver. |
| 31 | `A_Color_ScreenTitle_Background` | `#FF00FFC6` | `#FFA3AAB3` | Screen title strip mid silver, not mint. |
| 32 | `A_Color_Tile_AlternateBackground` | `#FF00B592` | `#FF4E545C` | Alternate tiles steel. |
| 33 | `A_Color_Tile_LiveText` | `#FF00FFC6` | `#FFD8DCE1` | "Live" tile text silver. |
| 34 | `A_Color_HUD_AlternateText` | `#FFFFF539` | `#FFD8DCE1` | Alternate HUD text silver, not yellow. |
| 35 | `A_Color_HUD_RadioAlternateText` | `#FFFFF200` | `#FFD8DCE1` | Radio station text silver. |
| 36 | `A_Color_PostRace_ARUI_Title` | `#FF00E2FF` | `#FFD8DCE1` | Post-race titles silver. |
| 37 | `A_Color_Bucketlist_Text` | `#FF00E2FF` | `#FFD8DCE1` | Bucket list text silver. |
| 38 | `A_Color_Cutscene_Subtitle_Foreground` | `#FF00E2FF` | `#FFD8DCE1` | Cutscene subtitles silver. |
| 39 | `A_Color_DNF_Foreground` | `#FF00E2FF` | `#FFD8DCE1` | DNF text silver. |
| 40 | `A_Color_Acrylic_PostRace` | `#FF00FFC6` | `#FF4E545C` | Post-race glass steel. |
| 41 | `A_Color_Acrylic_PostRaceEdge` | `#FF00FFA1` | `#FFA3AAB3` | Its edge mid silver. |
| 42 | `A_Color_Acrylic_HeaderPanel` | `#FF00FFC6` | `#FF4E545C` | Header panels steel. |
| 43 | `A_Color_Acrylic_HeaderPanelEdge` | `#FF00FFA1` | `#FFA3AAB3` | Their edge mid silver. |
| 44 | `A_Color_AuctionHouse_CarInGarageBackground` | `#FF00B592` | `#FF4E545C` | Auction "in garage" tag steel. |
| 45 | `A_Color_LoadingSpinner_Default` | `#FFFFFFFF` | `#FFD8DCE1` | Spinners silver. |
| 46 | `A_Color_LoadingSpinner_Dark` | `#FF969696` | `#FFD8DCE1` | Dark spinners silver too, so they show on black. |
| 47 | `A_Color_Accessibility` | `#FF2662CB` | `#FFD8DCE1` | Accessibility accent silver. |

### 2. Global_KitParts.xaml

`media/UI.zip → Resources/Anthem/Global_KitParts.xaml`
Override: `mediapc/UI/Resources/Anthem/Global_KitParts.xaml`

The game's 5,000-line kit of shared text styles, tabs, tiles and badges.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `H_Style_Text_Heading_28px`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Big headings white. |
| 2 | `H_Style_Text_ListOption_16px`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | List option text white. |
| 3 | `H_Style_Text_ListOption_B_16px`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Bold list option text white. |
| 4 | `H_Style_Container_DescriptionTitle`, `Color` | `H_Color_Primary_Green` | `#D9000000` | Description title bars become 85% black instead of yellow-green. |
| 5 | `H_Style_Text_DescriptionTitle`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Their text white. |
| 6 | Class badge colour style (`CarClassColor` in `H_CarClassBadge_Default`): 7 new `DataTrigger`s, one per class letter, read from the game's own `CarClassConverter` | game's class colours | D `#FF3FD9C1`, C `#FF1FB5C9`, B `#FF2A8FD6`, A `#FF3E68E0`, S1 `#FF5B4AE6`, S2 `#FF7A3DE8`, R `#FF8E2BE0` | Class badges run light teal (D) through blue to rich purple (R), one even ramp. X and unknown classes keep the game's colour. 22 lines added, including a marker comment. |
| 7 | `H_Style_TabButton_NonInteractive`, tab text `Color` | `H_Color_Primary_Black` | `#FFC8CCD1` | Tab names light grey on the dark tab bar. |
| 8 | `H_TextColorSchemeToHeaderTextColor`, `Default` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Header text that follows the tile's colour scheme falls back to white. |
| 9 | `H_TextColorSchemeToDescriptionTextColor`, `Default` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Same for description text. |
| 10 | `H_Style_Tile_Background_NoTexture`, `Color` | `H_Color_Primary_White` | `#FF2B2F34` | Tiles without a picture are deep steel, not white. |

### 3. Global_Material.xaml

`media/UI.zip → Resources/Anthem/Global_Material.xaml`
Override: `mediapc/UI/Resources/Anthem/Global_Material.xaml`

Glass and panel materials. Rows 2 to 9 are the full-screen backdrop behind menus (`A_Style_FZMaterial_Glass_ScreenBackground`). The game tints it white or 25% black depending on the screen; I made it one 65% black everywhere.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `H_Style_Container_PopUp_Heading`, `Color` | `H_Color_Primary_Green` | `#D9000000` | Pop-up headings 85% black, not yellow-green. |
| 2 | Screen backdrop, base `Color` | `#FFFFFFFF` | `#A6000000` | Pause and menu backdrops are dark smoked glass. |
| 3 | Backdrop, in your house | `A_Color_Tint_ScreenBackground` (`#40000000`) | `#A6000000` | Same smoke at home. |
| 4 | Backdrop, page asks for glass | `A_Color_Tint_ScreenBackground` | `#A6000000` | Same. |
| 5 | Backdrop, page asks for the pause look | `#FFFFFFFF` | `#A6000000` | Same. |
| 6 | Backdrop, `GlassOnly` style | `A_Color_Tint_ScreenBackground` | `#A6000000` | Same. |
| 7 | Backdrop, `Blue` style | `#FFFFFFFF` | `#A6000000` | The game's blue pause style goes smoke too. |
| 8 | Backdrop, still picture on the title screen | `#FFFFFFFF` | `#A6000000` | The menu background picture is darkened instead of shown at full white. |
| 9 | Backdrop, still picture at home | `#FFFFFFFF` | `#A6000000` | Same, in the house. |

### 4. Global_Sizes.xaml

`media/UI.zip → Resources/Anthem/Global_Sizes.xaml`
Override: `mediapc/UI/Resources/Anthem/Global_Sizes.xaml`

Shared sizes. One block: the thickness of the focus outline.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `A_Thickness_StrokeHighlight_DefaultInner` | `4` | `1.35` | The chunky focus border becomes a thin line. |
| 2 | `A_Thickness_StrokeHighlight_DefaultOuter` | `4` | `1.35` | Same. |
| 3 | `A_Thickness_StrokeHighlight_TileInner` | `8` | `1.35` | Tiles lose their fat 8-unit inner border. |
| 4 | `A_Thickness_StrokeHighlight_TileOuter` | `4` | `1.35` | Same. |

### 5. Global_Theme_Default.xaml

`media/UI.zip → Resources/Anthem/Global_Theme_Default.xaml`
Override: `mediapc/UI/Resources/Anthem/Global_Theme_Default.xaml`

The default theme: focus colours, menu text, radar and convoy list colours.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Marker comment added | - | `<!-- Black Ice: menu panels darkened -->` | Nothing. |
| 2 | New colour `VCCC_Color_FocusSilver` | - | `#FFA3AAB3` | Nothing on its own: a spare silver key. Nothing in this pack points at it right now. |
| 3 | `H_Color_StrokeHighlight_DefaultOuter` | `H_Color_Primary_Green` | `#FFA970FF` | The focus outline is violet. It reads on dark glass and on the game's white picture tiles (liveries, parts, photos). |
| 4 | `H_Color_StrokeHighlight_ListInner` | `H_Color_Primary_Green` | `#FFA970FF` | Same for lists. Text menus go one step further (see Shared_TextMenus). |
| 5 | `A_Color_TextMenu_Text_Default` | `#000000` | `#FFFFFFFF` | Text menu rows have white text. |
| 6 | `A_Color_Tile_TintedPanel` | `#BF050505` | `#CF000000` | Tinted tile panels a little darker. |
| 7 | `A_Color_RadarCarCloseness_Close` | `#FFFFFF06` | `#B3FFFFFF` | Proximity radar "close" warning soft white, not yellow. |
| 8 | `A_Color_RadarCarCloseness_ReallyClose` | `#FFFF0606` | `#FFFFFFFF` | "Really close" solid white, not red. |
| 9 | `A_Color_RadarCarType_Opponent` | `#FFE82525` | `#FFAAAEB4` | Opponents grey on the radar. |
| 10 | `A_Color_RadarCarType_Friendly` | `#FF4D8DFF` | `#FF26E0C4` | Friends teal. |
| 11 | `A_Color_RadarCarType_Traffic` | `#FFB5B5B5` | `#FF5A6068` | Traffic dark steel, so it sits back. |
| 12 | `A_Color_MiniLeaderboard_Party_TitleBackground` | `#FF22B573` | `#3322B573` | Convoy list title bar down to 20%. |
| 13 | `A_Color_MiniLeaderboard_LocalPlayerItem` | `#66000000` | `#00000000` | Your own row loses its dark box. |
| 14 | `A_Color_MiniLeaderboard_DefaultGlass` | `#33000000` | `#00000000` | Other rows lose theirs too. |

### 6. Shared_CarSelect.xaml

`media/UI.zip → Resources/Anthem/Shared_CarSelect.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_CarSelect.xaml`

The car tile and its styles. This is where each car card in My Cars and the dealership got rebuilt.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `A_Style_TextBlock_CarSelect_Cost`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Prices in white. |
| 2 | `A_Color_CarSelect_SubHeading` | `#7f7f7f` | `#FFA3AAB3` | Sub headings mid silver. |
| 3 | `A_Style_TextBlock_CarSelect_Car`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Car names white. |
| 4 | `A_Style_FZMaterial_CarSelectCarouselItem_StatusIcon`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Status icons (camera, DLC, star) white. |
| 5 | `A_Style_FZTextBlock_CarSelectCarouseItem_StatusText`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Status text white. |
| 6 | `A_Style_FZMaterial_CarSelectCarouselItem_ItemTitleBackground`, `Color` | `H_Color_Primary_White` | `#FF000000` | The title strip under each car is black. |
| 7 | `A_Style_FZTextBlock_CarSelectCarousel_MainTitle_Dynamic`: new `CapHeight` setter | inherits `21` | `15.75` | Car names 25% smaller, so more of them fit. |
| 8 | `A_Style_FZTextBlock_CarSelectCarousel_Manufacturer`: new `CapHeight` setter | inherits `18` | `9` | Year and maker line half size. |
| 9 | Car tile root (`A_DataTemplate_CarSelectCarouselItem`): new backing | - | `FZMaterial Color="#FF2B2F34"`, corner radius 8 | Every card sits on a deep steel rounded card. |
| 10 | Photo box | `Height="172"`, no clip | `Height="170" ClipToBounds="True"` | The photo box is clipped, so the zoomed car (row 12) stays inside it. |
| 11 | New layer behind the car photo | - | `#D9000000` | The background behind the car is dark. The car itself is not dimmed. |
| 12 | Car photo | no colour, no transform | `Color="#FFFFFFFF"`, `ScaleTransform 1.18` from the centre | The car is shown at full brightness and 18% bigger, so it fills the card instead of its empty margins. |
| 13 | Title strip background `Opacity` | `0.5` | `1` | Title strip solid black, not see-through. |
| 14 | Title strip padding | `Margin="8"` | `Margin="8,3,8,1"` | Slimmer strip. |
| 15 | Car name | plain text | wrapped in `Viewbox StretchDirection="DownOnly"` | Long names shrink to fit the card instead of running off it. Short names stay full size. |
| 16 | Gap between name and maker | `Decorator Height="6"` | `Height="1"` | Tighter title block. |
| 17 | NEW badge `Color` | `H_Color_Primary_Yellow` | `#E6000000` | NEW badge black with white text, not yellow. |
| 18 | Status icon strip | white at 60% opacity | `#E6000000`, full opacity | The icon strip (price, NEW, icons) is a black bar. |
| 19 | Favourite star | no colour (white) | `Color="#FFFF2A3D"` | Favourites show a red star. |
| 20 | Class + PI badge | plain grid | `VerticalAlignment="Center"`, `LayoutTransform` scale `0.8` | Class badge 20% smaller and centred on the bar. |
| 21 | Rarity bar | full 30-unit row, rarity colour | 24 units tall inside a `Grid`; horizontal fade mask (solid to 45%, clear by 85%); colour = class colour via 7 `DataTrigger`s on `ClassID` (same ramp as KitParts row 6, rarity colour kept as fallback); 1 px black `H_Roundtangle_Outer_1px` edge on top | The coloured bar is shorter, takes the car's class colour, fades out to the right and has a thin black edge. |
| 22 | Rarity word ("COMMON", "LEGENDARY") | one text, rarity colour, cap 14 | five copies in a `Grid`: four black at 0.8-unit offsets (left, right, up, down) under one white, cap 11 | The rarity word is white with a crisp black edge, readable on any class colour. Built from copies on purpose: no `Effect` on car select text. |
| 23 | Two glass sheens over the carousel edge cards | visible | `Visibility="Collapsed"` | No frosted glass wash over the cards near the screen edges. |

### 7. Shared_GarageMenus.xaml

`media/UI.zip → Resources/Anthem/Shared_GarageMenus.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_GarageMenus.xaml`

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `H_Style_Container_UpgradeGrid_Tile`, `Color` | `H_Color_Primary_White` | `#FF5C626A` | Upgrade shop tiles are steel instead of white. |

### 8. Shared_GridMenus.xaml

`media/UI.zip → Resources/Anthem/Shared_GridMenus.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_GridMenus.xaml`

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `A_Style_FZMaterial_GridMenuEmptyItem`, `Color` | `A_Color_GlassPanel_Interactive` (`#26FFFFFF`) | `#B30A0A0C` | Grid pop-up cells are 70% near-black instead of faint white glass. |
| 2 | `A_Style_FZTextBlock_GridMenuItemText`, `Color` | `H_Color_Primary_Black` | `#FFE9EBEE` | Their text is off-white, readable on the dark cells. |

### 9. Shared_Leaderboard.xaml

`media/UI.zip → Resources/Anthem/Shared_Leaderboard.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_Leaderboard.xaml`

Leaderboards and player lists.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `A_Style_FZMaterial_FlatPanel_LeaderboardHeader`, `Color` | `H_Color_Primary_Green` | `#FF000000` | Leaderboard headers black, not yellow-green. |
| 2 | `A_Style_FZMaterial_LeaderboardRow`: new `Color` setter | style default | `#FF1A1D21` | Rows near-black. |
| 3 | Footer row (`A_ControlTemplate_FooterRow_Default`): `Color` on the pill | green pill | `#FF000000` | Footer black. |
| 4 | Player count header pill | green pill | `Color="#FF000000"` | Black. |
| 5 | `A_Style_FZTextBlock_PlayerListHeader`: new `Color` setter | inherited | `#FFFFFFFF` | Player list header white. |
| 6 | `A_Style_FZTextBlock_PlayerList_Base`: new `Color` setter | inherited | `#FFFFFFFF` | Player names white. |
| 7 | Leaderboard header row pill | green pill | `Color="#FF000000"` | Black. |

### 10. Shared_Map.xaml

`media/UI.zip → Resources/Anthem/Shared_Map.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_Map.xaml`

The card that pops up over another player's pin on the pause map (`A_Style_ContentControl_MapPin`). Each change also folds a 3-line tag into one line, which is why the file is 5 lines shorter.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Card panel `Color` | `H_Color_Primary_White` | `#E6000000` | The white box on a player's pin is now dark, like my HUD boxes. |
| 2 | Gamertag text: new `Color` | style default | `#FFFFFFFF` | Their name in white. |
| 3 | Description (car name) `Color` | `H_Color_Primary_Black` | `#FFFFFFFF` | Their car in white. |

### 11. Shared_OptionsScreens.xaml

`media/UI.zip → Resources/Anthem/Shared_OptionsScreens.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_OptionsScreens.xaml`

Settings screens.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Marker comment added | - | `<!-- Black Ice: menu panels darkened -->` | Nothing. |
| 2 | Section header background (`HeaderBackground`) | `H_Color_Primary_Green` | `#D9000000` | Settings section headers 85% black, not yellow-green. |
| 3 | Section header text (`HeaderText`) | `H_Color_Primary_Black` | `H_Color_Primary_White` | White header text. |
| 4 | Slider track, left button (`A_Style_RepeatButton_Left`) | `H_Color_Primary_Pink` | `H_Color_Primary_White` | Slider bars white, not pink. |
| 5 | Slider track, right button (`A_Style_RepeatButton_Right`) | `H_Color_Primary_Pink` | `H_Color_Primary_White` | Same. |
| 6 | `A_Style_SliderControlText`, `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Slider values white. |

### 12. Shared_TextMenus.xaml

`media/UI.zip → Resources/Anthem/Shared_TextMenus.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_TextMenus.xaml`

Every plain text list in the game is built on this file: pause lists, settings rows, the title screen's Continue / Options. This is where the gradient lives.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Row background in `A_ControlTemplate_TextMenu_WithDropShadow` | `H_Color_Primary_White` | `#D9000000` | Text menu rows (shadowed kind) are 85% black. |
| 2 | 35 new colours + 7 converters (`VML_Grad_<n>_<i>`, `VML_GradMap_<n>`) | - | one violet-to-teal table per list length 2 to 8 | A gradient table: for a list of N rows, step i runs from `#FFA970FF` (violet) to `#FF26E0C4` (teal). Example, 8 rows: `#FFA970FF`, `#FF9680F7`, `#FF8490EE`, `#FF71A0E6`, `#FF5EB0DD`, `#FF4BC0D5`, `#FF39D0CC`, `#FF26E0C4`. |
| 3 | New style `VML_Style_StrokeHighlight_TextMenuGradient` (based on the game's `H_Style_StrokeHighlight_Instant_TextMenu`) | - | `InnerColor` bound to the row's `ItemsControl.AlternationIndex` through the 8-row map; 6 `DataTrigger`s on the list's `Items.Count` (2 to 7) pick the matching map | The focus outline changes colour by row: violet on the first row, teal on the last, whatever the length. Lists longer than 8 run the gradient over the first 8 and stay teal after. One binding per row, so submenus open with no lag. |
| 4 | Row background in `A_ControlTemplate_TextMenu_Default` | `H_Color_Primary_White` | `#D9000000` | Plain text menu rows 85% black. |
| 5 | Focus outline style on that row | `H_Style_StrokeHighlight_Instant_TextMenu` | `VML_Style_StrokeHighlight_TextMenuGradient` | Turns the gradient on for every text menu. (The two lines of the tag were also joined into one.) |

Rows 2 and 3 are written on one line in the file, in front of `A_ControlTemplate_TextMenu_Default`, so the diff shows them as one changed line.

### 13. A_CarSelect.xaml

`media/UI.zip → Scenes/Anthem/A_CarSelect.xaml`
Override: `mediapc/UI/Scenes/Anthem/A_CarSelect.xaml`

The car select page itself: layout of the rows, the make tabs and the side panel. 347 lines in, 32 out. Most of the added lines are two templates I copied out of the game so I could change them for this one page only.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Price box (`A_Style_FZMaterial_CarSelect_CostBlock`) `Color` | `H_Color_Primary_Yellow` | `#E6000000` | Price box black with white text, not yellow. |
| 2 | Page frame `Margin` | `0,96,0,0` | `0,-72,0,0` | Whole layout 168 units higher, so the bigger rows fit and sit centred on screen. |
| 3 | Title + make tabs wrapped in a new `Grid` | plain `StackPanel` | `Margin="-40,0,40,0"` + `TranslateTransform X="-1019.6"` | Title and make tabs line up with the left edge of the screen, not the game's centred 16:9 box. The installer rewrites the X for your screen shape. |
| 4 | Make tab strip: own `ItemsPanel` | game default, item width `261` | `VirtualizingScrollPanel ItemWidth="190" Padding="190,0,0,0"` | Narrower make tabs, more makes visible at once. |
| 5 | Make tab style: local resources | inherited | `A_Margin_Tab_SelectedShadow` `0,-24`, `..._Container` `-24,0` | No visible change: carries the game's own shadow margins (same values) so the copied template below finds them. |
| 6 | Make tab template: a copy of the game's tab template (`H_Style_TabButton_Empty`), background changed | `H_Color_TabBar_Button` | `#FF000000` | Make tabs on solid black. Identical to the game's template otherwise (checked line by line). |
| 7 | Make tab content template: a copy of `H_Style_TabButton_NonInteractive`'s, text changed | `H_Color_Primary_Black`, cap `18` | `#FFA3AAB3`, cap `22` | Make names 22% bigger and mid silver, a step quieter than the white car names. The picked tab still turns white with the game's underline. |
| 8 | Car rows container `Margin` | `0,8,0,0` | `0,24,0,0` | Rows 16 units lower, so the picked card's pop (row 12) never covers the tabs. |
| 9 | Car list (`PART_List`) size | `ItemTemplate` from the game; item size from the style (`332` x `252`), height `759` | `ItemWidth="418" ItemHeight="318" Height="954"` as shipped; at install the loader re-sizes the cards so **4 rows** fit your screen and UI scale (246 tall each at 66%) | Four rows of cars instead of three. |
| 10 | Car list position | none | `TranslateTransform X="-690.3"` | Rows centred across the whole screen. The installer sets X per screen shape. |
| 11 | Car list item template | game's tile used directly | game's tile inside a `332 x 252` `Decorator` with `LayoutTransform` `1.26` | The stock card, scaled up 1.26 cleanly (layout and all), not redrawn. |
| 12 | Car list item container: own `ItemContainerStyle` based on `H_Style_FullScreenCarousel_ContainerStyle` | rollover radius 8 only; selected card does not grow | rollover radius `8`; tile background `H_Style_Container_Carousel_Tile_Dark`; drop shadow margin `-8`; selected card grows to `1.2` in 0.18 s (circle ease out) and back to `1.0` in 0.2 s; the rotate keys are all `0` | The card you are on pops forward 20% with a smooth ease, on the dark tile style, with no wobble. |
| 13 | Side info panel | `DockPanel` at the game's spot | `Margin="-40,0,0,0"` + `TranslateTransform X="-1019.6"` + a black `FZMaterial` reaching 400 units left and 240 down behind it | The car info panel sits on the left screen edge with a solid black backing, so no sliver of a scrolled card peeks out beside it. |
| 14 | New mod loader mark, top-right of the page (16 lines) | - | "ViBECHECK MOD LOADER" (Horizon_A, cap 16, white, soft black shadow), a 2-unit underline with two light sweeps on a 3 s loop, and the version line (cap 8, 70% white). Current builds say "ViBECHECK HORiZON OVERHAUL" and show the VHO version there; 85% opacity, 27 down, 15 in | A small signature in the corner of car select, with a light running along the line. Click-through, so it never blocks the page. |

### 14. A_MessageBox.xaml

`media/UI.zip → Scenes/Anthem/A_MessageBox.xaml`
Override: `mediapc/UI/Scenes/Anthem/A_MessageBox.xaml`

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Button background in the pop-up | `H_Color_Primary_White` | `#FF1A1D21` | Pop-up buttons near-black, not white. |
| 2 | Button icon `Color` | `H_Color_Primary_Black` | `H_Color_Primary_White` | Their icons white. |

### 15. A_QuickChatPhraseSelectPopup.xaml

`media/UI.zip → Scenes/Anthem/A_QuickChatPhraseSelectPopup.xaml`
Override: `mediapc/UI/Scenes/Anthem/A_QuickChatPhraseSelectPopup.xaml`

The quick chat phrase picker.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | `A_Style_FZTextBlock_QuickChatPhraseText`: new `Color` setter | inherited from the grid menu text (`H_Color_Primary_Black` in stock) | `#FFE7E8EA` | Phrases light, readable on the dark rows. |
| 2 | `A_Style_FZMaterial_QuickChatPhraseLock`, `Color` | `H_Color_Primary_Black` | `#FFC8CCD1` | Lock icons light grey. |

---

## Part 2: Boot, start screen and loading

### 16. Launch splash pictures

Game files: `Content/SplashScreen.png` and `Content/AppWindowSplash.bmp` (the package's own splash pictures, in the game folder root).
Override: the same two names in the same place. These are package files, so the installer backs up the game's pair first and puts them back on remove. A Verify/Repair in the Xbox app also puts the stock pair back.

| # | File | Stock | Modded | What you see |
|---|---|---|---|---|
| 1 | `SplashScreen.png` | 1920 x 1080 PNG, game key art | 1920 x 1080 PNG, 2,781,189 bytes: a club drift build side-on, white with blue and orange livery, wide wing, bronze and teal wheels, parked with the rest of the crew in front of a temple wall | I used a photo from a club meet for the startup screen. |
| 2 | `AppWindowSplash.bmp` | 620 x 300, 24-bit BMP, game key art | 620 x 300, 24-bit BMP, 558,054 bytes: three club cars lined up nose to tail on a snowy track, mountains behind | The small window splash is a club shot too. |

Same size and format as the game's own pair, so Windows shows them exactly where the stock ones go. Windows may cache the old splash for a launch or two.

### 17. QUIET BOOT: the start-up logo video

`media/UI/videos/T10_MS_Combined.bk2` and `media/UI/videos/hires/T10_MS_Combined.bk2`
Override: `mediapc/UI/videos/T10_MS_Combined.bk2` and `mediapc/UI/videos/hires/T10_MS_Combined.bk2`

The studio logo reel that plays before the game boots. The game lists `mediapc/UI/videos` at launch, so the loose copy wins.

| # | Change | Stock | Modded | What you see |
|---|---|---|---|---|
| 1 | 1080p clip | Bink 2, 1920 x 1080, 29.97 fps, 671 frames (22.4 s), 8 audio tracks, 31.7 MB | Bink 2, 3 blank frames, no audio, 2,432 bytes | The logo reel and its sound are gone. Straight to the game. |
| 2 | 4K clip | Bink 2, 3840 x 2160, same 22.4 s, 8 audio tracks, 120.6 MB | the same 2,432-byte blank clip | Same at 4K. |

It is the same blank clip my dark menus have always used to skip the festival intros, so it is a known-safe file.

### 18. SILENT START MENU: the title screen music

`media/audio/fmodbanks/GLB_RadioPressStart.assets.bank`
Override: replaces that file in `media/` itself. FMOD sound banks are never read from `mediapc/`, so this is the one card that swaps a game file. The installer backs the original up first and puts it back on remove.

A bank is binary, so here is the byte-level breakdown instead of lines. The build always starts from the game's current bank.

| # | Change | Stock | Modded | What you see (hear) |
|---|---|---|---|---|
| 1 | Bank wrapper (RIFF / FEV metadata, first 608 bytes) | game's | kept byte for byte, except three size fields: RIFF size at offset `0x04`, the sound-table size at `0x1FA`, the SND chunk size at `0x252` | The game still finds and loads the bank exactly as before. |
| 2 | The one sample in the FSB5 sound block | Vorbis (codec 15), 48 kHz stereo, 12,216,774 frames: about 4 min 14 s of music | PCM16 (codec 2), 48 kHz stereo, 192,000 frames: exactly 4.0 s | Title screen in silence. |
| 3 | Sample data | compressed music | 768,000 bytes, every one zero | Digital silence, no hiss. |
| 4 | File size | about 8.36 MB (reference copy) | 768,676 bytes | Smaller file. |

The game plays PCM16 inside FSB5 without complaint and does not check the length, so four seconds of zeros simply loops.

### 19. WEATHER FIX: the world rules file

`media/Rules.zip → HorizonLife.rulebot.xml`
Override: `mediapc/Rules/HorizonLife.rulebot.xml`

The rules that switch world features on and off. `Rules.zip` packs its entries with the game's own compression (method 22), which normal zip tools cannot open, so I cannot print a stock copy here. I can still prove the change: put the one word back and the file's CRC32 is `0x058DE2D5` at 23,342 bytes, exactly the CRC and size the stock entry in `Rules.zip` declares. So the shipped file is the game's current rules file with one word changed and nothing else.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Line 160: `<outcome type="EnableFeatureOutcome" feature_name="ScriptedWeather" ...>` | `enable="true"` | `enable="false"` | The game stops forcing its scripted weather. Weather you pick in photo mode stays picked after you back out, instead of snapping back. |
| 2 | Line 124: `feature_name="FreeroamDrivatars"` | `enable="true"` | `enable="true"` (left as stock) | Nothing: drivatars stay. The NO DRIVATARS card is the mirror copy that flips this line instead and leaves weather alone. |

179 lines, 23,343 bytes (one byte longer than stock: `false` vs `true`).

### 20. MENU VIDEO: A_Splash.xaml and the start screen video

`media/UI.zip → Scenes/Anthem/A_Splash.xaml`
Override: `mediapc/UI/Scenes/Anthem/A_Splash.xaml`

The title screen (the video behind "Welcome" and Continue / Options).

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Video player | inside the game's 16:9 layout box (`A_Style_FrameworkElement_LayoutRoot`) with the screen-size style | straight on the page, `Stretch="UniformToFill"`, plus a comment | The video fills the whole window on any screen shape, ultrawide included. |
| 2 | Continue / Options list removed from the 16:9 box | inside the box, `Margin="50,82"` | (moved, see row 3) | - |
| 3 | Continue / Options list added at page level | - | `Margin="40,0,0,10"`, `ScaleTransform 0.85` from the bottom-left | The list sits in the real bottom-left corner, 15% smaller, on the bottom edge. Settings opens over this page and its left column now clears it. |
| 4 | New club site line | - | "www.vibecheckcarclub.net", Horizon_D, cap 13, 70% white, bottom centre, 40 up | A quiet site credit under the video. |

The video itself (`media/UI/videos/pgc3556_start_screen_01.bk2`, override `mediapc/UI/videos/...`):

| # | File | Stock | Modded | What you see |
|---|---|---|---|---|
| 1 | 1080p | Bink 2, 1920 x 1080, 29.97 fps, 1,639 frames (54.7 s), silent, 85.1 MB | Bink 2, 1920 x 800 (21:9), 59.94 fps, 6,555 frames (109.4 s), silent, 157.5 MB | I grouped 21 screenshots into eight sequences with slow pans and crossfades. The video loops at 60 fps, with the club mascot on a neon sign in the corner. |
| 2 | 4K | Bink 2, 3840 x 2160, 29.97 fps, 54.7 s, 340.2 MB | Bink 2, 3840 x 1600, 59.94 fps, 109.4 s, 218.7 MB | Same video for 4K. On a 3840 x 1600 screen it fills the display pixel for pixel. |

### 21. LOADING VIDEOS: Loading.xaml and the loading videos

`media/UI.zip → Scenes/Anthem/Loading.xaml`
Override: `mediapc/UI/Scenes/Anthem/Loading.xaml`

_Older builds only. VHO now shows three still guide pictures here, with ViBunny Kisses as an option. The tips box is gone and the videos aren’t part of the download._

The loading screen. By default the game shows panning stills here; the older builds swapped them for a looping video and added a tips box.

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | Normal-load background (`A_CyclingLoadingBackgrounds`) | cycling still pictures in the 16:9 box, 692 tall | a looping `MediaElement` (`pgc3604_loading_5.bk2`, `UniformToFill`) filling the window | The video fills the loading screen in place of the stills. |
| 2 | Tips box (new, about 330 lines) | - | 85% black box with a 3-unit white stripe on its left, top centre 36 down; title "ViBECHECK TIP" (Horizon_A, cap 11); 15 tips (Horizon_D, cap 17), each fading in over 0.5 s, holding 5.5 s, fading out over 0.5 s, on a 97.5 s loop; "www.vibecheckcarclub.net" under them at 60% white | One club tip at a time while you load. See the tips list below. |
| 3 | Video-load background (`A_VideoLoadingBackgrounds`) | in the 16:9 box, 692 tall, `Viewbox` | straight on the page, `UniformToFill` | Season-change loads (which play the video slots directly) also fill the window. |
| 4 | Load stats (`A_Stats`) | shown | `Opacity="0"` | The game's stat blurbs are hidden, so the video stays clean. |
| 5 | Loading spinner (`A_Spinner`) removed from the bottom panel | inside the HUD-scaled box | (moved, see row 6) | - |
| 6 | Loading spinner added at page level | - | same style and binding, outside the box | The spinner can sit in the real screen corner (see the loading logo). |

The 15 tips, in order: a stream plug; "You're the amber chevron on the map. Friends and convoy are cyan, everyone else grey."; an invite to add me on Xbox; "Tandem rule one: match the lead's line, not their speed."; "Set Proximity Radar to Right Bottom in HUD settings: it becomes a compass in the navi."; "Clean entries beat big angle. Every time."; "Lost your lead? Don't chase the bumper, chase the line."; a shout-out to post and tag your livery; "Game updated or repaired? Open the installer and press F to put the mods back."; "Meet's at the spot. Park nose out, hazards optional."; "No rams, no ghosting, no drama. Just vibes and smoke."; "Best seat in the house is door to door."; "Something feels off? In the installer, K goes back to the known-good set."; "Low and slow in the city, wide open on the mountain."; "vibecheck car club: drive clean, park cleaner."

The videos. The game has six loading slots; the older builds shipped the one `Loading.xaml` points at, `pgc3604_loading_5` (theme "red-line": everything red, from the Mustang to the red Supras and S13s). The full mod folder has a themed video in all six.

| # | File | Stock | Modded | What you see |
|---|---|---|---|---|
| 1 | `pgc3604_loading_5.bk2` (1080p) | Bink 2, 1920 x 1080, 29.97 fps, 900 frames (30.0 s), 6 audio tracks (5.1), 61.1 MB | Bink 2, 1920 x 800, 59.94 fps, 6,555 frames (109.4 s), silent, 157.5 MB | A 110-second themed loop cut from club shots, mascot in the corner, instead of a 30-second stock clip. |
| 2 | `hires/pgc3604_loading_5.bk2` (4K) | Bink 2, 3840 x 2160, 29.97 fps, 30.0 s, 6 audio tracks, 120.1 MB | Bink 2, 3840 x 1600, 59.94 fps, 109.4 s, silent, 218.7 MB | Same at 4K. |

The other five slots in the mod folder follow the same pattern: stock 30 s, 1080p/2160p, 29.97 fps, 5.1 audio, about 61 MB / 120 MB; mine 109.4 s, 1920 x 800 / 3840 x 1600, 59.94 fps, silent, 157.5 MB / about 630 MB.

### 22. LOADING LOGO: Shared_LoadingScreens.xaml and the spinner video

`media/UI.zip → Resources/Anthem/Shared_LoadingScreens.xaml`
Override: `mediapc/UI/Resources/Anthem/Shared_LoadingScreens.xaml`

| # | Change | Stock | Modded | What you see in game |
|---|---|---|---|---|
| 1 | New colour `VCCC_Color_LoadingSpinner` | - | `#FFFF2BD6` | The neon pink used by rows 4 to 6 and 8. |
| 2 | Spinner position (`A_Style_ContentControl_VideoLoadingSpinnerWithMessage`) | bottom-right, `Margin="30,48"` | top-left, `Margin="-9.81,-9.81,0,0"` | The loading logo sits in the top-left corner, about 4 px from the edges at 1600p. |
| 3 | Black glow behind the logo | - | radial black fade, 72 units out, `Opacity="0"` | Nothing right now: kept in place, switched off. |
| 4 | Logo size and layout | 100 x 100 video, docked right | 169 x 169 grid, docked left | The logo is 69% bigger. |
| 5 | Neon ring | - | pink roundtangle, inset 12.51, corner radius 71.99 | A sharp neon pink ring around the logo. |
| 6 | Black disc | - | black roundtangle, inset 15.21, corner radius 69.29 | The logo sits on a solid black disc inside the ring. |
| 7 | Logo video crop | square video | radial `OpacityMask`, solid to 79.5%, clear at 82% | The square video is cut round, so the disc and ring hug the artwork. |
| 8 | Loading message margin | `0,0,20,0` (left of the logo) | `20,0,0,0` (right of the logo) | "Loading..." text reads to the right of the logo. |
| 9 | Small dot spinner `Tag` colour (`A_Style_ContentControl_LoadingSpinnerWithMessage`) | `H_Color_Primary_Green` | `VCCC_Color_LoadingSpinner` | The little dot spinner next to loading messages is neon pink. |

The spinner video (`media/UI/videos/Loading_Spinner.bk2`, override `mediapc/UI/videos/...`):

| # | File | Stock | Modded | What you see |
|---|---|---|---|---|
| 1 | `Loading_Spinner.bk2` | Bink 2, 100 x 100, 30 fps, 143 frames (4.8 s), 47,812 bytes | Bink 2, 1080 x 1080, 60 fps, 240 frames (4.0 s), 520,700 bytes | The spinning vibecheck logo, sharp at any size. |
| 2 | `hires/Loading_Spinner.bk2` | Bink 2, 200 x 200, 30 fps, 145 frames (4.8 s), 185,992 bytes | the same 1080 x 1080 file | Same at 4K. |

---

## Part 3: What changed in 2.1

### 23. DARK GRADIENT MENUS (renamed from BLACK + WHITE MENUS)

| # | File | Change | Stock | Modded |
|---|---|---|---|---|
| 1 | Global_KitParts.xaml | `A_Int32_EnableMotionBlur` | `1` | `0` (menu tiles stop blurring) |
| 2 | Global_KitParts.xaml, Global_Material.xaml (`A_MotionBlurEffect`), Shared_GridMenus.xaml | every `MotionBlurEffect` | no threshold | `MotionBlurMinThreshold="100000"` (the blur never kicks in; stock already uses this attribute, A_TeamCredits sets it to 2) |
| 3 | Shared_CarSelect.xaml | name strip under the model | `Margin="8,3,8,1"` | `Margin="8,3,8,3"` |
| 4 | Shared_CarSelect.xaml | `ManufacturerContainer` | `ClipToBounds="True"` | `ClipToBounds="False"` (the "1993 NISSAN" line no longer clips) |

### 24. NO MOTION BLUR (new)

Every stock UI file that makes its own motion blur and that no other switch ships, with each effect's threshold raised to `100000`: `HUDRewardRevealsControl.xaml` (3), `Global_Transitions.xaml` (3), `Shared_Campaign.xaml` (1), `A_PostJobSummary.xaml` (1), `A_TeamCredits.xaml` (1, was `2`). Plus the garage track settings, `tracks/HomeSpace02TrackSettings.xml` and `tracks/homespace02/TrackSettings.xml`:

| Value | Stock | Modded |
|---|---|---|
| `DetailBlurAmount1` / `2` / `3` | 0.06 / 0.12 / 0.18 | 0 / 0 / 0 |
| `DetailBlurScale` | 0.25 | 0 |

REALISTIC LIGHTING sets the same four values to 0 in `DefaultTrackSettings.xml` (speed blur on the road).

### 25. QUICK ANIMATIONS and QUICK ANIMATIONS - NO BLUR (new; 24, 25a and 25b are a pick-one)

25a, QUICK ANIMATIONS: the shared menu transition times in `Global_Transitions.xaml` at 60% (never zero), blur left as stock. 25b, QUICK ANIMATIONS - NO BLUR: the same times plus everything in 24.

| Key | Stock | Modded |
|---|---|---|
| `ElementIn` / `ElementOut` / `Delay` | 0.3 / 0.2 / 0.15 s | 0.18 / 0.12 / 0.09 s |
| `TiledMenu_Spread` / `_FastSpread` | 0.25 / 0.125 s | 0.15 / 0.075 s |
| `TiledMenu_Delay` / `_FastDelay` | 0.45 / 0.325 s | 0.27 / 0.195 s |
| `TiledMenu_ElementRootMenu` / `_RootDelay` | 0.533 / 0.783 s | 0.32 / 0.47 s |
| `Spread_PostRace_InOnly` / `Delay_PostRace_InOnly` | 0.3 / 0.3 s | 0.18 / 0.18 s |

### 26. SKIP FESTIVAL CLIPS (new)

`horizon_festival_` and `discover_forte_` `intro` / `loop` / `outro`, normal and `hires/`: 12 clips replaced by the same 2,432-byte blank Bink clip QUIET BOOT uses.

### 27. QUICK WHEELSPINS (new)

The wind-up, landing and lock-in timings of the wheelspin and super wheelspin (`Resources_Tombola.xaml`, `Resources_SuperTombola.xaml`, `Shared_Tombola.xaml`, 32 keys) set to land straight away. The prize is picked by the game, not by the animation, so you win the same things.

---

## Totals

Lines are counted after normalising line endings. "Out" = stock lines replaced or removed, "In" = modded lines added or replaced in. Change blocks = separate places in the file that differ.

| File | Stock lines | Modded lines | Change blocks | Lines out | Lines in |
|---|---|---|---|---|---|
| Global_Colors.xaml | 404 | 405 | 32 | 48 | 49 |
| Global_KitParts.xaml | 5,010 | 5,032 | 10 | 9 | 31 |
| Global_Material.xaml | 1,234 | 1,234 | 9 | 9 | 9 |
| Global_Sizes.xaml | 119 | 119 | 1 | 4 | 4 |
| Global_Theme_Default.xaml | 736 | 738 | 11 | 12 | 14 |
| Shared_CarSelect.xaml | 1,630 | 1,631 | 24 | 39 | 40 |
| Shared_GarageMenus.xaml | 827 | 827 | 1 | 1 | 1 |
| Shared_GridMenus.xaml | 505 | 505 | 2 | 2 | 2 |
| Shared_Leaderboard.xaml | 1,583 | 1,586 | 7 | 4 | 7 |
| Shared_Map.xaml | 1,928 | 1,923 | 3 | 8 | 3 |
| Shared_OptionsScreens.xaml | 1,103 | 1,104 | 6 | 5 | 6 |
| Shared_TextMenus.xaml | 1,497 | 1,496 | 4 | 5 | 4 |
| A_CarSelect.xaml | 1,155 | 1,470 | 10 | 32 | 347 |
| A_MessageBox.xaml | 442 | 442 | 2 | 2 | 2 |
| A_QuickChatPhraseSelectPopup.xaml | 348 | 348 | 2 | 2 | 2 |
| A_Splash.xaml | 329 | 337 | 3 | 12 | 20 |
| Loading.xaml | 436 | 774 | 4 | 12 | 350 |
| Shared_LoadingScreens.xaml | 529 | 546 | 6 | 12 | 29 |
| HorizonLife.rulebot.xml | 179 | 179 | 1 | 1 word | 1 word |

Binary files:

| File | Stock | Modded |
|---|---|---|
| SplashScreen.png | 1920 x 1080 PNG | 1920 x 1080 PNG, 2,781,189 bytes |
| AppWindowSplash.bmp | 620 x 300 BMP | 620 x 300 BMP, 558,054 bytes |
| T10_MS_Combined.bk2 (x2) | 31.7 MB / 120.6 MB, 22.4 s | 2,432 bytes each, 3 blank frames |
| GLB_RadioPressStart.assets.bank | about 8.36 MB, 4 min 14 s Vorbis | 768,676 bytes, 4.0 s PCM16 silence |
| pgc3556_start_screen_01.bk2 (x2) | 85.1 MB / 340.2 MB, 54.7 s | 157.5 MB / 218.7 MB, 109.4 s, 60 fps |
| pgc3604_loading_5.bk2 (x2) | 61.1 MB / 120.1 MB, 30 s | 157.5 MB / 218.7 MB, 109.4 s, 60 fps |
| Loading_Spinner.bk2 (x2) | 47,812 / 185,992 bytes | 520,700 bytes each |

Small inline markers (for example `<!-- VML fix_car_tiles2 v1 -->`) sit at the end of many changed lines. They label where each change came from and do nothing in game, so they are not listed as their own rows.
