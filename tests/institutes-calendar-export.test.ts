// @vitest-environment happy-dom
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { afterEach, test } from "vite-plus/test";
import { createICalendar } from "../src/kbyg/calendar";

const file = readFileSync("Page HTML/Institutes/Calendar-Export-Preview.html", "utf8");
const script = file.match(/<script>([\s\S]*?)<\/script>/)![1]!;
const preview = "https://ipmi.webflow.io/institutes?calendar-preview=overlaps";
const standard = "https://ipmi.webflow.io/institutes";
const sample = [
  ["hrmi-feb-2027", "HR Management Institute", "The Ritz-Carlton Orlando, Grande Lakes, FL"],
  ["hlci-feb-2027", "Healthcare Law & Compliance Institute", "Four Seasons Hotel, Nashville, TN"],
] as const;
const observe = new Set<MutationObserver>();
class Observer extends MutationObserver {
  constructor(handler: MutationCallback) {
    super(handler);
    observe.add(this);
  }
}
afterEach(() => {
  observe.forEach((o) => o.disconnect());
  observe.clear();
  document.body.replaceChildren();
});
function fixture() {
  document.body.innerHTML =
    '<div id="ipmi-calendar-data"></div><section data-ipmi-calendar-details><ul></ul></section>';
  return sample.map(([slug, title, location]) => {
    const source = document.createElement("span");
    source.setAttribute("data-ipmi-calendar-event", "");
    Object.assign(source.dataset, {
      slug,
      title,
      location,
      start: "2027-02-21",
      end: "2027-02-23",
      horizon: "false",
    });
    document.querySelector("#ipmi-calendar-data")!.append(source);
    const li = document.createElement("li");
    li.className = "ipmi-calendar-detail-card";
    li.dataset.event = slug;
    const link = document.createElement("a");
    link.href = "/institutes/" + slug;
    link.textContent = title;
    li.append(link);
    document.querySelector("ul")!.append(li);
    return { li, source, link };
  });
}
function start(url = preview, loaded = true) {
  const added: HTMLScriptElement[] = [];
  const win = { IPMIKBYG: loaded ? { createICalendar } : undefined };
  runInNewContext(script, {
    location: new URL(url),
    URLSearchParams,
    MutationObserver: Observer,
    window: win,
    document: {
      readyState: "complete",
      getElementById: document.getElementById.bind(document),
      querySelector: document.querySelector.bind(document),
      createElement: document.createElement.bind(document),
      head: {
        append(node: HTMLScriptElement) {
          added.push(node);
        },
      },
    },
  });
  return { added, win };
}
function exported(card: HTMLLIElement) {
  const link = card.querySelector<HTMLAnchorElement>(".ipmi-calendar-export")!;
  const ics = decodeURIComponent(link.href.split(",").slice(1).join(","));
  return { link, ics };
}
test("export is gated to the staging Institutes page", () => {
  fixture();
  for (const url of [
    "https://www.ipmievents.com/institutes?calendar-preview=overlaps",
    "https://www.ipmievents.com/institutes",
    "https://ipmi.webflow.io.example.com/institutes?calendar-preview=overlaps",
    preview.replace("/institutes", "/other"),
  ])
    start(url, false);
  assert.equal(observe.size, 0);
  assert.equal(document.querySelector(".ipmi-calendar-export"), null);
});

function baseCard(row: ReturnType<typeof fixture>[number], dates: string) {
  const { li, source, link } = row;
  const data = source.dataset;
  li.removeAttribute("class");
  delete li.dataset.event;
  li.replaceChildren();
  for (const [tag, value] of [
    ["h4", data.title],
    ["p", dates],
    ["p", data.location],
  ] as const) {
    const field = document.createElement(tag);
    field.textContent = value!;
    li.append(field);
  }
  if (data.horizon === "true") {
    const state = document.createElement("p");
    state.textContent = "On the Horizon — registration is not yet available.";
    li.append(state);
  } else {
    li.append(link);
  }
}

