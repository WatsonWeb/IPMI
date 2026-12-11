# IPMI transportation release preflight

**Hold the full-site production release.** The transportation cards differ on **34 of 54** Know Before You Go guides. The other 20 have matching text. A Webflow site publish would also include the staged Key Dates styling, which falls outside the transportation approval. The production template reads transportation from the Institute record. Staging reads it from the individual guide. The selective CMS alternative below uses the current production binding. [Bonsai release scope](https://app.hellobonsai.com/tasks/c5c9b28c-e3bc-4ce2-9ebd-25b4ae8d1522)

## Published comparison

Checked December 11, 2026, from 08:33:12 to 08:33:16 UTC. The source was [Webflow staging](https://ipmi.webflow.io/) and the destination was [IPMI production](https://www.ipmievents.com/). All 108 public HTML requests returned HTTP 200. Each response contained one transportation card for the expected audience. The event heading matched across hosts on every route. Text comparison decoded HTML entities and ignored whitespace and invisible editor characters. Blank means the published card has no authored body text.

The staged template contains a dotted border rule for `#key-dates .w-dyn-empty` on all 54 guides. Production contains that rule on zero guides. The table below covers transportation copy only.

## Healthcare Finance Institute

### Local pilot and recovery copy

- [Native CMS HTML embed](hfi-transportation-embed.html) contains the exact staged transportation copy for both audiences. The role attributes use the filtering already present on production. The second delegate paragraph preserves the staging editor’s trailing zero-width character.
- [Original HFI Institute field](hfi-original-field.json) holds the complete pre-edit `kbyg-transportation-details` HTML and identifies its Institute record and locale. The field value alone is the recovery copy.

On December 11 at 09:04:24 UTC, a local DOM check used the CSS, audience root, and transportation card wrapper from each published HFI page. The embed displayed the staged delegate paragraphs on the delegate guide and the staged sponsor paragraph on the sponsor guide. Every visible paragraph matched staging in normalized text, inline elements, and link destinations. The delegate paragraph preserved bold **WorldGo**. The recovery value matched the original field HTML on both production pages byte for byte. Saving the embed through Webflow’s CMS editor and publishing the selected item were outside this local check.

The maintained source contains the legacy transport field only in the KBYG template and its validator. Public spot checks also found neither the standard ground-travel instructions nor the WorldGo instructions on the HFI and EHS Institute detail pages, the Institutes listing, or the homepage. This check covers the workspace sources and those public pages.

### Published HFI wording

The two production guides currently show identical text. [hfi-2027-delegate](https://www.ipmievents.com/know-before-you-go/hfi-2027-delegate) · [hfi-2027-sponsor](https://www.ipmievents.com/know-before-you-go/hfi-2027-sponsor)

> To make your travel experience as seamless as possible, the Institute has partnered with WorldGo, our official travel partner, who will work with you directly to coordinate your round-trip airfare. Please be on the lookout for a brief questionnaire to collect the information needed to arrange your flights. WorldGo can also assist with booking flights for spouses or guests travelling with you, as well as any preferred flight upgrades or additional travel arrangements. Any associated costs can be paid directly to WorldGo, making it easy to coordinate all your travel needs in one place.

Staged delegate copy. [hfi-2027-delegate](https://ipmi.webflow.io/know-before-you-go/hfi-2027-delegate)

> Complimentary round-trip airfare is available for delegates. To make your travel experience as seamless as possible, the Institute has partnered with WorldGo, our official travel partner, who will work with you directly to coordinate your round-trip airfare. Please be on the lookout for a brief questionnaire to collect the information needed to arrange your flights. WorldGo can also assist with booking flights for spouses or guests travelling with you, as well as any preferred flight upgrades or additional travel arrangements. Any associated costs can be paid directly to WorldGo, making it easy to coordinate all your travel needs in one place.

Staged sponsor copy. [hfi-2027-sponsor](https://ipmi.webflow.io/know-before-you-go/hfi-2027-sponsor)

> Guests are responsible for arranging their own transportation to and from the hotel. For destination information and helpful local recommendations, please visit the Sponsor Hub.

## All 34 differing routes

Each slug is relative to `/know-before-you-go/` on both domains.

| Production to staging change                                     | Guide slug                   |
| ---------------------------------------------------------------- | ---------------------------- |
| Shared airfare paragraph → audience-specific travel instructions | `hfi-2027-delegate`          |
| Shared airfare paragraph → audience-specific travel instructions | `hfi-2027-sponsor`           |
| Attendee Hub → Sponsor Hub                                       | `ehs-jan-2027-sponsor`       |
| Attendee Hub → Sponsor Hub                                       | `hgc-feb-2027-sponsor`       |
| Attendee Hub → Sponsor Hub                                       | `hrmi-feb-2027-sponsor`      |
| Attendee Hub → Sponsor Hub                                       | `cldi-march-2027-sponsor`    |
| Attendee Hub → Sponsor Hub                                       | `hchrmi-march-2027-sponsor`  |
| Attendee Hub → Sponsor Hub                                       | `211-hrmi-june-2027-sponsor` |
| Empty transportation card → ground travel instructions           | `hr-can-april-2027-delegate` |
| Empty transportation card → ground travel instructions           | `hr-can-april-2027-sponsor`  |
| Empty transportation card → ground travel instructions           | `tai-us-2027-delegate`       |
| Empty transportation card → ground travel instructions           | `tai-us-2027-sponsor`        |
| Empty transportation card → ground travel instructions           | `taeei-can-2027-delegate`    |
| Empty transportation card → ground travel instructions           | `taeei-can-2027-sponsor`     |
| Empty transportation card → ground travel instructions           | `hit-2027-delegate`          |
| Empty transportation card → ground travel instructions           | `hit-2027-sponsor`           |
| Empty transportation card → ground travel instructions           | `ehs-july-2027-delegate`     |
| Empty transportation card → ground travel instructions           | `ehs-july-2027-sponsor`      |
| Empty transportation card → ground travel instructions           | `cldi-sept-2027-delegate`    |
| Empty transportation card → ground travel instructions           | `cldi-sept-2027-sponsor`     |
| Empty transportation card → ground travel instructions           | `hgc-sept-2027-delegate`     |
| Empty transportation card → ground travel instructions           | `hgc-sept-2027-sponsor`      |
| Empty transportation card → ground travel instructions           | `hchr-sept-2027-delegate`    |
| Empty transportation card → ground travel instructions           | `hchr-sept-2027-sponsor`     |
| Empty transportation card → ground travel instructions           | `ip-law-2027-delegate`       |
| Empty transportation card → ground travel instructions           | `ip-law-2027-sponsor`        |
| Empty transportation card → ground travel instructions           | `hrmi-oct-2027-delegate`     |
| Empty transportation card → ground travel instructions           | `hrmi-oct-2027-sponsor`      |
| Empty transportation card → ground travel instructions           | `cni-2027-delegate`          |
| Empty transportation card → ground travel instructions           | `cni-2027-sponsor`           |
| Empty transportation card → ground travel instructions           | `cwi-2027-delegate`          |
| Empty transportation card → ground travel instructions           | `cwi-2027-sponsor`           |
| Empty transportation card → ground travel instructions           | `hr-can-2027-delegate`       |
| Empty transportation card → ground travel instructions           | `hr-can-2027-sponsor`        |

The 26 guides with newly populated cards direct guests to arrange their own transportation to and from the hotel. Delegate guides refer guests to the Attendee Hub and sponsor guides refer guests to the Sponsor Hub.

## Selective release feasibility

IPMI has a Premium Site plan. Webflow offers single-page and CMS-template production publishing on Team and Enterprise Platform plans. The observed KBYG publish dialog offered domain selection. [Webflow single-page publishing](https://help.webflow.com/hc/en-us/articles/50064706725395-Publish-a-single-page)

The 34 affected guides reference **20 Institute records**. A possible alternative uses each Institute’s existing KBYG Transportation Details field. Both audience paragraphs can go in a native CMS HTML embed, using the audience attributes the production template already handles. A local check with the published HFI rules displayed only the matching paragraph for each audience. This would deliver the copy through the current production binding, while the newer per-guide editing workflow would still require a subsequent template release. [Webflow CMS HTML embeds](https://help.webflow.com/hc/en-us/articles/33961236623635-Custom-code-in-the-CMS)

### CMS status on December 11

The 20 primary-locale records were all published and active. Fifteen had a last update before their last publication, and five had equal timestamps. All 20 legacy transportation fields matched the text of their respective public production cards, including the 13 empty fields. Nine records have the December 11 staging publication timestamp. Those timestamps do not establish equality with every field on the custom domain.

The public Institute detail pages at `/institutes/{slug}` returned HTTP 200 on both domains for all 20 records between 09:02:12 and 09:02:18 UTC. On every pair, normalized text and link destinations matched from the first heading to the footer boundary. This check excludes unrendered CMS fields, media attributes, and page metadata. The connected CMS tool lists staged item fields and provides no separate live-item read. A complete comparison would require the authenticated [Get Live Item API](https://developers.webflow.com/data/reference/cms/collection-items/live-items/get-item-live).

| Institute slug      | Last updated (UTC)  | Last published (UTC) |
| ------------------- | ------------------- | -------------------- |
| `ehs-jan-2027`      | 2026-11-12 16:34:02 | 2026-11-12 17:26:48  |
| `hlci-feb-2027`     | 2026-10-22 18:18:28 | 2026-11-12 17:26:48  |
| `hrmi-feb-2027`     | 2026-12-04 16:16:39 | 2026-12-04 19:15:18  |
| `cldi-march-2027`   | 2026-11-18 14:30:08 | 2026-11-18 15:54:42  |
| `hchrmi-march-2027` | 2026-10-22 14:14:31 | 2026-10-22 16:02:25  |
| `hfi-2027`          | 2026-11-17 21:16:22 | 2026-11-18 15:54:42  |
| `hr-can-april-2027` | 2026-12-08 20:10:11 | 2026-12-11 08:25:58  |
| `tai-us-2027`       | 2026-12-08 20:11:45 | 2026-12-11 08:25:58  |
| `taeei-can-2027`    | 2026-12-08 19:01:13 | 2026-12-11 08:25:58  |
| `hrmi-june-2027`    | 2026-12-08 20:16:38 | 2026-12-11 08:25:58  |
| `hit-2027`          | 2026-12-08 20:14:13 | 2026-12-11 08:25:58  |
| `ehs-july-2027`     | 2026-12-08 20:20:33 | 2026-12-11 08:25:58  |
| `cldi-sept-2027`    | 2026-12-08 20:22:49 | 2026-12-11 08:25:58  |
| `hgc-sept-2027`     | 2026-12-08 20:24:04 | 2026-12-08 20:24:04  |
| `hchr-sept-2027`    | 2026-12-08 20:47:07 | 2026-12-11 08:25:58  |
| `ip-law-2027`       | 2026-12-08 20:38:18 | 2026-12-11 08:25:58  |
| `hrmi-oct-2027`     | 2026-12-08 20:42:51 | 2026-12-08 20:42:51  |
| `cni-2027`          | 2026-12-08 20:44:12 | 2026-12-08 20:44:12  |
| `cwi-2027`          | 2026-12-08 20:45:41 | 2026-12-08 20:45:41  |
| `hr-can-nov-2027`   | 2026-12-08 20:46:55 | 2026-12-08 20:46:55  |

### Item publishing

Webflow supports authoring HTML embeds in its native CMS rich-text editor. Its REST API documentation supplies no guarantee for custom attributes on ordinary paragraphs and warns that code blocks in rich text can become empty. The native HTML embed editor and the Code block element are separate controls. The safest verification for this alternative is to reopen the saved native embed, check both role attributes and copy, and verify visible output in a preview that uses the production binding. A preview of the staged KBYG template reads the newer guide field. [Rich-text field reference](https://developers.webflow.com/data/reference/field-types-item-values#rich-text) · [Rich-text editor](https://help.webflow.com/hc/en-us/articles/33961256808467-Rich-text-element-overview)

The official Publish Items endpoint accepts individual record IDs, so publication can occur without rewriting rich-text values through the API. It supports domains with differing site publish dates. The operation publishes all staged fields on the selected record. Recheck pending changes and the original field before publishing. This preflight did not publish or change a CMS item. [Publish Items API](https://developers.webflow.com/data/reference/cms/collection-items/staged-items/publish-item) · [Domain synchronization guidance](https://developers.webflow.com/home/changelog/2025/6/23)
