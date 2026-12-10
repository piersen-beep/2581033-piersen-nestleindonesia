# Final Project – Responsive Website with Tailwind CSS

- **Student:** Piersen Matthew George (`2581033`)
- **Approved Original Homepage:** https://www.nestle.co.id/
- **GitHub Repository:** https://github.com/piersen-beep/2581033-piersen-nestleindonesia
- **Live Vercel URL:** https://2581033-piersen-nestleindonesia.vercel.app
- **Custom Domain:** https://piere.web.id (connected directly to the Vercel deployment above)

## Pages Included
1. `index.html` — Replica of the Nestlé Indonesia homepage (hero carousel, business strategy, key figures, interactive brand/product filter, latest news, sustainability cards, career search demo, and FTI UNAI / UNAI Website external links).
2. `biodata.html` — Personal profile, photo (`images/foto-piersen.jpg`), hobbies, skills, and course reflection testimonial.
3. `contact_us.html` — Demonstration student registration form with Demonstration Notice, Validation Rules card, Academic Portals card, and client-side JavaScript validation (`js/contact.js`).
4. `posts.html` — Fetch API integration (`js/posts.js`) loading Post `#33` (matching the last two digits of NIM `2581033`) from `https://jsonplaceholder.typicode.com/posts/33` with loading and error states.
5. `freepage.html` — **Free Content Page** featuring:
   - Quote card (`"by any means necesarry"`) & live Countdown to December 31, 2026 (`js/freepage-extras.js`)
   - 3 playable MP3 songs (`audio/romansa-ke-masa-depan.mp3`, `audio/how-deep-is-your-love.mp3`, `audio/hanya-untuk-mu.mp3` via `js/music.js`)
   - 3 recommended movies with cover posters (`Serendipity`, `A Rainy Day in New York`, `La La Land`)
   - 6-photo gallery with custom captions & `<dialog>` lightbox (`js/gallery.js`)
   - Centered video (`video/kangen-ngeband.mp4` — `"Kangen ngeband"`)
   - Interactive Tic Tac Toe mini-game (`js/freepage-extras.js`)
   - Written Tailwind CSS & testing documentation section (`#tailwind-docs`)

## Tailwind CSS Integration & Responsive Prefixes
- **CDN Integration:** Every page loads Tailwind CSS v4 (`https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4`) and defines keyboard focus accessibility in `@layer base` (`a:focus-visible, button:focus-visible`).
- **Mobile-First Layout & Spacing:** Unprefixed utilities (`flex`, `grid`, `w-full`, `max-w-7xl`, `mx-auto`, `gap-6`, `p-5`, `rounded-2xl`) establish the mobile layout (360–390 px) with zero horizontal scrolling.
- **Responsive Breakpoints:**
  - `sm:` (`>=640px`): displays the top header bar (`hidden sm:block`), expands gallery/countdown grids (`sm:grid-cols-2`, `sm:grid-cols-4`), and aligns buttons side-by-side (`sm:flex-row`).
  - `md:` (`>=768px`): shows desktop navigation (`hidden md:flex`), hides the mobile hamburger button (`md:hidden`), expands form/content grids (`md:grid-cols-2`, `md:grid-cols-3`), and scales headings (`md:text-5xl`).
  - `lg:` (`>=1024px`): expands desktop grids (`lg:grid-cols-3`, `lg:grid-cols-4`, `lg:grid-cols-5`) and sets the Contact Us 2:1 sidebar layout (`lg:grid-cols-3` + `lg:col-span-2`).
- **Interactive States:** Uses `hover:`, `focus:border-green-700`, `focus:ring-4`, `active:scale-95`, `has-checked:`, `transition`, and `duration-200` / `duration-300` / `duration-500`.

## Testing & Verification Notes
- **HTML & Asset Verification:** Verified all 5 HTML pages have balanced tags, zero duplicate IDs, zero empty `src` attributes, and valid local paths for all images, audio MP3 files, and MP4 video.
- **JavaScript Syntax Check:** Verified all 7 JS files (`main.js`, `home.js`, `contact.js`, `posts.js`, `gallery.js`, `music.js`, `freepage-extras.js`) pass `node --check` without errors.
- **Responsive & Functional Checks:**
  - Tested Contact Us validation for missing fields, invalid email format, non-numeric / `<10` digit phone numbers, and successful submission reset.
  - Tested Posts Fetch API loading Post `#33`.
  - Tested Free Content Page media playback, lightbox navigation, countdown ticking, and Tic Tac Toe win/draw/reset logic.
