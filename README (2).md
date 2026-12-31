# EverGreen

A small editorial site for six real Irish country houses, split into two price bands, plus a separate identity manual.
Plain HTML, CSS and JavaScript. No build step, no framework, no external fonts beyond Google Fonts.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, search, the collection, listings in two price bands, quote, FAQ, closing band |
| `property.html` | Muckross House: hero, facts bar, about, gallery, enquiry form, features |
| `system.html` | Identity and design system: logo, colour, type, buttons, components, applications |

`system.html` is deliberately independent: it loads `assets/css/system.css` and shares nothing with the site's own stylesheet.

## The six houses

All six are real, and every photograph shows the house it is filed under. The listings are split by price: above €1M (the great houses) and below €1M (the quieter ones).

| House | Where | Built | Band | Notes |
| --- | --- | --- | --- | --- |
| Castletown House | Celbridge, Co. Kildare | 1722 | Above €1M | Palladian, built for William Conolly; centrepiece of an 800-acre (320 ha) estate |
| Muckross House | Killarney, Co. Kerry | 1843 | Above €1M | Tudor revival by William Burn, on the Muckross peninsula, 6 km from Killarney; given to the nation in 1932 |
| Bantry House | Bantry, Co. Cork | c. 1710 | Above €1M | House and terraced gardens above Bantry Bay, held by the White family since the mid-18th century |
| Ballymaloe House | Shanagarry, Co. Cork | Georgian | Below €1M | Country house with traces of a 15th-century castle in its walls; a restaurant since 1964 |
| Lisnavagh Estate | Rathvilly, Co. Carlow | Victorian | Below €1M | Seat of the McClintock-Bunbury family, Barons Rathdonnell |
| Castle Durrow | Durrow, Co. Laois | 18th century | Below €1M | Pre-Palladian house with formal gardens; its crenellated corner tower is the photograph used here |

Facts are taken from the houses' Wikipedia articles. **Prices and availability are illustrative**: this is a design concept, and the site says so in the listings note and in the footer.

## Photo credits

| File in `assets/img` | Source (Wikimedia Commons) | Author | Licence |
| --- | --- | --- | --- |
| `property-hero.jpg`, `gallery-1.jpg`, `gallery-3.jpg`, `feat-1.jpg`, `feat-3.jpg`, `feat-4.jpg` | Ireland Muckross House BW 2025-09-12 (series) | Berthold Werner | CC BY-SA 4.0 |
| `gallery-2.jpg`, `feat-2.jpg` | Ireland Muckross House BW 2025-09-12 17-03-11 | Berthold Werner | CC BY-SA 4.0 |
| `listing-castletown.jpg` | Jun2024. Castletown House, Celbridge, Co Kildare, Ireland 02 | Wikimedia Commons contributor | CC0 |
| `listing-bantry.jpg` | Bantry Bantry House Exterior South Side 2 | Zairon | CC BY 4.0 |
| `listing-ballymaloe.jpg` | Midleton - Ballymaloe House - 20180813134359 | ReubenGrayPhoto | CC BY-SA 4.0 |
| `listing-lisnavagh.jpg` | Frontal view of Lisnavagh Estate | Philip Bentley | CC BY-SA 3.0 |
| `listing-durrow.jpg` | Durrow Castle corner tower | A.-K. D. | CC0 |
| `hero-home.jpg` | Pexels (photo 28681443) | Pexels contributor | Pexels licence |
| `exclusivity.jpg`, `cta-bg.jpg` | Pexels | Pexels contributors | Pexels licence |

Images were resized and cropped for the layout; no other changes were made. CC BY and CC BY-SA files keep their licence and require the credit above to stay with them.

## Map

The two maps (the band on the home page and the modal behind "Open the map") are drawn from Natural Earth 1:10m admin-0 map units, which is public domain: no permission needed, credit given as a courtesy. The island outline is Ireland plus Northern Ireland, projected equirectangular, and the six markers use the coordinates of the houses from their Wikipedia entries. Each marker is a link: choosing one scrolls to that house in the listings (and closes the modal).

| House | Latitude | Longitude |
| --- | --- | --- |
| Castletown House, Celbridge | 53.3491 | -6.5304 |
| Muckross House, Killarney | 52.0178 | -9.5017 |
| Bantry House, Bantry | 51.6770 | -9.4650 |
| Ballymaloe House, Shanagarry | 51.8648 | -8.0768 |
| Lisnavagh Estate, Rathvilly | 52.8520 | -6.6720 |
| Castle Durrow, Durrow | 52.8460 | -7.4012 |

A 50 km scale bar is drawn from the same projection.

## Units

Metric throughout: hectares for land, kilometres for distance, euro for prices. There is no square footage and no acre anywhere in the copy.

## Running it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Credits and limits

Design concept, not an estate agency. The enquiry form is client-side only and posts nowhere.
