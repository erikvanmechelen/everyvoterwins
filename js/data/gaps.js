export const gaps = [
  {
    id: "reconcile",
    kind: "legal",
    title: "No election-night Voters = Ballots = Results duty",
    cite: "Minn. Stat. § 204C.20; Erik's standard",
    href: "https://www.revisor.mn.gov/statutes/cite/204C.20",
    tier: "statute",
    summary: "Judges must count ballots against signed certificates or the election register, then prepare a summary statement. Minnesota statute does not require a public election-night reconciliation that voters credited, ballots counted, and results reported all match.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 204C.20 requires judges to determine the number of ballots to be counted and to compare that number with the ballots in the box." },
      { tier: "erik", text: "Voters = Ballots = Results on Election Night is Erik's standard for warranted trust. It is a citizen test, and it is not written into Minnesota statute as a public election-night duty." },
      { tier: "question", text: "Can a reader, on election night, check that the number of voters credited, the number of ballots counted, and the reported results all agree for each precinct?" }
    ]
  },
  {
    id: "history-lag",
    kind: "legal",
    title: "42-day voter-history lag, up to 70 days",
    cite: "Minn. Stat. § 201.171; § 201.121, subd. 1",
    href: "https://www.revisor.mn.gov/statutes/cite/201.171",
    tier: "statute",
    summary: "County auditors have six weeks after every election to post voting history. Election Day registrations may be entered up to 42 days after the election, or 70 days if the deadline is extended. Recounts and the canvass can finish before that public history is complete.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 201.171: within six weeks after every election, the county auditor shall post the voting history for every person who voted." },
      { tier: "statute", text: "Minn. Stat. § 201.121, subd. 1: Election Day registrations must be entered within 42 days, unless the county auditor notifies the secretary of state and receives a 28-day extension." },
      { tier: "record", text: "The 2026 Minnesota Data Companion documents that voter histories in several recount counties were still lagging on certification day, Nov. 19, 2026." }
    ]
  },
  {
    id: "tabulator-lock",
    kind: "legal",
    title: "2023 tabulator lock-in",
    cite: "Minn. Stat. § 206.58",
    href: "https://www.revisor.mn.gov/statutes/cite/206.58",
    tier: "statute",
    summary: "Once a municipality or county has adopted an electronic voting system in a precinct, it must continue to use an electronic voting system for state elections in those precincts. Electronic voting system means tabulators. Rosters remain a separate choice under § 201.225.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 206.58, subd. 1(a) and subd. 3(a), as amended by Laws 2023, chapter 62, require continued use of an electronic voting system for state elections in precincts that already adopted one." },
      { tier: "question", text: "The lock-in speaks of \"those precincts.\" What happens if a municipality later creates a precinct that has never used a tabulator is an open legal question." }
    ]
  },
  {
    id: "immediate-seal",
    kind: "legal",
    title: "2024 immediate-seal duty",
    cite: "Minn. Stat. § 204C.20, subd. 5",
    href: "https://www.revisor.mn.gov/statutes/cite/204C.20",
    tier: "statute",
    summary: "In tabulator precincts, once the ballot count agrees, judges must immediately prepare the summary statement and seal the ballots for return to the county auditor.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 204C.20, subd. 5, effective June 1, 2024: in precincts using ballot tabulators, once the final count of ballots agrees with the number of ballots to be counted, election judges must immediately prepare the summary statement and seal the ballots." },
      { tier: "erik", text: "Erik's interpretation is that this immediate-seal duty blocks an election-night hand count beyond the required ballot-count reconciliation. Official recounts and post-election reviews remain the lawful hand-count path after sealing." }
    ]
  },
  {
    id: "ballot-images",
    kind: "legal",
    title: "Nonpublic ballot images",
    cite: "Minn. Stat. § 206.845, subd. 3",
    href: "https://www.revisor.mn.gov/statutes/cite/206.845",
    tier: "statute",
    summary: "Textual cast-vote-record data is public with listed exceptions. Data stored as images are protected nonpublic data. Statute does not require a side-by-side comparison of ballot images, cast vote records, and paper ballots.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 206.845, subd. 3: data stored as images are protected nonpublic data under section 13.02." },
      { tier: "question", text: "How can a citizen independently compare ballot images, cast vote records, and paper ballots when the images are nonpublic and no such side-by-side check is required?" }
    ]
  },
  {
    id: "mail-only",
    kind: "legal",
    title: "Mail-ballot-only precincts",
    cite: "Minn. Stat. § 204B.45",
    href: "https://www.revisor.mn.gov/statutes/cite/204B.45",
    tier: "statute",
    summary: "A town of any size, or a city with fewer than 400 registered voters on June 1, may provide mail balloting with no Election Day polling place other than the auditor or clerk office. The 2024 inventory counted 1,083 mail-ballot-only municipalities.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 204B.45 authorizes mail balloting and sets the mailing window at not more than 46 days nor later than 28 days before the election." },
      { tier: "record", text: "The Nov. 24, 2026 inventory counted 1,083 mail-ballot-only municipalities in the 2024 precinct file, out of 2,761 municipalities." },
      { tier: "record", text: "Collegeville Township restored in-person voting in 2024 after residents asked the board to reverse a mail-only switch." }
    ]
  },
  {
    id: "roster-authority",
    kind: "legal",
    title: "Municipal authority over rosters",
    cite: "Minn. Stat. § 201.225",
    href: "https://www.revisor.mn.gov/statutes/cite/201.225",
    tier: "statute",
    summary: "A county, municipality, or school district may use electronic rosters. The Minnesota Supreme Court held that Oak Grove, not the county, decides whether paper or electronic rosters are used in its precincts, including in the 2026 general election.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 201.225, subd. 1: a county, municipality, or school district may use electronic rosters for any election. \"May\" is permission." },
      { tier: "record", text: "City of Oak Grove v. Simon, A26-0910 (Minn. Sept. 11, 2026): the City has the authority to decide whether paper or electronic voter rosters are used at precincts within its boundaries for the 2026 general election." },
      { tier: "statute", text: "A paper roster is the default unless a valid § 201.225, subd. 6 notification is in place and unrevoked. Every e-roster precinct must also have a SOS-approved paper backup." }
    ]
  },
  {
    id: "epollbooks",
    kind: "electronic",
    title: "Electronic poll pads and e-rosters",
    cite: "KNOWiNK poll pads; Minn. Stat. § 201.225",
    href: "https://www.revisor.mn.gov/statutes/cite/201.225",
    tier: "question",
    summary: "Many precincts check voters in on proprietary electronic poll pads. The public can read the statute. The public cannot inspect the hardware, software, or vendor configuration the way it can inspect a paper roster.",
    claims: [
      { tier: "statute", text: "Electronic rosters must meet SOS technology and security requirements, stay networked only within the polling place on Election Day except for absentee updates, and keep a paper backup on site." },
      { tier: "question", text: "Who can inspect a given county's poll-pad configuration, logs, and vendor settings, and when?" },
      { tier: "question", text: "Mayor Weston Rolf said on Oct. 1, 2026 that he does not know who has access to poll-pad records, or when. That remains an open question for clerks and counties to answer with documents." }
    ]
  },
  {
    id: "tabulators",
    kind: "electronic",
    title: "Tabulators",
    cite: "Minn. Stat. ch. 206; § 206.845",
    href: "https://www.revisor.mn.gov/statutes/cite/206.845",
    tier: "question",
    summary: "Tabulators count marked ballots and print a precinct tape. After polls close, unofficial totals may be transmitted. Ballot images stay nonpublic. A citizen can watch a recount or post-election review; a citizen cannot open the tabulator software.",
    claims: [
      { tier: "statute", text: "Minn. Stat. § 206.845 limits network connections and classifies ballot images as nonpublic." },
      { tier: "question", text: "Can a voter, on or after Election Day, independently match the paper ballots, the tabulator tape, the cast vote record, and the reported precinct totals?" }
    ]
  },
  {
    id: "assistive",
    kind: "electronic",
    title: "Assistive voting devices",
    cite: "Polling-place assistive equipment",
    href: "https://www.revisor.mn.gov/statutes/cite/206.57",
    tier: "question",
    summary: "Assistive devices help voters mark a ballot. They are part of the electronic voting system the public is asked to trust. Their configuration is not a public record in the way a paper ballot is.",
    claims: [
      { tier: "question", text: "What public test records, logic-and-accuracy tests, and paper trails exist for the assistive devices used in a given precinct?" }
    ]
  },
  {
    id: "svrs",
    kind: "electronic",
    title: "SVRS across the 46-day voting cycle",
    cite: "Statewide Voter Registration System",
    href: "https://www.revisor.mn.gov/statutes/cite/201.022",
    tier: "question",
    summary: "Minnesota's absentee period runs 46 days. During that cycle, registration, absentee marking, Election Day check-in, and later voter-history posting all pass through the statewide voter registration system and local election offices.",
    claims: [
      { tier: "record", text: "Minnesota's absentee voting period is 46 days. In-person absentee voting may run during those 46 days; early voting, where the ballot goes into a tabulator, runs during the last 18 days." },
      { tier: "question", text: "Which SVRS screens, exports, and audit logs can a citizen or a local board inspect during the 46-day cycle and in the six weeks after Election Day?" },
      { tier: "question", text: "When e-rosters capture Election Day check-in, what holds up the later upload of voter history, and who can see that upload status by precinct?" }
    ]
  }
];
