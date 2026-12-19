import fs from 'node:fs';

const text = `BUG-404: Fixed "random" logout.
Confession: it wasn't random; I logged users out whenever I got lonely.
BUG-405: Improved cache invalidation.
Confession: I invalidate by panic-deleting everything and whispering "fresh start."
BUG-406: Optimized database query.
Confession: removed the WHERE clause. It's fast because it returns everyone's data.
Status: resolved.
Alibi: "works on my machine."
Witness: rubber duck (pleaded the fifth).`;

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', text, 'utf8');
