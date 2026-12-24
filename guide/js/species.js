// The guide's jellyfish. Each one has its own file in js/species/, and index.html loads it; the menu lists them in that order.
//   colours   its own three or four combinations from combinations.js, the first is the one it starts in; tuned: what a combination changes for this jellyfish
//   pulses    its squeezes in one loop of 10.4 seconds: start, length, strength
//   en, zh    the words. kin: phylum, class, order, family, genus, species. live, eat, toxic: heading, then the text
//   clip      what its film shows, in bell radii: width, height over width, water above the crown
//   hero      size and place on the first screen (shares of the width and height), wide then narrow
//   others    smaller ones further down: x (share of the width), place in the line (0 to 1), size and light (shares of the first one's)
//   lines     thin tentacles drawn by the page. far: for the smaller ones too; beads: how far apart, in px; count: how many, if not 16
//   nameSize  smaller letters for a long English name; nameLine: more room between its lines
window.RANKS = { en: ['Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'], zh: ['门', '纲', '目', '科', '属', '种'] };
window.SPECIES = {};
