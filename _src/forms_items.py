"""Multi-item quote form for /contact: standard inclusions and extras per product.
Source: Plastics Unique price book (PU_Price_Book_All_Lists_v2_CAI.docx, lists A1 to A22, Oct 2026).
Products not covered by a list show no standard line and no extras."""
from shell import *
from catalogue_data import PRODUCTS, GROUP_ORDER

# desc: what comes as standard. sizes: suggestions for the Size box. extras: physical add-ons only
# (print methods live in the Printing list; sizes in the Size box).
def S(desc, sizes=(), extras=(), rings=()):
    return {"desc": desc, "sizes": list(sizes), "extras": list(extras), "rings": list(rings)}
RINGS = [f"2 D-ring {m} mm" for m in (15, 20, 25, 32, 38, 45, 50, 65)] + ["Half lever arch", "Full lever arch", "No rings (folder only)", "Not sure"]
STANDARD = {
    "ring-binders": S("Standard coloured PVC with a 2 D-ring from 15 to 65 mm, or a half or full lever arch.",
        ["A4", "A5", "Custom size"],
        ["3 D-ring", "4 D-ring", "Half clear pocket inside front", "Half clear pockets inside front and back", "Welded business card pocket",
         "Welded CD pocket", "Clear overlay on front, back and spine", "Internal clear pages", "Pen loop"], RINGS),
    "glovebox-wallets": S("Standard PVC. Clear pocket inside front and back, and 4 business card pockets inside.",
        ["250 × 350 mm open flat (standard)", "270 × 370 mm open (flat)", "270 × 405 mm open (flat)", "Custom size"]),
    "travel-wallets": S("Standard PVC. Clear pocket inside front and back.", ["250 × 250 mm open (flat)", "240 × 240 mm open (flat)", "Custom size"]),
    "tab-wallets": S("Standard PVC. Clear pocket inside front and back.", ["160 × 190 mm open (flat)", "Custom size"]),
    "id-tags": S("Conference ID tags in 0.2 mm clear PVC with a clear pocket on one side and 3 lanyard holes. Card wallets have a clear pocket inside front and back.",
        ["Small ID tag 115 × 106 mm", "Large ID tag 115 × 170 mm", "Card wallet 100 × 130 mm open (flat)", "Custom size"]),
    "music-folders": S("Clear diagonal pocket inside front and back, and a business card pocket on the outside front, top right.",
        ["555 × 355 mm open flat (standard)", "A4", "Custom size"]),
    "notebook-covers": S("Standard PVC.", ["Top opening 257 × 85 mm open (flat)", "Side opening 125 × 200 mm open (flat)", "Side opening 140 × 190 mm open (flat)", "A7 notebook cover (74 × 105 mm notebook)", "Custom size"],
        ["Hard cover (with board)", "Clear overlay front and back", "Clear pages", "Spine weld", "Double thickness PVC", "Pen loop", "Notebooks supplied", "Notebooks supplied and inserted"]),
    "tally-books": S("Hard cover with 1200 micron board and a clear pocket inside front and back. Notebook not included.",
        ["Large 198 × 208 mm open (flat)", "Small 150 × 200 mm open (flat)"],
        ["Foam padding", "Swing pockets", "Exercise book cut down and inserted", "Wiro ruled notebook supplied and inserted"]),
    "clipboard-folders": S("Clipboard clip riveted on the front at the top. Standard PVC with 2400 micron board, or 1.4 mm polypropylene with rounded corners.",
        ["A4 320 × 224 mm", "A5 170 × 230 mm", "Custom size"], ["Folder that closes over the clipboard"]),
    "certificate-pockets": S("Opaque PVC back with a clear PVC front.", ["A4", "Custom size"], ["Cord supplied and assembled", "Gold cord"]),
    "pvc-satchels": S("Standard PVC with a business card pocket.",
        ["V-flap 305 × 390 mm plus flap", "Tear drop 250 × 383 mm plus flap", "Zip 285 × 405 mm plus flap", "Job bag 430 × 325 mm with 100 mm flap", "Custom size"],
        ["Velcro dot (22 mm)", "Job bag: A4 pocket one side", "Job bag: A4 pockets both sides"]),
    "polypropylene-satchels": S("Slot closure, supplied flat. 0.38 mm polypropylene as standard.",
        ["A4 box satchel 10 mm", "A4 box satchel 20 mm", "A4 box satchel 30 mm", "A4 box satchel 40 mm", "A4 envelope", "Custom size"],
        ["0.6 mm polypropylene", "0.8 mm polypropylene"]),
    "luggage-tags": S("Standard PVC luggage tag.", [], ["Name card supplied", "Name card supplied and inserted"]),
    "noren-tags": S("Clear pocket with an 18 mm self-adhesive strip.", ["Standard 75 × 100 mm", "Large 130 × 140 mm", "Small 70 × 70 mm"]),
    "presentation-folders": S("Diary and compendium covers in 0.6 or 0.8 mm polypropylene, clear frosted or coloured.",
        ["242 × 170 mm", "148 × 212 mm", "255 × 210 mm", "296 × 210 mm", "296 × 225 mm", "Custom size"], ["0.8 mm polypropylene", "Clear pockets"]),
    "promotional-products": S("Polypropylene business cards 55 × 90 mm, 0.6 mm white with rounded corners. Mouse mats 208 × 234 mm with a non-slip backing and clear pocket.",
        ["Business card 55 × 90 mm", "Mouse mat 208 × 234 mm", "Custom size"], ["0.8 mm business cards"]),
}
ITEMS_MAX = 8
PRINT_OPTS = "".join(f"<option>{o}</option>" for o in ["No print", "Screen print, 1 colour", "Screen print, 2 colours", "Screen print, 3 or more colours",
    "Full colour (CMYK)", "Full colour plus white", "Foil", "Embossing or debossing", "Encapsulated print", "Not sure"])
