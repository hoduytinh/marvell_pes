# The PES 2021 Game Plan menu explained

This document explains every item in the Game Plan menu of eFootball PES 2021 Season Update, in the same order as the in-game menu. Each item covers its meaning, how it works, when to use it and the risks. It complements the Tactics part of the "PES 2021 Handbook".

About sources: Konami did not publish a separate manual for PES 2021, but PES 2021 keeps the Game Plan structure of PES 2019 and PES 2020. The content below is based on the [official Konami manual (PES 2019)](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html), [Rigged Wiki - PES 2021 Tactical](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical) (lists every menu item) and [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/). The "when to use" suggestions are community experience, not Konami rules. Menu names may differ slightly by language and platform.

## Contents

* Part 0: Overview and Game Plan menu map
* Part 1: Preset Tactics
* Part 2: Lineup / Edit Position
* Part 3: Player Settings
* Part 4: Support Settings
* Part 5: Data Management
* Part 6: In-match tactical controls
* Part 7: Things that are not in the PES 2021 Game Plan
* Part 8: Complete setup examples and checklist
* References

## Part 0: Overview and Game Plan menu map

### 0.1 How to open Game Plan

* Before the match, at half-time, or from the Pause Menu during the match.
* In Edit Mode: Edit, Teams, choose a team, Game Plan.
* The "Side Leader" is the controller allowed to change the Game Plan: the lowest-numbered controller on each side. The other controller can only open Game Plan from the Pause Menu during the match.

Source: [Konami manual](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html), [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical).

### 0.2 The Game Plan screen

The screen has 3 areas: the pitch (the current lineup), the Game Plan menu and the bench. You can switch between 2 player display modes:


| Display mode                | What it shows                                                                                                         |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Form / Stamina              | Form arrows (excellent, good, normal, poor, very poor) and the stamina bar.                                           |
| Position and Overall Rating | The player's role and how well he fits the position. Substitutes' ratings are calculated as if in their default position. |


Other icons: yellow card, red card, injury, unavailable. Master League also shows Team Spirit. myClub shows Team Spirit and player level.

Lineup advice from PES Mastery: look at the form arrow first, stamina second and the overall rating last. Players below 60% stamina should not start because they run out of energy around the 60th minute ([PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/)).

### 0.3 Menu tree

```
Game Plan
├── Preset Tactics
│   ├── Fluid Formation
│   ├── Change Formation (Kick-off)
│   ├── Team Instructions (in possession)
│   │   ├── Attacking Style
│   │   ├── Build Up
│   │   ├── Attacking Area
│   │   ├── Positioning
│   │   ├── Support Range
│   │   └── Change Formation (in possession, if Fluid Formation is on)
│   ├── Team Instructions (out of possession)
│   │   ├── Defensive Style
│   │   ├── Containment Area
│   │   ├── Pressuring
│   │   ├── Defensive Line
│   │   ├── Compactness
│   │   └── Change Formation (out of possession, if Fluid Formation is on)
│   ├── Advanced Instructions (attack 1, 2 and defence 1, 2)
│   ├── Mark Settings
│   └── Copy Preset Tactics
├── Lineup / Edit Position
├── Player Settings
│   ├── Captain
│   ├── Long FK Taker, Short FK Taker, FK Taker 2
│   ├── Left CK Taker, Right CK Taker
│   ├── PK Taker
│   └── Players to Join Attack
├── Support Settings
│   ├── Display in Game Plan, Simple Settings, Auto Lineup Select, Choose Manually (pre-match only)
│   ├── Switch Preset Tactics
│   ├── Auto Offside Trap
│   ├── Auto Substitution
│   └── Auto Change Preset Tactics
└── Data Management
```

The structure follows [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical). When Fluid Formation is on, some items are renamed: "Kick-off", "When in Possession", "When out of Possession".

### 0.4 Position glossary


| Abbreviation | Position                               |
| ------------ | -------------------------------------- |
| GK           | Goalkeeper                             |
| CB           | Centre-back                            |
| LB, RB       | Left back, right back (full-backs)     |
| DMF          | Defensive midfielder                   |
| CMF          | Central midfielder                     |
| AMF          | Attacking midfielder                   |
| LMF, RMF     | Left, right midfielder                 |
| LWF, RWF     | Left, right wing forward (winger)      |
| SS           | Second striker                         |
| CF           | Centre-forward                         |


## Part 1: Preset Tactics

This is the most important item. Preset Tactics contain the formation, how the team plays in and out of possession, Advanced Instructions and marking. You can save up to 3 Preset Tactics and switch between them during the match (see "The three Presets" in Part 4 and Part 6).

### 1.1 Fluid Formation

* Meaning: lets the team use 3 different formations that switch automatically during the match: Kick-off, When in Possession and When out of Possession.
* Set per Preset: each of the 3 Presets can have Fluid Formation on or off independently.
* When on: the menu shows extra formation choices for each state, and Team Instructions are split into "in possession" and "out of possession".
* With Fluid Formation on, Mark Settings use the out-of-possession formation.
* Some teams have a default Fluid Formation (shown with its own icon in the menu).

