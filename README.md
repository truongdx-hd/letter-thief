# letter-thief

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/22026541-dxtruong/letter-thief/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/22026541-dxtruong/letter-thief/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**The Letter Thief** is a word game about robbing neon shop signs. The letters you steal must spell tonight's loot, and every sign you touch must still read as a real word. Five streets, about five minutes, and a morning paper that mocks whatever you left behind.

![A heist in progress](screenshots/1-heist.jpg)

Click a letter, or use the arrow keys and Space, to steal it or put it back. Enter makes the getaway, H asks for a tip-off, R shows the rules, M mutes.

`game/src/nights.js` holds the puzzles and `game/src/heist-rules.js` the rules. `node --test tests/nights.test.mjs` proves every night can be solved, and `node tools/play-and-capture.mjs` plays the whole game in a browser and takes the screenshots.

## Run it

```sh
python -m http.server 8080 -d game
# then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=dp5e49tx&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
