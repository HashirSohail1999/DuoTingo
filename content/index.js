// All hand-written grammar content, keyed by unit ID. Units without an entry still get
// vocabulary lessons generated from the word list.
import a1p1 from './a1-part1.js';
import a1p2 from './a1-part2.js';
import a1p3 from './a1-part3.js';
import a2p1 from './a2-part1.js';
import a2p2 from './a2-part2.js';
import a2p3 from './a2-part3.js';

export const CONTENT = { ...a1p1, ...a1p2, ...a1p3, ...a2p1, ...a2p2, ...a2p3 };
