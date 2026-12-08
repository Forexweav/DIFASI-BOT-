const {
    randItem
  } = require("../lib/utils"),
  quizzes = [{
    'q': "What is the capital of Kenya?",
    'options': ["A. Mombasa", "B. Nairobi", "C. Kisumu", "D. Nakuru"],
    'answer': 'B',
    'explanation': "Nairobi is the capital and largest city of Kenya \uD83C\uDDF0\uD83C\uDDEA"
  }, {
    'q': "What is the capital of Japan?",
    'options': ["A. Osaka", "B. Kyoto", "C. Tokyo", "D. Nagoya"],
    'answer': 'C',
    'explanation': "Tokyo has been Japan\u2019s capital since 1868 \uD83C\uDDEF\uD83C\uDDF5"
  }, {
    'q': "What is the capital of Australia?",
    'options': ["A. Sydney", "B. Melbourne", "C. Canberra", "D. Perth"],
    'answer': 'C',
    'explanation': "Canberra is the capital, not Sydney \uD83C\uDDE6\uD83C\uDDFA"
  }, {
    'q': "What is the capital of Canada?",
    'options': ["A. Toronto", "B. Vancouver", "C. Montreal", "D. Ottawa"],
    'answer': 'D',
    'explanation': "Ottawa is Canada\u2019s capital \uD83C\uDDE8\uD83C\uDDE6"
  }, {
    'q': "What is the capital of Brazil?",
    'options': ["A. Rio de Janeiro", "B. S\xE3o Paulo", "C. Bras\xEDlia", "D. Salvador"],
    'answer': 'C',
    'explanation': "Bras\xEDlia became the capital in 1960 \uD83C\uDDE7\uD83C\uDDF7"
  }, {
    'q': "What is the capital of Egypt?",
    'options': ["A. Alexandria", "B. Cairo", "C. Luxor", "D. Giza"],
    'answer': 'B',
    'explanation': "Cairo is the capital of Egypt \uD83C\uDDEA\uD83C\uDDEC"
  }, {
    'q': "What is the capital of Turkey?",
    'options': ["A. Istanbul", "B. Ankara", "C. Izmir", "D. Bursa"],
    'answer': 'B',
    'explanation': "Ankara is the capital, not Istanbul \uD83C\uDDF9\uD83C\uDDF7"
  }, {
    'q': "What is the capital of Nigeria?",
    'options': ["A. Lagos", "B. Kano", "C. Abuja", "D. Ibadan"],
    'answer': 'C',
    'explanation': "Abuja replaced Lagos as capital in 1991 \uD83C\uDDF3\uD83C\uDDEC"
  }, {
    'q': "What is the capital of South Africa (executive)?",
    'options': ["A. Cape Town", "B. Pretoria", "C. Johannesburg", "D. Durban"],
    'answer': 'B',
    'explanation': "Pretoria is the executive capital; SA has three capitals \uD83C\uDDFF\uD83C\uDDE6"
  }, {
    'q': "What is the capital of Argentina?",
    'options': ["A. Buenos Aires", "B. C\xF3rdoba", "C. Rosario", "D. Mendoza"],
    'answer': 'A',
    'explanation': "Buenos Aires is the capital of Argentina \uD83C\uDDE6\uD83C\uDDF7"
  }, {
    'q': "What is the capital of India?",
    'options': ["A. Mumbai", "B. Kolkata", "C. New Delhi", "D. Chennai"],
    'answer': 'C',
    'explanation': "New Delhi is the capital of India \uD83C\uDDEE\uD83C\uDDF3"
  }, {
    'q': "What is the capital of Germany?",
    'options': ["A. Munich", "B. Hamburg", "C. Frankfurt", "D. Berlin"],
    'answer': 'D',
    'explanation': "Berlin became capital again after reunification in 1990 \uD83C\uDDE9\uD83C\uDDEA"
  }, {
    'q': "What is the capital of France?",
    'options': ["A. Lyon", "B. Marseille", "C. Paris", "D. Nice"],
    'answer': 'C',
    'explanation': "Paris is the capital of France \uD83C\uDDEB\uD83C\uDDF7"
  }, {
    'q': "What is the capital of Italy?",
    'options': ["A. Milan", "B. Rome", "C. Naples", "D. Turin"],
    'answer': 'B',
    'explanation': "Rome is the capital of Italy \uD83C\uDDEE\uD83C\uDDF9"
  }, {
    'q': "What is the capital of Spain?",
    'options': ["A. Barcelona", "B. Valencia", "C. Madrid", "D. Seville"],
    'answer': 'C',
    'explanation': "Madrid is the capital of Spain \uD83C\uDDEA\uD83C\uDDF8"
  }, {
    'q': "What is the largest country by land area?",
    'options': ["A. Canada", "B. China", "C. USA", "D. Russia"],
    'answer': 'D',
    'explanation': "Russia spans over 17 million km\xB2 \uD83C\uDF0D"
  }, {
    'q': "What is the smallest country in the world?",
    'options': ["A. Monaco", "B. San Marino", "C. Vatican City", "D. Liechtenstein"],
    'answer': 'C',
    'explanation': "Vatican City covers just 0.44 km\xB2 \uD83C\uDDFB\uD83C\uDDE6"
  }, {
    'q': "Which continent is the largest by area?",
    'options': ["A. Americas", "B. Africa", "C. Asia", "D. Antarctica"],
    'answer': 'C',
    'explanation': "Asia covers about 44.6 million km\xB2 \uD83C\uDF0F"
  }, {
    'q': "Which is the longest river in the world?",
    'options': ["A. Amazon", "B. Nile", "C. Yangtze", "D. Mississippi"],
    'answer': 'B',
    'explanation': "The Nile is generally accepted as the longest at ~6,650 km \uD83C\uDF0A"
  }, {
    'q': "Which is the largest desert in the world?",
    'options': ["A. Sahara", "B. Gobi", "C. Antarctic", "D. Arabian"],
    'answer': 'C',
    'explanation': "Antarctica is technically the largest desert (cold desert) \uD83E\uDDCA"
  }, {
    'q': "Which country has the most time zones?",
    'options': ["A. Russia", "B. USA", "C. China", "D. France"],
    'answer': 'D',
    'explanation': "France has 12 time zones due to overseas territories \uD83C\uDDEB\uD83C\uDDF7"
  }, {
    'q': "Mount Everest is located in which mountain range?",
    'options': ["A. Andes", "B. Rockies", "C. Himalayas", "D. Alps"],
    'answer': 'C',
    'explanation': "Everest sits in the Himalayas at 8,848.86 m \uD83C\uDFD4\uFE0F"
  }, {
    'q': "Which ocean is the deepest?",
    'options': ["A. Atlantic", "B. Pacific", "C. Indian", "D. Arctic"],
    'answer': 'B',
    'explanation': "The Pacific contains the Mariana Trench (~11 km deep) \uD83C\uDF0A"
  }, {
    'q': "Which country is the Great Barrier Reef in?",
    'options': ["A. Brazil", "B. Australia", "C. Indonesia", "D. Mexico"],
    'answer': 'B',
    'explanation': "The Great Barrier Reef is off the coast of Queensland \uD83C\uDDE6\uD83C\uDDFA"
  }, {
    'q': "Which country has the most population?",
    'options': ["A. China", "B. India", "C. USA", "D. Indonesia"],
    'answer': 'B',
    'explanation': "India surpassed China in population in 2023 \uD83C\uDDEE\uD83C\uDDF3"
  }, {
    'q': "The Amazon rainforest is mostly in which country?",
    'options': ["A. Peru", "B. Colombia", "C. Brazil", "D. Bolivia"],
    'answer': 'C',
    'explanation': "About 60% of the Amazon is in Brazil \uD83C\uDF33"
  }, {
    'q': "Which country is known as the Land of the Rising Sun?",
    'options': ["A. China", "B. Korea", "C. Japan", "D. Vietnam"],
    'answer': 'C',
    'explanation': "Japan = Nippon, meaning \u201Corigin of the sun\u201D \uD83C\uDDEF\uD83C\uDDF5"
  }, {
    'q': "Which is the highest waterfall in the world?",
    'options': ["A. Niagara", "B. Angel Falls", "C. Victoria", "D. Iguazu"],
    'answer': 'B',
    'explanation': "Angel Falls in Venezuela drops 979 m \uD83D\uDCA6"
  }, {
    'q': "Which continent has the most countries?",
    'options': ["A. Asia", "B. Europe", "C. Africa", "D. South America"],
    'answer': 'C',
    'explanation': "Africa has 54 recognized countries \uD83C\uDF0D"
  }, {
    'q': "What is the largest island in the world?",
    'options': ["A. Greenland", "B. Madagascar", "C. Borneo", "D. New Guinea"],
    'answer': 'A',
    'explanation': "Greenland is the largest non-continental island \uD83C\uDDEC\uD83C\uDDF1"
  }, {
    'q': "How many planets are in our Solar System?",
    'options': ["A. 7", "B. 9", "C. 8", "D. 10"],
    'answer': 'C',
    'explanation': "There are 8 planets after Pluto was reclassified in 2006 \uD83E\uDE90"
  }, {
    'q': "What is the chemical symbol for Water?",
    'options': ["A. WA", "B. H2O", "C. HO2", "D. OW"],
    'answer': 'B',
    'explanation': "H2O \u2014 2 Hydrogen atoms + 1 Oxygen atom \uD83D\uDCA7"
  }, {
    'q': "What is the chemical symbol for Gold?",
    'options': ["A. Go", "B. Gd", "C. Au", "D. Ag"],
    'answer': 'C',
    'explanation': "Au comes from Latin aurum \u2728"
  }, {
    'q': "What is the chemical symbol for Silver?",
    'options': ["A. Si", "B. Ag", "C. Sv", "D. Sr"],
    'answer': 'B',
    'explanation': "Ag comes from Latin argentum \uD83E\uDD48"
  }, {
    'q': "What is the chemical symbol for Iron?",
    'options': ["A. Ir", "B. In", "C. Fe", "D. Fr"],
    'answer': 'C',
    'explanation': "Fe comes from Latin ferrum \uD83D\uDD29"
  }, {
    'q': "What is the chemical symbol for Sodium?",
    'options': ["A. So", "B. Na", "C. Sd", "D. N"],
    'answer': 'B',
    'explanation': "Na comes from Latin natrium \uD83E\uDDC2"
  }, {
    'q': "What is the chemical symbol for Potassium?",
    'options': ["A. Po", "B. Pt", "C. P", "D. K"],
    'answer': 'D',
    'explanation': "K comes from Latin kalium \uD83C\uDF4C"
  }, {
    'q': "What is the most abundant gas in Earth\u2019s atmosphere?",
    'options': ["A. Oxygen", "B. Nitrogen", "C. CO2", "D. Argon"],
    'answer': 'B',
    'explanation': "Nitrogen makes up ~78% of the atmosphere \uD83C\uDF2C\uFE0F"
  }, {
    'q': "What is the hardest natural substance on Earth?",
    'options': ["A. Gold", "B. Iron", "C. Diamond", "D. Quartz"],
    'answer': 'C',
    'explanation': "Diamond scores 10 on the Mohs hardness scale \uD83D\uDC8E"
  }, {
    'q': "What is the speed of light (approx)?",
    'options': ["A. 300,000 km/s", "B. 30,000 km/s", "C. 3,000 km/s", "D. 300 km/s"],
    'answer': 'A',
    'explanation': "Light travels ~299,792 km/s in vacuum \u26A1"
  }, {
    'q': "Which planet is known as the Red Planet?",
    'options': ["A. Venus", "B. Jupiter", "C. Mars", "D. Saturn"],
    'answer': 'C',
    'explanation': "Mars appears red due to iron oxide on its surface \uD83D\uDD34"
  }, {
    'q': "Which planet is the largest in our Solar System?",
    'options': ["A. Saturn", "B. Jupiter", "C. Neptune", "D. Uranus"],
    'answer': 'B',
    'explanation': "Jupiter is more massive than all other planets combined \uD83E\uDE90"
  }, {
    'q': "Which planet has the most moons?",
    'options': ["A. Jupiter", "B. Saturn", "C. Uranus", "D. Neptune"],
    'answer': 'B',
    'explanation': "Saturn currently has the most confirmed moons \uD83C\uDF19"
  }, {
    'q': "What galaxy do we live in?",
    'options': ["A. Andromeda", "B. Milky Way", "C. Triangulum", "D. Sombrero"],
    'answer': 'B',
    'explanation': "Our Solar System is in the Milky Way \uD83C\uDF0C"
  }, {
    'q': "What is the powerhouse of the cell?",
    'options': ["A. Nucleus", "B. Ribosome", "C. Mitochondria", "D. Vacuole"],
    'answer': 'C',
    'explanation': "Mitochondria produce ATP, the cell\u2019s energy \u26A1"
  }, {
    'q': "How many bones are in the adult human body?",
    'options': ["A. 196", "B. 206", "C. 216", "D. 226"],
    'answer': 'B',
    'explanation': "Adults have 206 bones \u2014 babies are born with around 270! \uD83E\uDDB4"
  }, {
    'q': "What is the largest organ of the human body?",
    'options': ["A. Liver", "B. Brain", "C. Skin", "D. Lungs"],
    'answer': 'C',
    'explanation': "The skin is the largest organ, covering ~2 m\xB2 \uD83E\uDDF4"
  }, {
    'q': "What is the normal human body temperature?",
    'options': ["A. 35\xB0C", "B. 36.5\xB0C", "C. 37\xB0C", "D. 38\xB0C"],
    'answer': 'C',
    'explanation': "Average body temp is about 37\xB0C (98.6\xB0F) \uD83C\uDF21\uFE0F"
  }, {
    'q': "Which blood type is the universal donor?",
    'options': ["A. A+", "B. AB+", "C. O-", "D. B-"],
    'answer': 'C',
    'explanation': "O- can donate to all blood types \uD83E\uDE78"
  }, {
    'q': "Which blood type is the universal recipient?",
    'options': ["A. A+", "B. AB+", "C. O-", "D. B-"],
    'answer': 'B',
    'explanation': "AB+ can receive from all blood types \uD83E\uDE78"
  }, {
    'q': "What is the fastest land animal?",
    'options': ["A. Lion", "B. Horse", "C. Cheetah", "D. Leopard"],
    'answer': 'C',
    'explanation': "Cheetahs can reach speeds of up to 112 km/h! \uD83D\uDC06"
  }, {
    'q': "What is the largest animal on Earth?",
    'options': ["A. Elephant", "B. Blue Whale", "C. Giraffe", "D. Great White Shark"],
    'answer': 'B',
    'explanation': "Blue whales can reach 30 m and 180 tonnes \uD83D\uDC0B"
  }, {
    'q': "What is the largest land animal?",
    'options': ["A. Rhino", "B. Hippo", "C. Elephant", "D. Giraffe"],
    'answer': 'C',
    'explanation': "African bush elephants are the largest land animals \uD83D\uDC18"
  }, {
    'q': "What is the tallest animal in the world?",
    'options': ["A. Elephant", "B. Giraffe", "C. Ostrich", "D. Camel"],
    'answer': 'B',
    'explanation': "Giraffes can reach 5.5 m tall \uD83E\uDD92"
  }, {
    'q': "What is the only mammal that can truly fly?",
    'options': ["A. Flying squirrel", "B. Bat", "C. Sugar glider", "D. Penguin"],
    'answer': 'B',
    'explanation': "Bats are the only true flying mammals \uD83E\uDD87"
  }, {
    'q': "How many hearts does an octopus have?",
    'options': ["A. 1", "B. 2", "C. 3", "D. 4"],
    'answer': 'C',
    'explanation': "Octopuses have 3 hearts and blue blood \uD83D\uDC19"
  }, {
    'q': "How many chambers does the human heart have?",
    'options': ["A. 2", "B. 3", "C. 4", "D. 5"],
    'answer': 'C',
    'explanation': "Two atria and two ventricles \u2764\uFE0F"
  }, {
    'q': "What is the chemical symbol for Oxygen?",
    'options': ["A. O", "B. Ox", "C. O2", "D. Og"],
    'answer': 'A',
    'explanation': "Oxygen is O; it exists as O\u2082 gas \uD83C\uDF2C\uFE0F"
  }, {
    'q': "What is the chemical symbol for Carbon?",
    'options': ["A. Ca", "B. C", "C. Co", "D. Cr"],
    'answer': 'B',
    'explanation': "Carbon is simply C \u26AB"
  }, {
    'q': "What is the chemical symbol for Nitrogen?",
    'options': ["A. Ni", "B. Nt", "C. N", "D. Ng"],
    'answer': 'C',
    'explanation': "Nitrogen is N \uD83D\uDCA8"
  }, {
    'q': "What is the chemical symbol for Helium?",
    'options': ["A. He", "B. H", "C. Hl", "D. Hu"],
    'answer': 'A',
    'explanation': "Helium is He \u2014 second lightest element \uD83C\uDF88"
  }, {
    'q': "What is the chemical symbol for Mercury?",
    'options': ["A. Me", "B. Hg", "C. Mc", "D. My"],
    'answer': 'B',
    'explanation': "Hg comes from Latin hydrargyrum \uD83C\uDF21\uFE0F"
  }, {
    'q': "What is the chemical symbol for Lead?",
    'options': ["A. Le", "B. Ld", "C. Pb", "D. Pl"],
    'answer': 'C',
    'explanation': "Pb comes from Latin plumbum \uD83E\uDDF1"
  }, {
    'q': "What is the chemical symbol for Tin?",
    'options': ["A. Ti", "B. Sn", "C. Tn", "D. St"],
    'answer': 'B',
    'explanation': "Sn comes from Latin stannum \uD83E\uDD6B"
  }, {
    'q': "What is the atomic number of Carbon?",
    'options': ["A. 4", "B. 6", "C. 8", "D. 12"],
    'answer': 'B',
    'explanation': "Carbon has 6 protons \u269B\uFE0F"
  }, {
    'q': "What is the atomic number of Hydrogen?",
    'options': ["A. 1", "B. 2", "C. 3", "D. 4"],
    'answer': 'A',
    'explanation': "Hydrogen has 1 proton \u269B\uFE0F"
  }, {
    'q': "What is the atomic number of Oxygen?",
    'options': ["A. 6", "B. 7", "C. 8", "D. 9"],
    'answer': 'C',
    'explanation': "Oxygen has 8 protons \u269B\uFE0F"
  }, {
    'q': "What is the study of plants called?",
    'options': ["A. Zoology", "B. Botany", "C. Geology", "D. Ecology"],
    'answer': 'B',
    'explanation': "Botany is the study of plants \uD83C\uDF31"
  }, {
    'q': "What is the study of animals called?",
    'options': ["A. Zoology", "B. Botany", "C. Ecology", "D. Biology"],
    'answer': 'A',
    'explanation': "Zoology studies animals \uD83E\uDD81"
  }, {
    'q': "What is the study of weather called?",
    'options': ["A. Geology", "B. Meteorology", "C. Astronomy", "D. Hydrology"],
    'answer': 'B',
    'explanation': "Meteorology studies the atmosphere \uD83C\uDF26\uFE0F"
  }, {
    'q': "What is the study of stars called?",
    'options': ["A. Astrology", "B. Astronomy", "C. Cosmology", "D. Geology"],
    'answer': 'B',
    'explanation': "Astronomy is the scientific study of celestial objects \uD83C\uDF1F"
  }, {
    'q': "What is the force that pulls objects to Earth?",
    'options': ["A. Magnetism", "B. Friction", "C. Gravity", "D. Inertia"],
    'answer': 'C',
    'explanation': "Gravity pulls objects toward Earth\u2019s center \uD83C\uDF4E"
  }, {
    'q': "What is the SI unit of force?",
    'options': ["A. Joule", "B. Newton", "C. Watt", "D. Pascal"],
    'answer': 'B',
    'explanation': "Force is measured in Newtons (N) \uD83E\uDDF2"
  }, {
    'q': "What is the SI unit of energy?",
    'options': ["A. Joule", "B. Newton", "C. Watt", "D. Pascal"],
    'answer': 'A',
    'explanation': "Energy is measured in Joules (J) \u26A1"
  }, {
    'q': "What is the SI unit of power?",
    'options': ["A. Joule", "B. Newton", "C. Watt", "D. Pascal"],
    'answer': 'C',
    'explanation': "Power is measured in Watts (W) \uD83D\uDCA1"
  }, {
    'q': "What is the SI unit of pressure?",
    'options': ["A. Joule", "B. Newton", "C. Watt", "D. Pascal"],
    'answer': 'D',
    'explanation': "Pressure is measured in Pascals (Pa) \uD83C\uDF21\uFE0F"
  }, {
    'q': "Water boils at what temperature at sea level?",
    'options': ["A. 90\xB0C", "B. 95\xB0C", "C. 100\xB0C", "D. 110\xB0C"],
    'answer': 'C',
    'explanation': "Water boils at 100\xB0C at sea level \uD83D\uDCA7"
  }, {
    'q': "Water freezes at what temperature?",
    'options': ["A. 0\xB0C", "B. -10\xB0C", "C. 5\xB0C", "D. 10\xB0C"],
    'answer': 'A',
    'explanation': "Water freezes at 0\xB0C (32\xB0F) \u2744\uFE0F"
  }, {
    'q': "What is the densest planet in the Solar System?",
    'options': ["A. Earth", "B. Jupiter", "C. Mercury", "D. Venus"],
    'answer': 'A',
    'explanation': "Earth is the densest planet overall \uD83C\uDF0D"
  }, {
    'q': "How long does it take light from the Sun to reach Earth?",
    'options': ["A. 8 seconds", "B. 8 minutes", "C. 8 hours", "D. 8 days"],
    'answer': 'B',
    'explanation': "Sunlight takes about 8 minutes 20 seconds to reach us \u2600\uFE0F"
  }, {
    'q': "What is the closest star to Earth?",
    'options': ["A. Sirius", "B. Alpha Centauri", "C. The Sun", "D. Proxima Centauri"],
    'answer': 'C',
    'explanation': "The Sun is our closest star \u2600\uFE0F"
  }, {
    'q': "In which year did World War II end?",
    'options': ["A. 1943", "B. 1944", "C. 1945", "D. 1946"],
    'answer': 'C',
    'explanation': "World War II ended in 1945 with Allied victory \u270C\uFE0F"
  }, {
    'q': "In which year did World War I begin?",
    'options': ["A. 1912", "B. 1914", "C. 1916", "D. 1918"],
    'answer': 'B',
    'explanation': "WWI began in 1914 after the assassination of Franz Ferdinand \uD83D\uDD4A\uFE0F"
  }, {
    'q': "In which year did the Berlin Wall fall?",
    'options': ["A. 1987", "B. 1989", "C. 1991", "D. 1993"],
    'answer': 'B',
    'explanation': "The Berlin Wall fell on 9 November 1989 \uD83E\uDDF1"
  }, {
    'q': "Who was the first person on the Moon?",
    'options': ["A. Buzz Aldrin", "B. Yuri Gagarin", "C. Neil Armstrong", "D. Michael Collins"],
    'answer': 'C',
    'explanation': "Neil Armstrong on 20 July 1969 \uD83C\uDF15"
  }, {
    'q': "Who was the first human in space?",
    'options': ["A. Alan Shepard", "B. Yuri Gagarin", "C. John Glenn", "D. Neil Armstrong"],
    'answer': 'B',
    'explanation': "Yuri Gagarin orbited Earth in 1961 \uD83D\uDE80"
  }, {
    'q': "Who discovered America (for Europeans)?",
    'options': ["A. Magellan", "B. Vespucci", "C. Columbus", "D. Cortez"],
    'answer': 'C',
    'explanation': "Columbus reached the Americas in 1492 \u26F5"
  }, {
    'q': "Who was the first President of the United States?",
    'options': ["A. Adams", "B. Jefferson", "C. Lincoln", "D. Washington"],
    'answer': 'D',
    'explanation': "George Washington served 1789\u20131797 \uD83C\uDDFA\uD83C\uDDF8"
  }, {
    'q': "Who was the first President of South Africa post-apartheid?",
    'options': ["A. Thabo Mbeki", "B. Nelson Mandela", "C. Jacob Zuma", "D. F.W. de Klerk"],
    'answer': 'B',
    'explanation': "Nelson Mandela elected in 1994 \uD83C\uDDFF\uD83C\uDDE6"
  }, {
    'q': "The Titanic sank in which year?",
    'options': ["A. 1905", "B. 1912", "C. 1918", "D. 1920"],
    'answer': 'B',
    'explanation': "The Titanic sank in April 1912 \uD83D\uDEA2"
  }, {
    'q': "Who built the Great Pyramid of Giza?",
    'options': ["A. Romans", "B. Greeks", "C. Ancient Egyptians", "D. Persians"],
    'answer': 'C',
    'explanation': "Built for Pharaoh Khufu around 2560 BCE \uD83C\uDFDB\uFE0F"
  }, {
    'q': "In which year did the Chernobyl disaster occur?",
    'options': ["A. 1984", "B. 1986", "C. 1988", "D. 1990"],
    'answer': 'B',
    'explanation': "Chernobyl exploded on 26 April 1986 \u2622\uFE0F"
  }, {
    'q': "The French Revolution began in which year?",
    'options': ["A. 1776", "B. 1789", "C. 1804", "D. 1815"],
    'answer': 'B',
    'explanation': "The French Revolution began in 1789 \uD83C\uDDEB\uD83C\uDDF7"
  }, {
    'q': "Who wrote the Declaration of Independence (primary author)?",
    'options': ["A. Washington", "B. Franklin", "C. Jefferson", "D. Adams"],
    'answer': 'C',
    'explanation': "Thomas Jefferson was the primary author \uD83D\uDCDC"
  }, {
    'q': "In which year did the Soviet Union collapse?",
    'options': ["A. 1989", "B. 1990", "C. 1991", "D. 1992"],
    'answer': 'C',
    'explanation': "The USSR dissolved in December 1991 \uD83C\uDDF7\uD83C\uDDFA"
  }, {
    'q': "Who was the leader of Nazi Germany?",
    'options': ["A. Mussolini", "B. Hitler", "C. Stalin", "D. Franco"],
    'answer': 'B',
    'explanation': "Adolf Hitler led Nazi Germany 1933\u20131945"
  }, {
    'q': "Who was the first Emperor of Rome?",
    'options': ["A. Julius Caesar", "B. Augustus", "C. Nero", "D. Constantine"],
    'answer': 'B',
    'explanation': "Augustus became the first Roman Emperor in 27 BCE \uD83C\uDFDB\uFE0F"
  }, {
    'q': "Which empire built Machu Picchu?",
    'options': ["A. Aztec", "B. Maya", "C. Inca", "D. Olmec"],
    'answer': 'C',
    'explanation': "The Inca built Machu Picchu in the 15th century \uD83C\uDFD4\uFE0F"
  }, {
    'q': "Who was the first woman to win a Nobel Prize?",
    'options': ["A. Ada Lovelace", "B. Marie Curie", "C. Rosalind Franklin", "D. Dorothy Hodgkin"],
    'answer': 'B',
    'explanation': "Marie Curie won the Physics Nobel in 1903 \uD83C\uDFC5"
  }, {
    'q': "Who invented the telephone?",
    'options': ["A. Edison", "B. Bell", "C. Tesla", "D. Marconi"],
    'answer': 'B',
    'explanation': "Alexander Graham Bell patented the telephone in 1876 \u260E\uFE0F"
  }, {
    'q': "Who invented the light bulb (commercial)?",
    'options': ["A. Edison", "B. Bell", "C. Tesla", "D. Franklin"],
    'answer': 'A',
    'explanation': "Thomas Edison commercialized the light bulb in 1879 \uD83D\uDCA1"
  }, {
    'q': "Who developed the polio vaccine?",
    'options': ["A. Salk", "B. Pasteur", "C. Fleming", "D. Jenner"],
    'answer': 'A',
    'explanation': "Jonas Salk developed the first polio vaccine in 1955 \uD83D\uDC89"
  }, {
    'q': "Who discovered penicillin?",
    'options': ["A. Pasteur", "B. Fleming", "C. Koch", "D. Lister"],
    'answer': 'B',
    'explanation': "Alexander Fleming discovered penicillin in 1928 \uD83E\uDDEB"
  }, {
    'q': "The Magna Carta was signed in which year?",
    'options': ["A. 1066", "B. 1215", "C. 1314", "D. 1415"],
    'answer': 'B',
    'explanation': "King John signed the Magna Carta in 1215 \uD83D\uDCDC"
  }, {
    'q': "What is 15% of 200?",
    'options': ["A. 25", "B. 30", "C. 35", "D. 40"],
    'answer': 'B',
    'explanation': "15% \xD7 200 = 30 \uD83D\uDD22"
  }, {
    'q': "What is 12 \xD7 12?",
    'options': ["A. 124", "B. 132", "C. 144", "D. 154"],
    'answer': 'C',
    'explanation': "12\xB2 = 144 \uD83D\uDD22"
  }, {
    'q': "What is the value of pi (approx)?",
    'options': ["A. 3.14", "B. 3.41", "C. 3.12", "D. 2.14"],
    'answer': 'A',
    'explanation': "\u03C0 \u2248 3.14159... \uD83E\uDD67"
  }, {
    'q': "How many sides does a hexagon have?",
    'options': ["A. 5", "B. 6", "C. 7", "D. 8"],
    'answer': 'B',
    'explanation': "Hexa means 6 in Greek \uD83D\uDD37"
  }, {
    'q': "How many sides does a pentagon have?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 7"],
    'answer': 'B',
    'explanation': "A pentagon has 5 sides \u2B20"
  }, {
    'q': "How many sides does a decagon have?",
    'options': ["A. 8", "B. 9", "C. 10", "D. 12"],
    'answer': 'C',
    'explanation': "Deca means 10 in Greek \uD83D\uDD1F"
  }, {
    'q': "What is the sum of angles in a triangle?",
    'options': ["A. 90\xB0", "B. 180\xB0", "C. 270\xB0", "D. 360\xB0"],
    'answer': 'B',
    'explanation': "Triangle angles always sum to 180\xB0 \uD83D\uDCD0"
  }, {
    'q': "What is the sum of angles in a quadrilateral?",
    'options': ["A. 90\xB0", "B. 180\xB0", "C. 270\xB0", "D. 360\xB0"],
    'answer': 'D',
    'explanation': "Quadrilateral angles sum to 360\xB0 \uD83D\uDCD0"
  }, {
    'q': "What is 7 \xD7 8?",
    'options': ["A. 48", "B. 54", "C. 56", "D. 64"],
    'answer': 'C',
    'explanation': "7 \xD7 8 = 56 \uD83D\uDD22"
  }, {
    'q': "What is 9 \xD7 9?",
    'options': ["A. 72", "B. 81", "C. 89", "D. 91"],
    'answer': 'B',
    'explanation': "9\xB2 = 81 \uD83D\uDD22"
  }, {
    'q': "What is the square root of 144?",
    'options': ["A. 10", "B. 11", "C. 12", "D. 14"],
    'answer': 'C',
    'explanation': "\u221A144 = 12 \uD83D\uDD22"
  }, {
    'q': "What is the square root of 81?",
    'options': ["A. 7", "B. 8", "C. 9", "D. 11"],
    'answer': 'C',
    'explanation': "\u221A81 = 9 \uD83D\uDD22"
  }, {
    'q': "What is 25% of 80?",
    'options': ["A. 15", "B. 20", "C. 25", "D. 30"],
    'answer': 'B',
    'explanation': "25% \xD7 80 = 20 \uD83D\uDD22"
  }, {
    'q': "What is 10% of 350?",
    'options': ["A. 30", "B. 35", "C. 40", "D. 45"],
    'answer': 'B',
    'explanation': "10% \xD7 350 = 35 \uD83D\uDD22"
  }, {
    'q': "What comes after 1, 1, 2, 3, 5, 8 in the Fibonacci sequence?",
    'options': ["A. 11", "B. 12", "C. 13", "D. 14"],
    'answer': 'C',
    'explanation': "8 + 5 = 13 \uD83D\uDCC8"
  }, {
    'q': "What is the value of 0! (zero factorial)?",
    'options': ["A. 0", "B. 1", "C. Undefined", "D. Infinity"],
    'answer': 'B',
    'explanation': "By definition, 0! = 1 \uD83D\uDD22"
  }, {
    'q': "What is the only even prime number?",
    'options': ["A. 0", "B. 2", "C. 4", "D. 6"],
    'answer': 'B',
    'explanation': "2 is the only even prime \uD83D\uDD22"
  }, {
    'q': "Which number is NOT prime?",
    'options': ["A. 2", "B. 3", "C. 5", "D. 9"],
    'answer': 'D',
    'explanation': "9 = 3 \xD7 3, so it\u2019s not prime \uD83D\uDD22"
  }, {
    'q': "How many degrees are in a full circle?",
    'options': ["A. 180\xB0", "B. 270\xB0", "C. 360\xB0", "D. 400\xB0"],
    'answer': 'C',
    'explanation': "A full circle has 360\xB0 \u2B55"
  }, {
    'q': "What is 2\xB3?",
    'options': ["A. 4", "B. 6", "C. 8", "D. 9"],
    'answer': 'C',
    'explanation': "2\xB3 = 2 \xD7 2 \xD7 2 = 8 \uD83D\uDD22"
  }, {
    'q': "What is 5! (five factorial)?",
    'options': ["A. 25", "B. 60", "C. 120", "D. 240"],
    'answer': 'C',
    'explanation': "5! = 5\xD74\xD73\xD72\xD71 = 120 \uD83D\uDD22"
  }, {
    'q': "What is the sum of the first 10 natural numbers?",
    'options': ["A. 45", "B. 50", "C. 55", "D. 60"],
    'answer': 'C',
    'explanation': "1+2+...+10 = 55 \uD83D\uDD22"
  }, {
    'q': "What language has the most native speakers?",
    'options': ["A. English", "B. Spanish", "C. Hindi", "D. Mandarin"],
    'answer': 'D',
    'explanation': "Mandarin Chinese has the most native speakers worldwide \uD83C\uDDE8\uD83C\uDDF3"
  }, {
    'q': "What language has the most total speakers?",
    'options': ["A. Mandarin", "B. English", "C. Spanish", "D. Hindi"],
    'answer': 'B',
    'explanation': "English is the most spoken language globally when counting L2 speakers \uD83C\uDF0D"
  }, {
    'q': "Who wrote \"Romeo and Juliet\"?",
    'options': ["A. Dickens", "B. Shakespeare", "C. Austen", "D. Twain"],
    'answer': 'B',
    'explanation': "William Shakespeare wrote it in the 1590s \uD83C\uDFAD"
  }, {
    'q': "Who wrote \"Pride and Prejudice\"?",
    'options': ["A. Austen", "B. Bront\xEB", "C. Woolf", "D. Rowling"],
    'answer': 'A',
    'explanation': "Jane Austen published it in 1813 \uD83D\uDCD6"
  }, {
    'q': "Who wrote \"1984\"?",
    'options': ["A. Huxley", "B. Orwell", "C. Bradbury", "D. Kafka"],
    'answer': 'B',
    'explanation': "George Orwell published 1984 in 1949 \uD83D\uDCD5"
  }, {
    'q': "Who wrote \"Harry Potter\"?",
    'options': ["A. Lewis", "B. Tolkien", "C. Rowling", "D. Martin"],
    'answer': 'C',
    'explanation': "J.K. Rowling wrote the Harry Potter series \u2728"
  }, {
    'q': "Who wrote \"The Lord of the Rings\"?",
    'options': ["A. Lewis", "B. Tolkien", "C. Rowling", "D. Pratchett"],
    'answer': 'B',
    'explanation': "J.R.R. Tolkien wrote LOTR \uD83D\uDC8D"
  }, {
    'q': "Who wrote \"Hamlet\"?",
    'options': ["A. Milton", "B. Shakespeare", "C. Marlowe", "D. Chaucer"],
    'answer': 'B',
    'explanation': "Shakespeare wrote Hamlet around 1600 \uD83C\uDFAD"
  }, {
    'q': "Who wrote \"The Old Man and the Sea\"?",
    'options': ["A. Fitzgerald", "B. Hemingway", "C. Steinbeck", "D. Faulkner"],
    'answer': 'B',
    'explanation': "Hemingway won the Nobel in 1954 \uD83D\uDC1F"
  }, {
    'q': "How many letters are in the English alphabet?",
    'options': ["A. 24", "B. 25", "C. 26", "D. 27"],
    'answer': 'C',
    'explanation': "The English alphabet has 26 letters \uD83D\uDD24"
  }, {
    'q': "What is a word that reads the same forwards and backwards?",
    'options': ["A. Homonym", "B. Synonym", "C. Palindrome", "D. Anagram"],
    'answer': 'C',
    'explanation': "Example: \"racecar\" \uD83E\uDE9E"
  }, {
    'q': "What is a word formed from another by rearranging letters?",
    'options': ["A. Homonym", "B. Synonym", "C. Palindrome", "D. Anagram"],
    'answer': 'D',
    'explanation': "Example: \"listen\" \u2192 \"silent\" \uD83D\uDD00"
  }, {
    'q': "What is a word with the same meaning as another?",
    'options': ["A. Homonym", "B. Synonym", "C. Antonym", "D. Acronym"],
    'answer': 'B',
    'explanation': "Happy/glad are synonyms \uD83D\uDFF0"
  }, {
    'q': "What is a word opposite in meaning to another?",
    'options': ["A. Homonym", "B. Synonym", "C. Antonym", "D. Acronym"],
    'answer': 'C',
    'explanation': "Hot/cold are antonyms \u2194\uFE0F"
  }, {
    'q': "What is the plural of \"cactus\"?",
    'options': ["A. Cactuses", "B. Cacti", "C. Cactus", "D. Both A and B"],
    'answer': 'D',
    'explanation': "Both \"cactuses\" and \"cacti\" are accepted \uD83C\uDF35"
  }, {
    'q': "What is the plural of \"octopus\"?",
    'options': ["A. Octopi", "B. Octopuses", "C. Octopodes", "D. All of the above"],
    'answer': 'D',
    'explanation': "All three are accepted \uD83D\uDC19"
  }, {
    'q': "What is the longest word in the English dictionary?",
    'options': ["A. Antidisestablishmentarianism", "B. Pneumonoultramicroscopicsilicovolcanoconiosis", "C. Supercalifragilisticexpialidocious", "D. Floccinaucinihilipilification"],
    'answer': 'B',
    'explanation': "45 letters \u2014 a lung disease \uD83D\uDCD6"
  }, {
    'q': "How many players are on a soccer team (on field)?",
    'options': ["A. 9", "B. 10", "C. 11", "D. 12"],
    'answer': 'C',
    'explanation': "11 players per side on the field \u26BD"
  }, {
    'q': "How many players are on a basketball team (on court)?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 7"],
    'answer': 'B',
    'explanation': "5 players per team on the court \uD83C\uDFC0"
  }, {
    'q': "How many players are on a volleyball team (on court)?",
    'options': ["A. 5", "B. 6", "C. 7", "D. 8"],
    'answer': 'B',
    'explanation': "6 players per side on court \uD83C\uDFD0"
  }, {
    'q': "How often are the Summer Olympics held?",
    'options': ["A. Every 2 years", "B. Every 3 years", "C. Every 4 years", "D. Every 5 years"],
    'answer': 'C',
    'explanation': "Every 4 years \uD83E\uDD47"
  }, {
    'q': "How often is the FIFA World Cup held?",
    'options': ["A. Every 2 years", "B. Every 3 years", "C. Every 4 years", "D. Every 5 years"],
    'answer': 'C',
    'explanation': "Every 4 years \u26BD"
  }, {
    'q': "Which country has won the most FIFA World Cups?",
    'options': ["A. Germany", "B. Italy", "C. Brazil", "D. Argentina"],
    'answer': 'C',
    'explanation': "Brazil has won 5 World Cups \uD83C\uDDE7\uD83C\uDDF7"
  }, {
    'q': "In tennis, what is a score of zero called?",
    'options': ["A. Nil", "B. Love", "C. Duck", "D. Zero"],
    'answer': 'B',
    'explanation': "In tennis, zero is called \"love\" \uD83C\uDFBE"
  }, {
    'q': "How many rings are on the Olympic flag?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 7"],
    'answer': 'B',
    'explanation': "5 rings representing 5 continents \uD83C\uDFC5"
  }, {
    'q': "In golf, what is one under par called?",
    'options': ["A. Birdie", "B. Eagle", "C. Bogey", "D. Albatross"],
    'answer': 'A',
    'explanation': "One under par is a birdie \uD83C\uDFCC\uFE0F"
  }, {
    'q': "In golf, what is two under par called?",
    'options': ["A. Birdie", "B. Eagle", "C. Bogey", "D. Albatross"],
    'answer': 'B',
    'explanation': "Two under par is an eagle \uD83E\uDD85"
  }, {
    'q': "In cricket, how many players per team?",
    'options': ["A. 9", "B. 10", "C. 11", "D. 12"],
    'answer': 'C',
    'explanation': "11 players per cricket team \uD83C\uDFCF"
  }, {
    'q': "In rugby union, how many players per team?",
    'options': ["A. 11", "B. 13", "C. 15", "D. 17"],
    'answer': 'C',
    'explanation': "Rugby union has 15 players per side \uD83C\uDFC9"
  }, {
    'q': "How long is a marathon (in km)?",
    'options': ["A. 40 km", "B. 42.195 km", "C. 45 km", "D. 50 km"],
    'answer': 'B',
    'explanation': "Standard marathon is 42.195 km \uD83C\uDFC3"
  }, {
    'q': "How many minutes are in a soccer half?",
    'options': ["A. 30", "B. 40", "C. 45", "D. 60"],
    'answer': 'C',
    'explanation': "Each half is 45 minutes \u26BD"
  }, {
    'q': "In chess, how many squares on the board?",
    'options': ["A. 60", "B. 64", "C. 72", "D. 81"],
    'answer': 'B',
    'explanation': "8 \xD7 8 = 64 squares \u265F\uFE0F"
  }, {
    'q': "In chess, which piece can only move diagonally?",
    'options': ["A. Rook", "B. Knight", "C. Bishop", "D. King"],
    'answer': 'C',
    'explanation': "Bishops move diagonally \u265D"
  }, {
    'q': "In chess, which piece can jump over others?",
    'options': ["A. Rook", "B. Knight", "C. Bishop", "D. Queen"],
    'answer': 'B',
    'explanation': "Only knights can jump over pieces \u265E"
  }, {
    'q': "How many pieces does each player start with in chess?",
    'options': ["A. 14", "B. 15", "C. 16", "D. 18"],
    'answer': 'C',
    'explanation': "16 pieces per side \u265F\uFE0F"
  }, {
    'q': "How many red balls are on a snooker table?",
    'options': ["A. 10", "B. 12", "C. 15", "D. 20"],
    'answer': 'C',
    'explanation': "15 reds + 6 colors \uD83C\uDFB1"
  }, {
    'q': "In darts, what is the highest single score with 3 darts?",
    'options': ["A. 170", "B. 180", "C. 190", "D. 200"],
    'answer': 'B',
    'explanation': "Three triple-20s = 180 \uD83C\uDFAF"
  }, {
    'q': "What is the largest big cat?",
    'options': ["A. Lion", "B. Tiger", "C. Jaguar", "D. Leopard"],
    'answer': 'B',
    'explanation': "Siberian tigers are the largest big cats \uD83D\uDC2F"
  }, {
    'q': "What is the largest species of shark?",
    'options': ["A. Great White", "B. Whale Shark", "C. Tiger Shark", "D. Hammerhead"],
    'answer': 'B',
    'explanation': "Whale sharks are the largest fish \uD83E\uDD88"
  }, {
    'q': "What is the smallest bird in the world?",
    'options': ["A. Sparrow", "B. Hummingbird", "C. Wren", "D. Finch"],
    'answer': 'B',
    'explanation': "Bee hummingbirds are the smallest birds \uD83D\uDC26"
  }, {
    'q': "What is the fastest bird in the world?",
    'options': ["A. Eagle", "B. Falcon", "C. Hawk", "D. Vulture"],
    'answer': 'B',
    'explanation': "Peregrine falcons dive at over 300 km/h \uD83E\uDD85"
  }, {
    'q': "What is the largest bird in the world?",
    'options': ["A. Eagle", "B. Ostrich", "C. Emu", "D. Albatross"],
    'answer': 'B',
    'explanation': "Ostriches are the largest living birds \uD83E\uDDA4"
  }, {
    'q': "What color are flamingos at birth?",
    'options': ["A. Pink", "B. White/Grey", "C. Red", "D. Orange"],
    'answer': 'B',
    'explanation': "They turn pink from eating shrimp \uD83E\uDDA9"
  }, {
    'q': "What is a group of lions called?",
    'options': ["A. Pack", "B. Herd", "C. Pride", "D. Flock"],
    'answer': 'C',
    'explanation': "A group of lions is a pride \uD83E\uDD81"
  }, {
    'q': "What is a group of wolves called?",
    'options': ["A. Pack", "B. Herd", "C. Pride", "D. Flock"],
    'answer': 'A',
    'explanation': "A group of wolves is a pack \uD83D\uDC3A"
  }, {
    'q': "What is a group of crows called?",
    'options': ["A. Murder", "B. Herd", "C. Pride", "D. Flock"],
    'answer': 'A',
    'explanation': "A group of crows is a murder \uD83D\uDC26\u200D\u2B1B"
  }, {
    'q': "What is a group of fish called?",
    'options': ["A. Pack", "B. School", "C. Pride", "D. Flock"],
    'answer': 'B',
    'explanation': "A group of fish is a school \uD83D\uDC1F"
  }, {
    'q': "How many legs does a spider have?",
    'options': ["A. 6", "B. 8", "C. 10", "D. 12"],
    'answer': 'B',
    'explanation': "Spiders have 8 legs \uD83D\uDD77\uFE0F"
  }, {
    'q': "How many legs does an insect have?",
    'options': ["A. 4", "B. 6", "C. 8", "D. 10"],
    'answer': 'B',
    'explanation': "All insects have 6 legs \uD83D\uDC1C"
  }, {
    'q': "Which animal is known as the King of the Jungle?",
    'options': ["A. Tiger", "B. Lion", "C. Elephant", "D. Gorilla"],
    'answer': 'B',
    'explanation': "The lion is called King of the Jungle \uD83E\uDD81"
  }, {
    'q': "Which animal has the longest lifespan?",
    'options': ["A. Elephant", "B. Tortoise", "C. Whale", "D. Parrot"],
    'answer': 'B',
    'explanation': "Some tortoises live 150+ years \uD83D\uDC22"
  }, {
    'q': "Which animal never sleeps?",
    'options': ["A. Shark", "B. Bullfrog", "C. Both", "D. Neither"],
    'answer': 'C',
    'explanation': "Bullfrogs and some sharks never truly sleep \uD83D\uDC38"
  }, {
    'q': "What is the only mammal with 4 knees?",
    'options': ["A. Elephant", "B. Giraffe", "C. Camel", "D. Horse"],
    'answer': 'A',
    'explanation': "Elephants have 4 knees \u2014 front and back \uD83D\uDC18"
  }, {
    'q': "What fruit is known as the \"king of fruits\"?",
    'options': ["A. Mango", "B. Durian", "C. Pineapple", "D. Banana"],
    'answer': 'B',
    'explanation': "Durian is called the king of fruits \uD83C\uDF48"
  }, {
    'q': "Which fruit has its seeds on the outside?",
    'options': ["A. Apple", "B. Strawberry", "C. Orange", "D. Grape"],
    'answer': 'B',
    'explanation': "Strawberries wear their seeds on the outside \uD83C\uDF53"
  }, {
    'q': "What is the main ingredient in guacamole?",
    'options': ["A. Tomato", "B. Avocado", "C. Cucumber", "D. Pepper"],
    'answer': 'B',
    'explanation': "Avocados are the base of guacamole \uD83E\uDD51"
  }, {
    'q': "Which spice is the most expensive by weight?",
    'options': ["A. Vanilla", "B. Saffron", "C. Cardamom", "D. Cinnamon"],
    'answer': 'B',
    'explanation': "Saffron is the world\u2019s most expensive spice \uD83C\uDF38"
  }, {
    'q': "What is the main ingredient in hummus?",
    'options': ["A. Lentils", "B. Chickpeas", "C. Beans", "D. Peas"],
    'answer': 'B',
    'explanation': "Hummus is made from chickpeas \uD83E\uDED8"
  }, {
    'q': "What country invented pizza?",
    'options': ["A. Greece", "B. France", "C. Italy", "D. Spain"],
    'answer': 'C',
    'explanation': "Pizza originated in Naples, Italy \uD83C\uDF55"
  }, {
    'q': "What country invented sushi?",
    'options': ["A. China", "B. Korea", "C. Japan", "D. Thailand"],
    'answer': 'C',
    'explanation': "Modern sushi originated in Japan \uD83C\uDF63"
  }, {
    'q': "What country invented tacos?",
    'options': ["A. Spain", "B. Mexico", "C. Peru", "D. Argentina"],
    'answer': 'B',
    'explanation': "Tacos originated in Mexico \uD83C\uDF2E"
  }, {
    'q': "What country invented croissants?",
    'options': ["A. Italy", "B. Austria", "C. France", "D. Belgium"],
    'answer': 'B',
    'explanation': "Croissants originated in Austria (kipferl) \uD83E\uDD50"
  }, {
    'q': "What is the hottest chili pepper in the world (Scoville)?",
    'options': ["A. Carolina Reaper", "B. Ghost Pepper", "C. Habanero", "D. Jalape\xF1o"],
    'answer': 'A',
    'explanation': "Carolina Reaper averages ~1.6M SHU \uD83C\uDF36\uFE0F"
  }, {
    'q': "What is the main ingredient in chocolate?",
    'options': ["A. Cocoa", "B. Sugar", "C. Milk", "D. Vanilla"],
    'answer': 'A',
    'explanation': "Chocolate is made from cacao beans \uD83C\uDF6B"
  }, {
    'q': "What is the main ingredient in bread?",
    'options': ["A. Rice", "B. Flour", "C. Corn", "D. Oats"],
    'answer': 'B',
    'explanation': "Flour is the base of most breads \uD83C\uDF5E"
  }, {
    'q': "Which nut is used to make marzipan?",
    'options': ["A. Cashew", "B. Almond", "C. Walnut", "D. Pecan"],
    'answer': 'B',
    'explanation': "Marzipan is made from almonds \uD83E\uDD5C"
  }, {
    'q': "What drink is made from fermented grapes?",
    'options': ["A. Beer", "B. Wine", "C. Vodka", "D. Rum"],
    'answer': 'B',
    'explanation': "Wine comes from fermented grapes \uD83C\uDF77"
  }, {
    'q': "What drink is made from fermented barley?",
    'options': ["A. Beer", "B. Wine", "C. Vodka", "D. Rum"],
    'answer': 'A',
    'explanation': "Beer is brewed from barley \uD83C\uDF7A"
  }, {
    'q': "What is the main ingredient in tofu?",
    'options': ["A. Rice", "B. Soybeans", "C. Wheat", "D. Corn"],
    'answer': 'B',
    'explanation': "Tofu is made from soybeans \uD83E\uDED8"
  }, {
    'q': "Which vitamin is found in citrus fruits?",
    'options': ["A. Vitamin A", "B. Vitamin B12", "C. Vitamin C", "D. Vitamin D"],
    'answer': 'C',
    'explanation': "Citrus fruits are rich in Vitamin C \uD83C\uDF4A"
  }, {
    'q': "Who directed \"Titanic\"?",
    'options': ["A. Spielberg", "B. Cameron", "C. Nolan", "D. Scorsese"],
    'answer': 'B',
    'explanation': "James Cameron directed Titanic (1997) \uD83D\uDEA2"
  }, {
    'q': "Who directed \"Jurassic Park\"?",
    'options': ["A. Spielberg", "B. Cameron", "C. Nolan", "D. Lucas"],
    'answer': 'A',
    'explanation': "Steven Spielberg directed Jurassic Park (1993) \uD83E\uDD96"
  }, {
    'q': "Who directed \"Inception\"?",
    'options': ["A. Spielberg", "B. Cameron", "C. Nolan", "D. Fincher"],
    'answer': 'C',
    'explanation': "Christopher Nolan directed Inception (2010) \uD83D\uDCAD"
  }, {
    'q': "Which movie features the character Jack Sparrow?",
    'options': ["A. Titanic", "B. Pirates of the Caribbean", "C. Gladiator", "D. Braveheart"],
    'answer': 'B',
    'explanation': "Played by Johnny Depp \uD83C\uDFF4\u200D\u2620\uFE0F"
  }, {
    'q': "How many Harry Potter films are there?",
    'options': ["A. 6", "B. 7", "C. 8", "D. 9"],
    'answer': 'C',
    'explanation': "Eight films, 2001\u20132011 \u26A1"
  }, {
    'q': "What is the highest-grossing film of all time?",
    'options': ["A. Titanic", "B. Avatar", "C. Avengers: Endgame", "D. Star Wars"],
    'answer': 'B',
    'explanation': "Avatar (2009) has grossed the most \uD83C\uDFAC"
  }, {
    'q': "Which band sang \"Bohemian Rhapsody\"?",
    'options': ["A. The Beatles", "B. Queen", "C. Pink Floyd", "D. Led Zeppelin"],
    'answer': 'B',
    'explanation': "Queen released it in 1975 \uD83C\uDFB8"
  }, {
    'q': "Which band sang \"Hey Jude\"?",
    'options': ["A. The Beatles", "B. Queen", "C. Pink Floyd", "D. The Rolling Stones"],
    'answer': 'A',
    'explanation': "The Beatles released it in 1968 \uD83C\uDFB8"
  }, {
    'q': "Which singer is known as the \"King of Pop\"?",
    'options': ["A. Elvis", "B. Michael Jackson", "C. Prince", "D. Freddie Mercury"],
    'answer': 'B',
    'explanation': "Michael Jackson is the King of Pop \uD83D\uDC51"
  }, {
    'q': "Which singer is known as the \"Queen of Pop\"?",
    'options': ["A. Madonna", "B. Beyonc\xE9", "C. Lady Gaga", "D. Taylor Swift"],
    'answer': 'A',
    'explanation': "Madonna is the Queen of Pop \uD83D\uDC51"
  }, {
    'q': "How many strings does a standard guitar have?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 7"],
    'answer': 'C',
    'explanation': "Standard guitars have 6 strings \uD83C\uDFB8"
  }, {
    'q': "How many keys does a standard piano have?",
    'options': ["A. 66", "B. 76", "C. 88", "D. 96"],
    'answer': 'C',
    'explanation': "88 keys (52 white, 36 black) \uD83C\uDFB9"
  }, {
    'q': "How many strings does a violin have?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 7"],
    'answer': 'A',
    'explanation': "Violins have 4 strings \uD83C\uDFBB"
  }, {
    'q': "Who co-founded Apple with Steve Jobs?",
    'options': ["A. Bill Gates", "B. Steve Wozniak", "C. Mark Zuckerberg", "D. Jeff Bezos"],
    'answer': 'B',
    'explanation': "Steve Wozniak co-founded Apple in 1976 \uD83C\uDF4E"
  }, {
    'q': "Who founded Microsoft?",
    'options': ["A. Steve Jobs", "B. Bill Gates", "C. Mark Zuckerberg", "D. Elon Musk"],
    'answer': 'B',
    'explanation': "Bill Gates co-founded Microsoft in 1975 \uD83D\uDCBB"
  }, {
    'q': "Who founded Facebook?",
    'options': ["A. Steve Jobs", "B. Bill Gates", "C. Mark Zuckerberg", "D. Elon Musk"],
    'answer': 'C',
    'explanation': "Mark Zuckerberg founded Facebook in 2004 \uD83D\uDCD8"
  }, {
    'q': "Who founded Amazon?",
    'options': ["A. Steve Jobs", "B. Bill Gates", "C. Mark Zuckerberg", "D. Jeff Bezos"],
    'answer': 'D',
    'explanation': "Jeff Bezos founded Amazon in 1994 \uD83D\uDCE6"
  }, {
    'q': "Who founded Tesla (co-founder)?",
    'options': ["A. Steve Jobs", "B. Elon Musk", "C. Bill Gates", "D. Larry Page"],
    'answer': 'B',
    'explanation': "Elon Musk is Tesla\u2019s most famous co-founder \uD83D\uDE97"
  }, {
    'q': "What does \"HTTP\" stand for?",
    'options': ["A. HyperText Transfer Protocol", "B. High Tech Transfer Protocol", "C. HyperText Transport Process", "D. Host Transfer Text Protocol"],
    'answer': 'A',
    'explanation': "HTTP = HyperText Transfer Protocol \uD83C\uDF10"
  }, {
    'q': "What does \"CPU\" stand for?",
    'options': ["A. Central Processing Unit", "B. Computer Power Unit", "C. Core Processing Unit", "D. Central Power Unit"],
    'answer': 'A',
    'explanation': "CPU = Central Processing Unit \uD83E\uDDE0"
  }, {
    'q': "What does \"RAM\" stand for?",
    'options': ["A. Random Access Memory", "B. Read Access Memory", "C. Rapid Access Memory", "D. Runtime Access Memory"],
    'answer': 'A',
    'explanation': "RAM = Random Access Memory \uD83D\uDCBE"
  }, {
    'q': "What does \"USB\" stand for?",
    'options': ["A. Universal Serial Bus", "B. Unified System Bus", "C. Universal System Bridge", "D. Unified Serial Bus"],
    'answer': 'A',
    'explanation': "USB = Universal Serial Bus \uD83D\uDD0C"
  }, {
    'q': "What does \"AI\" stand for?",
    'options': ["A. Auto Intelligence", "B. Artificial Intelligence", "C. Advanced Intelligence", "D. Automated Interface"],
    'answer': 'B',
    'explanation': "AI = Artificial Intelligence \uD83E\uDD16"
  }, {
    'q': "What does \"HTML\" stand for?",
    'options': ["A. HyperText Markup Language", "B. HyperText Machine Language", "C. High Tech Markup Language", "D. HyperText Multi Language"],
    'answer': 'A',
    'explanation': "HTML = HyperText Markup Language \uD83D\uDCC4"
  }, {
    'q': "What does \"URL\" stand for?",
    'options': ["A. Uniform Resource Locator", "B. Universal Resource Link", "C. Unified Resource Locator", "D. Uniform Reference Link"],
    'answer': 'A',
    'explanation': "URL = Uniform Resource Locator \uD83D\uDD17"
  }, {
    'q': "What does \"WWW\" stand for?",
    'options': ["A. World Wide Web", "B. Wide World Web", "C. Web Wide World", "D. World Web Wide"],
    'answer': 'A',
    'explanation': "WWW = World Wide Web \uD83C\uDF10"
  }, {
    'q': "What year was the first iPhone released?",
    'options': ["A. 2005", "B. 2007", "C. 2009", "D. 2011"],
    'answer': 'B',
    'explanation': "The first iPhone launched in June 2007 \uD83D\uDCF1"
  }, {
    'q': "What year was Google founded?",
    'options': ["A. 1996", "B. 1998", "C. 2000", "D. 2002"],
    'answer': 'B',
    'explanation': "Google was founded in 1998 \uD83D\uDD0D"
  }, {
    'q': "What year was YouTube founded?",
    'options': ["A. 2003", "B. 2005", "C. 2007", "D. 2009"],
    'answer': 'B',
    'explanation': "YouTube launched in 2005 \u25B6\uFE0F"
  }, {
    'q': "What year was Twitter founded?",
    'options': ["A. 2004", "B. 2006", "C. 2008", "D. 2010"],
    'answer': 'B',
    'explanation': "Twitter launched in 2006 \uD83D\uDC26"
  }, {
    'q': "What year was Instagram founded?",
    'options': ["A. 2008", "B. 2010", "C. 2012", "D. 2014"],
    'answer': 'B',
    'explanation': "Instagram launched in 2010 \uD83D\uDCF8"
  }, {
    'q': "What does \"GIF\" stand for?",
    'options': ["A. Graphics Interchange Format", "B. Graphic Image File", "C. Graphic Interface Format", "D. General Image Format"],
    'answer': 'A',
    'explanation': "Graphics Interchange Format \uD83D\uDDBC\uFE0F"
  }, {
    'q': "What does \"VPN\" stand for?",
    'options': ["A. Virtual Private Network", "B. Verified Private Network", "C. Virtual Protected Network", "D. Verified Public Network"],
    'answer': 'A',
    'explanation': "VPN = Virtual Private Network \uD83D\uDD12"
  }, {
    'q': "How many colors are in a rainbow?",
    'options': ["A. 5", "B. 6", "C. 7", "D. 8"],
    'answer': 'C',
    'explanation': "ROYGBIV = 7 colors \uD83C\uDF08"
  }, {
    'q': "How many days are in a leap year?",
    'options': ["A. 364", "B. 365", "C. 366", "D. 367"],
    'answer': 'C',
    'explanation': "Leap years have 366 days \uD83D\uDCC5"
  }, {
    'q': "How many days are in February in a leap year?",
    'options': ["A. 28", "B. 29", "C. 30", "D. 31"],
    'answer': 'B',
    'explanation': "February has 29 days in leap years \uD83D\uDCC5"
  }, {
    'q': "How many weeks are in a year?",
    'options': ["A. 50", "B. 52", "C. 54", "D. 56"],
    'answer': 'B',
    'explanation': "There are 52 weeks in a year \uD83D\uDCC5"
  }, {
    'q': "How many hours are in a day?",
    'options': ["A. 20", "B. 22", "C. 24", "D. 26"],
    'answer': 'C',
    'explanation': "A day has 24 hours \u23F0"
  }, {
    'q': "How many minutes are in an hour?",
    'options': ["A. 30", "B. 45", "C. 60", "D. 90"],
    'answer': 'C',
    'explanation': "An hour has 60 minutes \u23F0"
  }, {
    'q': "How many seconds are in a minute?",
    'options': ["A. 30", "B. 45", "C. 60", "D. 90"],
    'answer': 'C',
    'explanation': "A minute has 60 seconds \u23F0"
  }, {
    'q': "What is the tallest building in the world?",
    'options': ["A. Burj Khalifa", "B. Shanghai Tower", "C. Taipei 101", "D. Empire State"],
    'answer': 'A',
    'explanation': "Burj Khalifa in Dubai is 828 m tall \uD83C\uDFD9\uFE0F"
  }, {
    'q': "What is the largest country by population?",
    'options': ["A. China", "B. India", "C. USA", "D. Indonesia"],
    'answer': 'B',
    'explanation': "India surpassed China in 2023 \uD83C\uDDEE\uD83C\uDDF3"
  }, {
    'q': "What is the most common blood type?",
    'options': ["A. O+", "B. A+", "C. B+", "D. AB+"],
    'answer': 'A',
    'explanation': "O+ is the most common (~38% of people) \uD83E\uDE78"
  }, {
    'q': "What is the most common eye color?",
    'options': ["A. Blue", "B. Brown", "C. Green", "D. Hazel"],
    'answer': 'B',
    'explanation': "Brown is the most common eye color worldwide \uD83D\uDC41\uFE0F"
  }, {
    'q': "How many countries are in the world (UN-recognized)?",
    'options': ["A. 175", "B. 183", "C. 193", "D. 203"],
    'answer': 'C',
    'explanation': "The UN recognizes 193 member states \uD83C\uDF0D"
  }, {
    'q': "How many continents are there?",
    'options': ["A. 5", "B. 6", "C. 7", "D. 8"],
    'answer': 'C',
    'explanation': "Seven: Africa, Antarctica, Asia, Europe, N. America, Oceania, S. America \uD83C\uDF0F"
  }, {
    'q': "What color is the center of a rainbow?",
    'options': ["A. Red", "B. Green", "C. Blue", "D. Yellow"],
    'answer': 'B',
    'explanation': "Green is the middle of ROYGBIV \uD83C\uDF08"
  }, {
    'q': "What is the most common letter in the English language?",
    'options': ["A. A", "B. E", "C. I", "D. O"],
    'answer': 'B',
    'explanation': "\"E\" is the most commonly used letter \uD83D\uDD24"
  }, {
    'q': "What is the most common first letter in English words?",
    'options': ["A. A", "B. S", "C. T", "D. C"],
    'answer': 'B',
    'explanation': "Words starting with \"S\" are most common \uD83D\uDD24"
  }, {
    'q': "How many sides does a cube have?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 8"],
    'answer': 'C',
    'explanation': "A cube has 6 faces \uD83C\uDFB2"
  }, {
    'q': "How many faces does a die have?",
    'options': ["A. 4", "B. 5", "C. 6", "D. 8"],
    'answer': 'C',
    'explanation': "A standard die has 6 faces \uD83C\uDFB2"
  }, {
    'q': "Which direction does the sun rise?",
    'options': ["A. North", "B. South", "C. East", "D. West"],
    'answer': 'C',
    'explanation': "The sun rises in the East \u2600\uFE0F"
  }, {
    'q': "Which direction does the sun set?",
    'options': ["A. North", "B. South", "C. East", "D. West"],
    'answer': 'D',
    'explanation': "The sun sets in the West \uD83C\uDF07"
  }],
  activeQuizzes = new Map();