Example: a solid 4-5-1 out of possession and a high 2-3-5 in possession. The team changes shape by itself without you stepping in.

On or off?

* PES Mastery recommends Off for full control, because the AI already adjusts positions depending on whether you have the ball ([PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/)).
* Some players use Fluid Formation on purpose. Example from the Evo-Web forum: in the out-of-possession formation, pull the midfielders close to the defence with 4 centre-backs; in possession, push the two full-backs wide, with high Defensive Line and Compactness to squeeze the midfield ([Evo-Web](https://evoweb.uk/threads/pes-2021-tactical-adjustments-for-more-of-a-midfield.87202/)). It takes effort to set up for both teams before every match, and because players are moved out of their natural positions their ratings may drop.
* On keyboard, you must bind a key to the right analog stick (R-stick) in Settings.exe to switch Fluid Formation ([Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical)).

Note: changing the starting lineup (Lineup) affects all Presets and every Fluid Formation.

### 1.2 Change Formation (with Fluid Formation on: the Kick-off formation)

Choose one of the available formations. According to FIFPlay, PES 2021 has 14 formations. Short descriptions:


| Formation | Characteristics                                                                                                   |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| 4-2-3-1   | Flexible, crowded midfield, suits possession or wide play.                                                        |
| 4-1-4-1   | Many attackers in midfield. Needs a very good holding midfielder to cover the defence.                            |
| 4-3-2-1   | Leans towards counter-attacking, depth in midfield. Needs two quality AMFs.                                       |
| 4-2-2-2   | Balanced, attacks through the middle and on the flanks.                                                           |
| 4-3-1-2   | Central attack with many midfielders in the middle.                                                               |
| 4-2-1-3   | More defensive than 4-1-2-3. Needs a quality AMF.                                                                 |
| 4-1-2-3   | Leans towards attack, sacrifices midfield strength.                                                               |
| 3-2-4-1   | Depth in midfield, suits possession and wide play.                                                                |
| 3-2-3-2   | Balanced, suits wide attacks.                                                                                     |
| 3-3-2-2   | More players in the middle than on the flanks. The flanks are often open, so you need players to cover them on counters. Requires a good playmaker. |
| 3-2-2-3   | Players spread evenly, leans towards wide attacks.                                                                |
| 5-2-2-1   | Defensive, with some players already higher up to counter down the flanks.                                       |
| 5-2-1-2   | Defensive, counters through the middle.                                                                           |
| 5-3-2     | Defensive, heavier in the middle than 5-2-1-2. Demands a lot from the playmaker and the forwards.                 |


Source: [FIFPlay](https://www.fifplay.com/pes-2021-formations/).

Note on formation names: PES names formations by position type (DMF, CMF, AMF, SS...), so the familiar 4-3-3 may appear as 4-1-2-3, and 4-4-2 may be 4-2-2-2. The Rigged Wiki examples "4-4-2, 3-6-1, 3-4-3" come from older PES versions. Open the list in the game to confirm the names before sharing them with the community.

How to customise a formation, according to PES Mastery:

* Pick the closest base formation first, then adjust positions. For example, if you want 3-4-3, pick the built-in 3-4-3 instead of dragging a defender from 4-4-2 by hand. The stated reason is that the game reads the style from the base formation, so manual changes can affect runs and passing.
* You can drag players on the pitch to fine-tune positions (for example push the striker close to the box, pull a full-back towards the touchline).

### 1.3 Team Instructions in possession

Decide how the team attacks. There are 5 items.

#### 1.3.1 Attacking Style


| Option          | Meaning                                                                   | Suits                                                     | Risk                                                                                                         |
| --------------- | ------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Possession Game | Players try to keep the ball in tight spaces, teammates come close to help. | Many good passers and ball-controllers.                 | Slow attacks give the opponent time to get back. Losing the ball invites counters because the whole team is high and crowded in the opponent's half. |
| Counter Attack  | In possession, players rush forward looking for dangerous areas.          | Fast wingers or strikers. Playing after winning the ball. | Depends on a few attackers. Ineffective if your attackers are not faster than the opposing defenders.        |


Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/).

Tip from PES Mastery: with Counter Attack, as soon as you win the ball pass quickly to a wide runner, trigger runs yourself and play through balls or lofted through balls.

#### 1.3.2 Build Up


| Option     | Meaning                                                                                                   | Suits                                                                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Short Pass | Short, patient passing from the back; players keep a set distance to create passing lanes.               | Possession Game, or counter-attacks with quick passing. Makes passing more accurate.                                                                   |
| Long Pass  | Long balls to the forwards. Players spread out to drag opponents, then support the striker once the ball arrives. | A tall, strong striker who heads well and an accurate long passer (high Lofted Pass). Pair with Counter Attack for lofted through balls to fast strikers. |


Risk of Long Pass (PES Mastery): less effective when the opponent packs tall defenders.

#### 1.3.3 Attacking Area


| Option | Meaning                                                    | Suits                                                                              |
| ------ | ---------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Wide   | Attacks mainly from the flanks, lots of play on the wings. | Fast wingers and good full-backs. Goes well with Counter Attack.                   |
| Center | Attacks mainly through the middle, lots of central play.   | An excellent AMF, few wingers. Note that the middle is usually crowded with little space. |


#### 1.3.4 Positioning


| Option             | Meaning                                                                                                              | Suits                                              | Risk                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------- |
| Maintain Formation | Players keep the shape. When you move a player out of position, he runs back to his place after passing.             | Strong opponents, when you want to keep a defensive frame. | Less surprise.                                        |
| Flexible           | Players swap positions and cover for each other. When you pull one out of position, another takes his place.         | Unpredictable attacks.                             | Can unbalance the defence, keep an eye on the defensive shape. |


#### 1.3.5 Support Range, slider 1 to 10

* Meaning: the higher the number, the further players spread away from the ball carrier to receive. The lower, the closer they come to the ball carrier.
* Low (about 1 to 3): many short passing options around the ball carrier, quick combinations, suits Short Pass and Possession Game.
* High (about 7 to 10): teammates are far away, suits Long Pass and counters, creates space for runs.
* Middle (about 4 to 6): balanced.
* Risk: too low and teammates are easy to press all at once, losing the ball means a counter close to you; too high and short combinations are hard, players are far apart.

These numbers are suggestions from blogs (for example [Kazemario](https://www.kazemario.com/2025/12/how-to-set-up-pes-2021-ps4-tiki-taka.html) uses 1 to 3 for tiki-taka, [Kazemario](https://www.kazemario.com/2026/12/best-pes-2021-pc-counter-attack.html) uses 6 to 8 for wide counters), not official figures.

#### 1.3.6 Change Formation in possession (only with Fluid Formation on)

Choose the formation the team changes into when it has the ball. Use it to push full-backs high, bring midfielders forward, and so on.

### 1.4 Team Instructions out of possession

Decide how the team defends. There are 5 items.

#### 1.4.1 Defensive Style


| Option             | Meaning                                                                                 | Suits                                                                                               | Risk                                         |
| ------------------ | --------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Frontline Pressure | When the ball is lost, the group nearest the ball presses high at once to win it back.  | Applying pressure, chasing a goal, an opponent wasting time.                                        | Drains stamina very fast, space behind.      |
| All-out Defence    | When the ball is lost, the whole team drops into its own half as a block, no immediate press. | Opponents who love through balls, or you play on the counter. Invites the opponent forward and leaves space behind them. | Gives the opponent a lot of space in your half. |


Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/).

#### 1.4.2 Containment Area


| Option | Meaning                                                                                    | Comment                                                                           |
| ------ | ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Center | Blocks forward passing lanes, forces the opponent into the middle, then defends in numbers. | PES Mastery sees it as risky, only with a strong DMF and centre-backs.           |
| Wide   | Pushes the opponent to the flanks, then defends in numbers when they play forward.         | Recommended by PES Mastery. The opponent has a longer route from the flank to goal. |


Attention (sources may word "Center" and "Middle" differently; the meaning is as above).

#### 1.4.3 Pressuring


| Option       | Meaning                                                                                  | Suits                                               |
| ------------ | ---------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Aggressive   | The first defender closes down hard to win the ball.                                     | Chasing a goal, high-intensity play. Tiring.        |
| Conservative | The first defender stays within arm's reach instead of diving in and risking being beaten. | Keeping the defensive shape, saving stamina.      |


#### 1.4.4 Defensive Line, slider 1 to 10

* Meaning: the higher the number, the higher the back line stands on the pitch.
* High: squeezes the opponent's space, easier to win the ball high. Risk: vulnerable to lofted balls in behind, especially against fast strikers.
* Low: protects the goalkeeper from through balls. Risk: the opponent has lots of space to keep the ball in your half.
* PES Mastery suggestion: raise it when you need a goal, lower it to protect a lead.
* Reference numbers from blogs: low 3 to 5 for counters, high 7 to 9 for possession and high pressing.

#### 1.4.5 Compactness, slider 1 to 10

* Meaning: the higher the number, the tighter the spacing between players when defending; the shape shrinks.
* High: squeezes the central space, hard to play through. Risk: both flanks are left open.
* Low: players spread wide, covering more ground but harder to squeeze one area.
* Combine with Containment Area: Wide plus low Compactness to steer the opponent wide; Center plus high Compactness to force the opponent inside and swarm them.

Source: [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/), [myClub Guide - Managers](https://pesmyclubguide.com/managers/), [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical). One Indonesian blog describes it the other way round (higher means wider), but the three sources above all agree higher means tighter, so this article follows them. Test it in the game yourself to confirm.

#### 1.4.6 Change Formation out of possession (only with Fluid Formation on)

Choose the formation when the team does not have the ball. For example full-backs drop deep and wingers drop to wide midfield to form a midfield five.

### 1.5 Advanced Instructions

* Up to 4 active instructions: 2 for attack, 2 for defence.
* By default the chosen instructions are ON at kick-off. If you want to use them situationally, turn them off after kick-off.
* Toggle during the match: hold L2 (LT) and press the D-pad. Up or down are the two attacking slots, left or right are the two defensive slots. A short message appears on screen when one is switched on.
* Some teams come with instructions that fit their style and activate automatically.
* "Attacking" instructions only work when the team has the ball, "defensive" instructions only when it does not.

Source: [Konami manual](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html), [PES Mastery - Advanced Instructions](https://pesmastery.com/pes-advanced-instructions/).

#### 1.5.1 Attacking instructions


| Name                 | How it works                                                                                                       | Use when                                                                                                                                                                                 | Note                                                                                                     |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Anchoring            | Choose a player. He does not drift sideways out of position: the CF always stays central, the winger does not come inside. | You want the CF or a midfielder to stay central for easy passing. Set it on the DMF to shield the defence on counters.                                                             | Only since PES 2020. Less unpredictable.                                                                 |
| False Winger         | The winger (or wide midfielder if there is no winger) cuts inside. The full-back on the same side pushes up.        | Goes with Attacking Area Center. Creates runs for the full-back and numbers in the middle.                                                                                              | With the full-back high, watch out for counters down that flank.                                         |
| Defensive            | Choose a player. He does not join attacks.                                                                          | Set it on the DMF, a central midfielder or a full-back when the opponent has dangerous wingers. Full-backs work too. This uses an attacking slot for a defensive purpose, so it does not cost a defensive slot. | Fewer players support the attack.                                     |
| Hug the Touchline    | Both wide players stay on the touchline even when the ball is on the other side.                                    | You want to stretch the opposing defence and open space for through balls. Goes with Attacking Area Wide.                                                                               | Conflicts with False Winger and Attacking Full-backs because those pull the wingers inside.              |
| Attacking Full-backs | Both full-backs push up, midfielders drop to cover, wingers move inside.                                            | The wingers need more support on the flanks, full-backs with the Offensive Full-back style.                                                                                            | Very tiring. Vulnerable to counters down both flanks.                                                    |
| Wing Rotation        | When a player has the ball wide, a teammate runs to the line as an outlet while another runs into the space created. | Wide play with many short combinations. Suits formations with wide players such as 4-3-3 or 3-5-2.                                                                                     | Pushes midfielders high, leaving the middle open when the ball is lost (Operation Sports).               |
| Tiki-Taka            | Keep the ball with constant passing, players rarely run beyond the defence.                                         | Combine with Possession Game, Short Pass, low Support Range. A team with good one-touch passers.                                                                                       | Slow tempo, easy to press high. Few runs, so you must trigger teammates yourself.                        |
| False No. 9          | The striker often drops into space to receive, teammates push up to fill in.                                       | A technical centre-forward, an opponent whose centre-backs follow him.                                                                                                                 | Fewer players in the box.                                                                                |
| Centring Targets     | Targets for crosses. When a wide player has the ball, the strikers move in front of goal waiting for the cross.     | A tall striker who heads well. Goes with Wide.                                                                                                                                          | Predictable; an opponent packing tall centre-backs can still stop it.                                    |
| False Full-backs     | Full-backs leave their positions and move into the middle to add numbers in midfield.                               | Only 3 midfielders but you want numbers in the middle (becomes 5 in midfield).                                                                                                         | Not the same as Attacking Full-backs: they only move inside, not up the touchline. The flanks are open when the ball is lost. |


Descriptions: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [myClub Guide](https://pesmyclubguide.com/advanced-instructions/). "Use when" suggestions come from [PES Mastery](https://pesmastery.com/pes-advanced-instructions/), [Operation Sports](https://www.operationsports.com/pes-2021-wing-rotation-strategy-guide/) and inference from the descriptions (False No. 9, Centring Targets).

#### 1.5.2 Defensive instructions


| Name                | How it works                                                                                                                              | Use when                                                                    | Note                                                                                                                         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Wing Back           | Wide midfielders or wingers drop back to help defend when needed.                                                                         | The opponent has fast wingers, or has just brought on a fresh winger to exploit a tired full-back. | Wingers join counters less.                                                                            |
| Tight Marking       | Choose an opponent: he is marked tighter than usual and the marker changes with position. Only available during the match (disabled in Edit Mode). | Stop a playmaker or the main goal threat.                         | Space opens when the marker is dragged along. Other opponents can exploit it.                                                |
| Deep Defensive Line | The team drops deep against through balls, increasing the distance between players and the men they mark.                               | The opponent keeps playing through balls or lofted through balls.          | Defenders mark looser, so the opponent can receive to feet and get long-shot chances.                                        |
| Swarm the Box       | When the opponent attacks down the flank, players gather in front of goal.                                                               | Protecting a lead, blocking crosses and cut-backs.                         | Vulnerable to long shots because players crowd close to goal.                                                                |
| Counter Target      | Choose a striker. He stays near the opponent's box and does not track back.                                                              | You have a fast striker as a counter outlet. Saves his stamina.            | The team is one man short when defending.                                                                                    |
| Gegenpress          | When the ball is lost, many players press the ball carrier at once.                                                                       | Chasing a goal, winning the ball high.                                     | Extremely tiring. Many players turn it off after the 70th minute (PES Mastery warns the team will be exhausted before the 70th minute if used from the start). |


Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [PES Mastery](https://pesmastery.com/pes-advanced-instructions/).

#### 1.5.3 Rules for combining instructions

* Hug the Touchline conflicts with Attacking Full-backs (and False Winger): do not use them together.
* Counter Target (defence) plus Defensive (attack) is a common counter-attacking pair: one fast striker stays high, one holding midfielder stays back ([Kazemario](https://www.kazemario.com/2026/12/best-pes-2021-pc-counter-attack.html)).
* Gegenpress plus Attacking Full-backs drains stamina very quickly.
* Using Defensive on the DMF or a full-back also lets you play cautiously with an attacking slot, keeping both defensive slots for other strategies (PES Mastery).

### 1.6 Mark Settings

* Meaning: decide which of your players marks which opponent.
* Disabled in Edit Mode, only available during the match (Pause Menu, Game Plan). With Fluid Formation, the game uses the out-of-possession formation for marking.
* The marker sticks to the assigned man.

Using it well, according to [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/):

* Mark the opponent's star with the player whose position is closest and whose physique fits. A strong striker gets a strong centre-back, a fast striker gets a fast centre-back.
* Let midfielders mark forwards: for example the DMF marks the CF, wide midfielders mark wingers. The back line is then free to act as the "last man".
* Mark every opponent to apply constant pressure and make it hard for them to pass while wasting time. Each player marks the nearest opponent. However it takes time to set up, so be quick online.
* Use 2 markers on one star if needed, and keep the centre-backs free.

Risk: the marker gets pulled out of position, creating space for other players to exploit.

One community post suggests letting wingers mark the opposing full-backs so they get back behind the ball in time ([Evo-Web](https://evoweb.uk/threads/pes-2021-tactical-adjustments-for-more-of-a-midfield.87202/)). This is a personal opinion.

### 1.7 Copy Preset Tactics

Copies an entire Preset into the current one. Use it when you want Preset 2 or 3 to differ from the base Preset in only a few details: copy first, then change what is needed.

## Part 2: Lineup / Edit Position

* Meaning: set the starting lineup and bench, make substitutions, change player positions on the pitch.
* Select a player to see his ability chart. There is a button to make a player captain and a button to auto-pick the strongest lineup by stats (according to Konami's manual).
* Hold the button shown on screen to drag a player to a new position.
* You can change a player's position when he stands on the border between two positions (for example between CMF and AMF).
* Limits in PES 2020 (similar in PES 2021): 2 to 5 defenders, 1 to 6 midfielders, 1 to 5 forwards.
* Note: changing the Lineup affects all Presets and Fluid Formations.

Some rules for picking players per position, according to [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/):


| Position         | Stats to prioritise                                                                                       |
| ---------------- | --------------------------------------------------------------------------------------------------------- |
| GK               | Saving, Goalkeeping, Jump                                                                                 |
| Full-back (SB)   | Speed, Dribble Speed, Passing                                                                             |
| Centre-back      | One strong (Physical Strength, Header, Ball Winning); the other fast (Speed, Covering, Interception)      |
| DMF              | Ball Winning, Physical Strength, Interception                                                             |
| CMF              | Stamina, Work Rate, Teamwork                                                                              |
| AMF              | Passing, Final Ball, Vision                                                                               |
| Winger           | Speed, Dribble Speed, Final Ball                                                                          |
| SS               | Kicking Power, Ball Control, Passing                                                                      |
| CF               | Finishing, Header, Attacking Prowess                                                                      |


Playing Style rule: avoid more than 2 players with the same Playing Style in the whole squad, and avoid duplicates in the starting 11 (except two players on opposite flanks).

## Part 3: Player Settings


| Item                   | Meaning                                                                                                           | Suggestion                                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Select Captain         | Choose the captain.                                                                                               | A player with the Captaincy skill reduces the effect of fatigue on the whole team.                           |
| Long FK Taker          | Free-kick taker far from the opponent's goal.                                                                     | Pick a good lofted passer with good Curl.                                                                    |
| Short FK Taker         | Free-kick taker close to the opponent's goal.                                                                     | Pick a player with good Set Piece Taking and long shots. Knuckle Shot and Penalty Specialist are a bonus.    |
| FK Taker 2             | A second player standing with the main taker. In the match the second one can shoot while the first one fakes.    | Creates surprise.                                                                                            |
| Left CK Taker          | Corner taker on the left flag.                                                                                    | The strong foot decides inswing or outswing.                                                                 |
| Right CK Taker         | Corner taker on the right flag.                                                                                   | Same as above.                                                                                               |
| PK Taker               | Penalty taker during normal time.                                                                                 | Penalty Specialist skill.                                                                                    |
| Players to Join Attack | Choose up to 3 outfield players (not only defenders) who automatically go forward for set pieces.                | Pick tall centre-backs who head well. Pick more when you need a late goal.                                   |


Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/), [PES Mastery - Corner](https://pesmastery.com/efootball-corner-kick-tutorial/) (corner takers should have high Lofted Pass, Set Piece Taking and Curl).

Tip: during the actual set piece you can still change the taker with Select (PS4) or View (Xbox) ([Magic Game World](https://www.magicgameworld.com/efootball-pes-2021-set-pieces-explained/)). Corner takers have a separate "Set Piece Taking" stat, different from the overall rating, so a high-rated player is not necessarily a good set-piece taker.

Corner and free-kick tactics in the match are chosen with the D-pad when attacking and defending:


| Situation            | D-pad          | Tactic                                     |
| -------------------- | -------------- | ------------------------------------------ |
| Attacking            | Up             | Dash / Touchline                           |
| Attacking            | Down           | Far target / 6-yard box / Runner from deep |
| Attacking            | Left           | Dash and hold / Two options                |
| Attacking            | Right          | Target man                                 |
| Defending (marking)  | Left then Up   | Mixed                                      |
| Defending            | Left then Left | Man-to-man                                 |
| Defending            | Left then Right | Zonal                                     |


Source: [Magic Game World](https://www.magicgameworld.com/efootball-pes-2021-set-pieces-explained/).

## Part 4: Support Settings


| Item                                  | Meaning                                                                                                                                                         | Remarks                                                                                                                     |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Display in Game Plan (pre-match only) | When off, the game always skips "One-Touch Settings" and goes straight to the detailed tactics board.                                                          | Turn it off if you always want to go straight to the detailed settings.                                                     |
| Simple Settings (pre-match only)      | Quickly pick tactics by keyword (for example Long Ball, Down Middle (Offensive)). The game sets the formation, Team Instructions and lineup.                   | It also changes the formation, so you may need to reposition players.                                                       |
| Auto Lineup Select (pre-match only)   | The game picks the lineup. By Ability: by base stats. By Form: by form. No Preference: both.                                                                    | Handy for a quick pick.                                                                                                     |
| Choose Manually (pre-match only)      | Unlocks all remaining settings.                                                                                                                                 | Choose this to see the full Game Plan.                                                                                      |
| Switch Preset Tactics                 | On unlocks 2 more Presets (Defensive and Custom). Off uses only Preset 1 (Main/Offensive).                                                                      | Must be on to switch tactics during the match.                                                                              |
| Auto Offside Trap                     | When on, players try to play the offside trap automatically.                                                                                                    | Helps keep the back line from being pulled apart by runs (according to Evo-Web). Risk: a defender stepping up at the wrong moment gets beaten. |
| Auto Substitution                     | The game makes substitutions. Options: Off, Very Early, Flexible, Very Late.                                                                                    | Use it if you do not want to manage stamina yourself.                                                                       |
| Auto Change Preset Tactics            | Switches between Presets by score: normally Offensive, Defensive when leading (not always), back to Offensive when losing.                                     | Only works with several Presets enabled. Less flexible than switching yourself.                                             |


Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [Konami manual](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html).

### The three Presets (Main/Offensive, Defensive, Custom)

* With Switch Preset Tactics on, you have 3 independent tactic sets. During the match, hold D-pad up or down to switch between them ([RealSport101](https://realsport101.com/article/pes-2021-controls-complete-guide-goalkeeper-defence-attack-on-ps4-and-xbox-one-dribbling-passing-shooting-tactics-gameplay-season-update)).
* PES Mastery calls them Tactical Option 1, 2, 3. General rule: 1 balanced, 1 attacking when you need a goal, 1 defensive to protect a lead.
* The other two should differ only a little from the base, because changing the formation too much breaks the rhythm and leaves players in unsuitable positions. For example from 4-3-3 to 2-3-5 in attack or 4-5-1 in defence; from 4-2-3-1 to 4-2-2-2 in attack or 4-3-2-1 in defence.
* Wing-swap trick: create 2 Presets with identical formation and Team Instructions, only swapping the two wingers. Then press D-pad down to make the wingers swap flanks repeatedly. Useful when the two wingers have different strong feet ([PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/)).

## Part 5: Data Management

* Save the current formation (not a team export feature) and load an old one.
* Reset all team tactics to Default when you need to start over.

Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical).

## Part 6: In-match tactical controls


| Action                                   | PS4                       | Xbox                      |
| ---------------------------------------- | ------------------------- | ------------------------- |
| Switch Preset (attacking or defensive)   | Hold D-pad up or down     | Hold D-pad up or down     |
| Toggle attacking instruction 1           | L2 + D-pad up             | LT + D-pad up             |
| Toggle attacking instruction 2           | L2 + D-pad down           | LT + D-pad down           |
| Toggle defensive instruction 1           | L2 + D-pad left           | LT + D-pad left           |
| Toggle defensive instruction 2           | L2 + D-pad right          | LT + D-pad right          |
| Raise attacking/defensive level          | Double-tap D-pad up       | Double-tap D-pad up       |
| Lower attacking/defensive level          | Double-tap D-pad down     | Double-tap D-pad down     |
| Quick substitution (ball out of play)    | Select                    | View                      |


Source: [RealSport101](https://realsport101.com/article/pes-2021-controls-complete-guide-goalkeeper-defence-attack-on-ps4-and-xbox-one-dribbling-passing-shooting-tactics-gameplay-season-update).

Remarks:

* Attacking/defensive level: the higher the number, the more players tend to take attacking positions, and vice versa. It can be changed even during set pieces ([Pursuant Media](http://pursuantmedia.com/2020/03/02/how-do-you-change-preset-tactics-in-pes/)). The community advises using the extreme levels (all attack or all defence) only in the last 10 to 15 minutes ([r/WEPES](https://www.reddit.com/r/WEPES/comments/j2136c/gameplay_tips_tricks_thread_pes_21/)).
* Manual offside trap: sources give different D-pad directions (PES Mastery says double-tap the forward direction, the Steam keyboard guide says D-pad right). Check the game's Controls menu before sharing.
* Drop the back line: when defending, hold D-pad left to push the whole back line back (PES Mastery).

## Part 7: Things that are not in the PES 2021 Game Plan

Beginners often read old articles or articles about later eFootball versions and look for items that do not exist. Here are the usual sources of confusion.


| Item                                                                        | Reality                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Numbers on Offense, Numbers on Defense                                      | Found in old PES guides (mentioned by PES Mastery), but not in Rigged Wiki's PES 2021 menu list. They were replaced by Support Range, Defensive Line and Compactness.                                                                    |
| Individual Instructions ("Stay Forward", "Cut Inside" style)                | The individual instruction system appears in later eFootball versions and PES Mobile, not in the PES 2021 menu. In PES 2021, player-specific instructions live in Advanced Instructions (Defensive, Anchoring, Counter Target, Tight Marking). |
| Team Playstyle (Quick Counter, Long Ball Counter, ...) as a menu option     | These are pre-packaged settings, tied to managers in myClub and used as the main choice in later eFootball versions. In the PES 2021 Game Plan you adjust the Team Instructions sliders by hand.                                         |


Source: [Rigged Wiki](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical), [PES Mastery - eFootball Tactics](https://pesmastery.com/efootball-tactics-tutorial/), [r/pesmobile](https://www.reddit.com/r/pesmobile/comments/1eadism/detailed_explanation_of_individual_instructions/). In myClub, the formation and the Support Range, Defensive Line and Compactness values are tied to the manager you sign ([myClub Guide - Managers](https://pesmyclubguide.com/managers/)).

## Part 8: Complete setup examples and checklist

The examples below are illustrations based on the principles of the sources above, not official values. Try them and adjust for your team.

### 8.1 Example: counter-attacking team in 4-2-1-3


| Item                  | Preset 1 (Balanced)                          | Preset 2 (Protect a lead)                      | Preset 3 (Chase the game)           |
| --------------------- | -------------------------------------------- | ---------------------------------------------- | ----------------------------------- |
| Formation             | 4-2-1-3                                      | Same base, wingers drop to wide midfield        | Same base, AMF pushed to SS         |
| Attacking Style       | Counter Attack                               | Counter Attack                                 | Possession Game or Counter Attack   |
| Build Up              | Short Pass (or Long Pass)                    | Long Pass                                      | Short Pass                          |
| Attacking Area        | Wide                                         | Wide                                           | Wide                                |
| Positioning           | Maintain Formation                           | Maintain Formation                             | Flexible                            |
| Support Range         | 6 to 8                                       | 6 to 8                                         | 4 to 6                              |
| Defensive Style       | All-out Defence                              | All-out Defence                                | Frontline Pressure                  |
| Containment Area      | Center                                       | Wide                                           | Center                              |
| Pressuring            | Conservative                                 | Conservative                                   | Aggressive                          |
| Defensive Line        | 4 to 5                                       | 3 to 4                                         | 7 to 8                              |
| Compactness           | 8 to 9                                       | 8 to 9                                         | 6 to 7                              |
| Advanced (attack)     | Defensive (DMF), False Winger or Anchoring   | Defensive (DMF and full-backs)                 | Attacking Full-backs, False Winger  |
| Advanced (defence)    | Counter Target (fast striker)                | Swarm the Box or Deep Defensive Line           | Gegenpress, Counter Target          |


Basis for Preset 1: Kazemario ([Kazemario](https://www.kazemario.com/2026/12/best-pes-2021-pc-counter-attack.html)). Basis for Presets 2 and 3: the principles "lower the Defensive Line to protect a lead, raise it when you need a goal" and "only change slightly from the base formation" from [PES Mastery](https://pesmastery.com/pes-tactics-formation-tutorial/).

### 8.2 Example: Tiki-Taka possession

* Attacking Style: Possession Game. Build Up: Short Pass. Attacking Area: Center. Positioning: Flexible. Support Range: 1 to 3.
* Defensive Style: Frontline Pressure. Containment Area: Center. Pressuring: Aggressive. Defensive Line: 7 to 9. Compactness: 6 to 8.
* Advanced: Tiki-Taka, Attacking Full-backs, Gegenpress. Turn off Gegenpress after the 70th minute to save stamina.

Source: [Kazemario](https://www.kazemario.com/2025/12/how-to-set-up-pes-2021-ps4-tiki-taka.html).

### 8.3 Countering common online tactics (PES Mastery)


| Situation                                                                         | What to do                                                                                                                                                                                       |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Opponent presses extremely high (Frontline Pressure, Aggressive, high Defensive Line) | Quick short passes to unmarked players, pass backwards, raise Support Range and lower Compactness to stretch the shape. Use lofted balls for fast strikers. They will tire and cannot keep it up for long. |
| Opponent "parks the bus" (low Defensive Line, packed defence)                     | Shoot from distance to draw the defence out, pass backwards to lure them into pressing, avoid committing too many players because of counters.                                                  |
| Opponent wastes time when leading                                                 | Set Frontline Pressure, Aggressive, highest Defensive Line, push many players forward, consider marking every opponent.                                                                         |
| Opponent specialises in through balls and lofted through balls                    | All-out Defence, lowest Defensive Line, mark the strikers, use fast centre-backs. The community also uses odd formations with many defenders (up to 6 or 7 defensive players).                 |


Extra note from PES Mastery: online you often meet "unrealistic" formations that exploit the engine; their article is only a reference from the days when PES online was active.

### 8.4 Checklist before every match

1. Go to Support Settings, choose Choose Manually, turn on Switch Preset Tactics.
2. Check the form arrows and stamina of the starting lineup.
3. Pick a suitable base formation, do not deform it too much.
4. Set Team Instructions in possession (5 items) and out of possession (5 items) to match your style and players.
5. Choose up to 4 Advanced Instructions and remember the buttons to toggle them.
6. Create Preset 2 (protect a lead) and Preset 3 (chase the game) with Copy Preset Tactics, then adjust slightly.
7. Set the free-kick takers (long, short, second taker), left and right corners, penalties.
8. Choose up to 3 players to join the attack at set pieces.
9. Decide on Auto Offside Trap, Auto Substitution, Auto Change Preset Tactics.
10. During the match: set Mark Settings for the opponent's star.

## References

Official or near-official sources

* [Konami - PES 2019 Online Manual, Game Plan Settings](https://dds.konami.com/games/manual/pes2019/PC/en-us/plan.html) (Game Plan structure, Preset Tactics, Fluid Formation, Advanced Instructions)
* [Rigged Wiki - Pro Evolution Soccer 2021/Tactical](https://implyingrigged.info/wiki/Pro_Evolution_Soccer_2021/Tactical) (lists every PES 2021 menu item)

Community guides

* [PES Mastery - Tactics and Formation Tutorial](https://pesmastery.com/pes-tactics-formation-tutorial/)
* [PES Mastery - Advanced Instructions](https://pesmastery.com/pes-advanced-instructions/)
* [myClub Guide - Advanced Instructions](https://pesmyclubguide.com/advanced-instructions/) and [Managers](https://pesmyclubguide.com/managers/)
* [FIFPlay - PES 2021 Formations](https://www.fifplay.com/pes-2021-formations/)
* [Operation Sports - Wing Rotation](https://www.operationsports.com/pes-2021-wing-rotation-strategy-guide/)
* [Magic Game World - Set Pieces](https://www.magicgameworld.com/efootball-pes-2021-set-pieces-explained/)
* [RealSport101 - Controls](https://realsport101.com/article/pes-2021-controls-complete-guide-goalkeeper-defence-attack-on-ps4-and-xbox-one-dribbling-passing-shooting-tactics-gameplay-season-update)

Blog and forum opinions (verify in the game)

* [Kazemario - counter-attack](https://www.kazemario.com/2026/12/best-pes-2021-pc-counter-attack.html) and [tiki-taka](https://www.kazemario.com/2025/12/how-to-set-up-pes-2021-ps4-tiki-taka.html)
* [Evo-Web - Tactical adjustments](https://evoweb.uk/threads/pes-2021-tactical-adjustments-for-more-of-a-midfield.87202/)
* [r/WEPES - tips thread](https://www.reddit.com/r/WEPES/comments/j2136c/gameplay_tips_tricks_thread_pes_21/)

Things to check in the game yourself before sharing: the exact names of the 14 formations, the D-pad direction of the manual offside trap, the direction of the Compactness slider, and the exact location of Mark Settings in the menu.
