import { useState, useEffect, useRef } from "react";

// ── Brand ─────────────────────────────────────────────────────────────────────
const C = {
  red:        "#E8202A",
  redLight:   "#FEF0F0",
  redMid:     "#FBDADA",
  bg:         "#F2F2F7",
  card:       "#FFFFFF",
  dark:       "#111827",
  darkCard:   "#1F2937",
  darkCard2:  "#374151",
  text:       "#111827",
  textMid:    "#374151",
  textSoft:   "#6B7280",
  textFaint:  "#9CA3AF",
  border:     "#E5E7EB",
  green:      "#059669",
  greenLight: "#ECFDF5",
  amber:      "#D97706",
  amberLight: "#FFFBEB",
  blue:       "#2563EB",
  blueLight:  "#EFF6FF",
  purple:     "#7C3AED",
  purpleLight:"#F5F3FF",
};

// ── Booking Data ──────────────────────────────────────────────────────────────
const KM_DATA = {
  sda: [
    { year:2027, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:105000,term:66} },
    { year:2026, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:105000,term:66} },
    { year:2025, ec:{maxKm:60000,term:84},  cl:{maxKm:90000,term:84},  av:{maxKm:130000,term:84}, ro:{maxKm:185000,term:60} },
    { year:2024, ec:{maxKm:70000,term:84},  cl:{maxKm:105000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:185000,term:60} },
    { year:2023, ec:{maxKm:80000,term:84},  cl:{maxKm:105000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:185000,term:48} },
    { year:2022, ec:{maxKm:90000,term:84},  cl:{maxKm:130000,term:78}, av:{maxKm:170000,term:72}, ro:{maxKm:185000,term:48} },
    { year:2021, ec:{maxKm:90000,term:78},  cl:{maxKm:130000,term:72}, av:{maxKm:170000,term:66}, ro:{maxKm:185000,term:48} },
    { year:2020, ec:{maxKm:105000,term:78}, cl:{maxKm:140000,term:72}, av:{maxKm:170000,term:60}, ro:{maxKm:185000,term:48} },
    { year:2019, ec:null,                   cl:{maxKm:145000,term:60}, av:{maxKm:165000,term:54}, ro:{maxKm:185000,term:42} },
    { year:2018, ec:null,                   cl:{maxKm:145000,term:48}, av:{maxKm:165000,term:36}, ro:{maxKm:185000,term:36} },
    { year:2017, ec:null,                   cl:{maxKm:145000,term:24}, av:{maxKm:165000,term:24}, ro:{maxKm:185000,term:24} },
    { year:2016, ec:null,                   cl:{maxKm:145000,term:12}, av:{maxKm:165000,term:12}, ro:{maxKm:185000,term:12} },
  ],
  edenpark: [
    { year:2027, ec:{maxKm:40000,term:84},  cl:{maxKm:65000,term:84},  av:{maxKm:95000,term:84},  ro:{maxKm:120000,term:84} },
    { year:2026, ec:{maxKm:40000,term:84},  cl:{maxKm:65000,term:84},  av:{maxKm:95000,term:84},  ro:{maxKm:120000,term:84} },
    { year:2025, ec:{maxKm:68000,term:84},  cl:{maxKm:100000,term:84}, av:{maxKm:130000,term:84}, ro:{maxKm:180000,term:72} },
    { year:2024, ec:{maxKm:78000,term:84},  cl:{maxKm:125000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2023, ec:{maxKm:85000,term:84},  cl:{maxKm:125000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2022, ec:{maxKm:95000,term:84},  cl:{maxKm:130000,term:84}, av:{maxKm:160000,term:72}, ro:{maxKm:180000,term:66} },
    { year:2021, ec:{maxKm:95000,term:84},  cl:{maxKm:120000,term:84}, av:{maxKm:170000,term:72}, ro:{maxKm:180000,term:66} },
    { year:2020, ec:{maxKm:110000,term:78}, cl:{maxKm:135000,term:72}, av:{maxKm:170000,term:60}, ro:{maxKm:180000,term:54} },
    { year:2019, ec:{maxKm:110000,term:72}, cl:{maxKm:130000,term:66}, av:{maxKm:170000,term:54}, ro:{maxKm:180000,term:48} },
    { year:2018, ec:null,                   cl:{maxKm:145000,term:48}, av:{maxKm:165000,term:48}, ro:{maxKm:180000,term:36} },
    { year:2017, ec:null,                   cl:{maxKm:145000,term:48}, av:{maxKm:165000,term:42}, ro:{maxKm:180000,term:24} },
    { year:2016, ec:null,                   cl:{maxKm:145000,term:36}, av:{maxKm:165000,term:36}, ro:{maxKm:180000,term:12} },
  ],
  ia: [
    { year:2027, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:120000,term:84} },
    { year:2026, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:120000,term:84} },
    { year:2025, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:120000,term:84} },
    { year:2024, ec:{maxKm:65000,term:84},  cl:{maxKm:95000,term:84},  av:{maxKm:120000,term:84}, ro:{maxKm:180000,term:72} },
    { year:2023, ec:{maxKm:75000,term:84},  cl:{maxKm:120000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2022, ec:{maxKm:80000,term:84},  cl:{maxKm:120000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2021, ec:{maxKm:90000,term:84},  cl:{maxKm:120000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2020, ec:{maxKm:90000,term:84},  cl:{maxKm:120000,term:78}, av:{maxKm:165000,term:72}, ro:{maxKm:180000,term:54} },
    { year:2019, ec:{maxKm:90000,term:78},  cl:{maxKm:120000,term:72}, av:{maxKm:165000,term:66}, ro:{maxKm:180000,term:54} },
    { year:2018, ec:{maxKm:90000,term:78},  cl:{maxKm:120000,term:72}, av:{maxKm:165000,term:60}, ro:{maxKm:180000,term:54} },
    { year:2017, ec:null,                   cl:{maxKm:120000,term:60}, av:{maxKm:165000,term:54}, ro:{maxKm:180000,term:30} },
    { year:2016, ec:null,                   cl:{maxKm:120000,term:48}, av:{maxKm:165000,term:42}, ro:{maxKm:180000,term:30} },
    { year:2015, ec:null,                   cl:{maxKm:120000,term:48}, av:{maxKm:165000,term:42}, ro:{maxKm:180000,term:30} },
  ],
  td: [
    { year:2027, ec:{maxKm:20000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:null,term:84} },
    { year:2026, ec:{maxKm:20000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:null,term:84} },
    { year:2025, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:null,term:66} },
    { year:2024, ec:{maxKm:60000,term:84},  cl:{maxKm:90000,term:84},  av:{maxKm:130000,term:84}, ro:{maxKm:null,term:60} },
    { year:2023, ec:{maxKm:70000,term:84},  cl:{maxKm:105000,term:84}, av:{maxKm:150000,term:84}, ro:{maxKm:null,term:60} },
    { year:2022, ec:{maxKm:80000,term:84},  cl:{maxKm:105000,term:84}, av:{maxKm:150000,term:84}, ro:{maxKm:null,term:48} },
    { year:2021, ec:{maxKm:90000,term:84},  cl:{maxKm:130000,term:84}, av:{maxKm:170000,term:78}, ro:{maxKm:null,term:48} },
    { year:2020, ec:{maxKm:90000,term:72},  cl:{maxKm:130000,term:78}, av:{maxKm:170000,term:72}, ro:{maxKm:null,term:48} },
    { year:2019, ec:{maxKm:105000,term:72}, cl:{maxKm:140000,term:78}, av:{maxKm:170000,term:72}, ro:{maxKm:null,term:48} },
    { year:2018, ec:null,                   cl:{maxKm:145000,term:60}, av:{maxKm:165000,term:54}, ro:{maxKm:null,term:42} },
    { year:2017, ec:null,                   cl:{maxKm:145000,term:48}, av:{maxKm:165000,term:36}, ro:{maxKm:null,term:36} },
    { year:2016, ec:null,                   cl:{maxKm:145000,term:24}, av:{maxKm:165000,term:24}, ro:{maxKm:null,term:24} },
    { year:2015, ec:null,                   cl:{maxKm:145000,term:12}, av:{maxKm:165000,term:12}, ro:{maxKm:null,term:12} },
  ],
  acc: [
    { year:2027, ec:{maxKm:40000,term:84},  cl:{maxKm:65000,term:84},  av:{maxKm:95000,term:84},  ro:{maxKm:115000,term:84} },
    { year:2026, ec:{maxKm:40000,term:84},  cl:{maxKm:65000,term:84},  av:{maxKm:95000,term:84},  ro:{maxKm:115000,term:84} },
    { year:2025, ec:{maxKm:65000,term:84},  cl:{maxKm:95000,term:84},  av:{maxKm:135000,term:84}, ro:{maxKm:195000,term:78} },
    { year:2024, ec:{maxKm:75000,term:84},  cl:{maxKm:115000,term:84}, av:{maxKm:155000,term:84}, ro:{maxKm:195000,term:72} },
    { year:2023, ec:{maxKm:85000,term:84},  cl:{maxKm:120000,term:84}, av:{maxKm:155000,term:78}, ro:{maxKm:195000,term:66} },
    { year:2022, ec:{maxKm:95000,term:84},  cl:{maxKm:130000,term:84}, av:{maxKm:170000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2021, ec:{maxKm:95000,term:84},  cl:{maxKm:130000,term:84}, av:{maxKm:170000,term:72}, ro:{maxKm:180000,term:60} },
    { year:2020, ec:{maxKm:105000,term:78}, cl:{maxKm:140000,term:72}, av:{maxKm:170000,term:60}, ro:{maxKm:180000,term:48} },
    { year:2019, ec:null,                   cl:{maxKm:145000,term:60}, av:{maxKm:170000,term:60}, ro:{maxKm:180000,term:48} },
    { year:2018, ec:null,                   cl:{maxKm:145000,term:48}, av:{maxKm:170000,term:48}, ro:{maxKm:190000,term:36} },
    { year:2017, ec:null,                   cl:{maxKm:145000,term:36}, av:{maxKm:170000,term:36}, ro:{maxKm:190000,term:24} },
    { year:2016, ec:null,                   cl:{maxKm:145000,term:24}, av:{maxKm:170000,term:24}, ro:{maxKm:190000,term:24} },
  ],
  santander: [
    { year:2027, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:84},  ro:{maxKm:120000,term:84} },
    { year:2026, ec:{maxKm:35000,term:84},  cl:{maxKm:60000,term:84},  av:{maxKm:90000,term:78},  ro:{maxKm:120000,term:66} },
    { year:2025, ec:{maxKm:65000,term:84},  cl:{maxKm:95000,term:84},  av:{maxKm:130000,term:78}, ro:{maxKm:150000,term:66} },
    { year:2024, ec:{maxKm:75000,term:84},  cl:{maxKm:110000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2023, ec:{maxKm:80000,term:84},  cl:{maxKm:110000,term:84}, av:{maxKm:150000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2022, ec:{maxKm:90000,term:84},  cl:{maxKm:130000,term:84}, av:{maxKm:170000,term:78}, ro:{maxKm:180000,term:66} },
    { year:2021, ec:{maxKm:90000,term:78},  cl:{maxKm:130000,term:78}, av:{maxKm:170000,term:72}, ro:{maxKm:180000,term:66} },
    { year:2020, ec:{maxKm:105000,term:78}, cl:{maxKm:140000,term:72}, av:{maxKm:170000,term:66}, ro:{maxKm:180000,term:54} },
    { year:2019, ec:{maxKm:105000,term:60}, cl:{maxKm:145000,term:60}, av:{maxKm:165000,term:54}, ro:{maxKm:180000,term:54} },
    { year:2018, ec:null,                   cl:{maxKm:145000,term:48}, av:{maxKm:165000,term:42}, ro:{maxKm:180000,term:42} },
    { year:2017, ec:null,                   cl:{maxKm:145000,term:30}, av:{maxKm:165000,term:30}, ro:{maxKm:180000,term:30} },
    { year:2016, ec:null,                   cl:{maxKm:145000,term:18}, av:{maxKm:165000,term:18}, ro:{maxKm:180000,term:18} },
  ],
  // Northlake has 5 conditions: ec, cl, av, ro, vr (Very Rough)
  // Using best term per year (Extra Clean or Clean as the lead condition)
  northlake: [
    { year:2025, ec:{maxKm:45000,term:84},  cl:{maxKm:70000,term:84},  av:{maxKm:100000,term:84}, ro:{maxKm:120000,term:84}, vr:{maxKm:300000,term:78} },
    { year:2024, ec:{maxKm:50000,term:84},  cl:{maxKm:90000,term:84},  av:{maxKm:130000,term:84}, ro:{maxKm:160000,term:84}, vr:{maxKm:300000,term:72} },
    { year:2023, ec:{maxKm:60000,term:84},  cl:{maxKm:110000,term:84}, av:{maxKm:135000,term:84}, ro:{maxKm:180000,term:72}, vr:{maxKm:300000,term:60} },
    { year:2022, ec:{maxKm:70000,term:84},  cl:{maxKm:125000,term:84}, av:{maxKm:150000,term:84}, ro:{maxKm:180000,term:72}, vr:{maxKm:300000,term:60} },
    { year:2021, ec:{maxKm:90000,term:84},  cl:{maxKm:125000,term:84}, av:{maxKm:150000,term:84}, ro:{maxKm:180000,term:72}, vr:{maxKm:300000,term:60} },
    { year:2020, ec:{maxKm:90000,term:84},  cl:{maxKm:125000,term:72}, av:{maxKm:150000,term:72}, ro:{maxKm:180000,term:66}, vr:{maxKm:300000,term:60} },
    { year:2019, ec:{maxKm:100000,term:72}, cl:{maxKm:140000,term:72}, av:{maxKm:175000,term:66}, ro:{maxKm:200000,term:66}, vr:{maxKm:300000,term:48} },
    { year:2018, ec:{maxKm:100000,term:72}, cl:{maxKm:140000,term:72}, av:{maxKm:175000,term:66}, ro:{maxKm:200000,term:60}, vr:{maxKm:300000,term:48} },
    { year:2017, ec:{maxKm:100000,term:72}, cl:{maxKm:140000,term:66}, av:{maxKm:175000,term:60}, ro:{maxKm:200000,term:54}, vr:{maxKm:300000,term:48} },
    { year:2016, ec:null,                   cl:{maxKm:140000,term:60}, av:{maxKm:175000,term:60}, ro:{maxKm:200000,term:48}, vr:{maxKm:300000,term:36} },
    { year:2015, ec:null,                   cl:{maxKm:140000,term:48}, av:{maxKm:175000,term:42}, ro:{maxKm:200000,term:36}, vr:{maxKm:300000,term:36} },
    { year:2014, ec:null,                   cl:{maxKm:140000,term:48}, av:{maxKm:175000,term:42}, ro:{maxKm:200000,term:36}, vr:{maxKm:300000,term:36} },
  ],
};

// Per-lender minimum year for search guide AND customer card
const LENDER_MIN_YEAR = {
  sda:       2019,
  edenpark:  2018,
  northlake: 2019,
  ia:        2018,
  td:        2019,
  acc:       2019,
  santander: 2019,
};

// Cap the displayed year label at 2026 — 2027 inventory doesn't exist yet
const MAX_DISPLAY_YEAR = 2026;

function capYearLabel(label) {
  // If label is e.g. "2026 – 2027" or "2027", cap end year at MAX_DISPLAY_YEAR
  if (!label) return label;
  const parts = label.split(" – ");
  if (parts.length === 2) {
    const start = parseInt(parts[0]);
    const end   = parseInt(parts[1]);
    if (end > MAX_DISPLAY_YEAR && start <= MAX_DISPLAY_YEAR) return `${start} – ${MAX_DISPLAY_YEAR}`;
    if (start > MAX_DISPLAY_YEAR) return String(MAX_DISPLAY_YEAR);
  } else {
    if (parseInt(label) > MAX_DISPLAY_YEAR) return String(MAX_DISPLAY_YEAR);
  }
  return label;
}

function buildSearchRows(lid, tierMaxTerm, tierLabel) {
  const chart = KM_DATA[lid];
  if (!chart) return [];
  const minYear = LENDER_MIN_YEAR[lid] || 2016;
  const yearRows = [];
  chart.forEach(row => {
    if (row.year < minYear) return;
    const conds = ["ec","cl","av","ro","vr"].map(k => row[k]).filter(Boolean);
    if (!conds.length) return;
    // SDA Star 6 & 7 get 96 months on 2024+
    let effectiveMax = tierMaxTerm;
    if (lid === "sda" && (tierLabel==="Star 7"||tierLabel==="Star 6") && row.year >= 2024) {
      effectiveMax = 96;
    }
    const bestTerm = Math.min(effectiveMax, Math.max(...conds.map(c=>c.term)));
    const bestKm   = Math.max(...conds.filter(c=>Math.min(effectiveMax,c.term)===bestTerm).map(c=>c.maxKm||999999));
    yearRows.push({ year:row.year, term:bestTerm, maxKm:bestKm });
  });
  if (!yearRows.length) return [];
  yearRows.sort((a,b)=>b.year-a.year);
  const groups = [];
  let cur = {...yearRows[0], endYear:yearRows[0].year};
  for (let i=1;i<yearRows.length;i++){
    const r=yearRows[i];
    if(r.term===cur.term && r.maxKm===cur.maxKm && r.year===cur.endYear-1){
      cur.endYear=r.year;
    } else {
      groups.push(cur);
      cur={...r,endYear:r.year};
    }
  }
  groups.push(cur);
  return groups.map(g=>({
    yearLabel: capYearLabel(g.year===g.endYear?`${g.year}`:`${g.endYear} – ${g.year}`),
    maxKm:g.maxKm, term:g.term,
  }));
}

const LENDERS = {
  sda:       { name:"Scotia Dealer Advantage", shortName:"SDA",       adminFee:824, hasUpsell:true,  color:"#C8102E",
    tiers:[{id:"star7",label:"Star 7",rate:11.99,maxTerm:84},{id:"star6",label:"Star 6",rate:13.49,maxTerm:84},
           {id:"star5",label:"Star 5",rate:14.49,maxTerm:84},{id:"star4",label:"Star 4",rate:18.99,maxTerm:84},
           {id:"star3",label:"Star 3",rate:21.99,maxTerm:84},{id:"star2",label:"Star 2",rate:27.99,maxTerm:72},
           {id:"star1",label:"Star 1",rate:29.99,maxTerm:60},{id:"startright",label:"StartRight",rate:15.49,maxTerm:60}]},
  edenpark:  { name:"Eden Park",              shortName:"Eden Park",  adminFee:675, hasUpsell:false, color:"#C2440C",
    tiers:[{id:"ride6",label:"6 Ride",rate:11.99,maxTerm:84},{id:"ride5",label:"5 Ride",rate:13.99,maxTerm:84},
           {id:"ride4",label:"4 Ride",rate:16.99,maxTerm:84},{id:"ride3",label:"3 Ride",rate:19.99,maxTerm:84},
           {id:"ride2",label:"2 Ride",rate:23.99,maxTerm:84},{id:"rideplus",label:"EP Ride+",rate:11.99,maxTerm:84},
           {id:"nohit",label:"EP No Hit",rate:19.99,maxTerm:84}]},
  northlake: { name:"Northlake Financial",    shortName:"Northlake",  adminFee:699, hasUpsell:false, color:"#1558A0",
    tiers:[{id:"titanium",label:"Titanium (750+)",rate:6.99,maxTerm:84},{id:"platinum",label:"Platinum (700–749)",rate:8.99,maxTerm:84},
           {id:"gold",label:"Gold (600–699)",rate:12.99,maxTerm:84},{id:"standard",label:"Standard (500–599)",rate:17.99,maxTerm:84}]},
  ia:        { name:"iA Auto Finance",        shortName:"iA Auto",    adminFee:699, hasUpsell:false, color:"#003580",
    tiers:[{id:"7th",label:"7th Gear",rate:11.75,maxTerm:84},{id:"6th",label:"6th Gear",rate:13.75,maxTerm:84},
           {id:"5th",label:"5th Gear",rate:18.49,maxTerm:84},{id:"4th",label:"4th Gear",rate:22.99,maxTerm:84},
           {id:"3rd",label:"3rd Gear",rate:27.49,maxTerm:84},{id:"2nd",label:"2nd Gear",rate:29.99,maxTerm:84}]},
  td:        { name:"TD Auto Finance",        shortName:"TD Auto",    adminFee:799, hasUpsell:true,  color:"#1A6B3C",
    tiers:[{id:"key6",label:"6 Key",rate:11.99,maxTerm:84},{id:"key5",label:"5 Key",rate:13.99,maxTerm:84},
           {id:"key4",label:"4 Key",rate:16.99,maxTerm:84},{id:"key3",label:"3 Key",rate:19.99,maxTerm:84},
           {id:"key2",label:"2 Key",rate:24.99,maxTerm:84}]},
  acc:       { name:"AutoCapital Canada",     shortName:"ACC",        adminFee:799, hasUpsell:false, color:"#3730A3",
    tiers:[{id:"tier1",label:"Tier 1",rate:13.49,maxTerm:84},{id:"tier2",label:"Tier 2",rate:15.24,maxTerm:84},
           {id:"tier3",label:"Tier 3",rate:16.49,maxTerm:84},{id:"tier4",label:"Tier 4",rate:18.49,maxTerm:84},
           {id:"tier5",label:"Tier 5",rate:21.99,maxTerm:78},{id:"tier6",label:"Tier 6",rate:23.99,maxTerm:72}]},
  santander: { name:"Santander Consumer",     shortName:"Santander",  adminFee:699, hasUpsell:true,  color:"#CC0000",
    tiers:[{id:"tier8",label:"Tier 8",rate:11.49,maxTerm:84},{id:"tier7",label:"Tier 7",rate:13.49,maxTerm:84},
           {id:"tier6",label:"Tier 6",rate:16.49,maxTerm:84},{id:"tier5",label:"Tier 5",rate:21.99,maxTerm:84},
           {id:"tier4",label:"Tier 4",rate:24.49,maxTerm:84},{id:"tier3",label:"Tier 3",rate:26.24,maxTerm:84},
           {id:"tier2",label:"Tier 2",rate:29.99,maxTerm:84}]},
};

const PPSA = 100;
const PROVINCES = [
  { id:"on", label:"Ontario",     hst:0.13 },
  { id:"ns", label:"Nova Scotia", hst:0.15 },
];

function biweeklyToMonthly(bw) { return bw * 26 / 12; }
function monthlyToBiweekly(mo) { return mo * 12 / 26; }
function calcMaxTAF(pmt, rate, months) {
  if (!pmt||!rate||!months) return 0;
  const r = rate/100/12;
  return r===0 ? pmt*months : pmt*(1-Math.pow(1+r,-months))/r;
}
function calcSellPrice(taf, trade, lien, down, adminFee, hst, buf) {
  return trade + (taf - lien - down - adminFee - PPSA - buf)/(1+hst);
}
function buildTrueTAF(sp, trade, lien, down, adminFee, hst, buf) {
  return Math.max(0,sp-trade)*(1+hst) + lien + down + adminFee + PPSA + buf;
}
function fmt(n) {
  if (n==null||isNaN(n)) return "—";
  return n.toLocaleString("en-CA",{style:"currency",currency:"CAD",maximumFractionDigits:0});
}
function fmtKm(n) {
  if (!n||n>=999999) return "any km";
  return n.toLocaleString("en-CA")+" km";
}

// ── Build raw CV options from booking data (not grouped rows) ─────────────────
// Returns up to 3 options with one per distinct term bracket
// Uses raw year data so 2020 and 2021 stay separate even if same term
function buildCVOptions(lid, tierMaxTerm, tierLabel, monthlyPmt, effRate, trade, lien, down, adminFee, hst, buf) {
  const MIN_TERM = 60;
  const minYear  = LENDER_MIN_YEAR[lid] || 2016;
  const chart    = KM_DATA[lid];

  if (!chart || lid === "northlake") {
    // Northlake: use search rows as-is
    return null; // fall back to allRows
  }

  // Build one entry per year with best term + km
  const yearRows = [];
  chart.forEach(row => {
    if (row.year < minYear) return;
    const conds = ["ec","cl","av","ro","vr"].map(k=>row[k]).filter(Boolean);
    if (!conds.length) return;
    let effectiveMax = tierMaxTerm;
    if (lid==="sda"&&(tierLabel==="Star 7"||tierLabel==="Star 6")&&row.year>=2024) effectiveMax=96;
    const bestTerm = Math.min(effectiveMax, Math.max(...conds.map(c=>c.term)));
    const bestKm   = Math.max(...conds.filter(c=>Math.min(effectiveMax,c.term)===bestTerm).map(c=>c.maxKm||999999));
    if (bestTerm < MIN_TERM) return;
    const t   = bestTerm;
    const taf = calcMaxTAF(monthlyPmt, effRate, t);
    const sp  = calcSellPrice(taf, trade, lien, down, adminFee, hst, buf);
    if (sp <= 0) return;
    yearRows.push({ year:row.year, term:t, maxKm:bestKm, sp });
  });

  yearRows.sort((a,b)=>b.year-a.year);
  if (!yearRows.length) return [];

  // Always return 3 options: newest, middle, oldest
  // Simple and reliable — no price filtering that can cause empty results
  const n = yearRows.length;
  if (n === 1) return [yearRows[0]];
  if (n === 2) return [yearRows[0], yearRows[1]];

  const picks = [
    yearRows[0],                          // newest
    yearRows[Math.floor(n / 2)],          // middle
    yearRows[n - 1],                      // oldest
  ];

  // Deduplicate by year just in case
  return picks.filter((p,i,arr) => arr.findIndex(x=>x.year===p.year)===i);
}

// ── Customer Card ─────────────────────────────────────────────────────────────
function CustomerCard({ result, allRows, province, lid, tierMaxTerm, tierLabel, onClose }) {
  const [copied, setCopied] = useState(false);
  const provLabel = PROVINCES.find(p=>p.id===province)?.label||"Ontario";
  const biweekly  = monthlyToBiweekly(result.monthlyPmt);

  // Try raw year-level options first for better granularity
  const rawOptions = buildCVOptions(
    lid, tierMaxTerm, tierLabel,
    result.monthlyPmt, result.r,
    result.trade, result.lien, result.down,
    result.adminFee, result.hst, result.buf
  );

  // Fall back to grouped allRows if rawOptions is null or empty (Northlake or no data)
  let options = [];
  if (rawOptions && rawOptions.length > 0) {
    options = rawOptions;
  } else {
    const MIN_TERM = 60;
    const seen = new Set();
    for (const row of allRows) {
      if (!row.sp||row.sp<=0) continue;
      const t = row.t||row.row.term;
      if (t<MIN_TERM) continue;
      if (seen.has(t)) continue;
      seen.add(t);
      options.push({ year:row.row.yearLabel, term:t, maxKm:row.row.maxKm, sp:row.sp, isGrouped:true });
      if (options.length===3) break;
    }
  }

  const copyText =
    `🚗 Your Clutch Vehicle Options\n\n`+
    `Your payment: ${fmt(biweekly)} bi-weekly\n`+
    `Province: ${provLabel}\n\n`+
    options.map((o,i)=>{
      const rawYear = typeof o.year === 'number' ? o.year : MAX_DISPLAY_YEAR;
      const yearStr = o.isGrouped ? capYearLabel(String(o.year)) : `${Math.min(rawYear, MAX_DISPLAY_YEAR)} or newer`;
      return (
        `Option ${i+1}\n`+
        `· Year: ${yearStr}\n`+
        `· Max KM: under ${fmtKm(o.maxKm)}\n`+
        `· Max price: ${fmt(o.sp)} (before tax)\n`
      );
    }).join("\n")+
    `\n* Carfax max $7,500 per incident. Structural damage not eligible.\n`+
    `** Prices before tax & dealer fees. Any vehicle below these amounts works!\n\n`+
    `Browse at clutch.ca`;

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",
      display:"flex",alignItems:"center",justifyContent:"center",
      zIndex:1000,padding:16,backdropFilter:"blur(4px)",overflowY:"auto"}}>
      <div style={{width:"100%",maxWidth:440,background:"#fff",
        borderRadius:20,overflow:"hidden",boxShadow:"0 24px 60px rgba(0,0,0,0.25)",
        margin:"auto"}}>

        {/* Header */}
        <div style={{background:C.red,padding:"22px 24px 20px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div>
              <p style={{margin:"0 0 2px",fontSize:11,fontWeight:800,
                color:"rgba(255,255,255,0.7)",letterSpacing:"2px",textTransform:"uppercase"}}>
                CLUTCH
              </p>
              <h2 style={{margin:0,fontSize:19,fontWeight:800,color:"#fff"}}>
                Your Vehicle Options
              </h2>
            </div>
            <button onClick={onClose} style={{background:"rgba(255,255,255,0.2)",border:"none",
              color:"#fff",fontSize:18,cursor:"pointer",borderRadius:8,
              width:34,height:34,display:"flex",alignItems:"center",justifyContent:"center"}}>
              ✕
            </button>
          </div>
        </div>

        {/* Payment pill */}
        <div style={{padding:"18px 24px 0",textAlign:"center"}}>
          <p style={{margin:"0 0 8px",fontSize:12,color:C.textSoft}}>
            Based on your approved payment
          </p>
          <div style={{display:"inline-flex",alignItems:"baseline",gap:6,
            background:C.redLight,border:`1px solid ${C.redMid}`,
            borderRadius:999,padding:"10px 22px",marginBottom:20}}>
            <span style={{fontSize:28,fontWeight:900,color:C.red,letterSpacing:"-1px"}}>
              {fmt(biweekly)}
            </span>
            <span style={{fontSize:14,fontWeight:700,color:C.red}}>bi-weekly</span>
          </div>
        </div>

        {/* Options */}
        <div style={{padding:"0 20px 8px"}}>
          {options.map((o,i)=>{
            const rawYear  = typeof o.year === 'number' ? o.year : MAX_DISPLAY_YEAR;
            const yearStr  = o.isGrouped ? capYearLabel(String(o.year)) : `${Math.min(rawYear, MAX_DISPLAY_YEAR)} or newer`;
            const displayYear = Math.min(rawYear, MAX_DISPLAY_YEAR);
            const searchTip = o.isGrouped
              ? `Filter: ${capYearLabel(String(o.year))} · max ${fmtKm(o.maxKm)}`
              : `Filter: year ${displayYear}+ · max ${fmtKm(o.maxKm)}`;
            return (
              <div key={i} style={{
                marginBottom:10,padding:"16px",borderRadius:14,
                background:i===0?C.dark:"#fff",
                border:`1.5px solid ${i===0?C.dark:C.border}`,
              }}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{margin:"0 0 2px",fontSize:17,fontWeight:800,
                      color:i===0?"#fff":C.text}}>
                      {yearStr}
                    </p>
                    <p style={{margin:"0 0 6px",fontSize:12,
                      color:i===0?"rgba(255,255,255,0.5)":C.textSoft}}>
                      Under {fmtKm(o.maxKm)} · {o.term} mo term
                    </p>
                    <p style={{margin:0,fontSize:10,fontWeight:600,
                      color:i===0?"rgba(255,255,255,0.35)":"#9CA3AF",
                      fontStyle:"italic"}}>
                      🔍 {searchTip}
                    </p>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0,paddingLeft:16}}>
                    <p style={{margin:0,fontSize:24,fontWeight:900,letterSpacing:"-0.5px",
                      color:i===0?"#fff":C.text}}>
                      {fmt(o.sp)}
                    </p>
                    <p style={{margin:"2px 0 0",fontSize:11,
                      color:i===0?"rgba(255,255,255,0.4)":C.textSoft}}>
                      before tax **
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div style={{padding:"4px 20px 20px",display:"flex",flexDirection:"column",gap:8}}>
          <a href="https://clutch.ca" target="_blank" rel="noopener noreferrer" style={{
            display:"block",textAlign:"center",padding:"14px",borderRadius:12,
            background:C.red,color:"#fff",fontSize:14,fontWeight:700,textDecoration:"none",
            boxShadow:`0 3px 12px ${C.red}44`}}>
            Browse Cars at clutch.ca →
          </a>
          <button onClick={()=>{
            navigator.clipboard?.writeText(copyText)
              .then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});
          }} style={{padding:"12px",borderRadius:12,cursor:"pointer",
            border:`1px solid ${C.border}`,
            background:copied?"#ECFDF5":"#fff",
            color:copied?C.green:C.textMid,fontSize:13,fontWeight:600,transition:"all 0.2s"}}>
            {copied?"✓ Copied!":"📋 Copy to send to customer"}
          </button>

          {/* Footnotes */}
          <div style={{padding:"10px 4px 0",borderTop:`1px solid ${C.border}`,marginTop:2}}>
            <p style={{margin:"0 0 4px",fontSize:10,color:C.textFaint,lineHeight:1.5}}>
              * Please check the Carfax report on any vehicle — maximum $7,500 in claims per incident.
              Structural damage and theft recovery are not eligible for financing.
            </p>
            <p style={{margin:0,fontSize:10,color:C.textFaint,lineHeight:1.5}}>
              ** Prices shown are before tax and dealer fees. You may choose any vehicle priced
              below these amounts — a lower price means a lower payment or faster payoff.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [province,  setProvince]  = useState("on");
  const [lid,       setLid]       = useState("");
  const [tid,       setTid]       = useState("");
  const [pmtFreq,   setPmtFreq]   = useState("monthly");
  const [pmt,       setPmt]       = useState("");
  const [rate,      setRate]      = useState("");
  const [buffer,    setBuffer]    = useState("3000");
  const [upsell,    setUpsell]    = useState(0);
  const [stretch,   setStretch]   = useState(false);
  const [hasTrade,  setHasTrade]  = useState(false);
  const [tradeVal,  setTradeVal]  = useState("");
  const [hasLien,   setHasLien]   = useState(false);
  const [lienVal,   setLienVal]   = useState("");
  const [hasDown,   setHasDown]   = useState(false);
  const [downVal,   setDownVal]   = useState("");
  const [selected,  setSelected]  = useState(null);
  const [showCard,  setShowCard]  = useState(false);

  const lender   = lid ? LENDERS[lid] : null;
  const tier     = lender && tid ? lender.tiers.find(t=>t.id===tid) : null;
  const col      = lender ? lender.color : C.red;
  const hst      = PROVINCES.find(p=>p.id===province)?.hst || 0.13;
  const adminFee = lender ? lender.adminFee : 0;
  const buf      = Math.round(parseFloat(buffer)||0);
  const trade    = hasTrade ? (parseFloat(tradeVal)||0) : 0;
  const lien     = hasLien  ? (parseFloat(lienVal) ||0) : 0;
  const down     = hasDown  ? (parseFloat(downVal) ||0) : 0;
  const effRate  = (parseFloat(rate)||0) + upsell;
  const monthlyPmt = pmt
    ? pmtFreq==="biweekly" ? biweeklyToMonthly(parseFloat(pmt)) : parseFloat(pmt)
    : 0;

  const searchRows = (lid && tier) ? buildSearchRows(lid, tier.maxTerm, tier.label) : [];

  function liveCalc(termMonths) {
    if (!monthlyPmt||!effRate||!termMonths) return null;
    const t   = stretch ? Math.min(termMonths+6,96) : termMonths;
    const taf = calcMaxTAF(monthlyPmt, effRate, t);
    const sp  = calcSellPrice(taf, trade, lien, down, adminFee, hst, buf);
    return { sp, taf:buildTrueTAF(sp,trade,lien,down,adminFee,hst,buf), t };
  }

  const selectedCalc = selected ? liveCalc(selected.term) : null;
  const hasInput = monthlyPmt>0 && effRate>0;

  // Best row for top result display (first row with positive price)
  const bestCalc = searchRows.map(r=>({row:r,...(liveCalc(r.term)||{})}))
    .find(r=>r.sp>0) || null;

  useEffect(()=>{ setTid(""); setRate(""); setSelected(null); setStretch(false); setUpsell(0); },[lid]);
  useEffect(()=>{ if(tier) setRate(String(tier.rate)); setSelected(null); },[tid]);
  useEffect(()=>{ if(!hasTrade){setHasLien(false);setLienVal("");setTradeVal("");} },[hasTrade]);
  useEffect(()=>{ if(!hasLien) setLienVal(""); },[hasLien]);
  useEffect(()=>{ if(!hasDown) setDownVal(""); },[hasDown]);

  function reset() {
    setLid(""); setTid(""); setPmt(""); setRate(""); setBuffer("3000");
    setUpsell(0); setStretch(false); setSelected(null); setShowCard(false);
    setHasTrade(false); setTradeVal(""); setHasLien(false); setLienVal("");
    setHasDown(false); setDownVal("");
  }

  const provLabel = PROVINCES.find(p=>p.id===province)?.label||"";
  const displayCalc = selectedCalc || (bestCalc ? {sp:bestCalc.sp, taf:bestCalc.taf, t:bestCalc.t} : null);
  const displayRow  = selected || bestCalc?.row || null;

  return (
    <div style={{minHeight:"100vh",background:C.bg,
      fontFamily:"-apple-system,'DM Sans','Helvetica Neue',sans-serif"}}>

      {showCard && displayCalc && (
        <CustomerCard
          result={{...displayCalc, monthlyPmt, hst, trade, lien, down, adminFee, buf, r:effRate}}
          allRows={searchRows.map(r=>({row:r,...(liveCalc(r.term)||{})})).filter(r=>r.sp>0)}
          province={province}
          lid={lid}
          tierMaxTerm={tier?.maxTerm||84}
          tierLabel={tier?.label||""}
          onClose={()=>setShowCard(false)}/>
      )}

      {/* ── Top Header ── */}
      <div style={{background:"#fff",borderBottom:`1px solid ${C.border}`,
        padding:"16px 32px",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{display:"flex",alignItems:"center",gap:16}}>
          {/* Clutch logo mark */}
          <div style={{width:52,height:52,borderRadius:12,background:C.red,
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:`0 2px 8px ${C.red}44`,flexShrink:0}}>
            <span style={{fontSize:26,fontWeight:900,color:"#fff",letterSpacing:"-2px"}}>C</span>
          </div>
          <div>
            <h1 style={{margin:0,fontSize:22,fontWeight:800,color:C.text,letterSpacing:"-0.5px"}}>
              ISA Deal Calculator
            </h1>
            <p style={{margin:0,fontSize:13,color:C.textSoft}}>
              Non-prime vehicle search tool · Clutch
            </p>
          </div>
        </div>
        <div style={{display:"flex",gap:8}}>
          {displayCalc && displayRow && (
            <button onClick={()=>setShowCard(true)} style={{
              padding:"9px 18px",borderRadius:9,cursor:"pointer",
              border:"none",background:C.red,color:"#fff",
              fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:6}}>
              👤 Customer View
            </button>
          )}
          <button onClick={reset} style={{
            padding:"9px 18px",borderRadius:9,cursor:"pointer",
            border:`1px solid ${C.border}`,background:"#fff",
            color:C.textMid,fontSize:13,fontWeight:600,
            display:"flex",alignItems:"center",gap:6}}>
            ↺ Reset
          </button>
        </div>
      </div>

      {/* ── Two Column Body ── */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 420px",gap:24,
        padding:"24px 32px",maxWidth:1400,margin:"0 auto",alignItems:"start"}}>

        {/* ── LEFT: Inputs ── */}
        <div style={{display:"flex",flexDirection:"column",gap:20}}>

          {/* A. Province */}
          <Card>
            <SectionLabel letter="A" title="Province"/>
            <div style={{display:"flex",gap:10,marginTop:14}}>
              {PROVINCES.map(p=>(
                <button key={p.id} onClick={()=>setProvince(p.id)} style={{
                  flex:1,padding:"12px",borderRadius:10,cursor:"pointer",textAlign:"center",
                  border:`2px solid ${province===p.id?C.red:C.border}`,
                  background:province===p.id?C.redLight:"#fff",
                  color:province===p.id?C.red:C.textMid,
                  fontSize:14,fontWeight:700,transition:"all 0.15s",
                }}>
                  {p.label}
                  <span style={{display:"block",fontSize:11,fontWeight:500,marginTop:2,
                    color:province===p.id?C.red:C.textFaint}}>
                    HST {(p.hst*100).toFixed(0)}%
                  </span>
                </button>
              ))}
            </div>
          </Card>

          {/* B. Lender & Tier */}
          <Card>
            <SectionLabel letter="B" title="Lender & Tier"/>
            <div style={{marginTop:14}}>
              <p style={{margin:"0 0 10px",fontSize:12,color:C.textSoft}}>Select lender</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
                {Object.entries(LENDERS).map(([id,l])=>{
                  const on=lid===id;
                  return (
                    <button key={id} onClick={()=>setLid(id)} style={{
                      padding:"8px 16px",borderRadius:999,cursor:"pointer",
                      border:`2px solid ${on?l.color:C.border}`,
                      background:on?l.color:"#fff",
                      color:on?"#fff":C.textMid,
                      fontSize:13,fontWeight:600,transition:"all 0.15s",
                    }}>{l.shortName}</button>
                  );
                })}
              </div>
              {lender&&(
                <>
                  <p style={{margin:"0 0 8px",fontSize:12,color:C.textSoft}}>Select tier</p>
                  <select value={tid} onChange={e=>setTid(e.target.value)} style={selStyle()}>
                    <option value="">— Choose tier —</option>
                    {lender.tiers.map(t=>(
                      <option key={t.id} value={t.id}>
                        {t.label} · {t.rate}% · max {t.maxTerm} mo
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </Card>

          {/* C. Deal Numbers */}
          {tier&&(
            <Card>
              <SectionLabel letter="C" title="Deal Numbers"/>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:14}}>

                {/* Payment */}
                <div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                    <label style={{fontSize:13,fontWeight:600,color:C.textMid}}>Payment ($)</label>
                    <div style={{display:"flex",background:C.bg,borderRadius:7,padding:2,gap:1}}>
                      {["monthly","biweekly"].map(f=>(
                        <button key={f} type="button"
                          onClick={e=>{
                            e.preventDefault();e.stopPropagation();
                            if(f===pmtFreq)return;
                            if(pmt&&parseFloat(pmt)>0){
                              const cv=f==="biweekly"?monthlyToBiweekly(parseFloat(pmt)):biweeklyToMonthly(parseFloat(pmt));
                              setPmt(cv.toFixed(2));
                            }
                            setPmtFreq(f);
                          }} style={{
                            padding:"3px 10px",borderRadius:5,border:"none",cursor:"pointer",
                            background:pmtFreq===f?"#fff":"transparent",
                            color:pmtFreq===f?C.text:C.textSoft,
                            fontSize:11,fontWeight:700,transition:"all 0.15s",
                            boxShadow:pmtFreq===f?"0 1px 3px rgba(0,0,0,0.1)":"none",
                          }}>{f==="monthly"?"Monthly":"Bi-wkly"}</button>
                      ))}
                    </div>
                  </div>
                  <input type="number" value={pmt} onChange={e=>setPmt(e.target.value)}
                    placeholder={pmtFreq==="monthly"?"e.g. 650":"e.g. 300"}
                    style={inputStyle()}/>
                  {pmt&&parseFloat(pmt)>0&&(
                    <p style={{margin:"5px 0 0",fontSize:11,color:C.textSoft}}>
                      {pmtFreq==="biweekly"
                        ?`= ${fmt(biweeklyToMonthly(parseFloat(pmt)))}/mo in calc`
                        :`= ${fmt(monthlyToBiweekly(parseFloat(pmt)))} bi-wkly`}
                    </p>
                  )}
                </div>

                {/* Rate */}
                <div>
                  <label style={{display:"block",fontSize:13,fontWeight:600,
                    color:C.textMid,marginBottom:6}}>Interest Rate (%)</label>
                  <div style={{position:"relative"}}>
                    <input type="number" value={rate} onChange={e=>setRate(e.target.value)}
                      placeholder={tier.rate}
                      style={{...inputStyle(),paddingRight:upsell>0?72:14}}/>
                    {upsell>0&&(
                      <span style={{position:"absolute",right:12,top:"50%",
                        transform:"translateY(-50%)",fontSize:11,fontWeight:700,color:C.amber}}>
                        ={effRate.toFixed(2)}%
                      </span>
                    )}
                  </div>
                </div>

                {/* Buffer */}
                <div>
                  <label style={{display:"block",fontSize:13,fontWeight:600,
                    color:C.textMid,marginBottom:6}}>Back-end Buffer ($)</label>
                  <input type="number" value={buffer} onChange={e=>setBuffer(e.target.value)}
                    style={inputStyle()}/>
                  <p style={{margin:"5px 0 0",fontSize:11,color:C.textSoft}}>Warranty room</p>
                </div>

                {/* Upsell */}
                {lender.hasUpsell&&(
                  <div>
                    <label style={{display:"block",fontSize:13,fontWeight:600,
                      color:C.textMid,marginBottom:6}}>Rate Upsell</label>
                    <div style={{display:"flex",gap:8,height:46}}>
                      {[0,1,2].map(u=>(
                        <button key={u} onClick={()=>setUpsell(u)} style={{
                          flex:1,borderRadius:9,fontSize:13,fontWeight:700,cursor:"pointer",
                          border:`2px solid ${upsell===u?C.amber:C.border}`,
                          background:upsell===u?C.amberLight:"#fff",
                          color:upsell===u?C.amber:C.textMid,transition:"all 0.15s",
                        }}>{u===0?"Base":`+${u}%`}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* D. Options */}
          {tier&&(
            <Card>
              <SectionLabel letter="D" title="Options"/>
              <div style={{display:"flex",flexDirection:"column",gap:10,marginTop:14}}>

                {/* Stretch */}
                <TogRow on={stretch} onToggle={()=>setStretch(s=>!s)}
                  label="⏱ +6 Month Term Stretch"
                  sub="Rep approval needed"/>

                {/* Trade */}
                <TogRow on={hasTrade} onToggle={()=>setHasTrade(s=>!s)}
                  label="🚗 Trade-in"
                  sub="Customer has a vehicle to trade"/>
                {hasTrade&&(
                  <div style={{padding:"16px",borderRadius:12,
                    background:C.greenLight,border:`1px solid #BBF7D0`}}>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                      <div>
                        <label style={{display:"block",fontSize:12,fontWeight:600,
                          color:C.textMid,marginBottom:5}}>Trade Value ($)</label>
                        <input type="number" value={tradeVal} onChange={e=>setTradeVal(e.target.value)}
                          placeholder="e.g. 8000" style={inputStyle()}/>
                      </div>
                      <div>
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                          <label style={{fontSize:12,fontWeight:600,color:C.textMid}}>Lien Payout ($)</label>
                          <button onClick={()=>setHasLien(s=>!s)} style={{
                            fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:999,
                            cursor:"pointer",border:`1px solid ${hasLien?"#FCA5A5":C.border}`,
                            background:hasLien?"#FEF2F2":"#fff",
                            color:hasLien?"#DC2626":C.textSoft}}>
                            {hasLien?"Remove":"+ Add"}
                          </button>
                        </div>
                        {hasLien?(
                          <input type="number" value={lienVal} onChange={e=>setLienVal(e.target.value)}
                            placeholder="e.g. 5000" style={inputStyle()}/>
                        ):(
                          <div style={{padding:"11px 14px",borderRadius:9,background:"#fff",
                            border:`1px solid ${C.border}`,fontSize:13,color:C.textFaint}}>
                            No lien
                          </div>
                        )}
                      </div>
                    </div>
                    {tradeVal&&(
                      <p style={{margin:"10px 0 0",fontSize:12,color:C.green}}>
                        {hasLien&&lienVal
                          ?parseFloat(lienVal)>parseFloat(tradeVal)
                            ?`⚠️ Negative equity ${fmt(parseFloat(lienVal)-parseFloat(tradeVal))} rolled in`
                            :`✓ Positive equity ${fmt(parseFloat(tradeVal)-parseFloat(lienVal))}`
                          :`✓ Trade adds ${fmt(parseFloat(tradeVal)||0)} to buying power`}
                      </p>
                    )}
                  </div>
                )}

                {/* Down */}
                <TogRow on={hasDown} onToggle={()=>setHasDown(s=>!s)}
                  label="💵 Money Down"
                  sub="Customer is putting cash down"/>
                {hasDown&&(
                  <div style={{padding:"16px",borderRadius:12,
                    background:C.blueLight,border:`1px solid #BFDBFE`}}>
                    <label style={{display:"block",fontSize:12,fontWeight:600,
                      color:C.textMid,marginBottom:5}}>Down Payment ($)</label>
                    <input type="number" value={downVal} onChange={e=>setDownVal(e.target.value)}
                      placeholder="e.g. 1000" style={inputStyle()}/>
                    {downVal&&parseFloat(downVal)>0&&(
                      <p style={{margin:"8px 0 0",fontSize:12,color:C.blue}}>
                        ✓ {fmt(parseFloat(downVal))} reduces amount to finance
                      </p>
                    )}
                  </div>
                )}
              </div>
            </Card>
          )}
        </div>

        {/* ── RIGHT: Results (sticky) ── */}
        <div style={{position:"sticky",top:24,display:"flex",flexDirection:"column",gap:16}}>

          {/* Main result card */}
          <div style={{background:C.dark,borderRadius:16,padding:"24px",
            boxShadow:"0 4px 24px rgba(0,0,0,0.15)"}}>
            <p style={{margin:"0 0 4px",fontSize:11,fontWeight:700,
              color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:"1.5px"}}>
              MAX SELLING PRICE
            </p>
            <p style={{margin:"0 0 20px",fontSize:48,fontWeight:900,
              color: displayCalc&&displayCalc.sp>0 ? "#fff" : "rgba(255,255,255,0.2)",
              letterSpacing:"-2px",lineHeight:1}}>
              {displayCalc&&displayCalc.sp>0 ? fmt(displayCalc.sp) : "$0"}
            </p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div style={{background:C.darkCard,borderRadius:10,padding:"12px 14px"}}>
                <p style={{margin:"0 0 4px",fontSize:10,fontWeight:700,
                  color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:"1px"}}>
                  TOTAL TAF
                </p>
                <p style={{margin:0,fontSize:20,fontWeight:800,color:"#fff"}}>
                  {displayCalc&&displayCalc.taf>0 ? fmt(displayCalc.taf) : "$0"}
                </p>
              </div>
              <div style={{background:C.darkCard,borderRadius:10,padding:"12px 14px"}}>
                <p style={{margin:"0 0 4px",fontSize:10,fontWeight:700,
                  color:"rgba(255,255,255,0.4)",textTransform:"uppercase",letterSpacing:"1px"}}>
                  PAYMENT / MO
                </p>
                <p style={{margin:0,fontSize:20,fontWeight:800,color:"#fff"}}>
                  {monthlyPmt>0 ? fmt(monthlyPmt) : "$0"}
                </p>
              </div>
            </div>
            {displayRow&&displayCalc&&displayCalc.sp>0&&(
              <div style={{marginTop:14,padding:"10px 14px",
                background:"rgba(255,255,255,0.07)",borderRadius:9}}>
                <p style={{margin:0,fontSize:12,color:"rgba(255,255,255,0.5)"}}>
                  {displayRow.yearLabel} · under {fmtKm(displayRow.maxKm)} ·{" "}
                  {stretch?Math.min(displayRow.term+6,96):displayRow.term} mo ·{" "}
                  {effRate.toFixed(2)}%
                </p>
              </div>
            )}
            {!tier&&(
              <p style={{margin:"16px 0 0",fontSize:13,color:"rgba(255,255,255,0.3)",textAlign:"center"}}>
                Select a lender and tier to get started
              </p>
            )}
            {tier&&!hasInput&&(
              <p style={{margin:"16px 0 0",fontSize:13,color:"rgba(255,255,255,0.3)",textAlign:"center"}}>
                Enter payment and rate to see prices
              </p>
            )}
          </div>

          {/* Search guide rows */}
          {tier&&searchRows.length>0&&(
            <div style={{background:"#fff",borderRadius:16,padding:"20px",
              border:`1px solid ${C.border}`,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
              <p style={{margin:"0 0 4px",fontSize:14,fontWeight:700,color:C.text}}>
                Clutch Search Guide
              </p>
              <p style={{margin:"0 0 14px",fontSize:12,color:C.textSoft}}>
                {hasInput?"Tap a row to select it":"Enter payment + rate to see live prices"}
              </p>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {searchRows.map((row,i)=>{
                  const calc   = liveCalc(row.term);
                  const isSel  = selected?.yearLabel===row.yearLabel;
                  const isBest = i===0;
                  const hasP   = calc&&calc.sp>0;
                  const dispT  = stretch?Math.min(row.term+6,96):row.term;
                  return (
                    <div key={row.yearLabel}
                      onClick={()=>setSelected(isSel?null:row)}
                      style={{
                        display:"flex",alignItems:"center",gap:12,
                        padding:"12px 14px",borderRadius:11,cursor:"pointer",
                        border:`2px solid ${isSel?col:C.border}`,
                        background:isSel?`${col}08`:"#fff",
                        transition:"all 0.15s",
                      }}>
                      <div style={{flex:1}}>
                        <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:2}}>
                          <span style={{fontSize:14,fontWeight:700,
                            color:isSel?col:C.text}}>{row.yearLabel}</span>
                          {isBest&&(
                            <span style={{fontSize:9,fontWeight:700,color:C.green,
                              background:C.greenLight,padding:"1px 7px",
                              borderRadius:999,border:`1px solid #BBF7D0`}}>BEST</span>
                          )}
                        </div>
                        <span style={{fontSize:12,color:C.textSoft}}>
                          Under {fmtKm(row.maxKm)} · {dispT} mo
                        </span>
                      </div>
                      <div style={{textAlign:"right"}}>
                        {hasP?(
                          <>
                            <div style={{fontSize:16,fontWeight:800,
                              color:isSel?col:C.text}}>{fmt(calc.sp)}</div>
                            <div style={{fontSize:10,color:C.textSoft}}>max price</div>
                          </>
                        ):(
                          <div style={{fontSize:12,color:C.textFaint}}>
                            {calc&&calc.sp<=0?"Neg.":"—"}
                          </div>
                        )}
                      </div>
                      <div style={{width:20,height:20,borderRadius:"50%",flexShrink:0,
                        border:`2px solid ${isSel?col:C.border}`,background:isSel?col:"#fff",
                        display:"flex",alignItems:"center",justifyContent:"center",
                        transition:"all 0.15s"}}>
                        {isSel&&<div style={{width:7,height:7,borderRadius:"50%",background:"#fff"}}/>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Deal summary */}
          {displayCalc&&displayCalc.sp>0&&(
            <div style={{background:"#fff",borderRadius:16,padding:"20px",
              border:`1px solid ${C.border}`,boxShadow:"0 2px 8px rgba(0,0,0,0.06)"}}>
              <p style={{margin:"0 0 12px",fontSize:14,fontWeight:700,color:C.text}}>Deal Summary</p>
              {[
                {label:"Lender",         val:`${lender?.shortName} · ${tier?.label}`},
                {label:"Rate",           val:`${effRate.toFixed(2)}%${upsell>0?` (+${upsell}% upsell)`:""}`},
                {label:"Term",           val:`${displayCalc.t} months${stretch?" (stretched)":""}`},
                {label:"Province / HST", val:`${provLabel} · ${(hst*100).toFixed(0)}%`},
                trade>0&&{label:"Trade-in",   val:fmt(trade)},
                lien>0 &&{label:"Lien",       val:fmt(lien)},
                down>0 &&{label:"Down",       val:fmt(down)},
                buf>0  &&{label:"Buffer",      val:fmt(buf)},
              ].filter(Boolean).map((r,i,arr)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",
                  paddingBottom:8,marginBottom:8,
                  borderBottom:i<arr.length-1?`1px solid ${C.border}`:"none"}}>
                  <span style={{fontSize:12,color:C.textSoft}}>{r.label}</span>
                  <span style={{fontSize:13,fontWeight:600,color:C.textMid}}>{r.val}</span>
                </div>
              ))}
            </div>
          )}

          <p style={{margin:0,fontSize:10,color:C.textFaint,textAlign:"center"}}>
            Internal ISA use only · Standard amortization estimates
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function Card({children}) {
  return (
    <div style={{background:"#fff",borderRadius:16,padding:"22px 24px",
      border:`1px solid ${C.border}`,boxShadow:"0 1px 6px rgba(0,0,0,0.05)"}}>
      {children}
    </div>
  );
}
function SectionLabel({letter,title}) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:10}}>
      <div style={{width:28,height:28,borderRadius:8,background:C.dark,
        display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
        <span style={{fontSize:13,fontWeight:800,color:"#fff"}}>{letter}</span>
      </div>
      <span style={{fontSize:16,fontWeight:700,color:C.text}}>{title}</span>
    </div>
  );
}
function TogRow({on,onToggle,label,sub}) {
  return (
    <div onClick={onToggle} style={{
      display:"flex",justifyContent:"space-between",alignItems:"center",
      padding:"12px 16px",borderRadius:12,cursor:"pointer",
      background:on?"#FFFBEB":"#fff",
      border:`1.5px solid ${on?"#FDE68A":C.border}`,
      transition:"all 0.18s",
    }}>
      <div>
        <p style={{margin:0,fontSize:13,fontWeight:600,
          color:on?C.amber:C.textMid}}>{label}</p>
        <p style={{margin:"2px 0 0",fontSize:11,color:C.textSoft}}>{sub}</p>
      </div>
      <div style={{width:38,height:22,borderRadius:11,
        background:on?"#F59E0B":C.border,
        position:"relative",transition:"background 0.2s",flexShrink:0}}>
        <div style={{position:"absolute",top:3,left:on?18:3,width:16,height:16,
          borderRadius:"50%",background:"#fff",transition:"left 0.2s",
          boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
      </div>
    </div>
  );
}
function inputStyle() {
  return {
    width:"100%",boxSizing:"border-box",padding:"12px 14px",borderRadius:10,
    border:`1.5px solid ${C.border}`,background:"#fff",
    color:C.text,fontSize:14,fontWeight:500,outline:"none",
    transition:"border 0.18s",fontFamily:"inherit",
  };
}
function selStyle() {
  return {
    width:"100%",padding:"12px 36px 12px 14px",borderRadius:10,
    border:`1.5px solid ${C.border}`,background:"#fff",
    color:C.text,fontSize:14,fontWeight:500,outline:"none",
    cursor:"pointer",appearance:"none",fontFamily:"inherit",
    backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath fill='%236B7280' d='M5 6L0 0h10z'/%3E%3C/svg%3E")`,
    backgroundRepeat:"no-repeat",backgroundPosition:"right 14px center",
  };
}