module["exports"] = async _0x46baf5 => {
  const _0x4c5610 = {
      'fgbTx': function (_0x311c63, _0x148d52) {
        return _0x311c63(_0x148d52);
      },
      'oZIKs': "\u274C No active quiz! Start one with *.quiz*",
      'DzRNk': function (_0x4500da, _0x343323) {
        return _0x4500da === _0x343323;
      },
      'MohOQ': function (_0x24c889, _0x3d41f4) {
        return _0x24c889(_0x3d41f4);
      },
      'UhHWU': function (_0x5d0757, _0x1dd1e2) {
        return _0x5d0757 + _0x1dd1e2;
      },
      'PPKhm': function (_0x56ddcf, _0x29d7cc) {
        return _0x56ddcf + _0x29d7cc;
      },
      'CNLqq': "\u2705 *Correct!* \uD83C\uDF89\n\uD83D\uDCA1 _",
      'maRvA': function (_0x5e1391, _0x5f5796) {
        return _0x5e1391(_0x5f5796);
      },
      'hVVCk': function (_0x43e94e, _0x44583c) {
        return _0x43e94e + _0x44583c;
      },
      'sukQM': function (_0x1a91af, _0x1725f1) {
        return _0x1a91af + _0x1725f1;
      },
      'iEbGI': "\u274C *Wrong!* The correct answer was *",
      'ZBlAZ': "*\n\uD83D\uDCA1 _",
      'mSCtZ': function (_0x8b538f, _0x9b4a5d) {
        return _0x8b538f + _0x9b4a5d;
      },
      'xpogk': function (_0x196bfd, _0x43f0d2) {
        return _0x196bfd + _0x43f0d2;
      },
      'azzKi': function (_0xa81048, _0x21254b) {
        return _0xa81048 + _0x21254b;
      },
      'MRQBR': function (_0x3e18d4, _0x5e7294) {
        return _0x3e18d4 + _0x5e7294;
      },
      'yhmiI': function (_0x4117da, _0x3c2729) {
        return _0x4117da + _0x3c2729;
      },
      'VNqzh': "\uD83E\uDDE0 *QUIZ TIME!*\n\n",
      'wFbpV': "\uD83D\uDCAC Reply with *.quiz A/B/C/D* to answer!"
    },
    {
      reply: _0x52f789,
      jid: _0x1fcdbc,
      args: _0x1a39e5
    } = _0x46baf5,
    _0x45d13e = _0x1a39e5[0]?.["toUpperCase"]();
  if (_0x45d13e && ['A', 'B', 'C', 'D']["includes"](_0x45d13e)) {
    const _0x3bc19d = activeQuizzes["get"](_0x1fcdbc);
    if (!_0x3bc19d) return _0x4c5610["fgbTx"](_0x52f789, _0x4c5610["oZIKs"]);
    const _0x58e0bd = _0x4c5610["DzRNk"](_0x45d13e, _0x3bc19d["answer"]);
    return activeQuizzes["delete"](_0x1fcdbc), _0x58e0bd ? _0x4c5610["MohOQ"](_0x52f789, _0x4c5610["UhHWU"](_0x4c5610["PPKhm"](_0x4c5610["CNLqq"], _0x3bc19d["explanation"]), '_')) : _0x4c5610["maRvA"](_0x52f789, _0x4c5610["hVVCk"](_0x4c5610["sukQM"](_0x4c5610["sukQM"](_0x4c5610["sukQM"](_0x4c5610["iEbGI"], _0x3bc19d["answer"]), _0x4c5610["ZBlAZ"]), _0x3bc19d["explanation"]), '_'));
  }
  const _0x510a22 = _0x4c5610["MohOQ"](randItem, quizzes);
  activeQuizzes["set"](_0x1fcdbc, _0x510a22), await _0x4c5610["fgbTx"](_0x52f789, _0x4c5610["mSCtZ"](_0x4c5610["xpogk"](_0x4c5610["azzKi"](_0x4c5610["MRQBR"](_0x4c5610["yhmiI"](_0x4c5610["azzKi"](_0x4c5610["VNqzh"], '❓\x20'), _0x510a22['q']), '\x0a\x0a'), _0x510a22["options"]["join"]('\x0a')), '\x0a\x0a'), _0x4c5610["wFbpV"]));
};
