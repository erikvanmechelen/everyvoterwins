export const inventory = {
  compiled: "2026-11-24",
  source: "SOS 2024 General Election Equipment map and 2024 precinct file",
  counties: {
    total: 87,
    allElectronic: 40,
    mixed: 22,
    paper: 25
  },
  municipalities: {
    total: 2761,
    cities: 903,
    townships: 1776,
    unorganized: 82,
    mailOnly2024: 1083,
    inAllElectronicCounties: 1374,
    inMixedCounties: 766,
    inPaperCounties: 621
  },
  note: "There is no official per-precinct or per-municipality e-pollbook field. Municipality rows in all-electronic or paper counties inherit the county map status. Almost all municipalities in the 22 mixed counties remain unverified at the local level."
};
