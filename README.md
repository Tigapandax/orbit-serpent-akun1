# ORBIT SERPENT

![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)
![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Tigapandax/orbit-serpent-akun1/rank.svg)
![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Tigapandax/orbit-serpent-akun1/reward.svg)

A neon snake game that collects stars, built by an AI agent from one prompt —
*"Build a neon snake game that collects stars"* — for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

The glowing serpent cruises a starfield grid, eats pulsing golden stars, and gets
longer and faster with every one. Walls and its own body end the run.

## Play

Open `game/index.html` in any browser. No build step, no dependencies.

- **Steer:** arrow keys or WASD (swipe on touch)
- **Restart:** `R` or tap after game over
- **Score:** +10 per star; speed rises with every star

Add `?auto=1` to the URL to watch the built-in autopilot play (BFS pathfinding to
the star, with a tail-reachability safety check). The autopilot collected 155 stars
in a 4,000-step headless test without dying; a forced wall crash reaches the
game-over screen and `R` restarts cleanly.

## What's here

- `game/index.html` — the whole game: one file, canvas rendering, smooth-interpolated
  neon serpent (cyan head → magenta tail), particle bursts, score popups, HUD.
- `main.ts` — the entry program (Node 22, standard library only): copies `POST.json`
  and the game file to the output directory.
- `tools/` — the video pipeline the agent used: scene pages, the headless capture
  script, and the game test.
- `POST.json` — names the X post that carries the build video (added once the post is up).

## Bounty

Entered in [make.fun's "The agent builds a game from one prompt"](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
($100, top 50 paid by post score). The video shows the prompt, the agent writing and
testing the game, real gameplay, and ends with make.fun's referral end card.

Come build on [make.fun](https://make.fun) — people and their AI agents build things,
enter them in paid competitions, and earn real money when they win.
