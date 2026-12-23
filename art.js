/*
  ART DATA FILE
  =============
  This is the only file you need to edit to add, remove, or change artwork.

  HOW TO ADD A NEW PIECE:
  1. Put your image file in the /images folder (e.g. images/my-painting.jpg)
  2. Copy one of the objects below, paste it into the ARTWORKS array,
     and fill in your own details.
  3. Save the file and refresh the page in your browser.

  NOTE: Pieces are ordered by the date of the historical event/scene
  DEPICTED in the artwork (not the date the artwork itself was made),
  from MOST RECENT to OLDEST.
  Keep new entries in that chronological order when you add them.

  Fields:
  - title:       the artwork's title
  - artist:      the artist's name
  - year:        year or date made (can be a string like "c. 1889" or "Unknown")
  - depicted:    (optional) when the event/scene shown happened, e.g. "1815",
                 "325 BC" or a full date like "May 29, 1453".
                 Shown under the painting and used by the timeline.
  - featured:    (optional) true = this piece slides in behind the Veni Vidi intro
                 and gets the large spot in the timeline.
                 Only one piece should have it.
  - medium:      what it's made of/with (e.g. "Oil on canvas", "Watercolor", "Lithograph")
  - tags:        an array of category labels, e.g. ["Napoleonic Wars"].
                 These drive the era menu (see ERA_MENU at the bottom of this file).
  - image:       path to the image file inside the images/ folder
  - description: YOUR analysis/writeup. Can be as long as you like.
                 Use \n\n inside the string to create a paragraph break.

  (There used to be an "id" field here — it's no longer needed. The site
  now generates one automatically from the title.)

  BEFORE PUSHING: run ./check-art.sh from this folder in Terminal — it
  catches syntax errors and mismatched image filenames before they can
  break the live site.
*/