PRINT_OPTS = '<option value="">Choose one</option>' + PRINT_OPTS
MATERIALS = ["Standard PVC", "Clear PVC", "Leather-look PVC", "Padded PVC", "Polypropylene", "Clear or frosted polypropylene",
             "Transparent coloured polypropylene", "Metallic polypropylene", "Tarp PVC", "Not sure"]
MAT_OPTS = '<option value="">Choose one</option>' + "".join(f"<option>{m}</option>" for m in MATERIALS)


# Plastics Unique PVC colour range (35 colours, plasticsunique.com.au colour swatch, read 27/10/2026). * = pastel surcharge.
PVC_COLOURS = ["Sand White", "Sand Black", "Sea Blue*", "Cool Blue", "Mint*", "Cool Aqua", "Sky Blue", "Ultra Marine", "Royal Blue", "Mikado Blue",
               "Navy Blue", "Portfolio Blue", "Sweet Yellow*", "Yellow", "Gold", "Orange", "Sandstone", "Beige*", "Red", "Hot Red", "Burgundy",
               "Hot Magenta", "Hot Pink", "Peony Pink*", "Lilac*", "Hot Purple", "Lime", "Emerald", "Pine", "Arctic Grey", "Mist Grey",
               "Charcoal Grey", "Silver", "Black", "White"]

def product_select(n):
    opts = ('<option value="">Choose a product</option>'
            '<option data-go="/hospital/" style="font-weight:700">Hospital Ward Range (Sov Services)</option>'
            '<option data-go="/uv-printing/#quote" style="font-weight:700">UV Flatbed Printing</option>')
    for g in GROUP_ORDER:
        opts += f'<optgroup label="{esc(g)}">' + "".join(
            f'<option data-slug="{p["slug"]}" data-group="{esc(g)}">{esc(p["title"])}</option>'
            for p in PRODUCTS if p["group"] == g) + "</optgroup>"
    opts += '<optgroup label="Other"><option>Something else or not sure</option></optgroup>'
    return f'<select id="item_{n}_product" class="item-product">{opts}</select>'


def F(for_id, text, hint="", control=""):
    """Field with the hint beside the label, so fields line up whether or not they have a hint."""
    h = f' <span class="hint">{hint}</span>' if hint else ""
    lab = f'<label for="{for_id}">{text}</label>' if for_id else f'<span class="label">{text}</span>'
    return f'<div class="lab">{lab}{h}</div>{control}'

