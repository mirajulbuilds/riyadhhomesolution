# Tracking setup (Google Tag Manager, Analytics and Ads)

This guide is for the shop owner. No coding is needed: everything is done in Google's own
websites. Take it one part at a time; each part works without the next one.

**What the website already does.** Every time a visitor taps WhatsApp, taps Call, taps "Get
directions", sends the "Request a visit" form or sends a review, the website records an *event*.
Google Tag Manager (GTM) is the free Google tool that picks those events up and passes them to
Google Analytics and Google Ads. Until a GTM ID is added, the website loads no tracking at all.

| Event name | When it happens |
|---|---|
| `whatsapp_click` | Any WhatsApp button or link (also when the "Request a visit" form opens WhatsApp) |
| `call_click` | Any Call button or phone-number link |
| `directions_click` | "Get directions" (Google Maps) |
| `contact_form_submit` | The "Request a visit" form on the Contact page |
| `review_submit` | A review sent from the Reviews page |

Each event also carries five details: `language` (ar or en), `page_type` (home, category,
service, contact, …), `category` (for example plumbing), `service` (for example
mixer-tap-replacement) and `link_location` (where the button was: header, hero, sticky_bar,
service_card, cta_band, footer, …).

---

## Part 1: create the GTM container and give the ID to the website

1. Open <https://tagmanager.google.com> and sign in with the shop's Google account.
2. **Create Account**. Account name: `Riyadh Home Solution`. Country: Saudi Arabia.
3. Container name: `riyadhhomesolution.com`. Target platform: **Web**. Press **Create** and accept
   the terms.
4. A window with code appears. You do not need the code: close it. At the top of the page you
   see an ID that looks like **GTM-XXXXXXX**. Copy it.
5. Give the ID to the website:
   - Open <https://dash.cloudflare.com> → **Workers & Pages** → **riyadhhomesolution** →
     **Settings** → **Builds** → **Variables and secrets** → **Add**.
   - Type: `Variable`. Name: `VITE_GTM_ID`. Value: the ID you copied. Save.
   - Go to the **Deployments** tab → **New deployment** (or press "Publish changes" in the admin
     panel). After about two minutes the website loads your container.

To check: open the website, right-click → **View page source** is *not* enough (GTM is added a
moment after the page opens). Use Part 5 instead.

## Part 2: Google Analytics (GA4)

1. Open <https://analytics.google.com> → **Admin** (gear icon) → **Create** → **Property**.
   Name: `Riyadh Home Solution`. Time zone: Saudi Arabia. Currency: SAR.
2. Choose **Web**, enter `https://riyadhhomesolution.com`, press **Create stream**.
3. Copy the **Measurement ID** (it looks like **G-XXXXXXXXXX**).
4. Back in GTM: **Tags** → **New** → name it `GA4 – Configuration`.
   - Tag type: **Google Tag**. Tag ID: paste the Measurement ID.
   - Trigger: **Initialization – All Pages**. Save.

### The five events

First create the five details as variables (once):

1. GTM → **Variables** → **User-Defined Variables** → **New** → type **Data Layer Variable**.
2. Data Layer Variable Name: `language`. Name the variable `dlv – language`. Save.
3. Repeat for `page_type`, `category`, `service` and `link_location`.

Then one trigger and one tag per event. For `whatsapp_click`:

1. **Triggers** → **New** → type **Custom Event**. Event name: `whatsapp_click`. Name it
   `event – whatsapp_click`. Save.
2. **Tags** → **New** → type **Google Analytics: GA4 Event**.
   - Measurement ID: your G-XXXXXXXXXX.
   - Event Name: `whatsapp_click`.
   - Event Parameters: add five rows: `site_language` → `{{dlv – language}}`, `page_type` →
     `{{dlv – page_type}}`, `category` → `{{dlv – category}}`, `service` → `{{dlv – service}}`,
     `link_location` → `{{dlv – link_location}}`. (The first row is named `site_language`, not
     `language`: Google keeps `language` for the visitor's browser language and would overwrite
     it instead of storing the site language as its own detail.)
   - Trigger: `event – whatsapp_click`. Name the tag `GA4 – whatsapp_click`. Save.
