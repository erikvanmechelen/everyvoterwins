#!/usr/bin/env python3
"""Write the verified starter record files. Safe to re-run."""

from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RECORDS = ROOT / "records"
ORDER_TEXT = Path("/tmp/evw-pdfs/order.txt")
LINWOOD = (ROOT / "records/files/linwood-res-2026-07.txt").read_text(encoding="utf-8")


def write(name: str, front: str, body: str) -> None:
    (RECORDS / name).write_text(f"---\n{front.strip()}\n---\n\n{body.strip()}\n", encoding="utf-8")


def main() -> None:
    write(
        "mn-stat-201-225.md",
        """
id: mn-stat-201-225
title: Minn. Stat. § 201.225 — Electronic roster authorization
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/201.225
local_copy:
summary: A county, municipality, or school district may use electronic rosters. Paper backup is required in e-roster precincts, and a 90-day notice applies before first use.
tags: [rosters, 201.225]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 201.225, Electronic roster authorization.

Subdivision 1: "A county, municipality, or school district may use electronic rosters for any election."

Subdivision 5(b): "Each precinct using electronic rosters must have a paper backup system approved by the secretary of state present at the polling place to use in the event that the election judges are unable to use the electronic roster."

Subdivision 6(a): a jurisdiction that intends to use electronic rosters must notify the Office of the Secretary of State at least 90 days before the first election. "The notification is valid for all subsequent elections, unless revoked by the county, municipality, or school district."
""",
    )
    write(
        "mn-stat-206-58.md",
        """
id: mn-stat-206-58
title: Minn. Stat. § 206.58 — Authorization for use of electronic voting systems
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/206.58
local_copy:
summary: Once a municipality or county has adopted an electronic voting system in a precinct, it must continue to use one for state elections in those precincts. This section governs tabulators, not rosters.
tags: [tabulators, 206.58]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 206.58.

Subdivision 1(a): "Once a municipality has adopted the use of an electronic voting system in one or more precincts, the municipality must continue to use an electronic voting system for state elections in those precincts."

Subdivision 3(a) states the parallel county rule. The 2023 amendment is Laws 2023, chapter 62, article 4, sections 112 and 113.
""",
    )
    write(
        "mn-stat-204c-20.md",
        """
id: mn-stat-204c-20
title: Minn. Stat. § 204C.20 — Ballots; number to be counted
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/204C.20
local_copy:
summary: Judges count ballots against signed certificates or the election register. Since 2024, tabulator precincts must immediately prepare the summary statement and seal the ballots after that count agrees.
tags: [ballots, sealing, 204C.20]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 204C.20.

Subdivision 1: election judges determine the number of ballots to be counted by tallying signed voter certificates or names entered in the election register, then count the ballots to see whether the number in the box corresponds.

Subdivision 5: "In precincts using ballot tabulators, once the final count of ballots agrees with the number of ballots to be counted, election judges must immediately prepare the summary statement in accordance with section 204C.24 and seal the ballots in accordance with section 204C.25 for return to the county auditor."
""",
    )
    write(
        "mn-stat-206-845.md",
        """
id: mn-stat-206-845
title: Minn. Stat. § 206.845 — Ballot recording and counting security
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/206.845
local_copy:
summary: Tabulator connections are limited. Textual cast-vote-record data is public with listed exceptions. Data stored as images are protected nonpublic data.
tags: [ballot images, cast vote records, 206.845]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 206.845.

Subdivision 3: after the clerk or auditor has received data from automatic tabulating equipment, textual data from the file is public, with listed exceptions. "Data stored as images are protected nonpublic data under section 13.02."
""",
    )
    write(
        "mn-stat-201-171.md",
        """
id: mn-stat-201-171
title: Minn. Stat. § 201.171 — Posting voting history
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/201.171
local_copy:
summary: Within six weeks after every election, the county auditor shall post the voting history for every person who voted in the election.
tags: [voter history, 201.171]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 201.171.

"Within six weeks after every election, the county auditor shall post the voting history for every person who voted in the election."
""",
    )
    write(
        "mn-stat-201-121.md",
        """
id: mn-stat-201-121
title: Minn. Stat. § 201.121 — Entry of registration information
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/201.121
local_copy:
summary: Election Day registration applications must be entered within 42 days after the election, unless the county auditor notifies the secretary of state and receives a 28-day extension.
tags: [registration, 42 days, 201.121]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 201.121, subdivision 1.

Voter registration applications completed on election day must be entered into the statewide registration system within 42 days after the election, unless the county auditor notifies the secretary of state before the deadline. Upon that notification, the secretary of state must extend the deadline by an additional 28 days.
""",
    )
    write(
        "mn-stat-204b-45.md",
        """
id: mn-stat-204b-45
title: Minn. Stat. § 204B.45 — Mail balloting
kind: statute
date: current
county:
municipality:
evidence_tier: Statute says
official_source_url: https://www.revisor.mn.gov/statutes/cite/204B.45
local_copy:
summary: A town of any size, or a city with fewer than 400 registered voters on June 1, may provide mail balloting. Ballots are mailed not more than 46 days nor later than 28 days before the election.
tags: [mail balloting, 46 days, 204B.45]
added_on: 2026-12-31
""",
        """
Minnesota Revisor page for Minn. Stat. § 204B.45.

Subdivision 1: "A town of any size or a city having fewer than 400 registered voters on June 1 of an election year may provide balloting by mail at any municipal, county, or state election with no polling place other than the office of the auditor or clerk or other locations designated by the auditor or clerk."

Subdivision 2: "Not more than 46 days nor later than 28 days before any election, the auditor shall mail ballots by nonforwardable mail to all voters registered in the city, town, or unorganized territory."
""",
    )
    order_body = ORDER_TEXT.read_text(encoding="utf-8", errors="replace") if ORDER_TEXT.exists() else (
        "City of Oak Grove v. Simon, A26-0910, order dated September 11, 2026."
    )
    write(
        "oak-grove-v-simon-a26-0910.md",
        """
id: oak-grove-v-simon-a26-0910
title: City of Oak Grove v. Simon, A26-0910 — Supreme Court order
kind: court order
date: 2026-09-11
county: Anoka
municipality: Oak Grove
evidence_tier: Documented record
official_source_url: https://www.umlc.org/wp-content/uploads/2026/09/Order-Grant-3.pdf
local_copy: records/files/oak-grove-v-simon-a26-0910.pdf
summary: The Minnesota Supreme Court held that Oak Grove has authority to decide whether paper or electronic voter rosters are used in its precincts, and that the city chose paper for the 2026 general election.
tags: [Oak Grove, A26-0910, paper rosters]
added_on: 2026-12-31
""",
        order_body
        + "\n\nThis site does not yet link an official post-election report on how Oak Grove's November 3, 2026 Election Day ran.",
    )
    write(
        "linwood-res-2026-07.md",
        """
id: linwood-res-2026-07
title: Linwood Township Resolution 2026-07
kind: township/city resolution
date: 2026-07-14
county: Anoka
municipality: Linwood Township
evidence_tier: Documented record
official_source_url: https://aceit.vote/linwood-township-3rd-municipality-passes-resolution-for-municipal-autonomy-regarding-electronic-poll-pads
local_copy: records/files/linwood-res-2026-07.txt
summary: On July 14, 2026, Linwood Township asserted municipal autonomy over electronic or paper rosters. The operative clause continued electronic rosters until the law was clarified. November 2026 paper-roster use remains an open question.
tags: [Linwood, resolution, rosters]
added_on: 2026-12-31
""",
        LINWOOD
        + "\n\nOpen question: whether Linwood used paper rosters in November 2026 is unconfirmed in the working inventory.",
    )
    write(
        "linwood-packet-2026-05-12.md",
        """
id: linwood-packet-2026-05-12
title: Linwood Township May 12, 2026 meeting packet
kind: meeting packet
date: 2026-05-12
county: Anoka
municipality: Linwood Township
evidence_tier: Documented record
official_source_url: https://files.heygov.com/linwoodtownship.org/meetings/me_01kr48zecw5qfbs9tbbsn1wx6d/5-12-26-packet.pdf
local_copy: records/files/linwood-packet-2026-05-12.pdf
summary: The May 12, 2026 packet includes April 28, 2026 town board minutes. Those minutes record attorney Mark Allseits advising continued poll-pad use, citing Minn. Stat. §§ 206.58 and 201.225, and a 4-1 vote to table the discussion.
tags: [Linwood, packet, poll pads]
added_on: 2026-12-31
""",
        """
Linwood Township May 12, 2026 town board packet.

The packet agenda is dated Tuesday, May 12, 2026. It includes April 28, 2026 town board minutes, marked approved on May 12, 2026.

From those April 28 minutes, under "Poll Pad Agreement Termination, Mark Allseits":

"Attorney Allseits stated he sent an updated email to each board member stating that his opinion hasn't changed in that the contract states the township must continue to use the poll pads once the agreement was signed with the county and the poll pads were used. He cited Minnesota statute 20658, Subdivision 1 and Minnesota Statute 201.225, Subdivision 6."

"Motion by Jonn Olson to table the poll pad discussion. Second by Dan Lametti. Sam Cole, Lisa Henrickson, Dan Lametti, and Jonn Olson voted to approve. Andy Luedtke voted nay. Motion carried. (4-1)"

The packet spelling is Lisa Henrickson. Section 206.58 governs electronic voting systems, not rosters.
""",
    )
    write(
        "sos-2024-voting-equipment-map.md",
        """
id: sos-2024-voting-equipment-map
title: SOS 2024 General Election Equipment map
kind: SOS publication
date: 2025-03
county:
municipality:
evidence_tier: Documented record
official_source_url: https://www.sos.mn.gov/media/kv5mctp2/2024-voting-equipment-map.pdf
local_copy: records/files/sos-2024-voting-equipment-map.pdf
summary: Minnesota Secretary of State Elections Division map, March 2025, showing 2024 polling-place tabulators and whether counties used e-pollbooks in all, some, or no precincts.
tags: [SOS, 2024, equipment map]
added_on: 2026-12-31
""",
        """
Minnesota Secretary of State, Elections Division, March 2025.

Title on the PDF: 2024 General Election Equipment. The publication includes polling place optical scan tabulators and ePollbooks, and absentee and mail ballot optical scan tabulators.

The small map shows whether a county used ePollbooks instead of or in addition to paper rosters, with categories Electronic Rosters All Precincts, Some Precincts, and No Precincts.

The working inventory compiled from this map counts 40 counties all-electronic, 22 mixed, and 25 paper. There is no official per-municipality e-pollbook field on this county map.
""",
    )
    write(
        "municipal-rosters-2024-inventory.md",
        """
id: municipal-rosters-2024-inventory
title: Municipal roster and mail-ballot inventory, 2024 baseline
kind: data inventory
date: 2026-11-24
county:
municipality:
evidence_tier: Documented record
official_source_url: https://www.sos.mn.gov/media/kv5mctp2/2024-voting-equipment-map.pdf
local_copy: records/files/municipal_rosters_public.csv
summary: Public inventory of 2,761 Minnesota municipalities from the 2024 precinct file, with 2024 county roster status, mail-ballot-only flag, and later status notes. Campaign-planning columns are not published.
tags: [inventory, municipalities, mail-ballot]
added_on: 2026-12-31
""",
        """
Compiled November 24, 2026, from the SOS 2024 equipment map and the 2024 precinct file.

Counts in the working inventory: 87 counties; 2,761 municipalities, of which 903 cities, 1,776 townships, and 82 unorganized territories; 1,083 mail-ballot-only municipalities in 2024.

2024 municipal roster status after known exceptions: 1,374 electronic, 749 unverified in mixed counties, 638 paper.

2026 municipal status in the same inventory: 2,723 unverified, 20 paper, 18 electronic.

Browse the public municipality rows on the Records Reviewer municipalities page. Each row keeps its source link and evidence note. There is no official per-municipality e-pollbook field.
""",
    )
    write(
        "umlc-oak-grove-summary.md",
        """
id: umlc-oak-grove-summary
title: UMLC summary of the Oak Grove roster ruling
kind: news report
date: 2026-09-11
county: Anoka
municipality: Oak Grove
evidence_tier: Documented record
official_source_url: https://www.umlc.org/minnesota-supreme-court-rules-oak-grove-can-use-paper-voter-rosters-in-2026-election/
local_copy:
summary: Upper Midwest Law Center summary of the September 11, 2026 Supreme Court ruling that Oak Grove may decide paper or electronic rosters in its precincts.
tags: [Oak Grove, UMLC]
added_on: 2026-12-31
""",
        """
Short summary, not a copy of the article.

On September 11, 2026, the Upper Midwest Law Center reported that the Minnesota Supreme Court ruled Oak Grove has authority to decide whether paper or electronic voter rosters are used at precincts within its boundaries for the 2026 general election. The summary says the Court recognized that Oak Grove chose paper voter rosters for that election. Open the original page for the full report.
""",
    )
    write(
        "kare11-oak-grove.md",
        """
id: kare11-oak-grove
title: KARE 11 report on the Oak Grove roster ruling
kind: news report
date: 2026-09-11
county: Anoka
municipality: Oak Grove
evidence_tier: Documented record
official_source_url: https://www.kare11.com/article/news/politics/elections/mn-supreme-court-rules-that-oak-grove-can-use-paper-voting-rosters/89-59e98479-c9b3-402c-99e5-a4146c4be9c6
local_copy:
summary: KARE 11 reported the September 11, 2026 Supreme Court ruling that Oak Grove can use paper voting rosters.
tags: [Oak Grove, KARE 11]
added_on: 2026-12-31
""",
        """
Short summary, not a copy of the article.

KARE 11 published a September 11, 2026 report titled as a Minnesota Supreme Court ruling that Oak Grove can use paper voting rosters. Open the original page for the full report.
""",
    )
    write(
        "star-tribune-oak-grove.md",
        """
id: star-tribune-oak-grove
title: Star Tribune report on the Oak Grove roster ruling
kind: news report
date: 2026-09-14
county: Anoka
municipality: Oak Grove
evidence_tier: Documented record
official_source_url: https://www.startribune.com/mn-supreme-court-oak-grove-paper-voter-rosters/601889407
local_copy:
summary: Star Tribune report of September 14, 2026, including Mayor Weston Rolf's public comments on trust in paper rosters and on verifying the process.
tags: [Oak Grove, Star Tribune, Weston Rolf]
added_on: 2026-12-31
""",
        """
Short summary, not a copy of the article.

The Minnesota Star Tribune reported on September 14, 2026, that the Supreme Court ruled Oak Grove can use paper voter rosters in the November election. The report quotes Mayor Weston Rolf as saying he has more "trust in the paper rosters," and: "not saying there's fraud in the election process. What I'm trying to do is verify that there isn't." Open the original page for the full report.
""",
    )
    write(
        "alpha-news-oak-grove.md",
        """
id: alpha-news-oak-grove
title: Alpha News interview with Mayor Weston Rolf
kind: news report
date: 2026-10-02
county: Anoka
municipality: Oak Grove
evidence_tier: Documented record
official_source_url: https://alphanews.org/win-for-minnesota-mayor-celebrates-victory-in-battle-for-paper-voter-rosters-and-election-integrity/
local_copy:
summary: Alpha News interview of October 2, 2026, in which Mayor Weston Rolf discusses trust, extra work, and asking residents to contact local officials.
tags: [Oak Grove, Alpha News, Weston Rolf]
added_on: 2026-12-31
""",
        """
Short summary, not a copy of the article.

Alpha News published an October 2, 2026 interview with Oak Grove Mayor Weston Rolf. He said: "I'm not looking for convenience as mayor of Oak Grove. I'm looking to build trust and integrity in our election process. And if that means we have to do more work in order to do that, I'm fine doing that." He encouraged residents to contact their mayor, council member, board members, or county commissioners. Open the original page for the full report.
""",
    )
    write(
        "erik-2026-data-companion.md",
        """
id: erik-2026-data-companion
title: 2026 Minnesota Data Companion
kind: data inventory
date: 2026-11-23
county:
municipality:
evidence_tier: Erik's account
official_source_url: https://erik.quest/2026.html
local_copy:
summary: Link-out to Erik's 28-section 2026 Minnesota general-election case file, including public-data blind spots on absentee splits, ballot images, and voter-history lag.
tags: [2026, data companion]
contributed_by: Erik
added_on: 2026-12-31
""",
        """
This is a link-out record for https://erik.quest/2026.html, the 2026 Minnesota Data Companion.

The companion describes itself as a case file of what the official 2026 numbers show, what Minnesota law says, and the questions citizens can take to county auditors. It labels documented facts and marks questions as questions.

Headline public-data limits named there include: results are not published as an absentee versus Election Day split; ballot images are nonpublic under Minn. Stat. § 206.845, subd. 3; and voter histories are not due until six weeks after the election. Open the companion for the full 28 sections.
""",
    )
    write(
        "knsi-collegeville-2024.md",
        """
id: knsi-collegeville-2024
title: KNSI report on Collegeville Township returning to in-person voting
kind: news report
date: 2024-05-02
county: Stearns
municipality: Collegeville Township
evidence_tier: Documented record
official_source_url: https://knsiradio.com/2024/05/02/collegeville-township-reverses-decision-on-mail-in-voting-amidst-opposition/
local_copy:
summary: KNSI reported that Collegeville Township reversed a mail-in voting decision after resident opposition. The report was submitted by Sandy Klocker.
tags: [Collegeville, mail balloting, Sandy Klocker]
added_on: 2026-12-31
""",
        """
Short summary, not a copy of the article.

KNSI reported on May 2, 2024, that Collegeville Township decided to go back to in-person voting after strong resident opposition. The page says the item was submitted by Sandy Klocker. Open the original page for the full report.
""",
    )
    write(
        "aceit-linwood-resolution.md",
        """
id: aceit-linwood-resolution
title: ACEIT note on Linwood Resolution 2026-07
kind: news report
date: 2026-07-21
county: Anoka
municipality: Linwood Township
evidence_tier: Documented record
official_source_url: https://aceit.vote/linwood-township-3rd-municipality-passes-resolution-for-municipal-autonomy-regarding-electronic-poll-pads
local_copy:
summary: ACEIT public note that Linwood Township adopted Resolution 2026-07 on July 14, 2026, asserting municipal autonomy over electronic roster systems.
tags: [Linwood, ACEIT]
added_on: 2026-12-31
""",
        """
Short summary, not a copy of the page.

ACEIT posted on July 21, 2026, that the Linwood Township Board adopted Resolution 2026-07 on July 14, 2026, asserting municipal autonomy to decide whether to use electronic roster systems. The note says the resolution supports Oak Grove's petition. Open the original page for the full note. November 2026 paper-roster use remains an open question.
""",
    )
    print("wrote starter records")


if __name__ == "__main__":
    main()
