DOOMSDAY RECON - DRONE FLIGHT SIMULATOR
=======================================
OPTION A - Shared leaderboard (recommended, needs Node.js from nodejs.org)
  1. Open a terminal in this folder and run:   node server.js
  2. Open http://localhost:8000
  3. Friends on the same Wi-Fi open http://<your-computer-IP>:8000
  Everyone's scores go to one shared leaderboard (saved in scores.json).

OPTION B - Offline, single player
  Double-click index.html. Leaderboard is saved only in this browser.

Controls
  T takeoff | L land | W A S D move | Space up | Shift down | Q E turn
  Hold F or click to fire homing lightning; it locks directly onto the Doom Bot regardless of facing. The target marker points toward it. | V camera view | X clear trail | R restart | B leaderboard | mouse drag orbit, wheel zoom
  Gamepad: left stick moves, right stick looks/orbits camera, triggers descend/climb, A takeoff, B land, X fire, Y camera view

Game
  Defeat the DOOM BOT (2000 HP). Your lightning does 25 damage (80 hits). Your drone has 500 HP; the bot's plasma orbs do 10 damage, increasing to 85 when the bot has less than 80 HP.
  Victory bonus: +500 plus 5 points per HP you have left. Tree/ground crashes still destroy you instantly.
  Enter a player name and fly. Score = distance flown + time alive.
  Hitting a tree, the ground, or running out of battery = CRASH.
  Landing safely with L gives +100 bonus.
