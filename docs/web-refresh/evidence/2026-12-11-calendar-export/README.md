# Add to Calendar verification

On December 11, 2026, the [staging Institutes calendar](https://ipmi.webflow.io/institutes) contained 20 upcoming institute editions. The export was checked against all 20 in the standard calendar and the [overlap preview](https://ipmi.webflow.io/institutes?calendar-preview=overlaps).

## Coverage

The check used the event records, original calendar markup, pinned calendar runtime, overlap renderer and pinned Know Before You Go file generator from staging. The updated export snippet ran alongside them in a local DOM. Selecting every date with an institute produced 60 event-day downloads in each view. The check ran in both Los Angeles and Auckland time, yielding 240 files for independent parsing with Python `icalendar` 7.3.3.

After publication, the check was repeated with the export code fetched from ordinary staging. Webflow’s HTML reported a December 11 publication at 09:01:07 UTC. The published export JavaScript and CSS matched the local snippet, and all 240 payloads passed again. The [production Institutes page](https://www.ipmievents.com/institutes) contained no export snippet and still reported its November 18 publication.

| Check               | Result                                                                                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Identity            | All 20 event editions produced distinct filenames and stable event IDs. Re-selecting any of an institute’s three days returned the same event identity and date range.                    |
| Content             | Every file contained one event with its CMS title and venue. The download was a separate link with an accessible name identifying the institute.                                          |
| Dates               | All start and end values parsed as calendar dates. The exclusive end was the day after the final local event date, with the same results in both time zones.                              |
| Registration status | All six released editions exported as confirmed. All 14 Horizon editions exported as tentative.                                                                                           |
| Overlaps            | Both events were exported separately on each day of all six overlapping pairs. For February 21–23 the Orlando HR and Nashville Healthcare Law files had different venues and identifiers. |
| Repeated titles     | The three U.S. HR Management editions and both HR Management Institute Canada editions kept their own slugs, dates and venues.                                                            |
| Month boundary      | The Talent Acquisition & Employee Experience Institute Canada event exported May 30 through June 1, 2027, with June 2 as the exclusive end, including when selected from June.            |

These checks validate iCalendar content and its connection to the selected event. No events were added to a person’s calendar.

## Published staging check

The December 11 staging release contained the verified export script and styles. The 240-file check passed again with the deployed script. In Chrome at a 390-pixel viewport, the ordinary calendar showed two separate 44-pixel-high download links on February 21. The Healthcare Law link downloaded `hlci-feb-2027.ics` with the Four Seasons Hotel in Nashville and all-day dates covering February 21–23, 2027. The [production Institutes page](https://www.ipmievents.com/institutes) retained its November 18 publish timestamp and contained no export snippet.
