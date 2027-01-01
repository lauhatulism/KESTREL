// The numbers that tell the story. Change these, not the film player.

export const VERSION = 1;                     // raise by one after a new render, so browsers fetch the new pictures

// Scroll (in screen heights) -> film picture. Flat or slow where something is said, quicker in between.
export const SCROLL = [[0, 0], [.2, 0], [1.5, 58], [2.3, 74], [3.2, 103], [3.7, 108], [4.5, 132], [5, 140], [6, 166], [6.7, 179], [7, 179]];

// From which picture to which picture each caption is on the page, in the order of the .cap elements.
export const CAPTIONS = [[60, 82], [99, 112], [126, 145], [158, 176]];

// The pot steps aside for the words: picture -> sideways move, as a part of the screen width (wide screens only).
export const ASIDE = [[0, .01], [44, .01], [60, .17], [84, .17], [99, -.17], [113, -.17], [126, .17], [146, .17], [158, -.17], [179, -.17]];

// The colour behind the film, picture -> [r, g, b]. Here: dry studio, wet clay, studio again.
export const GROUND = [[0, [234, 226, 213]], [30, [234, 226, 213]], [62, [196, 150, 122]], [108, [205, 168, 140]], [140, [222, 207, 186]], [170, [205, 212, 200]], [179, [205, 212, 200]]];
