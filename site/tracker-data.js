// What the sample product holds: a work tracker of a small team that makes a till for shops. All of it is made up.
export const TEAM = { mia: ['Mia Sand', 250], theo: ['Theo Lund', 155], ines: ['Ines Moreau', 25], june: ['June Aldous', 205], ravi: ['Ravi Kapoor', 300] };
/** Icon, name, colour, how it is drawn when it stands for a state. */
export const STATES = [['circle-dashed', 'Backlog', '--third', 'bold'], ['circle', 'To do', '--second', 'bold'], ['circle-half', 'In progress', '--amber', 'fill'], ['check-circle', 'Done', '--green', 'fill']];
export const RANKS = [['cell-signal-low', 'Low'], ['cell-signal-medium', 'Medium'], ['cell-signal-full', 'High'], ['warning-octagon', 'Urgent']];
export const LABELS = { Bug: '#e5484d', Feature: '#8e6bdc', Polish: '#2ba298', Speed: '#e09b13', Security: '#3e7be0' };
/** Icon, name, colour, share done, who leads, when it is due. */
export const PROJECTS = [['shopping-bag', 'Checkout', '#e4692f', 72, 'theo', 'Jun 26'], ['device-mobile', 'Mobile app', '#3e7be0', 45, 'june', 'Jul 10'], ['stack', 'Platform', '#30a46c', 88, 'ravi', 'Jun 19'], ['printer', 'Receipts', '#8e6bdc', 20, 'ines', 'Aug 1']];
/** Number, title, state, rank, label, who, when, project, what it is about, its steps. */
const rows = [
  [214, 'Refund to expired card', 2, 2, 'Bug', 'theo', 'Jun 12', 0, 'A refund goes back to the card that paid. If it has expired, the bank refuses and the cashier only sees “Something went wrong”.', ['Read the bank’s reason', 'Offer store credit instead', 'Tell the cashier what to do']],
  [209, 'Offline scans get lost', 2, 3, 'Bug', 'june', 'Jun 12', 1, 'A scan made just before the connection is lost never reaches the server.', ['Save the scan before sending it', 'Test on a slow connection']],
  [221, 'Show tax on every line', 1, 1, 'Feature', 'ines', 'Jun 15', 3, 'Shops in Germany must print the tax rate beside every item.', ['Add the rate to the line', 'Check it on narrow paper']],
  [219, 'Keep filters on return', 1, 0, 'Polish', 'mia', 'Jun 16', 0, 'Opening an order and going back clears the filters.', ['Keep them in the address', 'Clear them from one place']],
  [216, 'Speed up shop search', 1, 2, 'Speed', 'ravi', 'Jun 17', 2, 'Shops with more than 20,000 products wait four seconds for a result.', ['Index names and codes', 'Measure with a real catalogue']],
  [206, 'Retry failed webhooks', 3, 1, 'Feature', 'ravi', 'Jun 9', 2, 'Try again after 1, 5 and 30 minutes, then tell the shop.', ['Wait longer each time', 'Show the attempts']],
  [203, 'Card reader cuts out', 3, 3, 'Bug', 'june', 'Jun 8', 1, 'Readers with the May update have to be paired again every morning.', ['Remember the pairing', 'Ask the maker for the log']],
  [226, 'Passkeys for tablets', 1, 2, 'Security', 'ravi', 'Jun 24', 2, 'Staff share one tablet, so a passkey has to belong to a person and not to the tablet.', ['Choose who is signing in', 'Lock after two minutes']],
  [224, 'Split a payment in two', 0, 1, 'Feature', 'theo', 'Jun 25', 0, 'Two guests often want to pay half each.', ['Split by amount', 'Split by item']],
  [223, 'Export orders as a file', 0, 0, 'Feature', 'mia', 'Jun 26', 0, 'Accountants ask for one file each month.', ['Choose the dates', 'Send it by email']],
  [220, 'Tickets by station', 0, 1, 'Feature', 'ines', 'Jun 29', 3, 'The grill and the bar each want their own ticket.', ['Give every product a station', 'Print two at once']],
  [217, 'Bigger tip buttons', 0, 0, 'Polish', 'june', 'Jun 30', 1, 'Guests miss the middle button when they stand.', ['Try it at arm’s length', 'Keep the amounts readable']],
  [212, 'Warn on low paper', 0, 1, 'Feature', 'ines', 'Jul 1', 3, 'The printer knows when little paper is left, but nobody sees it.', ['Read the sensor', 'Show it on the till']],
];
export const ISSUES = rows.map(([no, title, state, rank, label, who, due, project, about, steps], i) => ({ id: 'POS-' + no, title, state, rank, label, who, due, project, about, steps, cycle: i < 7 ? 0 : 1 }));
export const CYCLES = [['Cycle 24', 'Jun 8 to 19'], ['Cycle 25', 'Jun 22 to Jul 3']];
/** Who, a sign for what happened, which issue, what they did, when, whether it is new. */
export const NEWS = [['ines', 'chat-circle', 'POS-214', 'Left a voice note', '4 min', 1], ['june', 'at', 'POS-209', 'Mentioned you', '18 min', 1], ['ravi', 'check', 'POS-206', 'Marked it as done', '1 h', 1], ['theo', 'user-plus', 'POS-219', 'Assigned it to you', '3 h'], ['ines', 'arrow-up', 'POS-221', 'Raised the priority', 'Tue'], ['ravi', 'chat-circle', 'POS-216', 'Replied to you', 'Tue'], ['june', 'check', 'POS-203', 'Marked it as done', 'Mon'], ['theo', 'at', 'POS-224', 'Mentioned you', 'Mon'], ['ravi', 'user-plus', 'POS-226', 'Asked you for a review', 'Fri']];
/** Icon, name, figure, change, whether the change is good, a value for each day, the same days before. */
export const FIGURES = [
  ['check-circle', 'Completed', '42', '+12%', true, [2, 3, 3, 5, 4, 1, 1, 4, 6, 5, 7, 8], [2, 2, 3, 3, 4, 1, 0, 3, 4, 5, 5, 6]],
  ['folder', 'Open', '18', '−3', true, [27, 26, 26, 25, 24, 24, 24, 23, 21, 20, 19, 18], [24, 25, 25, 26, 25, 25, 25, 24, 23, 22, 22, 21]],
  ['timer', 'Cycle time', '2.4 d', '−0.6', true, [3.4, 3.2, 3.3, 3, 2.9, 2.9, 2.9, 2.8, 2.7, 2.5, 2.5, 2.4], [3.6, 3.5, 3.6, 3.4, 3.4, 3.4, 3.4, 3.3, 3.2, 3.1, 3, 3]],
];
