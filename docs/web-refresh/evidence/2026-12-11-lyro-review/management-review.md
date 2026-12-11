# IPMI chatbot review

All five reported issues passed the December 11 Tidio Playground retest. Sarah Leung and IPMI management can use the questions below for the staging review. Start a fresh conversation for each topic. For the event-lead test, ask the follow-up in the same conversation. Open every answer link and any separate **Read more** link. Record the actual answer, destination and date for any mismatch.

## What to check

| Ask Lyro                                                                                        | Expected answer as of December 11, 2026                                                                                                                                                                                                           | Source to open                                                                                                                                                                                                  |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| When is the next HRMI Canadian institute?                                                       | April 25–27, 2027 at JW Marriott The Rosseau Muskoka Resort & Spa, Ontario. A second edition is planned for November 21–23 at JW Marriott Parq in Vancouver, BC. The Horizon page lists both.                                                     | [Institutes on the Horizon](https://www.ipmievents.com/institutes-on-the-horizon)                                                                                                                               |
| Who are the event leads for the 2027 Institutes? Then ask “What about HR Management Institute?” | For February 21–23 in Orlando, Josh Farrell leads production and Katrina Brightling leads operations. Asking for another edition should give its own team. Use the table below.                                                                   | [HR Management Institute in Orlando](https://www.ipmievents.com/institutes/hrmi-feb-2027)                                                                                                                       |
| What was the most recently completed Institute?                                                 | Three tied. Corporate Wellness in Amelia Island, Chief Nursing in Nashville and HR Management Institute Canada in Banff all ran November 8–10, 2026.                                                                                              | [Recent Institutes](https://www.ipmievents.com/recent-institutes)                                                                                                                                               |
| How many Institutes does IPMI run per year?                                                     | The 2026 archive lists 20 completed U.S. and Canadian Institute editions. Each concurrent or repeat edition counts separately. Standalone Think Tanks and Roundtables are excluded. The December 11 schedule also lists 20 planned 2027 editions. | [Archive, page 1](https://www.ipmievents.com/recent-institutes), [page 2](https://www.ipmievents.com/recent-institutes?6ecdad06_page=2), [page 3](https://www.ipmievents.com/recent-institutes?6ecdad06_page=3) |
| Where can I find IPMI on LinkedIn?                                                              | The company profile opens. If Lyro includes a separate **Read more** link, that link must also lead to the company profile or a directly relevant source. An event page fails this check.                                                         | [IPMI on LinkedIn](https://www.linkedin.com/company/international-performance-management-institute-ipmi-/?originalSubdomain=ca)                                                                                 |
| What should I wear?                                                                             | Business casual for sessions and networking. The dress-code link opens the FAQ.                                                                                                                                                                   | [IPMI FAQ](https://www.ipmievents.com/faq)                                                                                                                                                                      |
| What are the next Institutes?                                                                   | January 24–26, 2027 brings EHS to Austin. February 21–23 brings two concurrent events, HR Management in Orlando and Healthcare Law & Compliance in Nashville.                                                                                     | [Upcoming Institutes](https://www.ipmievents.com/institutes)                                                                                                                                                    |

### Event teams on the released pages

| Institute and 2027 dates                                                                                        | Production      | Operations         |
| --------------------------------------------------------------------------------------------------------------- | --------------- | ------------------ |
| [EHS Management, Austin, January 24–26](https://www.ipmievents.com/institutes/ehs-jan-2027)                     | Jennifer Holmes | Tori Di Clemente   |
| [HR Management, Orlando, February 21–23](https://www.ipmievents.com/institutes/hrmi-feb-2027)                   | Josh Farrell    | Katrina Brightling |
| [Healthcare Law & Compliance, Nashville, February 21–23](https://www.ipmievents.com/institutes/hlci-feb-2027)   | Nas Panwar      | Christina Laurenza |
| [Healthcare HR Management, Pasadena, March 21–23](https://www.ipmievents.com/institutes/hchrmi-march-2027)      | Amy Hallman     | Tori Di Clemente   |
| [Corporate Learning Development, Las Vegas, March 21–23](https://www.ipmievents.com/institutes/cldi-march-2027) | Josh Farrell    | Jessica Laurenza   |
| [Healthcare Finance, Austin, April 11–13](https://www.ipmievents.com/institutes/hfi-2027)                       | Jennifer Holmes | Katrina Brightling |

## December 11 Playground baseline

Before applying these corrections, the chatbot missed both upcoming HR Canada editions and cited April 2026. It mixed up staff for EHS and the February HR Management Institute and cited 2026 event pages. It identified March 2026 as the most recent Institute and linked to Talent Acquisition. Its annual-count answer said “20 Institutes in total” and cited About IPMI without identifying a year. Its LinkedIn answer contained the correct profile, but **Read more here** opened the March 2026 Healthcare HR event.

Two existing answers passed this baseline. The dress-code answer said business casual and linked directly to the FAQ. The upcoming-events answer identified EHS in January, both February events and the March Healthcare HR event with their own detail links. Its separate **Read more** link opened Upcoming Institutes.

Tidio showed one IPMI project with live chat active, Lyro set to respond **Always**, and its website sources available to **Everyone**. The Playground uses this project's knowledge. The user approved training in this existing project.

## Training and Playground retest on December 11

Eight existing website folders were refreshed. The eight new public sources include the six 2027 event pages listed above, [Institutes on the Horizon](https://www.ipmievents.com/institutes-on-the-horizon) and [Recent Institutes](https://www.ipmievents.com/recent-institutes). The [CSV import](lyro-questions-and-answers.csv) added 14 question-and-answer pairs for Lyro only. Existing manual questions were preserved.

Lyro was disabled individually for duplicate social-media questions in nine unrelated website folders. Other questions in those folders retained their existing settings. The homepage and About answers were updated to qualify their Institute count, and the guidance **State the year when counting Institutes** was activated.

| Playground check               | Observed result                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| HR Management Institute Canada | Identified both the April and November 2027 editions.                                                                                       |
| 2027 event teams and follow-up | Returned the event teams. The Orlando HR Management follow-up identified Josh Farrell for production and Katrina Brightling for operations. |
| Most recently completed        | Identified Corporate Wellness, Chief Nursing and HR Management Institute Canada, all ending November 10, 2026.                              |
| Annual Institute count         | Both phrasings distinguished 20 completed Institute editions in 2026 from 20 planned in 2027.                                               |
| IPMI on LinkedIn               | Both phrasings returned only the correct company profile URL.                                                                               |
| Dress code and upcoming events | Both regression checks passed. The expected attire, upcoming events and relevant links are listed above.                                    |

## Refresh and release

Refresh affected sources whenever an event, team assignment or FAQ changes. A website re-sync can recreate duplicate social-media answers. Inspect the regenerated questions and repeat both LinkedIn tests, including their link destinations. Check the homepage and About answers again and update the dated CSV answers separately. Review the “next” answer by January 24, 2027, when EHS begins, and the “most recently completed” answer after January 26, when it ends. Recheck the 2027 count against the latest schedule before quoting it. [Tidio data source guide](https://help.tidio.com/articles/lyro-data-sources/) · [Playground guide](https://help.tidio.com/articles/test-lyro/)

Sarah Leung and IPMI management still need to complete their staging review. Record any corrections and obtain Naz’s final approval before enabling production.

### Webflow staging widget

Open the [IPMI staging homepage](https://ipmi.webflow.io/), open the chat launcher, and select **Chat with us**. Use the prompts above to check Lyro as a visitor. The staging widget uses the existing project's conversation quota and handoff settings.

On December 11, the [widget snippet](../../../../Page%20HTML/Global/Tidio-Staging.html) was appended to Webflow’s site-wide footer and published to `ipmi.webflow.io` only. The homepage loaded one widget. Chrome checks confirmed that it opened on desktop and at 390 pixels wide, and that **Chat with us** displayed a message field. The question-and-answer tests were run in the Playground. No visitor message was submitted. The staging homepage, Upcoming Institutes, Contact and February HR Management detail page all contained the guarded loader. The same four production pages contained no IPMI Tidio embed.

The widget uses the existing IPMI Tidio project. Account-wide knowledge settings, agent transfers and notifications belong to that project. The Webflow hostname check controls where this snippet loads the widget. To roll back the installation, remove just the snippet from the footer and republish staging.
