import React, { useState } from 'react';
import { ArrowLeft, RefreshCw, MessageSquare, Zap, Globe, AlertTriangle, Settings, Save, HelpCircle, Archive, Smile, Image as ImageIcon, Users, MessageCircle, Star, Film, Rocket, Coffee, Camera, Brain, UserPlus, HelpCircle as QuestionIcon, Trophy, Heart, Flame, Shuffle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import HelpModal from '../components/HelpModal';

export type DeckMode = 'ick' | 'pitch' | 'nhie' | 'translator' | 'capsule' | 'silly' | 'gif' | 'debate' | 'common' | 'aliens' | 'zombie' | 'bucket' | 'awards' | 'mashup' | 'praise' | 'riddle' | 'opinion' | 'roulette' | 'rather' | 'interview' | 'celeb' | 'mystery';

const DATA_SETS: Record<string, string[]> = {
    ick: [
        "Uses 'Reply All' to say 'Thanks!'", "Microwaves fish in the breakroom.", "Says 'Circle back' more than 3 times a meeting.", "Types loud enough to be heard in the next room.", "Leaves 1 second of time on the microwave.",
        "Has an inspirational quote as their email signature.", "Calls everyone 'Rockstars'.", "Schedules 4:30 PM meetings on Fridays.", "Chews gum loudly on Zoom calls.", "Doesn't mute when eating chips.",
        "Says 'Happy Friday' on a Tuesday.", "Uses comic sans in a presentation.", "Asks a question that was just answered.", "Sends an email then IMs 'Did you get my email?'", "Takes calls on speakerphone in an open office.",
        "Steals pens from your desk.", "Leaves empty coffee pot.", "Hums while working.", "Taps pen incessantly.", "Overuses GIFs in serious chats.",
        "Types in all caps.", "Sends voice notes instead of text.", "Forgets to unmute before talking.", "Turns camera off during introductions.", "Leaves meeting without saying bye.",
        "Eats smelly food at desk.", "Borrows charger and loses it.", "Talks over people constantly.", "Never refills the printer paper.", "Leaves dishes in the sink.",
        "Says 'Let's take this offline' but never does.", "Sends emails at 2 AM.", "Uses 'Urgent' for non-urgent things.", "Walks slow in the hallway.", "Monopolizes the conversation.",
        "Complains about the temperature constantly.", "Clicks pen repeatedly.", "Says 'Synergy' unironically.", "Uses too many acronyms.", "Forgets your name."
    ],
    pitch: [
        "Product: Smart Toaster. Constraint: It insults you.", "Product: Invisibility Cloak. Constraint: Only works on Tuesdays.", "Product: Self-driving Shoe. Constraint: Max speed 1mph.", "Product: Infinite Battery. Constraint: Weighs 50lbs.", "Product: Teleportation Device. Constraint: Clothes don't teleport.",
        "Product: Universal Translator. Constraint: Translates everything to Sarcasm.", "Product: Flying Car. Constraint: Runs on screaming.", "Product: Time Machine. Constraint: Only goes back 5 minutes.", "Product: Robot Butler. Constraint: It's extremely lazy.", "Product: Mind Reading Hat. Constraint: It shouts your thoughts.",
        "Product: Perpetual Pizza. Constraint: Tastes like broccoli.", "Product: Instant Coffee. Constraint: Makes you sleepy.", "Product: Self-cleaning House. Constraint: It complains while cleaning.", "Product: Virtual Pet. Constraint: It never dies but is always annoying.", "Product: Hoverboard. Constraint: Only hovers 1mm off ground.",
        "Product: Smart Mirror. Constraint: It judges your outfit.", "Product: Telepathic Phone. Constraint: Sends random texts.", "Product: Automated Chef. Constraint: Only cooks oatmeal.", "Product: Weather Control. Constraint: Always rains on weekends.", "Product: Pocket Dimension. Constraint: You lose everything you put in.",
        "Product: Dream Recorder. Constraint: Adds commercials.", "Product: Truth Serum. Constraint: Makes you rhyme.", "Product: Anti-Gravity Boots. Constraint: Can't turn them off.", "Product: Clone Machine. Constraint: Clones are evil.", "Product: Universal Remote. Constraint: Controls neighbor's TV only.",
        "Product: X-Ray Goggles. Constraint: Only sees bones.", "Product: Instant Muscle. Constraint: Lasts 10 minutes.", "Product: Water to Wine. Constraint: Tastes like vinegar.", "Product: Animal Talker. Constraint: Animals are rude.", "Product: Luck Potion. Constraint: Works for everyone else but you.",
        "Product: Silence Button. Constraint: Mutes you too.", "Product: Mood Ring. Constraint: Shocks you if angry.", "Product: Jetpack. Constraint: Fueled by compost.", "Product: Laser Watch. Constraint: Burns your wrist.", "Product: Smart Bed. Constraint: Ejects you at 6 AM.",
        "Product: Auto-Typer. Constraint: Typos every 5th word.", "Product: Night Vision. Constraint: Everything is neon pink.", "Product: Memory Eraser. Constraint: You forget who you are.", "Product: Shrink Ray. Constraint: Can't un-shrink.", "Product: Love Potion. Constraint: Makes them love your car."
    ],
    nhie: [
        "Never have I ever taken a call from the bathroom.", "Never have I ever worn PJ bottoms to a video meeting.", "Never have I ever muted myself to sigh loudly.", "Never have I ever eaten someone else's lunch.", "Never have I ever 'forgotten' an attachment on purpose.",
        "Never have I ever worked from bed.", "Never have I ever online shopped during a town hall.", "Never have I ever pretended to freeze on a video call.", "Never have I ever slept during a meeting.", "Never have I ever blamed wifi for being late.",
        "Never have I ever used a fake background to hide a mess.", "Never have I ever worked in my underwear.", "Never have I ever replied 'lol' without laughing.", "Never have I ever searched for a new job at work.", "Never have I ever taken a nap during lunch.",
        "Never have I ever ignored a call from my boss.", "Never have I ever pretended to be busy.", "Never have I ever stolen office supplies.", "Never have I ever spilled coffee on my laptop.", "Never have I ever sent a message to the wrong group.",
        "Never have I ever muted someone else on a call.", "Never have I ever turned off camera to eat.", "Never have I ever stalked a coworker on social media.", "Never have I ever lied about why I was late.", "Never have I ever used the printer for personal stuff.",
        "Never have I ever left work early without telling anyone.", "Never have I ever pretended to understand a graph.", "Never have I ever nodded off in a meeting.", "Never have I ever forgotten a coworker's name.", "Never have I ever made up an excuse to leave a meeting.",
        "Never have I ever worn the same outfit two days in a row.", "Never have I ever drank alcohol during work hours.", "Never have I ever cried in the office bathroom.", "Never have I ever gossiped about a boss.", "Never have I ever used AI to write an email.",
        "Never have I ever accidentally shared the wrong screen.", "Never have I ever walked into the wrong meeting.", "Never have I ever tried to guess a password.", "Never have I ever cleaned my house during work.", "Never have I ever binged a show while working."
    ],
    translator: [
        "Garbled: 'The early avian captures the earthworm.'\nOriginal: 'The early bird catches the worm.'", 
        "Garbled: 'To act or not to act, that is the inquiry.'\nOriginal: 'To be or not to be, that is the question.'", 
        "Garbled: 'A penny preserved is a penny acquired.'\nOriginal: 'A penny saved is a penny earned.'", 
        "Garbled: 'Actions talk louder than vocals.'\nOriginal: 'Actions speak louder than words.'",
        "Garbled: 'Cry over spilled lactation.'\nOriginal: 'Cry over spilled milk.'",
        "Garbled: 'Precipitating felines and canines.'\nOriginal: 'Raining cats and dogs.'",
        "Garbled: 'Curiosity executed the feline.'\nOriginal: 'Curiosity killed the cat.'",
        "Garbled: 'Do not count your fowl before incubation.'\nOriginal: 'Don't count your chickens before they hatch.'",
        "Garbled: 'Strike while the metal is high temperature.'\nOriginal: 'Strike while the iron is hot.'",
        "Garbled: 'You cannot instruct an elderly canine new maneuvers.'\nOriginal: 'You can't teach an old dog new tricks.'",
        "Garbled: 'A monitored vessel never reaches boiling point.'\nOriginal: 'A watched pot never boils.'",
        "Garbled: 'Keep your friends close, but your adversaries closer.'\nOriginal: 'Keep your friends close, but your enemies closer.'",
        "Garbled: 'The grass is increasingly verdant on the opposite side.'\nOriginal: 'The grass is always greener on the other side.'",
        "Garbled: 'Better late than never occurring.'\nOriginal: 'Better late than never.'",
        "Garbled: 'Absence forces the cardiac organ to grow fonder.'\nOriginal: 'Absence makes the heart grow fonder.'",
        "Garbled: 'Do not judge a manuscript by its exterior.'\nOriginal: 'Don't judge a book by its cover.'",
        "Garbled: 'Two craniums are superior to a single one.'\nOriginal: 'Two heads are better than one.'",
        "Garbled: 'Rome was not constructed in a single solar rotation.'\nOriginal: 'Rome wasn't built in a day.'",
        "Garbled: 'Birds of a plumage congregate together.'\nOriginal: 'Birds of a feather flock together.'",
        "Garbled: 'Do not deposit all your ova in one receptacle.'\nOriginal: 'Don't put all your eggs in one basket.'",
        "Garbled: 'Every nebulous formation has a silver lining.'\nOriginal: 'Every cloud has a silver lining.'",
        "Garbled: 'Haste creates waste material.'\nOriginal: 'Haste makes waste.'",
        "Garbled: 'Ignorance is euphoria.'\nOriginal: 'Ignorance is bliss.'",
        "Garbled: 'Necessity is the maternal figure of invention.'\nOriginal: 'Necessity is the mother of invention.'",
        "Garbled: 'Out of the skillet and into the combustion.'\nOriginal: 'Out of the frying pan and into the fire.'",
        "Garbled: 'Practice produces perfection.'\nOriginal: 'Practice makes perfect.'",
        "Garbled: 'The writing is on the partition.'\nOriginal: 'The writing is on the wall.'",
        "Garbled: 'Variety is the condiment of existence.'\nOriginal: 'Variety is the spice of life.'",
        "Garbled: 'When in the Italian capital, act as the locals do.'\nOriginal: 'When in Rome, do as the Romans do.'",
        "Garbled: 'You cannot consume your pastry and possess it too.'\nOriginal: 'You can't have your cake and eat it too.'",
        "Garbled: 'A picture is worth a thousand vocals.'\nOriginal: 'A picture is worth a thousand words.'",
        "Garbled: 'Beauty is in the ocular organ of the observer.'\nOriginal: 'Beauty is in the eye of the beholder.'",
        "Garbled: 'Beggar individuals cannot be selectors.'\nOriginal: 'Beggars can't be choosers.'",
        "Garbled: 'Cleanliness is adjacent to godliness.'\nOriginal: 'Cleanliness is next to godliness.'",
        "Garbled: 'Do not bite the appendage that nourishes you.'\nOriginal: 'Don't bite the hand that feeds you.'",
        "Garbled: 'Fortune favors the courageous.'\nOriginal: 'Fortune favors the bold.'",
        "Garbled: 'Good things arrive to those who pause.'\nOriginal: 'Good things come to those who wait.'",
        "Garbled: 'Honesty is the superior strategy.'\nOriginal: 'Honesty is the best policy.'",
        "Garbled: 'If the footwear fits, utilize it.'\nOriginal: 'If the shoe fits, wear it.'",
        "Garbled: 'Let dormant canines lie.'\nOriginal: 'Let sleeping dogs lie.'"
    ],
    capsule: [
        "If we buried a box today to be opened in 2030, what one office item would you put in it?",
        "What is the most '2024' thing about your life right now?",
        "Write a note to yourself 5 years from now.",
        "What song captures the vibe of this team right now?",
        "Predict one thing that will be obsolete in 10 years.",
        "What is a current fashion trend you think we will regret?",
        "What technology will define the next decade?",
        "Who is the most famous person in the world right now?",
        "What is the most popular slang word currently used?",
        "What is the price of a gallon of milk today?",
        "What TV show is everyone watching right now?",
        "What is your biggest goal for the next 5 years?",
        "Predict the next major invention.",
        "What is a habit you want to break by 2030?",
        "What will be the most popular job in 10 years?",
        "Write a prediction for the company in 5 years.",
        "What is your favorite meme right now?",
        "What is the best movie you've seen this year?",
        "What is a political event happening right now?",
        "What is the weather like today?",
        "Who is your best friend right now?",
        "What is your favorite app?",
        "What is a skill you want to master?",
        "What is your current job title?",
        "What is the biggest challenge facing the world?",
        "What is your favorite food right now?",
        "Where do you live?",
        "What kind of car do you drive?",
        "What is your favorite hobby?",
        "Who is your mentor?",
        "What is a book you recently read?",
        "What is a fear you want to overcome?",
        "What is a place you want to travel to?",
        "What is your favorite restaurant?",
        "Who is the President/Prime Minister?",
        "What is a gadget you can't live without?",
        "What is a phrase you say too much?",
        "What is your favorite video game?",
        "What is a cause you care about?",
        "What is your hope for the future?"
    ],
    silly: [
        "STATUES: Everyone type 'Working'. When I yell 'Statue', freeze! Last one moving loses.",
        "FACE DANCE: Dance to the music using ONLY your eyebrows and mouth. No head movement allowed.",
        "TOUCH BLUE: Find something BLUE in your house and touch it to the camera lens. Go!",
        "HAT DAY: You have 30 seconds to put the weirdest thing possible on your head. Best hat wins.",
        "SLOW MOTION RACE: Move your hand from the bottom of the screen to the top as SLOWLY as possible.",
        "SPOON BALANCE: Balance a spoon on your nose for 10 seconds.",
        "AIR GUITAR: Give us your best 10-second air guitar solo.",
        "ROBOT MOVES: Move like a robot until told to stop.",
        "INVISIBLE BOX: Pretend to be trapped in an invisible box.",
        "MIRROR IMAGE: Copy the movements of the person to your 'right' (screen-wise).",
        "SILENT SCREAM: Scream as loud as you can without making a sound.",
        "DANCE PARTY: Everyone dance like nobody is watching for 30 seconds.",
        "THUMBS WAR: Challenge the camera to a thumb war.",
        "BLINK OFF: Stare at the camera. First one to blink loses.",
        "FISH FACE: Make your best fish face.",
        "PENCIL MOUSTACHE: Hold a pencil/pen like a moustache.",
        "BOOK HEAD: Balance a book on your head while nodding yes.",
        "VOGUE: Strike a high-fashion pose.",
        "JAZZ HANDS: Show us your best jazz hands.",
        "ZOMBIE WALK: Act like a zombie at your desk.",
        "INVISIBLE SANDWICH: Eat a giant invisible sandwich.",
        "TYPING FRENZY: Type on your keyboard like a hacker in a movie.",
        "SLEEPY HEAD: Pretend to fall asleep and wake up startled.",
        "CONDUCTOR: Conduct an invisible orchestra.",
        "WEIGHTLIFTER: Pretend to lift a heavy invisible weight.",
        "CAT STRETCH: Stretch like a cat.",
        "DRINK WATER: Take a sip of water in slow motion.",
        "PAPER PLANE: Mime throwing a paper plane.",
        "BINOCULARS: Make binoculars with your hands.",
        "PHONE CALL: Mime answering a banana phone.",
        "SHOE PHONE: Use your shoe as a phone.",
        "GLASSES: Make glasses with your fingers.",
        "SALUTE: Give a respectful salute.",
        "PEACE SIGN: Show peace signs.",
        "HEART HANDS: Make a heart with your hands.",
        "THUMBS UP: Give a double thumbs up.",
        "WAVE: Wave hello with both hands.",
        "CLAP: Clap silently.",
        "SNAP: Snap your fingers to a beat.",
        "WHISTLE: Whistle a tune (if you can)."
    ],
    gif: [
        "Monday Morning Mood", "When the WiFi dies", "Friday at 4:59 PM", "When you get called on but weren't listening", "My face when I see 'Reply All'",
        "The feeling of a clean inbox", "Me trying to explain what I do for a living", "When the coffee kicks in", "Walking into a surprise party", "My brain during a long meeting",
        "When the code finally works", "Me before my first coffee", "When someone says 'we need to talk'", "Payday feeling", "When the boss tells a bad joke",
        "Trying to stay awake", "When you find a bug in production", "Leaving work for vacation", "When the food delivery arrives", "My face during a fire drill",
        "When you realize you forgot to mute", "Trying to act natural", "When you mute the call to sneeze", "Celebrating a small win", "When technology fails",
        "Me pretending to work", "When you hear gossip", "Running late to a meeting", "When the presentation is over", "Me at a networking event",
        "When you see a dog", "Trying to understand Gen Z slang", "When the internet is slow", "Me on a Friday night", "Me on a Sunday night",
        "When you get a compliment", "When you make a mistake", "Trying to parallel park", "When you finish a big project", "My spirit animal"
    ],
    debate: [
        "Pineapple on Pizza: Yes or No?", "Is a Hot Dog a Sandwich?", "Toilet Paper: Over or Under?", "Coffee vs Tea", "Summer vs Winter",
        "Cats vs Dogs", "Should we work 4 days a week?", "Is Cereal a Soup?", "Texting vs Calling", "Best way to eat an Oreo",
        "Android vs iOS", "Mac vs PC", "Tabs vs Spaces", "Gif vs Jif", "Batman vs Superman",
        "Star Wars vs Star Trek", "Pancakes vs Waffles", "Morning vs Night", "Beach vs Mountains", "Books vs Movies",
        "Truth vs Dare", "Ketchup on Eggs: Yes or No?", "Is water wet?", "Does a straw have one hole or two?", "Is a tomato a fruit or veg (culinary)?",
        "Cake vs Pie", "Video Games vs Board Games", "City vs Countryside", "Working from Home vs Office", "Sweet vs Savory",
        "Toilet seat up or down?", "Sock-Sock-Shoe-Shoe or Sock-Shoe-Sock-Shoe?", "Crunchy vs Smooth Peanut Butter", "Coke vs Pepsi", "Marvel vs DC",
        "Early Bird vs Night Owl", "Shower in Morning vs Night", "Phone Call vs Text", "Driver vs Passenger", "Spicy vs Mild"
    ],
    common: [
        "Find 3 people who have the same favorite color.", "Find someone born in the same month as you.", "Who else prefers savory over sweet?", 
        "Find the person who lives closest to you.", "Who else has never seen Star Wars?", "Find your 'Coffee Twin' (Same order).",
        "Who else owns a cat?", "Who else speaks more than one language?", "Find someone who plays a musical instrument.", "Who else likes spicy food?",
        "Who else is left-handed?", "Find someone with the same shoe size.", "Who else has been to Europe?", "Who else likes hiking?", "Find someone who loves sushi.",
        "Who else hates cilantro?", "Who else wears glasses?", "Find someone who has a sibling.", "Who else likes horror movies?", "Who else is an only child?",
        "Who else drinks tea over coffee?", "Find someone who likes to cook.", "Who else plays video games?", "Who else likes to paint/draw?", "Find someone who likes to run.",
        "Who else has a tattoo?", "Who else has broken a bone?", "Find someone who likes winter.", "Who else has a phobia of spiders?", "Who else loves chocolate?",
        "Who else can whistle?", "Find someone who likes gardening.", "Who else drives a blue car?", "Who else likes karaoke?", "Find someone who likes camping.",
        "Who else has a nickname?", "Who else likes waking up early?", "Find someone who likes sci-fi.", "Who else has met a celebrity?", "Who else likes puzzles?"
    ],
    aliens: [
        "Explain 'Spoons' to an Alien.", "Explain 'The Weekend' to an Alien.", "Explain 'Handshakes' to an Alien.", "Explain 'Money' to an Alien.", "Explain 'Dancing' to an Alien.",
        "Explain 'Birthdays' to an Alien.", "Explain 'Pets' to an Alien.", "Explain 'Laughter' to an Alien.", "Explain 'Traffic' to an Alien.", "Explain 'Sports' to an Alien.",
        "Explain 'Sleep' to an Alien.", "Explain 'Crying' to an Alien.", "Explain 'Clapping' to an Alien.", "Explain 'Ice Cream' to an Alien.", "Explain 'Selfies' to an Alien.",
        "Explain 'High Heels' to an Alien.", "Explain 'Kissing' to an Alien.", "Explain 'Umbrellas' to an Alien.", "Explain 'Zoos' to an Alien.", "Explain 'Movies' to an Alien.",
        "Explain 'Jobs' to an Alien.", "Explain 'Fashion' to an Alien.", "Explain 'Snow' to an Alien.", "Explain 'Beaches' to an Alien.", "Explain 'Music' to an Alien.",
        "Explain 'Hugs' to an Alien.", "Explain 'Cooking' to an Alien.", "Explain 'Perfume' to an Alien.", "Explain 'Elevators' to an Alien.", "Explain 'Halloween' to an Alien.",
        "Explain 'Christmas' to an Alien.", "Explain 'Jokes' to an Alien.", "Explain 'Swimming' to an Alien.", "Explain 'Libraries' to an Alien.", "Explain 'Airplanes' to an Alien.",
        "Explain 'Camping' to an Alien.", "Explain 'Fishing' to an Alien.", "Explain 'Picnics' to an Alien.", "Explain 'Fireworks' to an Alien.", "Explain 'Rollercoasters' to an Alien."
    ],
    zombie: [
        "Apocalypse Role: The Leader. Who takes this?", "Apocalypse Role: The Bait. Who takes this?", "Apocalypse Role: The Forager. Who takes this?", "Apocalypse Role: The Mechanic. Who takes this?", "Apocalypse Role: The Cook. Who takes this?",
        "Apocalypse Role: The Medic. Who takes this?", "Apocalypse Role: The Driver. Who takes this?", "Apocalypse Role: The Negotiator. Who takes this?", "Apocalypse Role: The Weapons Expert. Who takes this?", "Apocalypse Role: The Map Reader. Who takes this?",
        "Apocalypse Role: The Moral Compass. Who takes this?", "Apocalypse Role: The Historian. Who takes this?", "Apocalypse Role: The Entertainer. Who takes this?", "Apocalypse Role: The Scout. Who takes this?", "Apocalypse Role: The Builder. Who takes this?",
        "Apocalypse Role: The Farmer. Who takes this?", "Apocalypse Role: The Scientist. Who takes this?", "Apocalypse Role: The Guard. Who takes this?", "Apocalypse Role: The Spy. Who takes this?", "Apocalypse Role: The Merchant. Who takes this?",
        "Who would die first in a horror movie?", "Who would befriend the zombies?", "Who would hide in a bunker?", "Who would try to find a cure?", "Who would drive the getaway car?",
        "Who would forget the ammo?", "Who would scream the loudest?", "Who would trip over nothing?", "Who would save everyone else?", "Who would turn evil?",
        "Who would become the zombie king/queen?", "Who would loot the mall?", "Who would adopt a zombie pet?", "Who would write a book about it?", "Who would just sleep through it?",
        "Who would make a meme about the apocalypse?", "Who would try to reason with the zombies?", "Who would cook a gourmet meal from canned food?", "Who would build a treehouse fortress?", "Who would fix the wifi first?"
    ],
    bucket: [
        "See the Northern Lights.", "Skydiving.", "Write a Book.", "Run a Marathon.", "Learn to Fly a Plane.", "Visit every continent.", "Learn a second language.", "Meet a personal hero.",
        "Go Scuba Diving.", "Climb Mount Everest.", "See the Pyramids.", "Learn to Surf.", "Go on a Safari.", "Drive a Race Car.", "Learn to Play an Instrument.",
        "Start a Business.", "Buy a House.", "Get a PhD.", "Visit Space.", "Swim with Dolphins.", "Learn to Cook like a Chef.", "Go Bungee Jumping.", "Attend the Olympics.",
        "See a Volcano.", "Ride a Hot Air Balloon.", "Sleep under the Stars.", "Learn to Dance.", "Go Ziplining.", "Visit the Grand Canyon.", "See a Whale.",
        "Learn Archery.", "Go White Water Rafting.", "Visit Antarctica.", "Learn to Paint.", "Write a Song.", "Act in a Movie.", "Learn Magic.", "Solve a Rubik's Cube.",
        "Go Spelunking.", "Ride a Camel."
    ],
    awards: [
        "Most likely to survive on a desert island.", "Most likely to become a meme.", "Most likely to win the lottery and lose the ticket.", "Most likely to accidentally reply all.", "Most likely to be famous.",
        "Best Dressed.", "Most Caffeinated.", "Office DJ.", "Tech Guru.", "Early Bird.", "Night Owl.", "Most Organized.", "Funniest.", "Kindest.",
        "Most likely to bring snacks.", "Most likely to become a CEO.", "Most likely to join a circus.", "Most likely to travel the world.", "Most likely to write a bestseller.", "Most likely to solve a mystery.",
        "Best Zoom Background.", "Most likely to mute themselves.", "Chatbox Champion.", "Emoji Master.", "Gif Wizard.", "Most likely to have 50 tabs open.", "Most likely to have a messy desk.",
        "Plant Parent.", "Pet Obsessed.", "Holiday Enthusiast.", "Snack Hoarder.", "Meeting Facilitator.", "Idea Generator.", "Problem Solver.", "Peacemaker.",
        "Cheerleader.", "Walking Encyclopedia.", "Trendsetter.", "Foodie.", "Gamer."
    ],
    mashup: [
        "Titanic + Star Wars", "Jaws + Frozen", "The Office + Game of Thrones", "Harry Potter + Breaking Bad", "The Matrix + Toy Story",
        "Jurassic Park + Friends", "The Avengers + Mean Girls", "Shrek + The Godfather", "Inception + SpongeBob", "Finding Nemo + Die Hard",
        "The Lion King + Pulp Fiction", "Stranger Things + Sesame Street", "Spider-Man + The Notebook", "Batman + High School Musical", "Lord of the Rings + The Hangover",
        "Forrest Gump + Alien", "Ghostbusters + Pride and Prejudice", "Back to the Future + Grey's Anatomy", "E.T. + Silence of the Lambs", "Indiana Jones + Teletubbies",
        "Rocky + Cinderella", "Hunger Games + The Bachelor", "Pirates of the Caribbean + The X-Files", "Men in Black + Downton Abbey", "Avatar + Seinfeld",
        "Home Alone + Saw", "Gladiator + Modern Family", "The Wizard of Oz + Fight Club", "Frozen + The Shining", "Toy Story + The Terminator",
        "Up + Fast and Furious", "Monsters Inc + The Exorcist", "Cars + Mad Max", "Ratatouille + Hannibal", "Wall-E + Robocop",
        "Zootopia + The Wire", "Inside Out + A Clockwork Orange", "Coco + The Sixth Sense", "Moana + Waterworld", "Big Hero 6 + Iron Man"
    ],
    praise: [
        "Who is always smiling? Give them a shoutout.", "Who helped you recently? Thank them.", "Who has the best Zoom background?", "Who is the unsung hero of the team?", "Who brings the best energy?",
        "Who is a great listener?", "Who always has good ideas?", "Who is the most organized?", "Who is the funniest?", "Who is the most reliable?",
        "Who is a great teacher?", "Who is the most creative?", "Who is the most patient?", "Who is the most supportive?", "Who is the most positive?",
        "Who is the hardest worker?", "Who is the best problem solver?", "Who is the best communicator?", "Who is the most inspiring?", "Who is the most thoughtful?",
        "Who is the most detail-oriented?", "Who is the most flexible?", "Who is the most enthusiastic?", "Who is the most calm under pressure?", "Who is the most generous?",
        "Who is the most adventurous?", "Who is the most fashionable?", "Who is the most tech-savvy?", "Who is the most artistic?", "Who is the most musical?",
        "Who is the best cook?", "Who is the best storyteller?", "Who is the best planner?", "Who is the best researcher?", "Who is the best writer?",
        "Who is the best speaker?", "Who is the best teammate?", "Who is the best leader?", "Who is the best mentor?", "Who is the best friend?"
    ],
    riddle: [
        "I have keys but no locks. (Piano)", "I have a face and hands but no body. (Clock)", "What gets wetter the more it dries? (Towel)", "What has to be broken before you can use it? (Egg)", "I'm tall when I'm young, and short when I'm old. (Candle)",
        "What comes once in a minute, twice in a moment, but never in a thousand years? (The letter M)", "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. (Echo)", "You see me once in June, twice in November and not at all in May. (The letter E)", "The more of this there is, the less you see. (Darkness)", "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. (Map)",
        "What disappears as soon as you say its name? (Silence)", "I belong to you, but others use me more than you do. (Your Name)", "What has a head and a tail but no body? (Coin)", "What has 13 hearts, but no other organs? (Deck of Cards)", "What can you catch, but not throw? (A Cold)",
        "What has many keys but can't open a single lock? (Piano)", "What has words, but never speaks? (Book)", "What has a thumb and four fingers, but is not a hand? (Glove)", "What goes up but never comes down? (Age)", "What builds up castles, tears down mountains, makes some blind, helps others see? (Sand)",
        "I am always hungry, I must always be fed. The finger I lick will soon turn red. (Fire)", "What gets bigger the more you take away? (Hole)", "What has one eye, but can't see? (Needle)", "What can travel all around the world without leaving its corner? (Stamp)", "What kind of room has no doors or windows? (Mushroom)",
        "What has a neck but no head? (Bottle)", "What is full of holes but still holds water? (Sponge)", "What begins with T, ends with T, and has T in it? (Teapot)", "What goes up and down but doesn't move? (Stairs)", "Where does today come before yesterday? (Dictionary)",
        "What invention lets you look right through a wall? (Window)", "If you've got me, you want to share me; if you share me, you haven't kept me. (Secret)", "What can you break, even if you never pick it up or touch it? (Promise)", "What goes through cities and fields, but never moves? (Road)", "I shave every day, but my beard stays the same. What am I? (Barber)",
        "What has legs, but doesn't walk? (Table)", "What has a bed but never sleeps? (River)", "What runs but never walks? (Water)", "What has a bark but no bite? (Tree)", "What is cut on a table, but is never eaten? (Deck of cards)"
    ],
    opinion: [
        "The book is always better than the movie.", "Pizza is better cold.", "Coffee is overrated.", "Winter is the best season.", "Crocs are stylish.",
        "Pineapple belongs on pizza.", "Hot dogs are sandwiches.", "Cereal is soup.", "Toilet paper should hang over.", "Cats are better than dogs.",
        "Android is better than iPhone.", "Mac is better than PC.", "Star Wars is better than Star Trek.", "Batman is better than Superman.", "Marvel is better than DC.",
        "Pancakes are better than waffles.", "Tea is better than coffee.", "Morning is better than night.", "Summer is better than winter.", "City is better than country.",
        "Books are better than movies.", "Video games are sports.", "Golf is boring.", "Soccer is the best sport.", "Baseball is too slow.",
        "Reality TV is trash.", "Social media is harmful.", "AI is dangerous.", "Space travel is a waste of money.", "Aliens exist.",
        "Ghosts are real.", "Time travel is possible.", "The earth is round.", "Birds are dinosaurs.", "Fish are friends, not food.",
        "Vegetarianism is healthier.", "Electric cars are the future.", "Nuclear energy is safe.", "Plastic is evil.", "Recycling is important."
    ],
    roulette: [
        "Show us the 3rd photo in your camera roll.", "Show us the last meme you saved.", "Show us a photo of your pet.", "Show us the oldest photo on your phone.", "Show us a photo of your lunch.",
        "Show us a selfie.", "Show us a photo of nature.", "Show us a funny screenshot.", "Show us a photo of your workspace.", "Show us a photo of a trip you took.",
        "Show us a photo of your family.", "Show us a photo of your friends.", "Show us a photo of your hobby.", "Show us a photo of something blue.", "Show us a photo of something red.",
        "Show us a photo of your car.", "Show us a photo of your house.", "Show us a photo of a book.", "Show us a photo of a movie screen.", "Show us a photo of a concert.",
        "Show us a photo of a landmark.", "Show us a photo of a flower.", "Show us a photo of a bug.", "Show us a photo of snow.", "Show us a photo of the beach.",
        "Show us a photo of a mountain.", "Show us a photo of a river.", "Show us a photo of a sunset.", "Show us a photo of a sunrise.", "Show us a photo of the moon.",
        "Show us a photo of a cloud.", "Show us a photo of rain.", "Show us a photo of fire.", "Show us a photo of ice.", "Show us a photo of a tree.",
        "Show us a photo of a bird.", "Show us a photo of a cat.", "Show us a photo of a dog.", "Show us a photo of a fish.", "Show us a photo of food."
    ],
    rather: [
        "Fight 1 horse-sized duck or 100 duck-sized horses?", "Always have to say everything on your mind or never be able to speak again?", "Live in the ocean or space?", "Be invisible or be able to fly?", "Have hands for feet or feet for hands?",
        "Be super strong or super fast?", "Be able to read minds or see the future?", "Travel to the past or future?", "Have infinite money or infinite love?", "Be famous or invisible?",
        "Live without music or without TV?", "Eat only pizza or only tacos?", "Never have to sleep or never have to eat?", "Be a dragon or a unicorn?", "Live in a treehouse or a castle?",
        "Have a pause button or a rewind button for life?", "Control fire or water?", "Be a wizard or a superhero?", "Have a tail or horns?", "Be covered in fur or scales?",
        "Always be cold or always be hot?", "Have a pet dinosaur or a pet dragon?", "Speak all languages or play all instruments?", "Be the smartest or the funniest?", "Have x-ray vision or night vision?",
        "Live on an island or in a big city?", "Be a master chef or a master baker?", "Be a famous actor or a famous singer?", "Win the lottery or find true love?", "Be able to fly or teleport?",
        "Have a personal chef or a personal driver?", "Never have to work or never have to pay taxes?", "Be able to talk to animals or plants?", "Have a third eye or a third arm?", "Be 10 feet tall or 1 foot tall?",
        "Have hair made of spaghetti or sweat maple syrup?", "Have a rewind button or a skip button?", "Be a vampire or a werewolf?", "Live in a submarine or a spaceship?", "Have a magic carpet or a flying broom?"
    ],
    interview: [
        "If you were a fruit, what would you be?", "If you could have dinner with any historical figure, who?", "What is your superpower?", "Describe your work ethic in a song title.", "If you were a brand, what would be your slogan?",
        "What is your spirit animal?", "What is your favorite color?", "What is your dream job?", "What is your biggest fear?", "What is your greatest achievement?",
        "What motivates you?", "How do you handle stress?", "What is your favorite book?", "What is your favorite movie?", "What is your favorite hobby?",
        "Who is your role model?", "What is your leadership style?", "What is your weakness?", "What is your strength?", "Where do you see yourself in 5 years?",
        "What is your proudest moment?", "What is your biggest regret?", "What makes you happy?", "What makes you angry?", "What is your favorite quote?",
        "What is your hidden talent?", "What is your favorite food?", "What is your favorite travel destination?", "What is the best advice you've received?", "What is the worst advice you've received?",
        "What is your favorite memory?", "What is your favorite season?", "What is your favorite holiday?", "What is your favorite sport?", "What is your favorite animal?",
        "What is your favorite song?", "What is your favorite TV show?", "What is your favorite joke?", "What is your favorite game?", "What is your favorite word?"
    ],
    celeb: [
        "Who plays you in the movie of your life?", "Which celebrity would be your best friend?", "Which celebrity would you want as a boss?", "Who is your celebrity lookalike?", "Which celebrity voice should narrate your life?",
        "Which celebrity would you want to be stuck on an island with?", "Which celebrity has the best style?", "Which celebrity is the funniest?", "Which celebrity is the most talented?", "Which celebrity is the most inspiring?",
        "Which celebrity would you want to trade lives with?", "Which celebrity would you want to perform at your birthday?", "Which celebrity would you want to cook for you?", "Which celebrity would you want to teach you a skill?", "Which celebrity would you want to go on a road trip with?",
        "Which celebrity would you want to start a business with?", "Which celebrity would you want to solve a mystery with?", "Which celebrity would you want to be your neighbor?", "Which celebrity would you want to adopt you?", "Which celebrity would you want to write your biography?",
        "Which celebrity would you want to paint your portrait?", "Which celebrity would you want to design your house?", "Which celebrity would you want to be your personal trainer?", "Which celebrity would you want to be your therapist?", "Which celebrity would you want to represent you in court?",
        "Which celebrity would you want to be your dance partner?", "Which celebrity would you want to do a duet with?", "Which celebrity would you want to co-star in a movie with?", "Which celebrity would you want to be your sibling?", "Which celebrity would you want to be your parent?",
        "Which celebrity would you want to be your child?", "Which celebrity would you want to be your teacher?", "Which celebrity would you want to be your doctor?", "Which celebrity would you want to be your lawyer?", "Which celebrity would you want to be your chef?",
        "Which celebrity would you want to be your driver?", "Which celebrity would you want to be your pilot?", "Which celebrity would you want to be your captain?", "Which celebrity would you want to be your president?", "Which celebrity would you want to be your king/queen?"
    ],
    mystery: [
        "I am full of holes but still hold water. (Sponge)", "I go up but never come down. (Age)", "I have cities, but no houses. I have mountains, but no trees. (Map)", "I am always hungry, I must always be fed. The finger I lick will soon turn red. (Fire)", "I have keys but no locks. (Piano)",
        "I have a face and hands but no body. (Clock)", "What gets wetter the more it dries? (Towel)", "What has to be broken before you can use it? (Egg)", "I'm tall when I'm young, and short when I'm old. (Candle)", "What comes once in a minute, twice in a moment, but never in a thousand years? (The letter M)",
        "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. (Echo)", "You see me once in June, twice in November and not at all in May. (The letter E)", "The more of this there is, the less you see. (Darkness)", "What disappears as soon as you say its name? (Silence)", "I belong to you, but others use me more than you do. (Your Name)",
        "What has a head and a tail but no body? (Coin)", "What has 13 hearts, but no other organs? (Deck of Cards)", "What can you catch, but not throw? (A Cold)", "What has many keys but can't open a single lock? (Piano)", "What has words, but never speaks? (Book)",
        "What has a thumb and four fingers, but is not a hand? (Glove)", "What goes up but never comes down? (Age)", "What builds up castles, tears down mountains, makes some blind, helps others see? (Sand)", "What gets bigger the more you take away? (Hole)", "What has one eye, but can't see? (Needle)",
        "What can travel all around the world without leaving its corner? (Stamp)", "What kind of room has no doors or windows? (Mushroom)", "What has a neck but no head? (Bottle)", "What begins with T, ends with T, and has T in it? (Teapot)", "What goes up and down but doesn't move? (Stairs)",
        "Where does today come before yesterday? (Dictionary)", "What invention lets you look right through a wall? (Window)", "If you've got me, you want to share me; if you share me, you haven't kept me. (Secret)", "What can you break, even if you never pick it up or touch it? (Promise)", "What goes through cities and fields, but never moves? (Road)",
        "I shave every day, but my beard stays the same. What am I? (Barber)", "What has legs, but doesn't walk? (Table)", "What has a bed but never sleeps? (River)", "What runs but never walks? (Water)", "What has a bark but no bite? (Tree)"
    ]
};

const DB_CONFIG: Record<DeckMode, any> = {
    ick: { title: "THE ICK", description: "Professional Icks.", color: "text-lime-400", bg: "bg-lime-950", icon: AlertTriangle, help: "Debate whether these workplace behaviors are dealbreakers or just annoying." },
    pitch: { title: "PITCH IT", description: "Sell the product.", color: "text-blue-400", bg: "bg-blue-950", icon: Zap, help: "A volunteer has 30 seconds to sell the generated Product while adhering to the Constraint." },
    nhie: { title: "NEVER HAVE I EVER", description: "Workplace Edition.", color: "text-rose-400", bg: "bg-rose-950", icon: MessageSquare, help: "Everyone holds up 5 fingers. If you have done the thing on the card, put a finger down." },
    translator: { title: "BAD TRANSLATOR", description: "Guess the quote.", color: "text-orange-400", bg: "bg-orange-950", icon: Globe, help: "Read the Garbled Quote. The team must guess the original famous Movie Quote or Slogan." },
    capsule: { title: "TIME CAPSULE", description: "Future memories.", color: "text-cyan-400", bg: "bg-cyan-950", icon: Archive, help: "Reflect on the present moment. Share your answer to lock it into the team's memory." },
    silly: { title: "JUST SILLY", description: "Physical challenges.", color: "text-yellow-400", bg: "bg-yellow-950", icon: Smile, help: "Follow the physical instruction on the card. Quick stress relievers." },
    gif: { title: "GIF BATTLE", description: "Meme contest.", color: "text-purple-400", bg: "bg-purple-950", icon: ImageIcon, help: "Show the prompt. Everyone finds a GIF that matches it and posts it in the chat. Best GIF wins." },
    debate: { title: "DEBATE CLUB", description: "Low stakes arguments.", color: "text-red-400", bg: "bg-red-950", icon: MessageCircle, help: "Divide room into Pro and Con. They must argue their side of this silly topic." },
    common: { title: "COMMON GROUND", description: "Find connections.", color: "text-teal-400", bg: "bg-teal-950", icon: Users, help: "Read the prompt. The team must talk to find who matches the criteria." },
    aliens: { title: "FIRST CONTACT", description: "Explain Earth to Aliens.", color: "text-green-400", bg: "bg-green-900", icon: Rocket, help: "You are the ambassador. Explain this simple human concept to an alien who has never seen it." },
    zombie: { title: "SURVIVAL PLAN", description: "Assign Squad Roles.", color: "text-stone-400", bg: "bg-stone-950", icon: AlertTriangle, help: "Read the role. The team must vote on who fits that role best in a zombie apocalypse." },
    bucket: { title: "DREAM BOARD", description: "Life goals.", color: "text-sky-400", bg: "bg-sky-950", icon: Star, help: "Share your top item for this category." },
    awards: { title: "SUPERLATIVES", description: "Office Awards.", color: "text-amber-400", bg: "bg-amber-950", icon: Trophy, help: "Vote on who fits this award description best." },
    mashup: { title: "FILM FUSION", description: "Pitch the crossover.", color: "text-pink-400", bg: "bg-pink-950", icon: Film, help: "Combine these two movies. Pitch the plot in 30 seconds." },
    praise: { title: "WARM FUZZIES", description: "Gratitude circle.", color: "text-rose-300", bg: "bg-rose-900", icon: Heart, help: "Follow the prompt to share appreciation for a colleague." },
    riddle: { title: "BRAIN TEASERS", description: "Solve the riddle.", color: "text-violet-400", bg: "bg-violet-950", icon: Brain, help: "Read the riddle. First to shout the answer wins." },
    opinion: { title: "HOT TAKES", description: "Unpopular opinions.", color: "text-orange-500", bg: "bg-orange-950", icon: Flame, help: "Do you agree or disagree? Fight for your side." },
    roulette: { title: "CAMERA ROLL", description: "Photo roulette.", color: "text-indigo-400", bg: "bg-indigo-950", icon: Camera, help: "If you are comfortable, find the photo described and show it to the camera." },
    rather: { title: "THIS OR THAT", description: "Hard choices.", color: "text-cyan-500", bg: "bg-cyan-900", icon: Shuffle, help: "You must pick one. No middle ground." },
    interview: { title: "HOT SEAT", description: "Fun interview Qs.", color: "text-blue-500", bg: "bg-blue-900", icon: UserPlus, help: "Put one person in the hot seat and ask them this question." },
    celeb: { title: "CASTING CALL", description: "Movie of your life.", color: "text-fuchsia-400", bg: "bg-fuchsia-950", icon: Star, help: "Decide which celebrity matches the prompt for yourself or a teammate." },
    mystery: { title: "MYSTERY OBJECT", description: "What is it?", color: "text-emerald-400", bg: "bg-emerald-950", icon: QuestionIcon, help: "Read the clues. Guess the object." }
};

const ActivityDeck: React.FC<{ mode: DeckMode, onBack: () => void }> = ({ mode, onBack }) => {
    const config = DB_CONFIG[mode];
    
    const [data, setData] = useState<string[]>(DATA_SETS[mode] || ["No data loaded."]);
    const [index, setIndex] = useState(0);
    const [key, setKey] = useState(0);
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(data.join('\n'));
    const [showHelp, setShowHelp] = useState(false);

    const next = () => {
        let nextIdx = Math.floor(Math.random() * data.length);
        while(nextIdx === index && data.length > 1) nextIdx = Math.floor(Math.random() * data.length);
        setIndex(nextIdx);
        setKey(p => p + 1);
    };

    const saveEdit = () => {
        const newD = editText.split('\n').filter(l => l.trim().length > 0);
        if (newD.length < 1) return alert("Empty deck");
        setData(newD);
        setIndex(0);
        setIsEditing(false);
    }

    return (
        <div className={`h-full ${config.bg} flex flex-col relative overflow-hidden transition-colors duration-500`}>
             <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} title={config.title} instructions={config.help} />
            <div className="p-6 flex justify-between items-center z-10">
                <button onClick={onBack} className={`${config.color} hover:text-white flex items-center font-bold text-sm uppercase tracking-widest`}>
                    <ArrowLeft size={16} className="mr-2"/> Back
                </button>
                <div className={`flex items-center gap-4 ${config.color}`}>
                     <button onClick={() => setShowHelp(true)} className="hover:text-white"><HelpCircle /></button>
                     <button onClick={() => {setIsEditing(!isEditing); setEditText(data.join('\n'))}} className="bg-black/20 hover:bg-black/40 px-3 py-1 rounded text-xs uppercase font-bold flex items-center"><Settings size={14} className="mr-1"/> Setup</button>
                    <div className="flex items-center gap-2">
                        <config.icon />
                        <span className="font-black tracking-widest text-xl">{config.title}</span>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-8 z-10">
                {isEditing ? (
                    <div className="bg-white rounded-xl p-6 w-full max-w-2xl h-[60vh] flex flex-col shadow-2xl z-20 text-slate-900">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold uppercase text-sm">Edit Deck (One per line)</h2>
                        </div>
                        <textarea value={editText} onChange={e => setEditText(e.target.value)} className="flex-1 border border-slate-200 p-4 rounded text-slate-800 text-sm focus:outline-none resize-none font-mono"/>
                        <button onClick={saveEdit} className="mt-4 bg-slate-900 hover:bg-slate-700 text-white px-6 py-2 rounded font-bold flex items-center justify-center"><Save size={16} className="mr-2" /> Save</button>
                    </div>
                ) : (
                    <>
                        <AnimatePresence mode='wait'>
                            <motion.div 
                                key={key}
                                initial={{ opacity: 0, y: 50, rotate: -2 }}
                                animate={{ opacity: 1, y: 0, rotate: 0 }}
                                exit={{ opacity: 0, y: -50, rotate: 2 }}
                                className="bg-white text-slate-900 w-full max-w-2xl aspect-[16/9] rounded-2xl shadow-2xl flex flex-col items-center justify-center p-12 text-center relative"
                            >
                                <div className={`absolute top-0 w-32 h-2 ${config.bg.replace('bg-', 'bg-')}/20 rounded-b-full`}></div>
                                <div className="text-3xl md:text-4xl font-black leading-tight tracking-tight whitespace-pre-wrap">
                                    {data[index]}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                        <button onClick={next} className={`mt-12 px-12 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold uppercase tracking-widest backdrop-blur-md transition-all flex items-center gap-3`}>
                            <RefreshCw size={20} /> Next Card
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

export default ActivityDeck;