export const actions = {
  local: [
    {
      id: "paper-rosters",
      title: "Ask about paper rosters",
      cite: "Minn. Stat. § 201.225 and City of Oak Grove v. Simon, A26-0910",
      body: "Start by getting to know your city council or township board. Attend a meeting, listen, and ask thoughtful questions. A city or town can decide that precincts inside its boundaries will use paper polling-place rosters. Offer a short packet, and ask for a workshop or a later agenda slot so members can read it. Have the municipal attorney read the county contract and the court order together.",
      talkingPoints: [
        { tier: "statute", text: "Electronic rosters are optional. Minn. Stat. § 201.225, subd. 1, says a municipality may use them." },
        { tier: "record", text: "A26-0910 held that Oak Grove, not the county, decides paper or electronic rosters in its precincts, including in an even-year general election." },
        { tier: "statute", text: "Paper is the default unless a valid subd. 6 notice is in force. Paper is also the required backup in every e-roster precinct." },
        { tier: "record", text: "After a vote, the clerk can end or decline a county e-roster agreement under its terms, send a written subd. 6 revocation to the Secretary of State with a copy to the county auditor, and plan printing, absentee mark-off, and judge training." },
        { tier: "question", text: "Ask the clerk for this municipality's actual e-roster cost-share and the cost to print paper rosters before discussing money." },
        { tier: "erik", text: "Erik expects the 2027 session may try to mandate e-rosters. No 2025–2026 mandate bill was found. HF 1800 would have protected municipal choice and died when the session ended." }
      ]
    },
    {
      id: "in-person",
      title: "Ask about restoring in-person voting",
      cite: "Minn. Stat. § 204B.45",
      body: "In a mail-ballot-only precinct, voters have no Election Day polling place. Collegeville Township shows that a local board can restore in-person voting when residents attend, listen, and ask the board to take another look.",
      talkingPoints: [
        { tier: "statute", text: "Mail balloting under § 204B.45 is a local choice that the county auditor must approve. A board that adopted it can ask to restore a polling place." },
        { tier: "record", text: "The 2024 inventory counted 1,083 mail-ballot-only municipalities. Voters there face a different question from the roster question." },
        { tier: "record", text: "Collegeville Township restored in-person voting on April 30, 2024, after residents attended the board meeting." }
      ]
    }
  ],
  statutory: [
    { tier: "erik", text: "Require a public election-night reconciliation that voters credited, ballots counted, and results reported all match." },
    { tier: "erik", text: "Make ballot images, cast vote records, and paper ballots available for a public side-by-side check, with privacy rules that still protect how a person voted." },
    { tier: "erik", text: "Close the 42-day, and up to 70-day, voter-history and Election Day registration lag so recounts and the canvass can use a complete public history." },
    { tier: "erik", text: "Keep municipal choice over paper or electronic rosters in statute, so a later session keeps \"may\" as permission." },
    { tier: "question", text: "Clarify in statute whether a newly created precinct that has never used a tabulator may hand-count state elections." }
  ],
  sampleResolution: `NOW, THEREFORE, BE IT RESOLVED that the [City Council / Town Board] of [name] determines, under Minn. Stat. § 201.225 and City of Oak Grove v. Simon, A26-0910 (Minn. Sept. 11, 2026), that all precincts within its boundaries shall use paper polling-place rosters, not electronic rosters, beginning with the [March 9, 2027 township / November 2, 2027 municipal / November 7, 2028 general] election and for subsequent elections unless this body later provides a new notice under § 201.225, subd. 6.

BE IT FURTHER RESOLVED that the [clerk / administrator] is directed to terminate any agreement for electronic-roster use in accordance with its terms; to send written revocation of any § 201.225, subd. 6 notification to the Office of the Secretary of State, with a copy to the [county] auditor; and to arrange paper-roster printing, absentee and early-vote mark-off, and election-judge training in time for that election.`
};
