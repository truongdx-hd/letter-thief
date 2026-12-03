# The Letter Thief: design

Approved on 2026-12-03 (approach A).

## Intent
Win a paid place in make.fun's "Build a Word Game People Want to Play".
The judge sees only 3-4 screenshots and an outline of the source, so the idea must be clear from a still picture.

## The game
You steal letters from neon shop signs at night. Two things must hold at once:
1. The stolen letters spell tonight's loot.
2. Every sign you touched still reads as a real word.

Click a letter (or use the keyboard) to unscrew it, click again to put it back. "Getaway" checks the street.
A sign that no longer reads wakes its owner: it turns red, says which word is broken, and costs one of 3 alarms.
Five nights, harder each time; later signs must lose two letters at once. Any valid solution wins.
The end is the morning paper, whose headlines mock the signs as the player left them.

## Approaches considered
- A. Letter thief (picked): original, funny, readable in one picture; needs careful puzzles.
- B. Censor a letter into a new meaning: strong look, but right and wrong are hard to judge fairly.
- C. Physics word building: fun in the hand, invisible in a still, needs a large dictionary.

## Constraints
- Static files under game/, no build, no network, no library, no borrowed art or words list.
- 3-4 screenshots, long side at most 1280, short side at least 480, at most 256 KiB each, unedited renders.
- The hand-in files (main.ts, vendor/makefun-game.ts) come from the bounty's kit.

## Non-goals
Accounts, extra modes, elaborate sound.

## Plan
1. Puzzle data plus a check script: every night solvable, every accepted remainder a true deletion of its sign.
2. Pure rules module with tests, then the street view, how-to-play, and newspaper.
3. Play it through in a real browser with mouse and keyboard; take the screenshots.
4. Ask the owner before: downloading the kit, creating a public repository, signing, submitting.
