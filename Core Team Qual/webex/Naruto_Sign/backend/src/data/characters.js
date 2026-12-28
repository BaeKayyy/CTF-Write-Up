const characters = [
  {
    id: 'naruto-uzumaki',
    name: 'Naruto Uzumaki',
    village: 'Konohagakure',
    clan: 'Uzumaki',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Wind'],
    jutsu: ['Shadow Clone Jutsu', 'Rasengan', 'Sage Mode'],
    bio: 'Jinchuriki of the Nine-Tails, trained under Jiraiya and known for a stubborn refusal to give up on his comrades.'
  },
  {
    id: 'sasuke-uchiha',
    name: 'Sasuke Uchiha',
    village: 'Konohagakure',
    clan: 'Uchiha',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Fire', 'Lightning'],
    jutsu: ['Chidori', 'Fireball Jutsu', 'Sharingan'],
    bio: 'Last loyal heir of the Uchiha clan, driven by the pursuit of strength to settle his brother\'s legacy.'
  },
  {
    id: 'sakura-haruno',
    name: 'Sakura Haruno',
    village: 'Konohagakure',
    clan: 'Haruno',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Earth'],
    jutsu: ['Chakra Enhanced Strength', 'Mystical Palm Technique'],
    bio: 'Apprentice of Tsunade, combining precise medical ninjutsu with monstrous raw strength.'
  },
  {
    id: 'kakashi-hatake',
    name: 'Kakashi Hatake',
    village: 'Konohagakure',
    clan: 'Hatake',
    rank: 'Jonin',
    status: 'Active',
    chakraNatures: ['Lightning', 'Earth', 'Water', 'Fire', 'Wind'],
    jutsu: ['Chidori', 'Kamui', 'Sharingan'],
    bio: 'Squad leader nicknamed the Copy Ninja for an archive of over a thousand borrowed techniques.'
  },
  {
    id: 'hinata-hyuga',
    name: 'Hinata Hyuga',
    village: 'Konohagakure',
    clan: 'Hyuga',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Water'],
    jutsu: ['Byakugan', 'Gentle Fist', 'Eight Trigrams Palms Rotation'],
    bio: 'Heir to the Hyuga main house, quiet and resolute, with a vision that pierces chakra points directly.'
  },
  {
    id: 'shikamaru-nara',
    name: 'Shikamaru Nara',
    village: 'Konohagakure',
    clan: 'Nara',
    rank: 'Chunin',
    status: 'Active',
    chakraNatures: ['Earth'],
    jutsu: ['Shadow Possession Jutsu', 'Shadow Neck Bind'],
    bio: 'Tactical mind of his generation, content to coast until a comrade is on the line.'
  },
  {
    id: 'ino-yamanaka',
    name: 'Ino Yamanaka',
    village: 'Konohagakure',
    clan: 'Yamanaka',
    rank: 'Chunin',
    status: 'Active',
    chakraNatures: ['Earth'],
    jutsu: ['Mind Body Switch Technique', 'Mind Transmission Technique'],
    bio: 'Interrogation specialist who reads a battlefield as fast as she reads a mind.'
  },
  {
    id: 'choji-akimichi',
    name: 'Choji Akimichi',
    village: 'Konohagakure',
    clan: 'Akimichi',
    rank: 'Chunin',
    status: 'Active',
    chakraNatures: ['Earth'],
    jutsu: ['Partial Expansion Jutsu', 'Human Boulder'],
    bio: 'Gentle by nature, but converts calories into devastating size and force on command.'
  },
  {
    id: 'kiba-inuzuka',
    name: 'Kiba Inuzuka',
    village: 'Konohagakure',
    clan: 'Inuzuka',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Wind'],
    jutsu: ['Fang Over Fang', 'Man-Beast Clone'],
    bio: 'Fights in tandem with his ninken partner Akamaru, tracking by scent before most see the target.'
  },
  {
    id: 'shino-aburame',
    name: 'Shino Aburame',
    village: 'Konohagakure',
    clan: 'Aburame',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Earth'],
    jutsu: ['Insect Clone', 'Parasitic Insect Jutsu'],
    bio: 'Hosts a colony of chakra-eating kikaichu, letting insects do the scouting and the striking.'
  },
  {
    id: 'rock-lee',
    name: 'Rock Lee',
    village: 'Konohagakure',
    clan: 'None',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: [],
    jutsu: ['Primary Lotus', 'Eight Inner Gates'],
    bio: 'Unable to use ninjutsu or genjutsu, so he rebuilt himself into a taijutsu specialist instead.'
  },
  {
    id: 'neji-hyuga',
    name: 'Neji Hyuga',
    village: 'Konohagakure',
    clan: 'Hyuga',
    rank: 'Jonin',
    status: 'Deceased',
    chakraNatures: ['Earth'],
    jutsu: ['Byakugan', 'Eight Trigrams Sixty-Four Palms'],
    bio: 'Branch house prodigy who treated fate as a wall to break rather than a line to accept.'
  },
  {
    id: 'tenten',
    name: 'Tenten',
    village: 'Konohagakure',
    clan: 'None',
    rank: 'Genin',
    status: 'Active',
    chakraNatures: ['Fire'],
    jutsu: ['Rising Twin Dragons', 'Weapon Summoning'],
    bio: 'Keeps a sealing-scroll arsenal of weapons and the precision to use every one of them.'
  },
  {
    id: 'gaara',
    name: 'Gaara',
    village: 'Sunagakure',
    clan: 'None',
    rank: 'Kazekage',
    status: 'Active',
    chakraNatures: ['Wind', 'Earth'],
    jutsu: ['Sand Coffin', 'Sand Shield'],
    bio: 'Former jinchuriki of Shukaku turned village leader, commanding sand as an extension of will.'
  },
  {
    id: 'temari',
    name: 'Temari',
    village: 'Sunagakure',
    clan: 'None',
    rank: 'Jonin',
    status: 'Active',
    chakraNatures: ['Wind'],
    jutsu: ['Great Scythe Wind Jutsu', 'Summoning: Kirikiri Mai'],
    bio: 'Carries a war fan heavy enough to level ground and a temper just as sharp.'
  },
  {
    id: 'kankuro',
    name: 'Kankuro',
    village: 'Sunagakure',
    clan: 'None',
    rank: 'Jonin',
    status: 'Active',
    chakraNatures: ['Wind'],
    jutsu: ['Puppet Technique', 'Poison Mist'],
    bio: 'Puppeteer who studied under Chiyo, fighting from a distance through his crow and Black Ant.'
  },
  {
    id: 'itachi-uchiha',
    name: 'Itachi Uchiha',
    village: 'Konohagakure',
    clan: 'Uchiha',
    rank: 'Jonin',
    status: 'Deceased',
    chakraNatures: ['Fire', 'Water'],
    jutsu: ['Tsukuyomi', 'Amaterasu', 'Susanoo'],
    bio: 'Carried out the destruction of his own clan under orders, then vanished into the Akatsuki to watch over his brother from a distance.'
  },
  {
    id: 'jiraiya',
    name: 'Jiraiya',
    village: 'Konohagakure',
    clan: 'None',
    rank: 'Sannin',
    status: 'Deceased',
    chakraNatures: ['Fire', 'Water', 'Earth'],
    jutsu: ['Summoning: Toads', 'Sage Mode', 'Rasengan'],
    bio: 'Self-styled Super Pervert and spymaster, the one who first taught Naruto to channel natural energy.'
  },
  {
    id: 'tsunade',
    name: 'Tsunade',
    village: 'Konohagakure',
    clan: 'Senju',
    rank: 'Hokage',
    status: 'Active',
    chakraNatures: ['Water', 'Earth'],
    jutsu: ['Creation Rebirth', 'Strength of a Hundred Seal'],
    bio: 'Fifth Hokage and the era\'s foremost medical ninja, hiding a decades-old grudge against gambling odds.'
  },
  {
    id: 'orochimaru',
    name: 'Orochimaru',
    village: 'Otogakure',
    clan: 'None',
    rank: 'Sannin',
    status: 'Active',
    chakraNatures: ['Fire', 'Water', 'Wind', 'Lightning', 'Earth'],
    jutsu: ['Summoning: Snakes', 'Living Corpse Reincarnation'],
    bio: 'Defected from Konoha chasing forbidden research into immortality and every jutsu he could collect.'
  },
  {
    id: 'might-guy',
    name: 'Might Guy',
    village: 'Konohagakure',
    clan: 'None',
    rank: 'Jonin',
    status: 'Active',
    chakraNatures: [],
    jutsu: ['Eight Inner Gates', 'Night Guy'],
    bio: 'Self-declared eternal rival of Kakashi, pushing taijutsu to the physical limit of the human body.'
  },
  {
    id: 'minato-namikaze',
    name: 'Minato Namikaze',
    village: 'Konohagakure',
    clan: 'Namikaze',
    rank: 'Hokage',
    status: 'Deceased',
    chakraNatures: ['Wind'],
    jutsu: ['Flying Thunder God Technique', 'Rasengan'],
    bio: 'Fourth Hokage known as the Yellow Flash, fast enough to turn an entire battlefield into a single teleport.'
  },
  {
    id: 'madara-uchiha',
    name: 'Madara Uchiha',
    village: 'Konohagakure',
    clan: 'Uchiha',
    rank: 'Unknown',
    status: 'Deceased',
    chakraNatures: ['Fire', 'Water', 'Wind', 'Lightning', 'Earth'],
    jutsu: ['Susanoo', 'Limbo: Border Jail', 'Wood Release'],
    bio: 'Co-founder of Konoha who abandoned it, chasing a genjutsu grand enough to rewrite the whole world.'
  },
  {
    id: 'obito-uchiha',
    name: 'Obito Uchiha',
    village: 'Konohagakure',
    clan: 'Uchiha',
    rank: 'Unknown',
    status: 'Deceased',
    chakraNatures: ['Fire'],
    jutsu: ['Kamui', 'Substitution Jutsu'],
    bio: 'Presumed dead at Kannabi Bridge, resurfaced as the masked architect behind decades of war.'
  }
];

module.exports = characters;
