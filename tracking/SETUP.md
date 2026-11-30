# Tracking visitors and product interest

The website can record what visitors do in two places. Use one or both.

| | Google Sheet | Google Analytics 4 |
|---|---|---|
| Best for | Showing your professor exact numbers and a row for every action | Visitor reports: countries, devices, where visitors came from |
| Shows | Page views, unique visitors, brand panels opened, details viewed, add-to-cart, orders, language | Users, sessions, countries, devices, add-to-cart and purchase events |
| Setup | About 10 minutes | About 5 minutes; data appears after up to 24 hours |

Nothing personal is recorded. No names, phone numbers or addresses are sent. Each browser gets a random ID (for example `v-k3j9x2ab`) only so that unique visitors can be counted.

---

## Part 1: Google Sheet (recommended)

1. Go to **sheets.google.com** and create a blank spreadsheet. Name it "Kitchen Hub tracking".
2. Click **Extensions > Apps Script**.
3. Delete the code already there. Open `tracking/google-apps-script.gs` from this folder, copy all of it, and paste it in. Click **Save** (the disk icon).
4. In the menu at the top that says `doPost`, choose **setup**, then click **Run**.
   - Google asks for permission the first time. Click **Review permissions**, choose your account, then **Advanced > Go to project (unsafe) > Allow**. "Unsafe" only means Google hasn't reviewed your own script.
   - Go back to the spreadsheet. It now has a **Summary** tab and an **Events** tab.
5. Back in Apps Script, click **Deploy > New deployment**.
   - Click the gear icon next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy** and copy the **Web app URL**. It ends in `/exec`.
6. Open `js/tracking.js` and paste the URL between the quotes:
   ```js
   var GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfy.../exec";
   ```
7. Open the website, click around and add something to the cart. New rows appear in **Events** within a few seconds, and **Summary** updates by itself.

**Changed the script later?** Use **Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy**. The URL stays the same.

**Before you present:** your own test clicks are counted too. Delete the test rows in **Events** (keep row 1, the headers) right before you share the site.

**Want a chart?** In **Summary**, select a table (for example "Page views per day"), then **Insert > Chart**.

---

## Already set up the sheet before? Update it for the waitlist

1. Open your sheet > **Extensions > Apps Script**.
2. Select all the old code, delete it, and paste the new `tracking/google-apps-script.gs`. Click **Save**.
3. Choose **setup** in the menu at the top and click **Run**. This adds the **Sign-ups** tab and the new Summary rows. Your existing Events rows are kept.
4. Click **Deploy > Manage deployments**, click the pencil icon, set **Version** to **New version**, then click **Deploy**. Your URL stays the same, so `js/tracking.js` doesn't change.

The **Sign-ups** tab gets one row each time someone joins the waitlist or reserves an order: name, phone, city, what they want next or what they reserved. It only fills in when the person ticks the consent box.

---

## Exchange rate (MMK prices)

Prices on the website are stored in US dollars and shown in MMK by default. The rate comes from the **Settings** tab, cell **B2** (starts at 4500).

To turn it on, update the Apps Script code (same 4 steps as above: paste the new code, run **setup**, then **Manage deployments > New version > Deploy**). After that, change **B2** whenever the rate changes, and the website uses it the next time a page is opened. If the sheet can't be reached, the website uses the rate in `js/products.js` (`EXCHANGE_RATE`).

Later, with a real database, the rate can be stored there (or updated daily from a currency service) and the website reads it the same way.

---

## Part 2: Google Analytics 4 (optional)

1. Go to **analytics.google.com** and click **Start measuring**.
2. Create an account and a property (name: Kitchen Hub, time zone: yours, currency: USD).
3. Choose **Web** as the platform. Enter your GitHub Pages address (for example `yourname.github.io/kitchen-haven`).
4. Copy the **Measurement ID**. It looks like `G-AB12CD34EF`.
5. Paste it into `js/tracking.js`:
   ```js
   var GA_MEASUREMENT_ID = "G-AB12CD34EF";
   ```
6. Upload the site to GitHub Pages again.

Where to look in Google Analytics:
- **Reports > Realtime**: people on the site right now. This is the quickest way to check it works.
- **Reports > Engagement > Events**: counts of `add_to_cart`, `view_item`, `purchase` and more.
- **Reports > User attributes / Tech**: countries and devices.

Google Analytics only works on the published site (GitHub Pages), not when you open `index.html` straight from your computer. The Google Sheet works in both cases.

---

## What gets recorded

| Event | When |
|---|---|
| `page_view` | Someone opens the website |
| `view_brands` | Someone clicks a category to compare brands |
| `view_details` | Someone opens a product's details window |
| `add_to_cart` | Someone clicks Add / Add to cart |
| `order_placed` | Someone reserves an order (products and total only; their name and phone go to the Sign-ups tab) |
| `feedback` | Someone answers the quick poll |
| `switch_language` | Someone switches between English and Burmese |


## Real orders (new)

The website checkout now sends real orders to a tab called **Orders**.
After you paste the updated `google-apps-script.gs`, you must deploy again:
Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
The URL stays the same. The first order creates the Orders tab by itself.

Use the grey columns on the right (date paid, payment evidence, delivery evidence, feedback,
relationship to team, consent) to build your Customer Verification Portfolio.
