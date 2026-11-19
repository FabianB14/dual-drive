# Dual Drive

A browser game for our cognitive psychology presentation on video games and cognitive control in older adults. It's a simplified version of the NeuroRacer task from Anguera et al. (2013).

**Play:** https://fabianb14.github.io/dual-drive/
**QR code for the projector:** https://fabianb14.github.io/dual-drive/qr.html

## How it works

- **Round 1, signs only:** the car drives itself. Press SIGN only for green circles and ignore the other signs. This tests inhibition.
- **Round 2, drive + signs:** the same sign task while you steer to stay on the road. This is multitasking.
- **Result:** your *multitasking cost*, which is how much slower your average reaction time was in round 2 than in round 1.

Controls: on-screen Left / Sign / Right buttons, or the arrow keys and Space on a keyboard.

The class board saves scores in the browser on each device. Run it from the presenter's laptop to collect everyone's scores in one place.

## Files

- `index.html`: the game (one self-contained page, no build step)
- `qr.html` and `qr.svg`: a full-screen QR code that links to the game

## Hosting

GitHub Pages serves the `main` branch from the repo root (Settings › Pages › Deploy from a branch › `main` / root).

## Reference

Anguera, J. A., Boccanfuso, J., Rintoul, J. L., Al-Hashimi, O., Faraji, F., Janowich, J., Kong, E., Larraburo, Y., Rolle, C., Johnston, E., & Gazzaley, A. (2013). Video game training enhances cognitive control in older adults. *Nature, 501*(7465), 97–101. https://doi.org/10.1038/nature12486
