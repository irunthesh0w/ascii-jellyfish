window.SPECIES.nettle = {
  colours: ['blue', 'wine', 'ember', 'aqua'], pulses: [[0, 2.4, 1], [2.4, 2.8, .8], [5.2, 2.2, .95], [7.4, 3, .6]],
  en: { link: 'Sea nettle', name: 'Sea\nNettle',
    tagline: 'The Japanese sea nettle: a striped bell 15 to 21 cm wide, four ruffled arms and about 40 long tentacles.',
    kin: ['Cnidaria', 'Scyphozoa, the true jellyfish', 'Semaeostomeae', 'Pelagiidae', 'Chrysaora', 'Chrysaora pacifica'],
    live: ['Where do they live?', 'In the northwest Pacific, around Japan, Korea, Taiwan and China. Water of 20 to 24 °C suits them best.\n\nThey are always on the move there: the bell squeezes, one side a little before the other, then opens slowly while the long arms trail behind.'],
    eat: ['How do they eat?', 'They fish as they swim. The trailing arms and tentacles catch comb jellies, small fish, fish eggs and other plankton. Large prey is already being digested on the arms before it reaches the stomach.'],
    toxic: ['Are they toxic?', 'Yes. The sting is strong and can be dangerous to people. Look, but do not touch.'] },
  zh: { link: '赤海月黄金水母', name: '赤海月\n黄金水母',
    tagline: '英文叫 Japanese sea nettle。伞部宽 15 到 21 厘米，带有条纹，下面是四条褶皱的口腕和大约 40 根长触手。',
    kin: ['刺胞动物门', '钵水母纲，也就是真水母', '旗口水母目', '游水母科', '黄金水母属', 'Chrysaora pacifica'],
    live: ['它们住在哪里？', '西北太平洋，日本、韩国、台湾和中国沿海都能见到。它们最喜欢 20 到 24 °C 的水温。\n\n它们在那里总是动个不停：伞部收缩时一侧会稍微先动，再慢慢张开，长长的口腕拖在后面。'],
    eat: ['它们怎么吃东西？', '边游边捕食。拖在身后的口腕和触手会抓住栉水母、小鱼、鱼卵和其他浮游生物。大的猎物还没送进胃里，就已经在口腕上开始消化了。'],
    toxic: ['它们有毒吗？', '有。它的刺很强，可能对人造成危险。只看，不要碰。'] },
  // Smaller ones further away, evenly spaced so one is always in sight: x (share of the width), place in the line (0 to 1), size and light (shares of the first one's)
  // clip: what the video shows, in bell radii (width, height over width, water above the crown). hero: size and place on the first screen, wide then narrow
  clip: [3.4, 840 / 408, .45], lines: {}, hero: [[.205, .37, .665, .15], [.40, 1, .56, .15]],
  others: [[.80, .12, .36, .75], [.64, .37, .25, .55], [.88, .62, .30, .62], [.70, .87, .34, .7]]
};
