export interface Donghua {
  id: string;
  title: string;
  titleChinese: string;
  cover: string;
  banner?: string;
  synopsis: string;
  genres: string[];
  rating: number;
  year: number;
  status: "ongoing" | "completed";
  episodes: number;
  currentEpisode?: number;
  studio: string;
  type: "series" | "movie";
  featured?: boolean;
}

export const donghuaList: Donghua[] = [
  {
    id: "soul-land",
    title: "Soul Land",
    titleChinese: "斗罗大陆",
    cover: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=400&h=600&fit=crop",
    banner: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1920&h=600&fit=crop",
    synopsis: "Tang San spent his life in the Tang Outer Sect, dedicated to the creation and mastery of hidden weapons. Once he stole the Inner Sect's secret lore, he was faced with no other option but death. When he woke up, he was in a different world called the Douluo Continent.",
    genres: ["Action", "Adventure", "Fantasy", "Romance"],
    rating: 9.2,
    year: 2018,
    status: "ongoing",
    episodes: 300,
    currentEpisode: 285,
    studio: "Sparkly Key Animation",
    type: "series",
    featured: true
  },
  {
    id: "battle-through-heavens",
    title: "Battle Through the Heavens",
    titleChinese: "斗破苍穹",
    cover: "https://images.unsplash.com/photo-1560457079-9a6532ccb118?w=400&h=600&fit=crop",
    banner: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=600&fit=crop",
    synopsis: "In a land where no magic is present. A land where the strong make the rules and weak have to obey. A land filled with alluring treasures and beauty, yet also filled with unforeseen danger.",
    genres: ["Action", "Adventure", "Fantasy", "Martial Arts"],
    rating: 8.9,
    year: 2017,
    status: "ongoing",
    episodes: 150,
    currentEpisode: 142,
    studio: "Motion Magic",
    type: "series",
    featured: true
  },
  {
    id: "fog-hill-five-elements",
    title: "Fog Hill of Five Elements",
    titleChinese: "雾山五行",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    synopsis: "Monsters from the Beast World once invaded the land and threw the world into chaos until the Envoys of Elemental Powers appeared to defend against the Monsters.",
    genres: ["Action", "Fantasy", "Martial Arts"],
    rating: 9.5,
    year: 2020,
    status: "ongoing",
    episodes: 6,
    currentEpisode: 3,
    studio: "Samsara Animation",
    type: "series"
  },
  {
    id: "perfect-world",
    title: "Perfect World",
    titleChinese: "完美世界",
    cover: "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?w=400&h=600&fit=crop",
    synopsis: "Born into a unique world where the weights of spirits exist, a young boy named Shi Hao embarks on a journey to become the strongest.",
    genres: ["Action", "Adventure", "Fantasy"],
    rating: 8.7,
    year: 2021,
    status: "ongoing",
    episodes: 120,
    currentEpisode: 108,
    studio: "Colored Pencil Animation",
    type: "series"
  },
  {
    id: "link-click",
    title: "Link Click",
    titleChinese: "时光代理人",
    cover: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400&h=600&fit=crop",
    synopsis: "In a bustling city, there exists a mysterious photo studio called 'Time Photo Studio'. The store accepts strange commissions that let them travel back in time.",
    genres: ["Mystery", "Drama", "Supernatural", "Thriller"],
    rating: 9.3,
    year: 2021,
    status: "ongoing",
    episodes: 22,
    currentEpisode: 22,
    studio: "bilibili",
    type: "series",
    featured: true
  },
  {
    id: "the-kings-avatar",
    title: "The King's Avatar",
    titleChinese: "全职高手",
    cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=600&fit=crop",
    synopsis: "Ye Xiu, a top-tier professional player, is forced to retire from Glory, the game he loves. Starting anew as a night-shift manager at an internet cafe, he begins his journey back to the top.",
    genres: ["Action", "Comedy", "Gaming", "Sports"],
    rating: 9.1,
    year: 2017,
    status: "completed",
    episodes: 40,
    studio: "G.CMay Animation",
    type: "series"
  },
  {
    id: "white-snake",
    title: "White Snake",
    titleChinese: "白蛇：缘起",
    cover: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=400&h=600&fit=crop",
    synopsis: "A love story between a snake demon and a human snake catcher, set 500 years before the Legend of the White Snake.",
    genres: ["Fantasy", "Romance", "Adventure"],
    rating: 8.8,
    year: 2019,
    status: "completed",
    episodes: 1,
    studio: "Light Chaser Animation",
    type: "movie"
  },
  {
    id: "nezha-reborn",
    title: "New Gods: Nezha Reborn",
    titleChinese: "新神榜：哪吒重生",
    cover: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=400&h=600&fit=crop",
    synopsis: "3000 years after the boy-Loss successfully defeated the Dragon King, a young deliveryman discovers he is the reincarnation of Nezha.",
    genres: ["Action", "Fantasy", "Sci-Fi"],
    rating: 8.5,
    year: 2021,
    status: "completed",
    episodes: 1,
    studio: "Light Chaser Animation",
    type: "movie"
  },
  {
    id: "martial-universe",
    title: "Martial Universe",
    titleChinese: "武动乾坤",
    cover: "https://images.unsplash.com/photo-1505533321630-975218a5f66f?w=400&h=600&fit=crop",
    synopsis: "Lin Dong, a child from a small village, accidentally obtained a mysterious stone talisman, which changed his life forever.",
    genres: ["Action", "Adventure", "Fantasy", "Martial Arts"],
    rating: 8.4,
    year: 2019,
    status: "ongoing",
    episodes: 48,
    currentEpisode: 48,
    studio: "Motion Magic",
    type: "series"
  },
  {
    id: "stellar-transformation",
    title: "Stellar Transformation",
    titleChinese: "星辰变",
    cover: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop",
    synopsis: "Qin Yu is the third son of Qin De, the West Chu kingdom's Prince. Being born unable to cultivate inner qi, he had to turn to external techniques for his training.",
    genres: ["Action", "Adventure", "Fantasy"],
    rating: 8.6,
    year: 2018,
    status: "ongoing",
    episodes: 72,
    currentEpisode: 72,
    studio: "Sparkly Key Animation",
    type: "series"
  },
  {
    id: "versatile-mage",
    title: "Versatile Mage",
    titleChinese: "全职法师",
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop",
    synopsis: "Mo Fan wakes up to find that the world has changed. Science is no longer the main focus of development; instead, magic dominates the world.",
    genres: ["Action", "Fantasy", "School"],
    rating: 8.3,
    year: 2016,
    status: "ongoing",
    episodes: 84,
    currentEpisode: 84,
    studio: "Shanghai Foch Film",
    type: "series"
  },
  {
    id: "scissor-seven",
    title: "Scissor Seven",
    titleChinese: "刺客伍六七",
    cover: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=600&fit=crop",
    synopsis: "Seeking to recover his memories, a scissor-wielding hairdresser takes on jobs as an assassin, but his soft heart makes him a lousy killer.",
    genres: ["Action", "Comedy", "Sci-Fi"],
    rating: 9.0,
    year: 2018,
    status: "ongoing",
    episodes: 44,
    currentEpisode: 44,
    studio: "Sharefun Studio",
    type: "series"
  }
];

export const genres = [
  "All",
  "Action",
  "Adventure",
  "Comedy",
  "Drama",
  "Fantasy",
  "Martial Arts",
  "Mystery",
  "Romance",
  "School",
  "Sci-Fi",
  "Sports",
  "Supernatural",
  "Thriller"
];
