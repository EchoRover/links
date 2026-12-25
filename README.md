# linkCS

**The campus companion for computer science students at IIT Delhi – Abu Dhabi.** When the next bus leaves, where the next class is, which rooms are free and what is for lunch, on one page made for a phone.

**[Open linkcs.vercel.app](https://linkcs.vercel.app)**

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="docs/img/home-phone-dark.webp">
  <source media="(max-width: 600px)" srcset="docs/img/home-phone-light.webp">
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/home-dark.webp">
  <img src="docs/img/home-light.webp" alt="The linkCS home page: the next shuttle each way with a countdown, the next class with its room, and a card of links for each course">
</picture>

## What it does

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/bus-dark.webp"><img src="docs/img/bus-light.webp" width="32%" alt="Bus page on a phone: the bus to campus is on its way, the next two runs are listed with a reminder bell"></picture>
  <picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/week-dark.webp"><img src="docs/img/week-light.webp" width="32%" alt="Timetable page on a phone: Tuesday's lectures with a line at the current time"></picture>
  <picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/mess-dark.webp"><img src="docs/img/mess-light.webp" width="32%" alt="Mess page on a phone: the lunch dishes for Tuesday"></picture>
</p>

- **Bus.** A live countdown both ways, and a notification 10 minutes before the run you pick.
- **Timetable.** The class on now and the one after it, with holidays and make-up days handled.
- **Mess.** The dining hall's two-week menu. Tap a dish to report that it was wrong.
- **Free rooms, in 3D.** Two teaching buildings, floor by floor, with each classroom and lab coloured by whether a class is in it right now. The bookings, 303 a week, come from the timetables of all 11 programmes.

<p align="center">
  <picture><source media="(prefers-color-scheme: dark)" srcset="docs/img/building-dark.webp"><img src="docs/img/building-light.webp" width="760" alt="Two teaching buildings drawn in 3D with their floors pulled apart. Free classrooms and labs are green"></picture>
</p>

<sub>All pictures are the real site, with the clock set to a teaching day: Tuesday 24 November 2026, 10:20. Between semesters the class card and the timetable say that the semester is over. The mess picture leaves out the notice on that page that the menu may be wrong.</sub>

## How it works

There is no framework and no bundler. The facts live in JSON files, small Python scripts turn them into plain JavaScript, and the pages do the rest in the browser.

```mermaid
flowchart LR
  A["Timetables, bus sheets,<br>menu photos"] --> B["JSON data,<br>checked"]
  B --> C["Static pages"]
  C --> D["Copy on the phone"]
  E["Server functions<br>and Redis"] --> C
```

A service worker answers every tap from the phone's own copy, then asks in the background whether a newer version is live. The bus, mess, timetable and rooms pages keep working with no signal.

The bus page, the home page, the hall screen and the reminder server all read the same file, [`js/bus-data.js`](js/bus-data.js), so they show the same times. A reminder is compared with the timetable again when it fires. If the run was moved, the message says so and names the nearest one.

There are no accounts and no cookies. Page views are counted with a random id that the browser makes up, without the IP address. A dish report keeps the sender's IP address for one hour, so that one person cannot report the same dish many times. The quiz prediction game shows the name you type.

## Tests and checks

A wrong bus time leaves someone standing in the sun, so most of the care goes here.

```bash
node --test tests/*.test.mjs       # 13 tests of the time rules
python3 tools/check.py --local     # 4 data checks, no internet needed
python3 tools/check.py             # 6 checks, including the live site
```

The checks need `pip install pdfplumber`. Most of them exist because something once went wrong:

| Check | What it catches |
|---|---|
| Bus tests | Just after midnight, the countdown skipping the 12:20 AM bus and pointing at 7 AM |
| Calendar tests | A make-up day showing the wrong weekday's classes |
| `timetable` | The week on the site drifting from the college's official PDF |
| `sheets` | Still serving an old PDF after the college has published a new one |
| `routing` | Short links such as `/bus` failing on the live site while every local check passes |
| `mess` | A dish under the wrong heading, or a missing day, in a menu of 782 typed-in dishes |

## Run it yourself

```bash
git clone https://github.com/EchoRover/links.git
cd links
python3 -m http.server 8000        # then open http://localhost:8000
```

Every page opens this way, at its full path such as `/pages/bus.html`. Short links like `/bus` work only on the live site. Reminders, dish reports and the quiz prediction game need the server functions in [`api/`](api), which run on Vercel with an Upstash Redis store.

To change a class or a holiday, edit the JSON in [`data/`](data) and run `python3 tools/build_data.py`.

<details>
<summary>Where things are</summary>

| Folder | What is in it |
|---|---|
| `index.html`, `pages/` | The pages |
| `js/` | Page code. `js/gen/` is written by the scripts, not by hand |
| `data/` | Courses, timetable, calendar, menu, rooms and building shapes |
| `api/` | Server functions: reminders, reports, the quiz prediction game, usage counts |
| `tools/` | Build scripts and checks |
| `tests/` | Tests of the bus, calendar and menu rules |
| `archive/` | Last year's site, kept as it was |

</details>

## Limits

- It is made for one class. The bus, mess and rooms pages are useful to everyone on campus, but the course cards are for Year 3 CSE.
- The menu is typed in from photos of the sheets on the wall, and the kitchen does not always follow it.
- A room shown as free has no class in it. Someone may still be using it.
- The room bookings come from a separate private tool, so that one file cannot be rebuilt from this repository.

## Credits

Built and maintained by [Evan Johan Tobias](https://github.com/EchoRover) since August 2025. [@velluu](https://github.com/velluu) wrote the first version of the rooms page. The sister site for energy engineering, [linkEEN](https://linkeen.vercel.app), is run by [@Bane2007](https://github.com/Bane2007).

You are welcome to fork and adapt this. Please keep a visible link back to [linkcs.vercel.app](https://linkcs.vercel.app) and say what you changed. The college's name, logo and timetables belong to the college.

This is a student project, not an official service of IIT Delhi – Abu Dhabi.
