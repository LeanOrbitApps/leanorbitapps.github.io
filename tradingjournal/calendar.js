// Example entries match the November calendar in the Vault 2.1 App Store screenshots.
(() => {
  const entries = new Map([
    [2, [85, 'Waited for the opening range to settle.']],
    [3, [120, 'Took partial profits at my first target.']],
    [4, [-60, 'Entered before the signal.']],
    [5, [75, 'Kept the position small today.']],
    [6, [180, 'One trade. Followed the plan.']],
    [9, [-135, 'Chased the move after missing my entry.']],
    [10, [95, 'Waited for a second chance to enter.']],
    [11, [100, 'Kept my original exit target.']],
    [12, [-50, 'Closed when the setup changed.']],
    [13, [75, 'Finished early after the first trade.']],
    [16, [65, 'Waited until the afternoon to trade.']],
    [17, [-90, 'Took a second trade out of frustration.']],
    [18, [240, 'Held the breakout to my target.']],
    [19, [115, 'Reviewed my plan before the open.']],
    [20, [-25, 'Gave back the morning gains on a late trade.']],
    [23, [-85, 'Stopped after two small losses.']],
    [24, [230, 'Let the second half of the position run.']],
    [25, [110, 'Traded only the first hour.']],
    [26, [0, 'Finished flat.']],
    [27, [185, 'Closed at my planned exit.']]
  ]);
  const byId = id => document.getElementById(id);
  const money = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0, signDisplay: 'exceptZero'
  });
  const values = [...entries.values()].map(([amount]) => amount);
  const net = values.reduce((sum, n) => sum + n, 0);
  byId('net').textContent = money.format(net);
  byId('rate').textContent = Math.round(100 * values.filter(n => n > 0).length / values.length) + '% day win rate';
  document.querySelector('.preview progress').value = net;

  let selected;
  // November 2026 begins on Sunday.
  for (let day = 1; day <= 30; day++) {
    const entry = entries.get(day);
    const cell = document.createElement(entry ? 'button' : 'span');
    cell.textContent = day;
    byId('dates').append(cell);
    if (!entry) continue;
    const [amount, note] = entry;
    const result = document.createElement('b');
    result.textContent = money.format(amount);
    cell.append(result);
    cell.className = amount > 0 ? 'gain' : amount < 0 ? 'loss' : 'flat';
    cell.setAttribute('aria-label', 'November ' + day + ', ' + result.textContent);
    cell.setAttribute('aria-pressed', 'false');
    function selectDay() {
      if (selected) selected.setAttribute('aria-pressed', 'false');
      selected = cell;
      cell.setAttribute('aria-pressed', 'true');
      byId('day').textContent = 'Nov ' + day + ' · ' + result.textContent;
      byId('entry').textContent = note;
    }
    cell.addEventListener('click', selectDay);
    if (day === 27) selectDay();
  }
  byId('calendar').hidden = false;
})();
