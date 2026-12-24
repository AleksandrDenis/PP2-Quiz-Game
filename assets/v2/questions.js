/* Quiz Time question bank. Original 21 topics retained and clarified. */
"use strict";
(() => {
  const groups = {
    Arts: [
      ["Who painted The Starry Night?", "Vincent van Gogh", "Pablo Picasso", "Salvador Dalí", "Van Gogh painted it in 1889."],
      ["Who sculpted the marble statue of David in Florence?", "Michelangelo", "Leonardo da Vinci", "Donatello", "Michelangelo carved the famous marble David."],
      ["Who painted the ceiling of the Sistine Chapel?", "Michelangelo", "Leonardo da Vinci", "Raphael", "Michelangelo completed the ceiling in 1512."],
      ["Who painted the Mona Lisa?", "Leonardo da Vinci", "Claude Monet", "Rembrandt", "Leonardo's portrait is displayed at the Louvre."],
      ["Which artist is associated with the melting clocks in The Persistence of Memory?", "Salvador Dalí", "Henri Matisse", "Andy Warhol", "Dalí used dreamlike imagery in his Surrealist painting."],
      ["Which artistic movement is Claude Monet associated with?", "Impressionism", "Cubism", "Baroque", "Monet explored changing light and atmosphere."],
      ["What are the traditional primary colours in a painter's red-yellow-blue colour model?", "Red, yellow and blue", "Red, green and blue", "Cyan, magenta and black", "Traditional painting teaching uses red, yellow and blue."],
      ["Which museum in Paris houses the Mona Lisa?", "The Louvre", "The Prado", "The Uffizi", "The Louvre is in Paris."],
      ["What is a painting made on freshly applied wet plaster called?", "Fresco", "Collage", "Etching", "Pigment bonds with the plaster as it dries."],
      ["Which Spanish artist co-founded Cubism with Georges Braque?", "Pablo Picasso", "Francisco Goya", "Diego Velázquez", "Picasso and Braque developed Cubism together."],
      ["Who created The Great Wave off Kanagawa, a famous woodblock print?", "Katsushika Hokusai", "Utagawa Hiroshige", "Claude Monet", "Hokusai made the print as part of Thirty-six Views of Mount Fuji."],
      ["What material is fired in a kiln to make traditional pottery?", "Clay", "Paper", "Wood", "Firing hardens clay into ceramic."],
      ["Which term means a work assembled from pieces of paper or other materials?", "Collage", "Sonnet", "Fresco", "Collage combines different materials into an artwork."],
      ["Who painted Girl with a Pearl Earring?", "Johannes Vermeer", "Rembrandt", "Peter Paul Rubens", "Vermeer was a Dutch painter of the seventeenth century."],
      ["What is a sculpture that projects from a background surface called?", "Relief", "Landscape", "Mosaic", "Relief sculpture remains attached to its background."]
    ],
    Geography: [
      ["Which river flows through Cairo?", "Nile", "Amazon", "Yangtze", "The Nile passes through Cairo on its way to the Mediterranean."],
      ["Which mountain range runs along western South America?", "Andes", "Alps", "Himalayas", "The Andes extend along much of the continent's western edge."],
      ["Which African country is known as the Land of a Thousand Hills?", "Rwanda", "Kenya", "Ethiopia", "The nickname refers to Rwanda's hilly landscape."],
      ["What is the capital of Ireland?", "Dublin", "Cork", "Galway", "Dublin is on Ireland's east coast."],
      ["Which ocean is the largest?", "Pacific", "Atlantic", "Indian", "The Pacific covers the largest area."],
      ["Which country contains the city of Kyoto?", "Japan", "China", "South Korea", "Kyoto was Japan's imperial capital for many centuries."],
      ["What is the capital of Lithuania?", "Vilnius", "Kaunas", "Riga", "Vilnius is Lithuania's capital."],
      ["Which continent is home to the Sahara?", "Africa", "Asia", "Australia", "The Sahara stretches across northern Africa."],
      ["Which country is shaped like a boot?", "Italy", "Portugal", "Norway", "The Italian peninsula resembles a boot."],
      ["What is the capital of Canada?", "Ottawa", "Toronto", "Vancouver", "Ottawa is Canada's capital, in Ontario."],
      ["Mount Kilimanjaro is in which country?", "Tanzania", "Kenya", "Uganda", "Kilimanjaro is a volcanic mountain in northeastern Tanzania."],
      ["Which sea separates southern Europe and northern Africa?", "Mediterranean", "Baltic", "Caribbean", "The Mediterranean connects to the Atlantic through Gibraltar."],
      ["Which country is home to Machu Picchu?", "Peru", "Chile", "Mexico", "Machu Picchu is an Inca site in the Peruvian Andes."],
      ["Which city is divided by the River Liffey?", "Dublin", "Edinburgh", "Belfast", "The Liffey flows through central Dublin."],
      ["Which island country lies southeast of India?", "Sri Lanka", "Iceland", "Madagascar", "Sri Lanka is in the Indian Ocean."]
    ],
    History: [
      ["Who was the first woman to fly solo across the Atlantic?", "Amelia Earhart", "Bessie Coleman", "Harriet Quimby", "Earhart made the solo transatlantic flight in 1932."],
      ["Who was the first President of the United States?", "George Washington", "Abraham Lincoln", "Thomas Jefferson", "Washington served from 1789 to 1797."],
      ["Which Egyptian pharaoh promoted worship of the Aten?", "Akhenaten", "Ramses II", "Hatshepsut", "Akhenaten reshaped Egyptian religious practice around the Aten."],
      ["In which year did the Berlin Wall fall?", "1989", "1979", "1999", "The border opened on 9 November 1989."],
      ["Which ancient civilization built the Colosseum?", "Romans", "Vikings", "Incas", "The Colosseum was an amphitheatre in ancient Rome."],
      ["In what year did humans first land on the Moon?", "1969", "1959", "1979", "Apollo 11 landed in July 1969."],
      ["Which document was sealed at Runnymede in 1215?", "Magna Carta", "Declaration of Independence", "Treaty of Versailles", "King John agreed to Magna Carta in 1215."],
      ["Which ship sank in 1912 during its maiden voyage?", "Titanic", "Mayflower", "Lusitania", "Titanic struck an iceberg in the North Atlantic."],
      ["Which city was buried by the eruption of Mount Vesuvius in 79 CE?", "Pompeii", "Athens", "Sparta", "Volcanic deposits preserved much of Pompeii."],
      ["Who was the first person to travel into space?", "Yuri Gagarin", "Neil Armstrong", "John Glenn", "Gagarin orbited Earth in 1961."],
      ["Which empire built the road network that included the Appian Way?", "Roman Empire", "Aztec Empire", "Ottoman Empire", "The Appian Way began as a major Roman road."],
      ["Which year marks the Easter Rising in Ireland?", "1916", "1906", "1926", "The Rising took place in Dublin and elsewhere during Easter week."],
      ["Which civilization developed cuneiform writing in ancient Mesopotamia?", "Sumerians", "Romans", "Celts", "Cuneiform began with early Sumerian writing."],
      ["Which English king had six wives?", "Henry VIII", "Richard III", "Edward VI", "Henry VIII married six times."],
      ["Which ancient people built the city of Petra?", "Nabataeans", "Vikings", "Maya", "Petra was an important Nabataean city."]
    ],
    Literature: [
      ["Who wrote the Harry Potter series?", "J.K. Rowling", "J.R.R. Tolkien", "George R.R. Martin", "Rowling created Harry, Ron and Hermione."],
      ["Who wrote the novel Nineteen Eighty-Four?", "George Orwell", "Aldous Huxley", "Ray Bradbury", "Orwell's dystopian novel was published in 1949."],
      ["Who wrote the Bridgerton novels?", "Julia Quinn", "Jane Austen", "Charlotte Brontë", "Quinn wrote the Regency-era romance series."],
      ["Who wrote Pride and Prejudice?", "Jane Austen", "Emily Brontë", "Mary Shelley", "Austen's novel follows Elizabeth Bennet."],
      ["Which author created Sherlock Holmes?", "Arthur Conan Doyle", "Agatha Christie", "Charles Dickens", "Doyle introduced Holmes in A Study in Scarlet."],
      ["Who wrote The Hobbit?", "J.R.R. Tolkien", "C.S. Lewis", "Roald Dahl", "The story follows Bilbo Baggins."],
      ["Which play features the Montague and Capulet families?", "Romeo and Juliet", "Macbeth", "Hamlet", "The lovers come from rival families in Verona."],
      ["Who wrote Frankenstein?", "Mary Shelley", "Virginia Woolf", "Jane Austen", "Shelley's novel explores creation and responsibility."],
      ["Which author wrote The Picture of Dorian Gray?", "Oscar Wilde", "James Joyce", "Bram Stoker", "This was Wilde's only novel."],
      ["Who created the detective Hercule Poirot?", "Agatha Christie", "Arthur Conan Doyle", "Dorothy L. Sayers", "Poirot appears in many of Christie's mysteries."],
      ["Which book features a young girl named Alice following a white rabbit?", "Alice's Adventures in Wonderland", "The Secret Garden", "Little Women", "Lewis Carroll wrote the fantasy adventure."],
      ["Who wrote Dracula?", "Bram Stoker", "Robert Louis Stevenson", "Edgar Allan Poe", "Stoker's novel was published in 1897."],
      ["What is the name for a poem traditionally containing fourteen lines?", "Sonnet", "Haiku", "Limerick", "Sonnets traditionally have fourteen lines."],
      ["Who wrote Charlie and the Chocolate Factory?", "Roald Dahl", "Beatrix Potter", "A.A. Milne", "Dahl created Willy Wonka and Charlie Bucket."],
      ["Which novel tells the story of Scout Finch?", "To Kill a Mockingbird", "Great Expectations", "Jane Eyre", "Harper Lee's novel is narrated by Scout."]
    ],
    Music: [
      ["Which keyboard instrument was Bach particularly famous for playing?", "Organ", "Accordion", "Synthesizer", "Bach worked as an organist and wrote many organ works."],
      ["Who was famously known as the King of Pop?", "Michael Jackson", "Elvis Presley", "Prince", "The nickname became associated with Michael Jackson."],
      ["Which band released We Will Rock You?", "Queen", "The Beatles", "Led Zeppelin", "Queen released the song in 1977."],
      ["How many strings does a standard classical guitar have?", "Six", "Four", "Eight", "A standard classical guitar has six strings."],
      ["Which composer wrote The Four Seasons?", "Antonio Vivaldi", "Wolfgang Amadeus Mozart", "Ludwig van Beethoven", "Vivaldi's four violin concertos represent the seasons."],
      ["Which Beatles member was the band's drummer during its famous recording lineup?", "Ringo Starr", "George Harrison", "Paul McCartney", "Ringo joined the Beatles in 1962."],
      ["Which instrument uses a bow and normally has four strings?", "Violin", "Trumpet", "Flute", "The bow causes the violin's strings to vibrate."],
      ["What does the musical term piano mean as a dynamic instruction?", "Softly", "Quickly", "Loudly", "Piano indicates a quiet dynamic."],
      ["Which composer became famous for nine numbered symphonies, including the Ninth with a choral finale?", "Ludwig van Beethoven", "Antonio Vivaldi", "Frédéric Chopin", "The Ninth incorporates voices in the final movement."],
      ["Which instrument has black and white keys?", "Piano", "Trombone", "Violin", "A modern piano keyboard uses white and black keys."],
      ["Which musical family includes the trumpet?", "Brass", "Woodwind", "Strings", "A trumpet produces sound through vibrating lips."],
      ["Which Irish band recorded With or Without You?", "U2", "The Cranberries", "Thin Lizzy", "U2 released it on The Joshua Tree."],
      ["Which term describes the speed of music?", "Tempo", "Timbre", "Pitch", "Tempo is the rate of the beat."],
      ["What is the name of the highest common adult female singing voice type?", "Soprano", "Alto", "Tenor", "Soprano generally covers the highest voice range."],
      ["Which composer wrote the opera The Magic Flute?", "Wolfgang Amadeus Mozart", "Johann Sebastian Bach", "Giuseppe Verdi", "Mozart's opera premiered in Vienna in 1791."]
    ],
    Science: [
      ["What is the chemical symbol for gold?", "Au", "Ag", "Fe", "Au comes from the Latin word aurum."],
      ["What is the chemical formula for water?", "H₂O", "CO₂", "O₂", "A water molecule has two hydrogen atoms and one oxygen atom."],
      ["Which gas do plants take in for photosynthesis?", "Carbon dioxide", "Oxygen", "Nitrogen", "Plants use carbon dioxide and water to make sugars."],
      ["Which planet is closest to the Sun?", "Mercury", "Venus", "Mars", "Mercury has the innermost orbit."],
      ["How many bones are typically counted in an adult human skeleton?", "206", "106", "306", "The usual adult count is 206, with individual variation."],
      ["What force pulls objects toward Earth's centre?", "Gravity", "Magnetism", "Friction", "Gravity attracts masses to one another."],
      ["Which organ pumps blood around the human body?", "Heart", "Lungs", "Liver", "The heart pumps blood through the circulatory system."],
      ["What is the process of liquid water becoming water vapour called?", "Evaporation", "Condensation", "Freezing", "Evaporation turns liquid into vapour at its surface."],
      ["Which planet is famous for its prominent rings?", "Saturn", "Mercury", "Venus", "Saturn's rings contain ice and rocky particles."],
      ["What is the basic unit of life?", "Cell", "Atom", "Tissue", "All known organisms are made of one or more cells."],
      ["Which gas makes up most of Earth's atmosphere?", "Nitrogen", "Oxygen", "Carbon dioxide", "Nitrogen accounts for about 78% of dry air."],
      ["What is the centre of an atom called?", "Nucleus", "Electron", "Molecule", "The nucleus contains protons and usually neutrons."],
      ["Which blood cells carry oxygen around the body?", "Red blood cells", "Platelets", "White blood cells", "Haemoglobin in red cells binds oxygen."],
      ["At standard atmospheric pressure, what is water's freezing point in Celsius?", "0°C", "10°C", "100°C", "Pure water freezes at about zero degrees Celsius under standard pressure."],
      ["What is the term for energy from the Sun?", "Solar energy", "Geothermal energy", "Tidal energy", "Solar energy comes from sunlight."]
    ],
    Sports: [
      ["In which sport is a slam dunk performed?", "Basketball", "Football", "Tennis", "A dunk sends the basketball directly through the hoop."],
      ["Which sport did David Beckham play professionally?", "Football", "Rugby", "Cricket", "Beckham played football for clubs and England."],
      ["Who won the men's 200m gold at the Rio 2016 Olympics?", "Usain Bolt", "Carl Lewis", "Michael Johnson", "Bolt took gold at the Rio Games."],
      ["How many points is a try worth in rugby union?", "Five", "Three", "Seven", "A try scores five points; a successful conversion adds two."],
      ["Which sport uses a shuttlecock?", "Badminton", "Squash", "Table tennis", "Badminton players hit a shuttlecock across a net."],
      ["How many players are on court for one basketball team during standard play?", "Five", "Six", "Seven", "Each team fields five players."],
      ["Which sport is associated with Wimbledon?", "Tennis", "Golf", "Cricket", "Wimbledon hosts a major grass-court tennis tournament."],
      ["In golf, what is one stroke under par on a hole called?", "Birdie", "Bogey", "Eagle", "A birdie is one under; an eagle is two under par."],
      ["Which country hosted the 2016 Summer Olympics?", "Brazil", "Greece", "Japan", "Rio de Janeiro hosted the 2016 Games."],
      ["Which surface is traditionally used at the French Open tennis tournament?", "Clay", "Grass", "Ice", "Roland-Garros is known for its clay courts."],
      ["How many rings are on the Olympic symbol?", "Five", "Four", "Six", "The interlocking Olympic rings number five."],
      ["Which Irish sport uses a hurley and a sliotar?", "Hurling", "Gaelic football", "Handball", "Hurling players strike the sliotar with a hurley."],
      ["Which sport is the Tour de France associated with?", "Cycling", "Running", "Swimming", "The Tour is a multi-stage road cycling race."],
      ["In chess, which piece can move any number of squares diagonally or in straight lines?", "Queen", "Knight", "Pawn", "The queen combines rook and bishop movement."],
      ["How many points is a successful free throw worth in basketball?", "One", "Two", "Three", "A free throw is worth one point."]
    ]
  };
  const meta = {
    Arts: {icon:"🎨",color:"#ec92df",description:"Art, design & creativity"},
    Geography: {icon:"🌍",color:"#69e0b0",description:"Countries, capitals & places"},
    History: {icon:"🏛️",color:"#f8bf73",description:"Events & civilizations"},
    Literature: {icon:"📚",color:"#aaa3ff",description:"Books, authors & stories"},
    Music: {icon:"🎵",color:"#fb9c9b",description:"Artists, composers & theory"},
    Science: {icon:"🔬",color:"#68cdfa",description:"Nature, space & discovery"},
    Sports: {icon:"🏆",color:"#f4d875",description:"Rules, records & games"}
  };
  const questions = Object.entries(groups).flatMap(([category,rows])=>rows.map(([text,answer,wrong1,wrong2,explanation],i)=>({
    id:category.toLowerCase()+"-"+String(i+1).padStart(2,"0"),category,text,answer,choices:[answer,wrong1,wrong2],explanation
  })));
  const bank={meta,questions};
  if(typeof module!=="undefined"&&module.exports)module.exports=bank;
  else window.QUIZ_BANK=bank;
})();