# Item fields have no name attribute: the browser builds one plain summary (quote_summary) on send,
# so the email carries only that summary instead of every empty field for 8 items.
def item_block(n, generic_hint):
    hidden = "" if n == 1 else " hidden"
    remove = "" if n == 1 else '<button type="button" class="item-remove">Remove this item</button>'
    colours = '<option value="">Choose one</option>' + "".join(f"<option>{i} {c}</option>" for i, c in enumerate(PVC_COLOURS, 1)) + "<option>Clear</option><option>Other (add to notes)</option>"
    pos = "".join(f'<label><input type="checkbox" value="{p}"> {p}</label>' for p in ("Front", "Back", "Spine", "Inside"))
    return f'''<div class="item" data-n="{n}"{hidden}>
<div class="item-head"><h3>Item {n}</h3>{remove}</div>
<div class="grid2">
<div class="field full">{F(f"item_{n}_product", "Product", "", product_select(n))}<p class="item-std" hidden></p></div>
<div class="field">{F(f"item_{n}_size", "Size", "<span class=size-hint>W × H mm</span>", f'<input id="item_{n}_size" list="item_{n}_sizes" placeholder="Closed size, e.g. 74 × 105 notebook"><datalist id="item_{n}_sizes"></datalist>')}</div>
<div class="field item-ring-wrap" hidden>{F(f"item_{n}_ring", "Rings", "", f'<select id="item_{n}_ring"></select>')}</div>
<div class="field">{F(f"item_{n}_qty", "Quantity", "several for price breaks", f'<input id="item_{n}_qty" placeholder="e.g. 50, or 50 / 100 / 250">')}</div>
<div class="field">{F(f"item_{n}_material", "Material", "", f'<select id="item_{n}_material">{MAT_OPTS}</select>')}</div>
<div class="field">{F(f"item_{n}_colour", "Colour", '<a class="chart-link" href="#colour-chart">see colour chart</a>', f'<select id="item_{n}_colour">{colours}</select>')}</div>
<div class="field">{F(f"item_{n}_print", "Printing", "", f'<select id="item_{n}_print">{PRINT_OPTS}</select>')}</div>
<div class="field">{F(f"item_{n}_ink", "Ink or foil colour", "e.g. gold, PMS 286", f'<input id="item_{n}_ink">')}</div>
<div class="field full">{F("", "Where is the print?", "tick all that apply", f'<div class="choice inline item-pos">{pos}</div>')}</div>
<div class="field full item-extras-wrap" hidden>{F("", "Extras", "tick any you need", '<div class="choice inline item-extras"></div>')}</div>
<div class="field full">{F(f"item_{n}_notes", "Notes or other customisation", "", f'<textarea id="item_{n}_notes" class="item-notes" style="min-height:80px" placeholder="{generic_hint}"></textarea>')}</div>
</div>
</div>'''


