---
name: open-shop
description: Turn the sample shop into the owner's own jewelry shop. Fits the name, logo text, colors, copy, products, materials, contact details, tab titles and share image to the brand, connects database and storage, copies the products, detail pages, photos, stock, layering photos, gift wrapping, banners and home sections into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their shop, connect a database or storage, edit products in the admin, start selling, take real orders or logins, or asks why the admin is empty or an order was not received.
---

# Open the shop

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-shop`, and
their cart and orders stay in their own browser. This skill makes that sample the
owner's shop, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 브랜드에 맞게 바꿔 줘": fit the shop first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new products (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SHOP_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/shop-info.ts`. Note what is filled in, what is blank and what still says
   CORDE or a placeholder. If the shop is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), a logo and
   product photos if they have any, and the admin login ID and password (step 9). Do not
   ask again for what was given. If the owner says to decide or leaves something open,
   keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the shop to the business.** Change every place in the table below, then open the
   home, one product, `/layer`, `/gift`, the cart and the order sheet at 1440px and 390px.
   `grep -rni "corde\|코르드" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the
   shop copied in, and the site switched to the real shop at the end. The setup message or
   a request to connect is the approval for the remaining steps, migration included: go
   on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/shop-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the shop.** Run `pnpm seed:catalog`. It uploads the photos and registers the
   categories, products with their detail pages, layering pictures, options and stock,
   banners, home sections, the layering photos with their spots and the gift wrapping.
   It never overwrites a product the owner edited or a saved home.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SHOP_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `SHOP_NAME`, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one product, `/layer`
   and the admin product list with what you checked in step 3 (or the sample). Run
   `pnpm run validate` and `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, silver purity or plating; never claim that silver does not tarnish or cause
allergies. Leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name and logo text, one-line intro, contact, address, opening hours, business numbers | `src/lib/shop-info.ts`. Header, footer, app name and tab titles follow it. The logo hangs each letter of the name on the chain, so it works with any short name. |
| Tab titles and search descriptions | `title` in `src/lib/seo/site-config.ts`, `metadata` in `src/app/(app)/(top-level)/products/page.tsx`, `src/app/(app)/(detail)/layer/page.tsx` and `gift/page.tsx` |
| Categories, products, prices, options, detail pages, banners, home sections | `src/lib/sample-shop/items.ts`. Replace the sample products; do not mix them with real ones. A banner needs a tall 2:3 photo and a 5:4 photo for phones. |
| Material and plating | `silver()` in the same file fills the first two facts of every product with sample values. Write only what the owner gave. |
| Ring sizes, chain lengths | `sizes`, `lengths`, `wrists` and their tables in the same file. Keep the `45cm` form: layering reads the length from it. |
| Layering | `wear` of each product and `fitting` at the end of the same file. Owner photos need a transparent background. Without them remove `wear`: the product leaves `/layer`. Without any fitting photo the page and its links disappear. |
| Gift wrapping, engraving | `gift-wrap` in the same file and `wrapItem`. Without wrapping, remove the product and set `wrapItem` to "". Engraving is not built in: add it as an option of the product and say in its description how to send the text. |
| Shipping fee | `SHOP_SHIPPING_FEE`, `SHOP_FREE_SHIPPING_THRESHOLD` (live), the same numbers at the top of `src/lib/sample-shop/visitor.ts` (sample) |
| Colors | The `:root` block under "가게 테마" in `src/app/globals.css`, `themeColor` in `src/lib/pwa/config.ts`. Keep text contrast at 4.5:1 or more. |
| Heading font | The `@fontsource` package imported in `src/app/layout.tsx` and `.storybook/preview.tsx`, and `--display-font` |
| Photos | `public/sample/`. Set sizes other than 1000×1250 in `pictureSizes`. The first photo of a product has a transparent background. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Chain of the logo | `public/brand/chain.webp`, a straight strip with a transparent background |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any product is registered. |
| The shop is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SHOP_MODE` out, publish, finish step 7, then switch again. |
| The home or a product did not change on a rerun | Intended: saved homes and existing products are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live shop looks like the one just checked. Give the full admin address and say where things are:
  상품과 SKU → 수정 for photos, options, prices, 상세페이지 and its 겹쳐 보기; 상품과 SKU →
  카테고리 관리 for category names and photos; 재고 for stock; 연결 설정 for banners, home
  sections, 겹쳐 보기 사진 and 선물 포장 상품.
- Whatever is still a sample (prices, silver purity, plating, sizes, stock, business details) must be
  replaced before selling. Each detail page says so at the bottom until the
  owner clears "맨 아래 안내".
- Orders open only after payment is set up. Until then checkout says payment is being
  prepared. When asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds: an empty database shows an empty shop.
- Do not edit `src/lib/sample-shop` to change a live shop. Use the admin.
- Do not delete `src/lib/sample-shop` or `public/sample`: stories and tests use them.