3. Repeat steps 1–2 for `call_click`, `directions_click`, `contact_form_submit` and
   `review_submit` (same five parameters each time).

Finally, in Google Analytics → **Admin** → **Events**, mark `whatsapp_click` and `call_click`
as **key events** once they have appeared (this can take a day).

Page views need nothing more: the Google Tag counts them, including when a visitor moves between
pages of the site (keep "Page changes based on browser history events" switched on in the web
stream's **Enhanced measurement** settings; it is on by default).

## Part 3: Google Ads conversions

**Done 2026-12-08** in the business Google account's "Main Ad Account" (Conversion ID
`AW-346501789`, currency SAR). Conversion actions `WhatsApp click` and `Call click` (category
Contact, primary) and `Directions click` (category Get directions), each Count **One**. GTM
version 4 "Google Ads conversions (WhatsApp, Call, Directions)" added `Ads – WhatsApp click`,
`Ads – Call click`, `Ads – Directions click` and the `Google Ads AW-346501789` tag. GTM insists
on an "Allow user-provided data capabilities" setting for Ads tags: it exists but is switched
**OFF**, so no phone numbers or names from the forms go to Google. Keep it off (see Privacy).
Checked live: a WhatsApp tap on /lp/plumber sends a `pagead/conversion/346501789` hit.
The steps below are kept for reference.

1. In GTM: **Tags** → **New** → type **Conversion Linker** → trigger **All Pages** → name
   `Ads – Conversion Linker`. Save. (It lets Google Ads connect a click on an ad to a later tap on
   WhatsApp.)
2. In Google Ads: **Goals** → **Conversions** → **New conversion action** → **Website** → enter
   the website address → **Add a conversion action manually**.
   - Name: `WhatsApp click`. Category: **Contact**. Value: "Don't use a value". Count: **One**.
   - Choose **Use Google Tag Manager**. Google shows a **Conversion ID** and a **Conversion
     label**: keep the page open.
3. In GTM: **Tags** → **New** → type **Google Ads Conversion Tracking**. Paste the Conversion ID
   and label. Trigger: `event – whatsapp_click`. Name it `Ads – WhatsApp click`. Save.
4. Repeat steps 2–3 for `Call click` (trigger `event – call_click`) and `Directions click`
   (trigger `event – directions_click`).

**Telling ad leads apart in WhatsApp.** Messages that start from the website end with a small tag:
`(WEB-AD)` when the visitor came from an ad, `(WEB)` otherwise. Nothing to set up; just look at
the end of the message.

## Part 4: publish the container

Nothing in GTM is live until you press **Submit** (top right) → **Publish**. Give the version a
name such as `First setup`. Do this again after every change.

## Part 5: check that it works

1. In GTM press **Preview**, enter `https://riyadhhomesolution.com` and press **Connect**. The
   website opens in a new tab with a small "Tag Assistant Connected" box.
2. On the website, tap a WhatsApp button (you can close WhatsApp again).
3. Go back to the Tag Assistant tab. In the left column you should see `whatsapp_click`. Click it:
   under **Tags Fired** you should see `GA4 – whatsapp_click` (and `Ads – WhatsApp click` when
   Part 3 is done). Under **Data Layer** you see the five details.
4. Do the same for Call and for "Get directions".
5. In Google Analytics → **Reports** → **Realtime** the same events appear within a minute.

## If something does not work

- **Nothing appears in Preview.** The website has no GTM ID yet, or the ID was typed wrongly.
  It must look exactly like `GTM-` followed by letters and digits. After changing it in
  Cloudflare, make a new deployment.
- **The event appears but no tag fires.** The trigger's event name must be spelled exactly like
  the table at the top (small letters, underscore).
- **Events work in Preview but not for real visitors.** The container was not published
  (Part 4).
- **An ad blocker** hides Google Tag Manager on your own phone or computer. Test in a browser
  without one.

## Privacy

The website sends no names, phone numbers or message texts to Google: only which button was
tapped and where. The form texts go to WhatsApp only. The Privacy Policy page already says that
the site measures visits; keep it in line with what you switch on here.