test("standard untagged cards resolve repeated titles and venues using the complete date range", async () => {
  const cards = fixture();
  const [one, two] = [cards[0]!, cards[1]!];
  Object.assign(two.source.dataset, {
    title: one.source.dataset.title,
    location: one.source.dataset.location,
    start: "2027-11-21",
    end: "2027-11-23",
    horizon: "true",
  });
  baseCard(one, "February 21, 2027 – February 23, 2027");
  baseCard(two, "November 21, 2027 – November 23, 2027");
  start(standard);
  assert.equal(exported(one.li).link.download, one.source.dataset.slug + ".ics");
  assert.equal(exported(one.li).link.previousElementSibling, one.link);
  assert.equal(exported(two.li).link.download, two.source.dataset.slug + ".ics");
  assert.match(exported(two.li).ics, /DTEND;VALUE=DATE:20271124/);
  assert.match(exported(two.li).ics, /STATUS:TENTATIVE/);
  assert.equal(two.li.querySelectorAll("a").length, 1);
  baseCard(two, "November 21, 2027 – November 23, 2027");
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(two.li.querySelectorAll(".ipmi-calendar-export").length, 1);
});

test("standard card fails closed for mismatched navigation or ambiguous Horizon events", () => {
  const cards = fixture();
  const [one, two] = [cards[0]!, cards[1]!];
  Object.assign(two.source.dataset, {
    title: one.source.dataset.title,
    location: one.source.dataset.location,
    horizon: "true",
  });
  for (const row of cards) baseCard(row, "February 21, 2027 – February 23, 2027");
  one.link.setAttribute("href", "/other-page");
  start(standard);
  assert.equal(document.querySelectorAll(".ipmi-calendar-export").length, 0);
});

test("the special preview waits until its own renderer has wrapped the card", async () => {
  const row = fixture()[0]!;
  baseCard(row, "February 21, 2027 – February 23, 2027");
  start(preview);
  assert.equal(row.li.querySelector(".ipmi-calendar-export"), null);
  row.li.dataset.event = row.source.dataset.slug!;
  const companion = document.createElement("span");
  row.link.append(companion);
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(exported(row.li).link.parentElement, row.li);
  assert.equal(row.link.querySelector(".ipmi-calendar-export"), null);
});
test("overlapping events export independently, keeping the existing navigation", async () => {
  const cards = fixture();
  const { added, win } = start(preview, false);
  assert.equal(added.length, 1);
  assert.match(added[0]!.src, /IPMI@[a-f0-9]{40}\/dist\/ipmi-kbyg\.js$/);
  win.IPMIKBYG = { createICalendar };
  added[0]!.dispatchEvent(new Event("load"));
  for (let i = 0; i < cards.length; i++) {
    const { li, link: existing } = cards[i]!;
    const [slug, title, venue] = sample[i]!;
    const { link, ics } = exported(li);
    assert.equal(link.parentElement, li);
    assert.equal(li.querySelector("a"), existing);
    assert.equal(link.download, slug + ".ics");
    assert.equal(link.getAttribute("aria-label"), "Add " + title + " to calendar");
    assert.ok(ics.includes("UID:institute-" + slug + "@ipmievents.com\r\n"));
    assert.ok(ics.includes("SUMMARY:" + title + "\r\n"));
    assert.ok(ics.includes("LOCATION:" + venue.replaceAll(",", "\\,") + "\r\n"));
    assert.match(ics, /DTSTART;VALUE=DATE:20270221\r\nDTEND;VALUE=DATE:20270224\r\n/);
    assert.doesNotMatch(ics, /TZID|^URL:/m);
  }
  const refreshed = cards[0]!.li.cloneNode(true) as HTMLLIElement;
  refreshed.querySelector(".ipmi-calendar-export")!.remove();
  cards[0]!.li.replaceWith(refreshed);
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(refreshed.querySelectorAll(".ipmi-calendar-export").length, 1);
  assert.equal(cards[1]!.li.querySelectorAll(".ipmi-calendar-export").length, 1);
  assert.match(exported(refreshed).ics, /UID:institute-hrmi-feb-2027@ipmievents.com/);
});
test("all-day dates cross months unchanged and long Unicode text is escaped and folded", () => {
  const [{ source, li }] = fixture() as [
    ReturnType<typeof fixture>[number],
    ...ReturnType<typeof fixture>,
  ];
  const title = "É".repeat(48) + "; planning, learning\nDevelopment";
  Object.assign(source.dataset, { start: "2027-05-30", end: "2027-06-01", horizon: "true", title });
  start();
  const { ics } = exported(li);
  assert.match(ics, /DTSTART;VALUE=DATE:20270530\r\nDTEND;VALUE=DATE:20270602\r\n/);
  assert.match(ics, /STATUS:TENTATIVE\r\n/);
  for (const line of ics.split("\r\n")) assert.ok(Buffer.byteLength(line) <= 75);
  assert.ok(
    ics
      .replaceAll("\r\n ", "")
      .includes("SUMMARY:" + "É".repeat(48) + "\\; planning\\, learning\\nDevelopment"),
  );
});