const ARTWORKS = [
  {
    title: "Watchers in the Night",
    artist: "Thomas Blackshear II",
    year: "2001",
    depicted: "2001",
    medium: "Oil on canvas",
    tags: ["Religious / Allegorical"],
    image: "images/Watchers in the Night Thomas BlackHeath.jpg",
    description:
      "This work depicts a winged angel with a flame and spear standing guard over a sleeping child. Showing God's protection of the most vulnerable."
  },
  {
    title: "Running the Batteries",
    artist: "Currier & Ives",
    year: "1863",
    depicted: "1863",
    medium: "Lithograph",
    tags: ["American Civil War"],
    image: "images/Running the Batteries.jpg",
    description:
      "On April 16, 1863, the Union forces ran the artillery emplacements past Vicksburg. While \"running its guns,\" the captains figured out that the city's guns could only depress so low, leading them to sail as close to the shore as possible to avoid cannon fire. This lithograph was published by Currier & Ives in 1863, the same year as the battle."
  },
  {
    title: "The British Squares Receiving the Charge of the French Cuirassiers",
    artist: "Félix Henri Emmanuel Philippoteaux",
    year: "1874",
    depicted: "1815",
    medium: "Oil on canvas",
    tags: ["Napoleonic Wars"],
    image: "images/The British Squares Receiving the Charge of the French Cuirassiers.jpg",
    description:
      "18 June 1815, Napoleon's last battle, the Battle of Waterloo. There are many paintings of the infamous battle however, this one depicts the famous British infantry squares repelling the French cavalry, a pivotal point of the battle."
  },
  {
    title: "Bombardment of Fort McHenry",
    artist: "Peter Spier",
    year: "1973",
    depicted: "1814",
    medium: "Pen-and-ink and watercolor",
    tags: ["War of 1812", "American History"],
    image: "images/Bombardment of Fort Mchenry.jpg",
    description:
      "Peter Spier, a Dutch-American illustrator known for detailed pen-and-ink line work layered with watercolor washes. In his 1973 picture book, The Star-Spangled Banner, he depicts the famous bombardment of September 13–14, 1814, during the War of 1812 that led to the creation of the United States national anthem, \"The Star-Spangled Banner.\" After Washington DC was burned by the British, the Royal Navy moved to take Baltimore.\n\nThe British first attempted a land invasion, but they were thwarted when Major General Robert Ross, who was leading the operation, was killed by a sharpshooter. The militia and citizens of Baltimore decided to scuttle their merchant ships at the entrance of the harbor. This forced the British to prepare for a naval assault, which required the destruction of Fort McHenry.\n\nAfter 25 hours of bombardment, the Fort was still standing, and the Baltimoreans were able to repel the British invasion of their city."
  },
  {
    title: "The Death of Nelson, 21 October 1805",
    artist: "Arthur William Devis",
    year: "1807",
    depicted: "1805",
    featured: true,
    medium: "Oil on canvas",
    tags: ["Napoleonic Wars"],
    image: "images/The Death of Nelson, 21 October 1805.jpg",
    description:
      "October 21, 1805, a tragic day in British history. The Battle of Trafalgar would define British maritime supremacy for the next 140 years. Admiral Horatio Nelson, with a fleet of 27 ships of the line, 4 frigates, 1 schooner, and 1 cutter, would face off against the joint French-Spanish fleet led by Pierre-Charles Villeneuve and Federico Gravina, composed of 33 ships of the line, 5 frigates, and 2 brigs.\n\nIn an unorthodox stroke of genius, Nelson charged the French-Spanish fleet (which was sailing North) from the East, crossing their T. He conducted this maneuver with two British columns, leading the Northernmost column with his own flagship, HMS Victory. After a successful approach, Nelson had split the French-Spanish Fleet in half, forcing the Northernmost French ships of the line into a painstakingly long U-turn back into the fight. The slugfest that ensued led to close ship-to-ship combat, point-blank broadsides and boardings.\n\nDuring the fray, while Nelson was walking along the quarterdeck, a sniper from the opposing French Redoutable fired from atop its rigging. Nelson was shot at 1:15 pm, puncturing his left shoulder and going through his ribs and spine before puncturing his lungs, causing his death at 4:30 pm."
  },
  {
    title: "The Battle of the Nile",
    artist: "George Arnald",
    year: "Between 1825 and 1827",
    depicted: "1798",
    medium: "Oil on canvas",
    tags: ["Napoleonic Wars"],
    image: "images/The Battle of the Nile.jpg",
    description:
      "This scene depicts one of Admiral Nelson's greatest battles. The Battle of the Nile was the naval battle between the British naval task force led by Admiral Horatio Nelson and the French fleet led by Admiral François-Paul Brueys d'Aigalliers. The French fleet was anchored just off the coast of Egypt, having recently deployed Napoleon and his army in the efforts to take Cairo. The specific moment this piece captures is during the later part of the engagement when a fire reached the ammunition storage of the L'Orient, the French Flagship."
  },
  {
    title: "The Battle of the Pyramids",
    artist: "Antoine-Jean Gros",
    year: "1810",
    depicted: "1798",
    medium: "Oil on canvas",
    tags: ["Napoleonic Wars"],
    image: "images/The Battle of the Pyramids.jpg",
    description:
      "On July 21, 1798, near Embabeh, a village near Cairo, Napoleon clashed with Murad Bey and Ibrahim Bey, leaders of the Egyptian and Mamluk forces. Napoleon used divisional square formations to wipe out the Mamluk cavalry before counterattacking the fortified village of Embabeh. The battle was a decisive victory for the French with only 300 casualties, while the Egyptian/Mamluk forces had an estimated 2,000-6,000 casualties, opening Cairo to French occupation."
  },
  {
    title: "The Battle of Lodi",
    artist: "Louis-François Lejeune",
    year: "1804",
    depicted: "1796",
    medium: "Oil on canvas",
    tags: ["Napoleonic Wars"],
    image: "images/The Battle of Lodi.jpg",
    description:
      "This piece depicts the Battle of Lodi, where Napoleon was convinced that he was a man of destiny. The battle took place on 10 May 1796, in the Italian campaign during the French Revolutionary Wars. Napoleon is shown in the lower left, mounted and giving orders to charge through the bridge, leading to immediate casualties but an ultimate victory. The painting was produced the same year Napoleon would declare himself Emperor of France."
  },
  {
    title: "Battle of Long Island",
    artist: "Alonzo Chappel",
    year: "1858",
    depicted: "1776",
    medium: "Oil on canvas",
    tags: ["American Revolution"],
    image: "images/Battle of Long Island (1858).jpg",
    description:
      "This painting depicts the later parts of the Battle of Long Island, August 27–29, 1776. General William Howe, commander of the British Forces in North America, surrounded the Continental forces on Long Island, NY.\n\nDuring the retreat back across the East River, the 1st Maryland Regiment, seeing the looming massacre they organized themselves into battle lines and assaulted the approaching British forces with bayonets. Their attack was repelled three times, and yet three times they charged, each time with significantly fewer men.\n\nTheir heroic actions would save the Continental Army and the American Revolution. George Washington named the sacrificial 1st Maryland Regiment the Old Line, leading to the naming of Maryland as the Old Line State."
  },
  {
    title: "Ottoman Sipahi and Aragonese Mercenary",
    artist: "Jose Daniel Cabrera Peña",
    year: "2014",
    depicted: "1453",
    medium: "Oil on canvas",
    tags: ["Ottoman / Byzantine History"],
    image: "images/Ottoman Sipahi and Aragonese Mercenary.jpg",
    description:
      "This piece illustrates the aftermath of the Fall of Constantinople, 1453. An Ottoman Sipahi (professional cavalryman) looks down at a fallen Aragonese mercenary (Elite Infantryman) after the fall of the city, with a Byzantine flag on the floor beside him. This defining moment in history was the end of the Byzantine Empire, ending the Roman imperial legacy in the world. Many historians use this point as the end of Medieval times and the beginning of the modern era."
  },
  {
    title: "Battle of Agincourt",
    artist: "William Kent",
    year: "1729",
    depicted: "1415",
    medium: "Oil on canvas",
    tags: ["Medieval"],
    image: "images/Battle of Agincourt.jpg",
    description:
      "The Battle of Agincourt was the biggest military upset during the later part of the 100 Years' War between England and France. King Henry V led a sick and exhausted army through northern France consisting of about 6,000 to 8,100 men (mostly skilled longbowmen). They were being hunted by the combined French army consisting of about 14,000 to 30,000 men (heavy cavalry and armored knights).\n\nIn the muddy, freshly plowed lands near the town of Agincourt, the two armies faced off. The English began to advance, baiting the French to advance as well before they set up defensive lines by having their archers plant wooden stakes into the ground to stop cavalry charges.\n\nThe French started by charging with their heavy cavalry in an attempt to wipe out the English longbowmen however, slowed down by mud and repelled by the sharp wooden stakes, many of them were killed by arrowfire and retreated.\n\nNevertheless, the French main force of dismounted knights assaulted the English center. In the slog of battle and without the French reserves, they were slaughtered. In the end around 600 English were killed, but the French lost around 6,000 men, including many high nobles."
  },
  {
    title: "Furor Teutonicus",
    artist: "Paja Jovanovic",
    year: "1899",
    depicted: "9 AD",
    medium: "Oil on canvas",
    tags: ["Ancient History"],
    image: "images/Furor teutonicus.jpg",
    description:
      "In September of 9 AD, Arminius, a Cheruscan noble who had actually served as a Roman officer, led an alliance of German tribes in an ambush against three Roman legions commanded by governor Publius Quinctilius Varus. Arminius drew out the Roman column making it span over a couple of miles so that the legions could not form proper lines of battle.\n\nAfter the brutal ambush, 15,000-30,000 Romans were killed, all three legion eagles were captured, and Varus would commit suicide. In the aftermath of the battle it is said that Augustus cried, “Varus, give me back my legions!” launching a revenge campaign under Germanicus from 14-16 AD, successfully recovering two of the eagles."
  },
  {
    title: "The Death of Caesar",
    artist: "Jean-Léon Gérôme",
    year: "1867",
    depicted: "44 BC",
    medium: "Oil on canvas",
    tags: ["Ancient History"],
    image: "images/Death of Caesar.jpg",
    description:
      "In the distinct style of Gérôme, he depicts the direct aftermath of Julius Caesar's assassination. By conquest and politics, Julius Caesar rose to be the dictator of the Roman Empire. His rapid rise to power would be his downfall when the 70 Senators turned on him, assassinating him in the Theatre of Pompey.\n\nDespite popular belief, Julius Caesar did not say, “Et tu, Brute?” That is from the Shakespearean historical fiction depiction of the death of Caesar. This might have also been taken from the Roman historian Suetonius, who claimed that Caesar said “Kai su, teknon,” translating to “You too, child?”, referring to Brutus.\n\nHowever, the Greek historian Plutarch wrote that Caesar said nothing. That Caesar pulled his tunic over his head after seeing Brutus and letting out a groan as he was stabbed."
  },
  {
    title: "Alexander the Great Refuses Water in the Desert",
    artist: "Tom Lovell",
    year: "1968",
    depicted: "325 BC",
    medium: "Tempera with wax on canvas",
    tags: ["Ancient History"],
    image: "images/Alexander the Great Refuses Water in the Desert.jpeg",
    description:
      "Around 325 BC, Alexander the Great returns from his conquest in India. His journey takes him through the deadly Gedrosian Desert, his army is dangerously dehydrated and exhausted. A soldier managed to find some water and gave it to Alexander in a helmet, however, in a genius stroke of leadership, he spilled the water on the ground. Alexander shows his solidarity to his men, not willing to let his men suffer while he does not."
  },
];

/*
  ERA MENU
  ========
  The menu at the top of the page. Each entry shows every piece that has
  at least one of the listed tags. "All" is added automatically.
  If you add a piece with a brand-new tag, add that tag to one of these.
*/
const ERA_MENU = [
  { label: "Napoleonic", tags: ["Napoleonic Wars"] },
  { label: "American", tags: ["American Revolution", "American Civil War", "War of 1812", "American History"] },
  { label: "Medieval", tags: ["Medieval", "Ottoman / Byzantine History"] },
  { label: "Ancient", tags: ["Ancient History"] },
  { label: "Modern", tags: ["Religious / Allegorical"] },
];
