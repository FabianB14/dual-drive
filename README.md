# Dual Drive

A browser game for our cognitive psychology presentation on video games and cognitive control in older adults. It's a simplified version of the NeuroRacer task from Anguera et al. (2013).

**Play:** https://fabianb14.github.io/dual-drive/
**QR code for the projector:** https://fabianb14.github.io/dual-drive/qr.html

## How it works

- **Round 1, signs only:** the car drives itself. Press SIGN only for green circles and ignore the other signs. This tests inhibition.
- **Round 2, drive + signs:** the same sign task while you steer to stay on the road. This is multitasking.
- **Result:** your *multitasking cost*, which is how much slower your average reaction time was in round 2 than in round 1.

### Bonus rounds (optional)

After round 2, players can keep going. Each bonus round is harder:

| Round | What changes | Cognitive skill it pushes |
| --- | --- | --- |
| Bonus 1: Faster | Faster road, sharper curves, signs disappear sooner | Processing speed |
| Bonus 2: Moving signs | Even faster, narrower road, signs appear anywhere in the sky | Spatial attention |
| Bonus 3: Rule switch | The target flips between the green circle and the yellow diamond every 7 seconds | Shifting (task switching) |

Players can add their score to the class board after round 2 or after any bonus round. The board shows the furthest round each player reached, and a player's entry updates in place as they go further. Players who reach a later round rank higher, and ties go to the lower multitasking cost. The class average always uses the round 2 cost, so everyone is compared on the same task.

Controls: on-screen Left / Sign / Right buttons, or the arrow keys and Space on a keyboard.

The class board is shared: every phone that plays sends its score to one Google Sheet, and every screen shows the same live board. There's no reset button in the game. To clear the board, delete the rows in the sheet. Setup steps are in [`leaderboard/SETUP.md`](leaderboard/SETUP.md). Until `BOARD_URL` in `index.html` is filled in, scores save on each device only.

## Files

- `index.html`: the game (one self-contained page, no build step)
- `qr.html` and `qr.svg`: a full-screen QR code that links to the game
- `leaderboard/Code.gs`: the Google Apps Script that stores the shared class board in a Google Sheet
- `leaderboard/SETUP.md`: how to connect the shared board (about 5 minutes)

## Hosting

GitHub Pages serves the `main` branch from the repo root (Settings › Pages › Deploy from a branch › `main` / root).

## Reference

Anguera, J. A., Boccanfuso, J., Rintoul, J. L., Al-Hashimi, O., Faraji, F., Janowich, J., Kong, E., Larraburo, Y., Rolle, C., Johnston, E., & Gazzaley, A. (2013). Video game training enhances cognitive control in older adults. *Nature, 501*(7465), 97–101. https://doi.org/10.1038/nature12486
