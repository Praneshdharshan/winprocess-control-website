# Win Process Control Engineering — Website (Next.js)

The complete company website (Home, About, Products, Product detail, Contact,
enquiry email, WhatsApp, light/dark themes, SEO) rebuilt on **Next.js 15**
(App Router). Both the website **and** its API run in this one Next.js app —
no separate backend and **no database**.

- Framework: Next.js 15 + React 18
- Styling: Tailwind CSS (same design as before)
- Enquiries: validated on the server and **emailed** to you (nothing stored)
- Sign-in: none (Google sign-in removed as requested)

---

## 1. Run it on your computer

You need **Node.js 18.18+** (Node 20 recommended) and **Yarn** or **npm**.

```bash
# 1. install dependencies
yarn install          # or: npm install

# 2. (optional) enable real enquiry emails
cp .env.example .env.local
#   then open .env.local and fill in your email values

# 3. start the dev server
yarn dev              # or: npm run dev
```

Open **http://localhost:3000**.

> The site runs and looks exactly the same **without** any email keys — the
> enquiry form just won't send a real email until you add them (step 2).

### Production build (optional)
```bash
yarn build && yarn start
```

---

## 2. Put it on GitHub

Commit this folder and push it to your GitHub repository. Your secret
`.env.local` is ignored by git on purpose (only `.env.example` is committed),
so your email key never ends up public.

```bash
git init
git add .
git commit -m "Win Process website (Next.js)"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## 3. Publish it so anyone can open it (public link)

A pure Next.js app like this hosts best on **Vercel** (free tier available):

1. Go to https://vercel.com and sign in with GitHub.
2. Click **Add New → Project**, pick your repository, and keep the defaults
   (Vercel auto-detects Next.js).
3. Under **Environment Variables**, add the four keys from the table below
   (needed only if you want the enquiry form to send real emails).
4. Click **Deploy**. You get a public `https://your-project.vercel.app` link.
5. (Optional) Add your own domain (e.g. `winprocess.in`) in
   **Settings → Domains**, then set `NEXT_PUBLIC_SITE_URL` to it (for example
   `https://www.winprocess.in`) and redeploy.

> Netlify also works (it supports Next.js). The steps are similar: import the
> repo, add the environment variables, deploy.

---

## 4. Environment variables

Needed to actually **send** enquiry emails. Add them in `.env.local`
locally and in your host's dashboard (Vercel/Netlify) for production.

| Key               | What it is                                                        |
|-------------------|-------------------------------------------------------------------|
| `RESEND_API_KEY`  | API key from https://resend.com (free tier is enough)             |
| `OWNER_EMAIL`     | Where enquiry emails are delivered (comma-separate for several)   |
| `EMAIL_FROM`      | Sender address on a domain verified in Resend, e.g. `enquiry@winprocess.in` |
| `EMAIL_FROM_NAME` | Sender name — `Win Process Control Engineering`                   |
| `NEXT_PUBLIC_SITE_URL` | Public address used in link previews and the sitemap (optional) |

The visitor's email (if they give one) is set as **Reply-To**, so you can just hit reply.
`EMERGENT_EMAIL_KEY` still works as a fallback if you have one.

### Server-side validation (`app/api/enquiries/route.js`)
Every enquiry is checked on the server, whatever the browser sends:
- JSON only, same-origin only, max 10 KB body
- Rate limit: 5 enquiries per IP per 10 minutes
- Spam traps: hidden honeypot field + "filled too fast" timer (bots get a fake success)
- Field rules in `lib/enquirySchema.js` (shared with the form for instant feedback):
  name letters only (2–80), phone 10–15 digits, valid email or empty,
  product must be one from the list, message 10–2000 chars, no HTML, max 2 links
- Unknown fields are rejected; all values are HTML-escaped in the email
- Errors come back per field (`{ detail, errors: { phone: "..." } }`) and show under each input

---

## 5. Project structure

```
app/
  layout.jsx              # global SEO metadata, fonts, theme, shared chrome
  page.jsx                # Home
  about/page.jsx          # About Us
  products/page.jsx       # Products listing
  products/[id]/page.jsx  # Product detail (pre-rendered for every product)
  contact/page.jsx        # Contact
  api/enquiries/route.js  # enquiry form endpoint (server validation + email)
  globals.css             # theme + Tailwind styles
components/                # Header, Footer, cards, modal, WhatsApp, views, ...
context/                   # theme + enquiry modal state
data/site.js               # all company + product content
public/                    # images, brochure, icons, llms.txt
```