def contact_form(tracking, artwork, optin_html, generic_hint):
    items = "".join(item_block(n, generic_hint) for n in range(1, ITEMS_MAX + 1))
    return _labels(f'''<form class="quote" name="quote-request" method="POST" action="/thanks" data-netlify="true" netlify-honeypot="hp_check" enctype="multipart/form-data">
<input type="hidden" name="form-name" value="quote-request">
{tracking}
<p class="hidden" aria-hidden="true"><label>Do not fill this in <input name="hp_check" tabindex="-1" autocomplete="off"></label></p>
<div class="notice hosp-route"><p><strong>Ordering for a hospital or ward?</strong> Patient chart folders, chart holders, clipboards and dividers are made in polypropylene and have their own form with item codes, colours and ward print.</p><p style="margin:.5rem 0 0"><a class="btn" href="/hospital/order">Go to the hospital order form</a></p></div>
<fieldset>
<legend>What do you need?</legend>
<div class="choice">
<label><input type="radio" data-group="enquiry_type" value="quote" checked> A quote for a new job</label>
<label><input type="radio" data-group="enquiry_type" value="repeat"> Reorder a past job</label>
<label><input type="radio" data-group="enquiry_type" value="order"> Place an order</label>
<label><input type="radio" data-group="enquiry_type" value="general"> General enquiry</label>
</div>
</fieldset>
<fieldset class="repeat-fs" hidden>
<legend>Your repeat order</legend>
<p class="form-note">We pull up your last job, confirm the price and send it back for your OK. Only tell us what has changed.</p>
<div class="grid2">
<div class="field"><label for="repeat_ref">Previous job number, invoice or PO</label><input id="repeat_ref" placeholder="e.g. invoice 12345 or your PO"></div>
<div class="field"><label for="repeat_qty">Quantity this time</label><input id="repeat_qty" placeholder="e.g. 250"></div>
<div class="field"><label for="repeat_same">Any changes?</label><select id="repeat_same" ><option>Exactly the same as last time</option><option>Some changes</option></select></div>
<div class="field"><label for="repeat_product">Product</label><span class="hint">if you know it</span><input id="repeat_product" placeholder="e.g. glove box wallets"></div>
<div class="field full repeat-changes" hidden><label for="repeat_changes">What has changed?</label><textarea id="repeat_changes" style="min-height:80px" placeholder="New artwork, different colour, new address, different quantity breaks"></textarea></div>
</div>
</fieldset>
<fieldset>
<legend>Your details</legend>
<div class="grid2">
<div class="field"><label for="name">Name</label><input id="name" autocomplete="name" required></div>
<div class="field"><label for="company">Company or school</label><input id="company" autocomplete="organization"></div>
<div class="field"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" required></div>
<div class="field"><label for="phone">Phone</label><input id="phone" type="tel" autocomplete="tel"></div>
<div class="field"><label for="contact_pref">Best way to reach you</label><select id="contact_pref"><option>Email</option><option>Phone</option><option>Either</option></select></div>
<div class="field"><label for="past">Ordered from us before?</label><select id="past"><option value="">Choose one</option><option>Yes, from Plastics Unique</option><option>Yes, from Sov Services</option><option>No, first order</option></select></div>
</div>
</fieldset>
<fieldset class="items-fs">
<legend>Items you have chosen</legend>
<p class="form-note">Products you added with "Add to quote request" appear here. Add more below, up to {ITEMS_MAX} items.</p>
<div class="notice" id="route-sov" hidden><p><strong>Hospital or ward order?</strong> Please use the <a href="/hospital/order">hospital order form</a>, which asks for item code, colour and ward print. This form is for custom Plastics Unique products.</p></div>
{items}
<button type="button" class="btn ghost" id="add-item">Add another product</button>
</fieldset>
<fieldset>
<legend>Delivery and artwork</legend>
<div class="grid2">
<div class="field"><label for="needed_by">Needed by</label><span class="hint">standard 10 to 15 working days from order and artwork approval</span><input id="needed_by" type="date"></div>
<div class="field"><label for="postcode">Delivery suburb and postcode</label><span class="hint">for freight</span><input id="postcode" autocomplete="postal-code" placeholder="e.g. Tingalpa 4173, or collect"></div>
<div class="field"><label for="reference">Your PO number</label><span class="hint">if you have one</span><input id="reference"></div>
<div class="field"></div>
{artwork}
<div class="field full"><label for="details">Anything else we should know</label><textarea id="details" placeholder="Delivery instructions, deadlines, anything that applies to the whole order"></textarea></div>
{optin_html}
</div>
</fieldset>
<button class="btn" type="submit">Send request</button>
<p class="form-note" style="margin-top:1rem">We reply within one business day. Your details are used only to respond to this request and, if you tick the box, to send you news. See our <a href="/privacy">privacy statement</a>.</p>
</form>''')


def _labels(html):
    """Put each hint on the same line as its label (class lab), so fields line up."""
    import re
    html = re.sub(r'(<label for="[^"]+">[^<]*</label>)<span class="hint">(.*?)</span>', r'<div class="lab">\1 <span class="hint">\2</span></div>', html)
    html = re.sub(r'(<div class="field(?: full)?">)(<label for="[^"]+">[^<]*</label>)', r'\1<div class="lab">\2</div>', html)
    return html
