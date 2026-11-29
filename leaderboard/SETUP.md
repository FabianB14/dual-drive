# Connect the shared class board

The class board saves everyone's scores to a Google Sheet you own. It takes about 5 minutes, once.

## 1. Make the sheet

1. Go to [sheets.new](https://sheets.new) and name the sheet **Dual Drive Leaderboard**.

## 2. Add the script

1. In the sheet, open **Extensions › Apps Script**.
2. Delete the starter code, paste everything from [`Code.gs`](Code.gs), and click **Save**.

## 3. Deploy it as a web app

1. Click **Deploy › New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
4. Click **Deploy**, then **Authorize access** and pick your Google account.
5. Google will say the app isn't verified, because you wrote it yourself. Click **Advanced › Go to Dual Drive Leaderboard (unsafe)**, then **Allow**.
6. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/.../exec`.

## 4. Connect the game

Paste the URL into `index.html` on the line:

```js
const BOARD_URL = '';
```

Commit the change and GitHub Pages updates in a minute or two. The board's status line turns green and says **Live** when it's connected.

## Resetting the board

There's no reset button in the game, so nobody in class can wipe it. To clear it before class (for example, after testing), open the sheet's **Scores** tab and delete every row under the header. You can also delete a single row there to remove one score.

## If you change the script later

Use **Deploy › Manage deployments › Edit › Version: New version › Deploy**. That keeps the same URL. A brand-new deployment gets a new URL, which you'd have to paste into `index.html` again.
