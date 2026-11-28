// River's settings for Money Monsters (money-monsters.html).
// money-monsters.html itself is shared, byte-identical, with Rishi's Panda Poke. Only this file differs.
// Do NOT rename the storage keys: River's saved portfolio and progress live under them.
window.MONEY_MONSTERS_CONFIG = {
  name: 'River',
  profile: 2, // which of the 3 saved portfolios is River's (0, 1 or 2)
  dataKey: 'money-monsters-river-v1',
  ledgerKey: 'money-monsters-river-ledger-v1',
  hideParentZoneInFrame: false, // Daily Doggo has no parent area of its own, so keep the Parent Zone button
  // Starting portfolios, only used before anything has been saved.
  defaults: [
    {age: 10, matchAt18: false, name: 'Reigen', value: 5000, deposits: 4200, recurring: 25, frequency: 'weekly', rate: 6, etfs: 'VFV:100'},
    {age: 12, matchAt18: false, name: 'Capybara', value: 2500, deposits: 2300, recurring: 20, frequency: 'weekly', rate: 6, etfs: 'XQQ:100'},
    {age: 8, matchAt18: false, name: 'River Hayes', value: 0, deposits: 0, recurring: 0, frequency: 'weekly', rate: 6, etfs: ''}
  ]
};
