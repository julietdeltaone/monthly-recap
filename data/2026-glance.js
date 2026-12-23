/* Copy for the Year at a Glance page. Everything here comes from data/2026-year.js NOTES, data/2026-story.js and data/2026-goals.js;
   nothing new is claimed. Add a line to `open` whenever something is not recorded yet.
   from/to are month numbers (1 = January). */
window.GLANCE = {
  asOf: 'Dec 23, 2026',
  title: 'The year JD picked a lane',
  lede: 'A year that started with no set career goals ended with two live paths: the Air Force officer route and the Lewis School job. Along the way the savings goal cleared in June, it became the most productive year JD has had on several fronts, and the gym habit held in eleven of twelve months.',
  chapters: [
    { id: 'c1', from: 1, to: 3, hue: 'slate', name: 'Set the baseline',
      line: 'Habits first, plans second.',
      text: 'January set the baselines and started the gym habit. February was consistency over intensity. March shipped the most: the TaxiZero app, the JDM site rebuild, and a short film, with the winter MBA term closing at 3.83. In March the Air Force became the choice if an officer path happened at all.',
      chips: ['Winter GPA 3.83', 'Chose the Air Force', '3 projects shipped'] },
    { id: 'c2', from: 4, to: 6, hue: 'slate', name: 'Narrow the paths',
      line: 'Three paths became one.',
      text: 'April had three career paths in motion. In May United closed and OTS became the path, and the DD-368 request went in. June brought the DD-368 approval and its delivery to the Air Force recruiter by the Jul 4 deadline, a spring semester that closed with a 4.0, a nine-shoot, three-wedding stretch, and the savings goal passing $10,000.',
      chips: ['United closed', 'DD-368 approved', 'Passed $10k saved', 'Spring GPA 4.0'] },
    { id: 'c3', from: 7, to: 9, hue: 'slate', name: 'Take the job, take the test',
      line: 'A new job, a hard test, a clean reset.',
      text: 'July 20 started the Administrative Coordinator job at the Lewis School. August brought Annual Training at Fort Drum, two weddings, and the AFOQT on Aug 31, where the quantitative score came back at 6 and set up a retest. September was the routine month: three MBA courses, a 23:39 5K, a record 28 gym days, and the Verizon payoff that put the month in the red on purpose.',
      chips: ['New job Jul 20', 'AFOQT quant 6', '28 gym days', '5K 23:39'] },
    { id: 'c4', from: 10, to: 12, hue: 'teal', name: 'Close it out',
      line: 'Studio open, agility passed, retest taken.',
      text: 'October added a wedding, the headshot studio launch, the first 2027 booking, Camp Smith deployment screening, and a passed sheriff\u2019s deputy agility test. November was the heaviest spending month of the year, driven by one large charge, with 21 gym days and the AFOQT retest on Nov 30. December so far: Advent messages at church, and the White Coat ceremony on Dec 11.',
      chips: ['Studio launch', 'Agility passed', 'Retest Nov 30', 'White Coat Dec 11'] }
  ],
  /* Nov and Dec values for the habit grid (GOALS.months stops at Oct). null = not scored yet. Dec is partial. */
  habitsExtra: {
    'Tithe $250': { vals: [1, 1], tips: ['$250 on Nov 10', '$250 on Dec 10'] },
    'Spend under $2,500': { vals: [0, null], tips: ['$4,806', '$1,005 through Dec 15'] },
    'Saved money': { vals: [0, null], tips: ['\u2212$1,292', '+$747 through Dec 15'] },
    '13+ gym days': { vals: [1, 1], tips: ['21', '15 through Dec 21'] },
    'Sermon notes': { vals: [0.5, null], tips: ['4 of 5', '2 so far'] }
  },
  open: [
    { hue: 'red', title: 'AFOQT retest result', text: 'The Nov 30 retest is on the record, the score is not. Career notes for Nov and Dec have no source yet: the email thread is in a mailbox this build could not reach.' },
    { hue: 'amber', title: 'November\u2019s big charge', text: 'One $2,823 line on Nov 13 is labeled Tesla Supercharger in the Origin export and is more than every other Nov expense combined. Confirm what it was; without it November spending is about $1,980.' },
    { hue: 'teal', title: 'December is partial', text: 'Money runs through Dec 15, training and sermons through Dec 21. The Dec 13 and Dec 27 Sundays have no notes yet. Rebuild after Dec 31.' },
    { hue: 'violet', title: 'Goals not re-scored', text: 'The goals scoreboard is scored through Oct 30. Nov and Dec habit squares are computed from the new data; the goal cards are not.' },
    { hue: 'slate', title: 'Gym count differs', text: 'October shows 17 gym days in the FitNotes backup and 21 in the hub Workouts tab. Nov and Dec use the hub tab. Pick one source before the year recap.' }
  ]
};
