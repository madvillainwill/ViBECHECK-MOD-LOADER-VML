# Changelog

The big changes. Everything in the current version is in its [release notes](https://github.com/madvillainwill/VHO-ViBECHECK-HORiZON-OVERHAUL/releases/tag/v5.2-beta).

## VHO 5.2 Beta

![The minimap, car card and score, convoy list, name tags and gauges up close](images/set/hud-close-up.jpg)

Fixes the 5.1 crash while the game loads, and the "Unrecognized start screen" error when updating with a menu video. The race timer has no boxes, ViBunny can pop in when a skill chain ends, and she's at the bottom left on loading screens.

## VHO 5.1 Beta

Car names stand still: long ones take two lines and short ones sit up on the hood. The skill feed has two lines, and scores have no box and stay between the tires. The drift zone score matches. The left side is 20% smaller, with the map the same size, and ViBunny is at the top left on loading screens.

## VHO 5.0 Beta

The car card and skill feed are one piece and 20% smaller, with white speed lines, softer tire smoke and a small glint on the lamps. The distance sits inside the compass bar, and the Store picture no longer floats on screen while its list is closed.

## Before 5.0

<details>
<summary><b>Build 51</b></summary>

The pause menu folds like a tree, one list at a time, and the row you're on is solid violet. The car card lost its headlight glow and got smoke at the back tire and air lines along the side. The matchmaking box sits on the left, above the GPS box.

</details>

<details>
<summary><b>Build 50</b></summary>

A sharper car card, a skill feed that follows the angle of the car, a smaller convoy list, and a smaller ViBunny facing the other way. Wet Look tires, the wheel blur fix and more frequent backfire now come with the HUD.

</details>

<details>
<summary><b>Build 49</b></summary>

The pause list works with keys and controller, and it's bigger. The garage is a list on the left again, and the Upgrade Shop has its earlier VHO look back. ViBunny lost her box and shows up on fast travel too. The skill feed sits closer to the car, with violet and cyan streaks behind the score. The compass is centered and wider, and a notice tells you when you enter a new region. The pause map's terrain is still missing.

</details>

<details>
<summary><b>Build 48</b></summary>

Your car sits closer to the right edge with a bigger name, and the headlight glow stays inside the lamps. Air and dust move in waves behind it and get thicker with speed. The Daily Wheelspin pop-up and rival scores are hidden while you drive.

**Menus**

Only the pause menu is still a list on the left, now called **Pause list** in the **GAME** tab. Its map sits where it does when you drive, but the arrow is still too big and the terrain is missing. The garage, upgrades, settings and pop-ups are the game's own again, because the garage tree could crash.

**Loading screens**

ViBunny and her hearts, bigger. She still has a box around her in this build. The release notes said it was gone, and that was my mistake.

</details>

<details>
<summary><b>Build 42</b></summary>

**Tree menus**

Turn them on under **GAME → Tree menus**. Pick something and the next level folds out beside it, with a line that shows where you are. Start screen, settings, pause, garage, upgrades, tuning, the auction house and pop-up lists all work the same way now.

**Your own screens**

Bring your own splash screen, loader icon, loading pictures, loading video and menu video. [How to](custom.md)

Without them, loading is just the small loader on black.

**A tidier HUD**

From the top down: how many are in your convoy, their names, who just joined, messages, then the map. The place you drive into shows up inside the map.

At night the car card gets a soft glow instead of the long beams.

**A new VHO window**

Four tabs: HUD, CUSTOM, GAME and TOOLS. Sliders fade the HUD or the menus, and you can save the whole build under a name. It opens faster, and the download is smaller.

**Readable dark menus**

Leaderboards, the marketplace, the garage and more had dark words on dark panels. They're light now.

</details>

<details>
<summary><b>Traffic is your call · Build 40</b></summary>

No Traffic has its own switch under **Game** now. The suggested setup still turns it on. Uncheck it and the game's own traffic files are used again.

</details>

<details>
<summary><b>Closer map · Build 39</b></summary>

The driving map is 25% closer, and the car arrows should grow with it. Other drivers stay arrows with a heading until they are almost off the map, instead of turning into small edge pointers well inside it.

</details>

<details>
<summary><b>Bigger HUD · Build 38</b></summary>

The car card, skill feed, convoy list and the GPS and FORZALINK rows are about a third bigger. The convoy list sits right on top of the map, with a free row for join notes. The map fades out softly toward the top right, and the car arrows are bigger too.

Wind streaks run past your car as you speed up, and the card gets a night look with your headlights on.

</details>

<details>
<summary><b>New Tree menu · Build 38</b></summary>

Options stay closed until you pick a category, and picking it again closes them. Left and right move between the two columns, names stay on one line, and Settings and the Creative Hub pages open on the left with the same frame. The pause map is now the same size as the driving map.

</details>

<details>
<summary><b>Redrawn minimap · Builds 35 and 36</b></summary>

![Hakone and the roads around it before and after the redraw, in spring and winter](images/changelog/map-hakone.jpg)

The roads around 18 drift zones are redrawn for all four seasons: clean dark asphalt, red corners, bridges and dirt tracks, so the hairpins stay readable while you’re sideways.

![Six more drift zones before and after the redraw](images/changelog/map-drift-zones.jpg)

*Map art straight from the mod files.*

Tokyo North Quay, Daikoku, Ito Airfield and the Main Festival have their own hand-drawn landmarks.

</details>

<details>
<summary><b>Smoked tails and dark interiors</b></summary>

![Smoked tail lights on the 1999 Toyota Altezza](images/changelog/smoked-tails.jpg)

*In-game screenshot.* Smoked tail lights for eight cars, from the Altezza to the RX-8 R3.

Dark interiors for six cars, including the 1997 Soarer. Factory wood trim stays.

</details>

<details>
<summary><b>Start and loading screens · Build 37</b></summary>

The start menu is a small tree under your welcome line. Loading screens show ViBunny in the corner and calmer guide pictures, with no tips.

</details>

<details>
<summary><b>Safer installs · Builds 33 to 39</b></summary>

- A game repair or update no longer blocks **APPLY**.
- VHO keeps a second copy of your install record and original files. Build 39 checks every backup before it puts it back, so a damaged one never goes into the game.
- If a game update redraws part of the map, only those areas go back to the game’s own art. The rest of the HUD keeps working.
- Removing mods works even when another tool changed a file, and it cleans up empty folders.

</details>
