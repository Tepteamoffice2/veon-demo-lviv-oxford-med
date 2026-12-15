// Signature: live "open now" status for each centre, from the real schedule and the time in Europe/Kyiv.
// Markup carries data-hours="8-20|9-19|11-16" (weekdays | Saturday | Sunday). Without JS the full schedule stays visible.
type Range = [number, number];

function kyivNow(): { day: number; minutes: number } {
  const zones = ["Europe/Kyiv", "Europe/Kiev"];
  for (const timeZone of zones) {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      if (day < 0) continue;
      return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
    } catch { /* zone name not supported: try the next one */ }
  }
  const d = new Date();
  return { day: d.getDay(), minutes: d.getHours() * 60 + d.getMinutes() };
}

const rangeFor = (ranges: Range[], day: number): Range => (day === 0 ? ranges[2] : day === 6 ? ranges[1] : ranges[0]);
const hh = (h: number) => `${h}:00`;

function statusText(ranges: Range[]): { open: boolean; text: string } {
  const { day, minutes } = kyivNow();
  const [o, c] = rangeFor(ranges, day);
  if (minutes >= o * 60 && minutes < c * 60) return { open: true, text: `Відчинено до ${hh(c)}` };
  if (minutes < o * 60) return { open: false, text: `Зачинено, відкриємо о ${hh(o)}` };
  const [next] = rangeFor(ranges, (day + 1) % 7);
  return { open: false, text: `Зачинено, відкриємо завтра о ${hh(next)}` };
}

function update() {
  document.querySelectorAll<HTMLElement>("[data-status]").forEach((el) => {
    const ranges = (el.dataset.hours ?? "").split("|").map((r) => r.split("-").map(Number) as Range);
    if (ranges.length !== 3 || ranges.some((r) => r.length !== 2 || r.some(Number.isNaN))) return;
    const { open, text } = statusText(ranges);
    const label = el.querySelector<HTMLElement>("[data-status-label]");
    if (!label) return;
    const changed = label.textContent !== text;
    label.textContent = text;
    el.classList.toggle("is-open", open);
    el.classList.toggle("is-closed", !open);
    if (!el.classList.contains("is-live")) {
      el.classList.add("is-live");
      const sched = el.querySelector<HTMLElement>("[data-status-sched]");
      if (sched) sched.hidden = true;
    } else if (!changed) return;
  });
}

update();
window.setInterval(update, 60_000);
