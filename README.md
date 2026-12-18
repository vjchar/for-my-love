# Happy Birthday, Alaiza 💌

A birthday letter web page: a sealed envelope that counts down to her birthday, a cake to make a wish on, a love letter that types itself, photos that develop when tapped, the reasons I love her, scratch-off love coupons, "open when…" notes, and our song.

Plain HTML, CSS and JavaScript. No build step, so it runs on GitHub Pages as-is.

## Make it yours

Everything personal is in the `CONFIG` block at the top of `script.js`:

- `letter`: the letter text
- `signature`: your name or nickname, shown in script under the letter
- `reasons`: the flip cards, written as `["Front title", "Back text"]`
- `candles`: how many candles are on the cake
- `birthday` / `lockUntilBirthday`: the page stays sealed with a countdown until this moment (her local time). Set `lockUntilBirthday: false` to turn the lock off.
- `photos`: your photos and captions, written as `["photos/file-name.jpg", "Caption"]`. Put the image files in the `photos` folder. The section stays hidden until you list at least one.
- `coupons`: the scratch-off gifts, written as `["Title", "Detail"]`
- `openWhen`: the "open when…" notes, written as `["you miss me", "The note"]`

### Our song

Put your song in this folder and name it exactly `music.mp3`. It starts softly when she opens the envelope, and a small button in the top corner lets her pause it. Without the file, the button simply doesn't appear.

## Preview locally

Serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000/?preview

Adding `?preview` skips the birthday lock so you can see the whole page before December 20. Send her the link **without** `?preview`.

## Deploy to GitHub Pages

1. Create a new **public** repository on github.com (for example `happy-birthday-alaiza`). Don't add a README.
2. In this folder, run:
   ```
   git remote add origin https://github.com/<your-username>/happy-birthday-alaiza.git
   git push -u origin main
   ```
3. On GitHub, open the repository, then go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, **Branch** to `main`, and the folder to `/ (root)`. Click **Save**.
5. After a minute or two the site is live at
   `https://<your-username>.github.io/happy-birthday-alaiza/`
