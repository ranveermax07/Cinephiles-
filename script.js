'use strict';
const movies = [
  {
    "id": 1,
    "title": "Interstellar",
    "year": 2014,
    "director": "Christopher Nolan",
    "genres": [
      "Sci-Fi",
      "Drama",
      "Adventure"
    ],
    "poster": "https://image.tmdb.org/t/p/w780/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
  },
  {
    "id": 2,
    "title": "Inception",
    "year": 2010,
    "director": "Christopher Nolan",
    "genres": [
      "Sci-Fi",
      "Thriller",
      "Action"
    ],
    "poster": "https://image.tmdb.org/t/p/w780/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
  },
  {
    "id": 3,
    "title": "The Dark Knight",
    "year": 2008,
    "director": "Christopher Nolan",
    "genres": [
      "Crime",
      "Drama",
      "Action"
    ],
    "poster": "https://image.tmdb.org/t/p/w780/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    "id": 4,
    "title": "Shutter Island",
    "year": 2010,
    "director": "Martin Scorsese",
    "genres": [
      "Thriller",
      "Drama",
      "Mystery"
    ],
    "poster": "https://image.tmdb.org/t/p/w780/kve20tXwUZpu4GUX8l6X7Z4jmL6.jpg"
  },
  {
    "id": 5,
    "title": "Parasite",
    "year": 2019,
    "director": "Bong Joon-ho",
    "genres": [
      "Thriller",
      "Drama"
    ],
    "poster": "https://image.tmdb.org/t/p/w780/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"
  },
  {
    "id": 6,
    "title": "How to Lose a Guy in 10 Days",
    "year": 2003,
    "director": "Donald Petrie",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 7,
    "title": "10 Things I Hate About You",
    "year": 1999,
    "director": "Gil Junger",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 8,
    "title": "Notting Hill",
    "year": 1999,
    "director": "Roger Michell",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": "https://artofthemovies.co.uk/cdn/shop/products/Notting_HillDSOS-136570_ec0814b3-96ef-4205-8604-b1f1aaeb6c13_1024x1024%402x.jpg?v=1673032703"
  },
  {
    "id": 9,
    "title": "The Holiday",
    "year": 2006,
    "director": "Nancy Meyers",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 10,
    "title": "27 Dresses",
    "year": 2008,
    "director": "Anne Fletcher",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 11,
    "title": "The Proposal",
    "year": 2009,
    "director": "Anne Fletcher",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": "https://kritikanstvo.ru/movies/p/proposal/posters/proposal_90091.jpg"
  },
  {
    "id": 12,
    "title": "She's the Man",
    "year": 2006,
    "director": "Andy Fickman",
    "genres": [
      "Romance",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 13,
    "title": "(500) Days of Summer",
    "year": 2009,
    "director": "Marc Webb",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 14,
    "title": "Atonement",
    "year": 2007,
    "director": "Joe Wright",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": "https://www.impawards.com/2007/posters/atonement.jpg"
  },
  {
    "id": 15,
    "title": "Eternal Sunshine of the Spotless Mind",
    "year": 2004,
    "director": "Michel Gondry",
    "genres": [
      "Romance",
      "Sci-Fi",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 16,
    "title": "The Notebook",
    "year": 2004,
    "director": "Nick Cassavetes",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 17,
    "title": "One Day",
    "year": 2011,
    "director": "Lone Scherfig",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": "https://www.impawards.com/2011/posters/one_day_ver2_xlg.jpg"
  },
  {
    "id": 18,
    "title": "La La Land",
    "year": 2016,
    "director": "Damien Chazelle",
    "genres": [
      "Romance",
      "Drama",
      "Music"
    ],
    "poster": ""
  },
  {
    "id": 19,
    "title": "Me Before You",
    "year": 2016,
    "director": "Thea Sharrock",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 20,
    "title": "The Fault in Our Stars",
    "year": 2014,
    "director": "Josh Boone",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": "https://cdn.arageek.com/magazine/MV5BNTVkMTFiZWItOTFkOC00YTc3LWFhYzQtZTg3NzAxZjJlNTAyXkEyXkFqcGdeQXVyODE5NzE3OTE%40._V1_.jpg"
  },
  {
    "id": 21,
    "title": "Meet Joe Black",
    "year": 1998,
    "director": "Martin Brest",
    "genres": [
      "Romance",
      "Drama",
      "Fantasy"
    ],
    "poster": ""
  },
  {
    "id": 22,
    "title": "Before Sunrise",
    "year": 1995,
    "director": "Richard Linklater",
    "genres": [
      "Romance",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 23,
    "title": "Her",
    "year": 2013,
    "director": "Spike Jonze",
    "genres": [
      "Romance",
      "Sci-Fi",
      "Drama"
    ],
    "poster": "https://www.impawards.com/2013/posters/her.jpg"
  },
  {
    "id": 24,
    "title": "The Shawshank Redemption",
    "year": 1994,
    "director": "Frank Darabont",
    "genres": [
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 25,
    "title": "The Godfather",
    "year": 1972,
    "director": "Francis Ford Coppola",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 26,
    "title": "The Godfather Part II",
    "year": 1974,
    "director": "Francis Ford Coppola",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 27,
    "title": "The Godfather Part III",
    "year": 1990,
    "director": "Francis Ford Coppola",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 28,
    "title": "Schindler's List",
    "year": 1993,
    "director": "Steven Spielberg",
    "genres": [
      "Drama",
      "History"
    ],
    "poster": ""
  },
  {
    "id": 29,
    "title": "The Prestige",
    "year": 2006,
    "director": "Christopher Nolan",
    "genres": [
      "Mystery",
      "Thriller",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 30,
    "title": "The Usual Suspects",
    "year": 1995,
    "director": "Bryan Singer",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 31,
    "title": "Whiplash",
    "year": 2014,
    "director": "Damien Chazelle",
    "genres": [
      "Drama",
      "Music"
    ],
    "poster": "https://www.royalqueenseeds.nl/img/cms/Whiplash-movie%20%282%29_5.jpg"
  },
  {
    "id": 32,
    "title": "Scarface",
    "year": 1983,
    "director": "Brian De Palma",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": "https://cameralabs.org/aeonmedia/zenfoto/12441/97683/litso-so-shramom-scarface-1983-rezhissjor-brajan-de-palma-amerikanskij_original.jpg"
  },
  {
    "id": 33,
    "title": "Insomnia",
    "year": 2002,
    "director": "Christopher Nolan",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "poster": "https://m.media-amazon.com/images/M/MV5BOTE2NzQ0MzQtMDRmZi00ZWRiLWE4MDEtY2M1Mjc3OGY5N2JkXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
  },
  {
    "id": 34,
    "title": "Memento",
    "year": 2000,
    "director": "Christopher Nolan",
    "genres": [
      "Mystery",
      "Thriller"
    ],
    "poster": "https://cdn.posteritati.com/posters/000/000/049/638/memento-md-web.jpg"
  },
  {
    "id": 35,
    "title": "Pulp Fiction",
    "year": 1994,
    "director": "Quentin Tarantino",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 36,
    "title": "12 Angry Men",
    "year": 1957,
    "director": "Sidney Lumet",
    "genres": [
      "Drama",
      "Courtroom"
    ],
    "poster": ""
  },
  {
    "id": 37,
    "title": "Dog Day Afternoon",
    "year": 1975,
    "director": "Sidney Lumet",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 38,
    "title": "Taxi Driver",
    "year": 1976,
    "director": "Martin Scorsese",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 39,
    "title": "Django Unchained",
    "year": 2012,
    "director": "Quentin Tarantino",
    "genres": [
      "Western",
      "Drama",
      "Crime"
    ],
    "poster": ""
  },
  {
    "id": 40,
    "title": "Incendies",
    "year": 2010,
    "director": "Denis Villeneuve",
    "genres": [
      "Drama",
      "Mystery"
    ],
    "poster": ""
  },
  {
    "id": 41,
    "title": "Requiem for a Dream",
    "year": 2000,
    "director": "Darren Aronofsky",
    "genres": [
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 42,
    "title": "No Country for Old Men",
    "year": 2007,
    "director": "Joel Coen & Ethan Coen",
    "genres": [
      "Crime",
      "Thriller",
      "Western"
    ],
    "poster": ""
  },
  {
    "id": 43,
    "title": "Léon: The Professional",
    "year": 1994,
    "director": "Luc Besson",
    "genres": [
      "Crime",
      "Drama",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 44,
    "title": "The Hunt",
    "year": 2012,
    "director": "Thomas Vinterberg",
    "genres": [
      "Drama"
    ],
    "poster": "https://internetforbrugeren.dk/sites/default/files/filmplakater/nsjagten.jpg"
  },
  {
    "id": 45,
    "title": "Good Will Hunting",
    "year": 1997,
    "director": "Gus Van Sant",
    "genres": [
      "Drama",
      "Romance"
    ],
    "poster": ""
  },
  {
    "id": 46,
    "title": "Dead Poets Society",
    "year": 1989,
    "director": "Peter Weir",
    "genres": [
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 47,
    "title": "Goodfellas",
    "year": 1990,
    "director": "Martin Scorsese",
    "genres": [
      "Crime",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 48,
    "title": "Hereditary",
    "year": 2018,
    "director": "Ari Aster",
    "genres": [
      "Horror",
      "Mystery"
    ],
    "poster": "https://image.tmdb.org/t/p/original/129Ounf1fOPGD9ETBcmCbSJQTLt.jpg"
  },
  {
    "id": 49,
    "title": "The Silence of the Lambs",
    "year": 1991,
    "director": "Jonathan Demme",
    "genres": [
      "Crime",
      "Thriller"
    ],
    "poster": "https://filmartgallery.com/cdn/shop/files/Silence-of-the-Lambs-Vintage-Movie-Poster-Original_64cc8874_5000x.jpg?v=1771947678"
  },
  {
    "id": 50,
    "title": "Get Out",
    "year": 2017,
    "director": "Jordan Peele",
    "genres": [
      "Horror",
      "Mystery",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 51,
    "title": "The Shining",
    "year": 1980,
    "director": "Stanley Kubrick",
    "genres": [
      "Horror",
      "Thriller"
    ],
    "poster": "https://filmartgallery.com/cdn/shop/files/The-Shining-Vintage-Movie-Poster-Original_8acfbc8b_5000x.jpg?v=1771768774"
  },
  {
    "id": 52,
    "title": "The Exorcist",
    "year": 1973,
    "director": "William Friedkin",
    "genres": [
      "Horror"
    ],
    "poster": ""
  },
  {
    "id": 53,
    "title": "The Babadook",
    "year": 2014,
    "director": "Jennifer Kent",
    "genres": [
      "Horror",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 54,
    "title": "Bring Her Back",
    "year": 2025,
    "director": "Danny & Michael Philippou",
    "genres": [
      "Horror"
    ],
    "poster": ""
  },
  {
    "id": 55,
    "title": "The Departed",
    "year": 2006,
    "director": "Martin Scorsese",
    "genres": [
      "Crime",
      "Thriller",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 56,
    "title": "Se7en",
    "year": 1995,
    "director": "David Fincher",
    "genres": [
      "Crime",
      "Thriller",
      "Mystery"
    ],
    "poster": ""
  },
  {
    "id": 57,
    "title": "Fight Club",
    "year": 1999,
    "director": "David Fincher",
    "genres": [
      "Drama",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 58,
    "title": "Gone Girl",
    "year": 2014,
    "director": "David Fincher",
    "genres": [
      "Mystery",
      "Thriller"
    ],
    "poster": "https://image.tmdb.org/t/p/original/hqOTUqH6sniiPRebhQHk39JjplT.jpg"
  },
  {
    "id": 59,
    "title": "Heat",
    "year": 1995,
    "director": "Michael Mann",
    "genres": [
      "Crime",
      "Drama",
      "Thriller"
    ],
    "poster": "https://m.media-amazon.com/images/M/MV5BNGMwNzUwNjYtZWM5NS00YzMyLWI4NjAtNjM0ZDBiMzE1YWExXkEyXkFqcGdeQXVyNDk3NzU2MTQ%40._V1_.jpg"
  },
  {
    "id": 60,
    "title": "The Assassination of Jesse James by the Coward Robert Ford",
    "year": 2007,
    "director": "Andrew Dominik",
    "genres": [
      "Western",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 61,
    "title": "The Curious Case of Benjamin Button",
    "year": 2008,
    "director": "David Fincher",
    "genres": [
      "Drama",
      "Fantasy",
      "Romance"
    ],
    "poster": "https://m.media-amazon.com/images/M/MV5BMzI4M2I1MTItYjdiYi00YTZhLTg0NDgtZWIzOGU5ZmM3NWZlXkEyXkFqcGdeQXVyODE5NzE3OTE%40._V1_.jpg"
  },
  {
    "id": 62,
    "title": "Once Upon a Time in Hollywood",
    "year": 2019,
    "director": "Quentin Tarantino",
    "genres": [
      "Drama",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 63,
    "title": "Babylon",
    "year": 2022,
    "director": "Damien Chazelle",
    "genres": [
      "Drama",
      "Comedy"
    ],
    "poster": "https://www.impawards.com/2022/posters/babylon.jpg"
  },
  {
    "id": 64,
    "title": "Moneyball",
    "year": 2011,
    "director": "Bennett Miller",
    "genres": [
      "Drama",
      "Sport"
    ],
    "poster": "https://cdn.shopify.com/s/files/1/1416/8662/products/moneyball_2011_advance_original_film_art_f6e854ee-a3e4-407c-9805-aef25ef4512e_2000x.jpg?v=1588956874"
  },
  {
    "id": 65,
    "title": "World War Z",
    "year": 2013,
    "director": "Marc Forster",
    "genres": [
      "Action",
      "Horror",
      "Sci-Fi"
    ],
    "poster": "https://www.shockya.com/news/wp-content/uploads/95231364317760-worldwarz_1sheet_1240_wip26_theatrecrop_online.jpg"
  },
  {
    "id": 66,
    "title": "Inglourious Basterds",
    "year": 2009,
    "director": "Quentin Tarantino",
    "genres": [
      "War",
      "Drama"
    ],
    "poster": ""
  },
  {
    "id": 67,
    "title": "Snatch",
    "year": 2000,
    "director": "Guy Ritchie",
    "genres": [
      "Crime",
      "Comedy"
    ],
    "poster": "https://m.media-amazon.com/images/M/MV5BMTA2NDYxOGYtYjU1Mi00Y2QzLTgxMTQtMWI1MGI0ZGQ5MmU4XkEyXkFqcGdeQXVyNDk3NzU2MTQ%40._V1_FMjpg_UX1026_.jpg"
  },
  {
    "id": 68,
    "title": "Mr. & Mrs. Smith",
    "year": 2005,
    "director": "Doug Liman",
    "genres": [
      "Action",
      "Comedy",
      "Romance"
    ],
    "poster": "https://www.impawards.com/2005/posters/mr_and_mrs_smith_ver1.jpg"
  },
  {
    "id": 69,
    "title": "Ocean's Eleven",
    "year": 2001,
    "director": "Steven Soderbergh",
    "genres": [
      "Crime",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 70,
    "title": "Memories of Murder",
    "year": 2003,
    "director": "Bong Joon-ho",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 71,
    "title": "Cure",
    "year": 1997,
    "director": "Kiyoshi Kurosawa",
    "genres": [
      "Crime",
      "Horror",
      "Mystery"
    ],
    "poster": "https://image.tmdb.org/t/p/original/2KR0IDLxBIW3nQfS69o63BLeRWJ.jpg"
  },
  {
    "id": 72,
    "title": "I Saw the Devil",
    "year": 2010,
    "director": "Kim Jee-woon",
    "genres": [
      "Thriller",
      "Crime"
    ],
    "poster": ""
  },
  {
    "id": 73,
    "title": "Train to Busan",
    "year": 2016,
    "director": "Yeon Sang-ho",
    "genres": [
      "Horror",
      "Action",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 74,
    "title": "No Other Choice",
    "year": 2025,
    "director": "Park Chan-wook",
    "genres": [
      "Thriller",
      "Drama",
      "Comedy"
    ],
    "poster": ""
  },
  {
    "id": 75,
    "title": "Paprika",
    "year": 2006,
    "director": "Satoshi Kon",
    "genres": [
      "Animation",
      "Sci-Fi",
      "Mystery"
    ],
    "poster": "https://www.impawards.com/2006/posters/paprika.jpg"
  },
  {
    "id": 76,
    "title": "Perfect Blue",
    "year": 1997,
    "director": "Satoshi Kon",
    "genres": [
      "Animation",
      "Thriller",
      "Mystery"
    ],
    "poster": ""
  },
  {
    "id": 77,
    "title": "Your Name",
    "year": 2016,
    "director": "Makoto Shinkai",
    "genres": [
      "Animation",
      "Romance",
      "Fantasy"
    ],
    "poster": ""
  },
  {
    "id": 78,
    "title": "Spirited Away",
    "year": 2001,
    "director": "Hayao Miyazaki",
    "genres": [
      "Animation",
      "Fantasy",
      "Adventure"
    ],
    "poster": ""
  },
  {
    "id": 79,
    "title": "Grave of the Fireflies",
    "year": 1988,
    "director": "Isao Takahata",
    "genres": [
      "Animation",
      "Drama",
      "War"
    ],
    "poster": ""
  },
  {
    "id": 80,
    "title": "Nightcrawler",
    "year": 2014,
    "director": "Dan Gilroy",
    "genres": [
      "Crime",
      "Thriller",
      "Drama"
    ],
    "poster": "https://www.elpelicultista.com/images/nightcrawler-poster.jpg"
  },
  {
    "id": 81,
    "title": "Zodiac",
    "year": 2007,
    "director": "David Fincher",
    "genres": [
      "Crime",
      "Mystery",
      "Thriller"
    ],
    "poster": "https://www.impawards.com/2007/posters/zodiac_xxlg.jpg"
  },
  {
    "id": 82,
    "title": "Nocturnal Animals",
    "year": 2016,
    "director": "Tom Ford",
    "genres": [
      "Drama",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 83,
    "title": "Donnie Darko",
    "year": 2001,
    "director": "Richard Kelly",
    "genres": [
      "Sci-Fi",
      "Mystery",
      "Thriller"
    ],
    "poster": ""
  },
  {
    "id": 84,
    "title": "Southpaw",
    "year": 2015,
    "director": "Antoine Fuqua",
    "genres": [
      "Drama",
      "Sport"
    ],
    "poster": "https://fr.web.img6.acsta.net/pictures/15/04/22/10/27/154916.jpg"
  },
  {
    "id": 85,
    "title": "Enemy",
    "year": 2013,
    "director": "Denis Villeneuve",
    "genres": [
      "Mystery",
      "Thriller"
    ],
    "poster": "https://www.impawards.com/intl/misc/2014/posters/enemy.jpg"
  },
  {
    "id": 86,
    "title": "Demolition",
    "year": 2015,
    "director": "Jean-Marc Vallée",
    "genres": [
      "Drama"
    ],
    "poster": "https://m.media-amazon.com/images/M/MV5BYmY3Yjc4M2YtNjViNC00OGE3LWFhMTYtMjlhMjVmMDA4ZWUwXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg"
  }
];
const KEYS = {watchlist:'cinephiles_v2_watchlist', ratings:'cinephiles_v2_ratings', reviews:'cinephiles_v2_reviews'};
const $ = (s) => document.querySelector(s);
const movieGrid=$('#movie-grid'), searchInput=$('#movie-search'), emptyMessage=$('#empty-message');
let activeFilter='All', authMode='signin';
function readStore(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v ?? fallback;}catch(e){return fallback;}}
function writeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(e){return false;}}
let watchlist=readStore(KEYS.watchlist,[]), ratings=readStore(KEYS.ratings,{}), reviews=readStore(KEYS.reviews,{});
const genres=['All',...new Set(movies.flatMap(m=>m.genres))].sort((a,b)=>a==='All'?-1:a.localeCompare(b));
function makeFilters(){const row=$('#filter-row');row.replaceChildren();genres.forEach(g=>{const b=document.createElement('button');b.type='button';b.className='filter-button'+(g===activeFilter?' active':'');b.textContent=g==='All'?'All films':g;b.addEventListener('click',()=>{activeFilter=g;makeFilters();renderMovies();});row.append(b);});}

// Poster lookup for films without a stored TMDB path:
// use the lead image from that film's exact Wikipedia article, and accept it
// only when the article identifies the requested film/year and the image is
// portrait-oriented like a theatrical poster. Never use arbitrary search images.
const posterLookupCache = new Map();
function loadImage(url){return new Promise(resolve=>{const probe=new Image();probe.onload=()=>resolve(probe.naturalHeight>probe.naturalWidth*1.22);probe.onerror=()=>resolve(false);probe.src=url;});}
async function findFilmPoster(movie){
  if(movie.poster)return movie.poster;
  if(posterLookupCache.has(movie.id))return posterLookupCache.get(movie.id);
  const task=(async()=>{
    try{
      const title=movie.title.replace(/^\((\d+)\)/,'$1');
      const endpoint='https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_'));
      const response=await fetch(endpoint,{headers:{'Accept':'application/json'}});
      if(!response.ok)return '';
      const page=await response.json();
      const description=String(page.description||'').toLowerCase();
      const extract=String(page.extract||'').toLowerCase();
      const year=String(movie.year);
      const identifiesFilm=description.includes('film') && (description.includes(year)||extract.includes(year+' film')||extract.includes(year+' '));
      const candidate=page.originalimage?.source||page.thumbnail?.source||'';
      if(!candidate||!identifiesFilm)return '';
      return await loadImage(candidate)?candidate:'';
    }catch(error){return '';}
  })();
  posterLookupCache.set(movie.id,task);
  return task;
}
function posterNode(movie,large=false){
  const wrap=document.createElement('div');wrap.className=large?'dialog-poster':'card-poster';
  const fallback=document.createElement('div');fallback.className='poster-fallback';fallback.textContent=movie.title;wrap.append(fallback);
  const addImage=(url)=>{if(!url)return;const img=document.createElement('img');img.src=url;img.alt=movie.title+' theatrical poster';img.loading='lazy';img.onerror=()=>img.remove();wrap.append(img);};
  if(movie.poster)addImage(movie.poster);
  else findFilmPoster(movie).then(addImage);
  return wrap;
}
function cardNode(movie){const card=document.createElement('article');card.className='movie-card';card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-label','Open details for '+movie.title);card.append(posterNode(movie));const meta=document.createElement('div');meta.className='movie-meta';const year=document.createElement('div');year.className='movie-year';year.textContent=movie.year;const title=document.createElement('h3');title.className='movie-title';title.textContent=movie.title;const director=document.createElement('p');director.className='movie-director';director.textContent=movie.director;const tags=document.createElement('p');tags.className='movie-genres';tags.textContent=movie.genres.join(' · ');const rating=document.createElement('p');rating.className='movie-rating';rating.textContent=ratings[movie.id]?'Your rating: '+ratings[movie.id]+'/10':'Not rated yet';meta.append(year,title,director,tags,rating);card.append(meta);card.addEventListener('click',()=>openMovie(movie));card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openMovie(movie);}});return card;}
function getSorted(list){const sort=$('#sort-select').value;return [...list].sort((a,b)=>sort==='title'?a.title.localeCompare(b.title):sort==='year-new'?b.year-a.year:sort==='year-old'?a.year-b.year:a.id-b.id);}
function renderMovies(){const q=searchInput.value.trim().toLowerCase();const list=movies.filter(m=>(activeFilter==='All'||m.genres.includes(activeFilter))&&[m.title,m.year,m.director,m.genres.join(' ')].join(' ').toLowerCase().includes(q));movieGrid.replaceChildren();getSorted(list).forEach(m=>movieGrid.append(cardNode(m)));emptyMessage.hidden=list.length>0;$('#result-count').textContent=list.length+' of '+movies.length+' films';$('#film-count').textContent=movies.length;}
function renderWatchlist(){const grid=$('#watchlist-grid'),items=movies.filter(m=>watchlist.includes(m.id));grid.replaceChildren();items.forEach(m=>grid.append(cardNode(m)));$('#watchlist-empty').hidden=items.length>0;}
function openMovie(movie){const root=$('#dialog-content');root.replaceChildren();const layout=document.createElement('div');layout.className='dialog-layout';layout.append(posterNode(movie,true));const info=document.createElement('div');info.className='dialog-info';const yr=document.createElement('p');yr.className='eyebrow';yr.textContent=movie.year+' · '+movie.genres.join(' / ');const title=document.createElement('h2');title.id='dialog-title';title.textContent=movie.title;const director=document.createElement('p');director.className='dialog-director';director.textContent='Directed by '+movie.director;const ratingLabel=document.createElement('label');ratingLabel.textContent='Your rating (1–10)';const rating=document.createElement('select');rating.id='movie-rating';rating.innerHTML='<option value="">Not rated</option>'+Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'/10</option>').join('');rating.value=ratings[movie.id]||'';ratingLabel.append(rating);const reviewLabel=document.createElement('label');reviewLabel.textContent='Your review';const review=document.createElement('textarea');review.id='movie-review';review.maxLength=1000;review.placeholder='Write a few thoughts about this film...';review.value=reviews[movie.id]||'';reviewLabel.append(review);const save=document.createElement('button');save.className='primary-link';save.type='button';save.textContent='Save rating & review';save.addEventListener('click',()=>{if(rating.value)ratings[movie.id]=Number(rating.value);else delete ratings[movie.id];if(review.value.trim())reviews[movie.id]=review.value.trim();else delete reviews[movie.id];const ok=writeStore(KEYS.ratings,ratings)&&writeStore(KEYS.reviews,reviews);$('#auth-message').textContent='';closeModal('movie-modal');renderMovies();renderWatchlist();if(!ok)alert('Could not save on this device. Check browser storage.');});const watch=document.createElement('button');watch.className='outline-button watch-toggle';watch.type='button';function setWatchText(){watch.textContent=watchlist.includes(movie.id)?'Remove from watchlist':'＋ Add to watchlist';}setWatchText();watch.addEventListener('click',()=>{watchlist=watchlist.includes(movie.id)?watchlist.filter(id=>id!==movie.id):[...watchlist,movie.id];writeStore(KEYS.watchlist,watchlist);setWatchText();renderWatchlist();});info.append(yr,title,director,ratingLabel,reviewLabel,save,watch);layout.append(info);root.append(layout);$('#movie-modal').hidden=false;}
function closeModal(id){$('#'+id).hidden=true;}
$('#movie-grid').addEventListener('click',()=>{});searchInput.addEventListener('input',renderMovies);$('#sort-select').addEventListener('change',renderMovies);

function setAuthMessage(message, isError=false){
  const node = $('#auth-message');
  node.textContent = message;
  node.style.color = isError ? '#ff9b91' : '';
}
function openAuth(){
  $('#auth-modal').hidden = false;
  setAuthMessage('Sign in or create your Cinephiles account with your email address.');
}
$('#auth-open').addEventListener('click', openAuth);

const firebaseAuth = (window.firebase && window.firebaseConfig)
  ? (function(){
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.firebaseConfig);
        return firebase.auth();
      } catch (error) {
        console.error('Firebase initialization failed:', error);
        return null;
      }
    })()
  : null;

function friendlyAuthError(error){
  const messages = {
    'auth/email-already-in-use': 'An account with this email already exists. Try signing in.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/weak-password': 'Choose a password with at least 6 characters.',
    'auth/user-not-found': 'No account was found with that email. Create an account first.',
    'auth/wrong-password': 'That password is incorrect. Please try again.',
    'auth/invalid-credential': 'Email or password is incorrect. Please try again.',
    'auth/too-many-requests': 'Too many attempts. Please wait a while and try again.',
    'auth/network-request-failed': 'Network issue. Check your internet connection and try again.'
  };
  return messages[error.code] || 'Something went wrong. Please try again.';
}

if (firebaseAuth) {
  firebaseAuth.onAuthStateChanged(user => {
    $('#user-label').textContent = user ? (user.displayName || user.email) : 'Guest';
    $('#auth-open').hidden = !!user;
    $('#sign-out').hidden = !user;
    if (user) {
      $('#auth-modal').hidden = true;
      setAuthMessage('Signed in successfully.');
    }
  });
} else {
  setAuthMessage('Firebase could not start. Check your internet connection and firebase-config.js.');
}

$('#sign-out').addEventListener('click', async () => {
  if (!firebaseAuth) return setAuthMessage('Firebase is not initialized.', true);
  try { await firebaseAuth.signOut(); }
  catch (error) { alert(friendlyAuthError(error)); }
});

document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.dataset.close)));
document.querySelectorAll('.modal-backdrop').forEach(bg=>bg.addEventListener('click',e=>{if(e.target===bg)bg.hidden=true;}));
document.querySelectorAll('.auth-tab').forEach(b=>b.addEventListener('click',()=>{authMode=b.dataset.mode;document.querySelectorAll('.auth-tab').forEach(x=>x.classList.toggle('active',x===b));$('#auth-title').innerHTML=authMode==='signin'?'Welcome <span>back.</span>':'Join <span>Cinephiles.</span>';$('#auth-form button').innerHTML=authMode==='signin'?'Sign in <span>↗</span>':'Create account <span>↗</span>';$('#auth-password').autocomplete=authMode==='signin'?'current-password':'new-password';}));
$('#auth-form').addEventListener('submit', async e => {
  e.preventDefault();
  if (!firebaseAuth) return setAuthMessage('Firebase is not connected. Check firebase-config.js and reload.', true);
  const email = $('#auth-email').value.trim();
  const password = $('#auth-password').value;
  const submit = $('#auth-form button[type="submit"]');
  submit.disabled = true;
  setAuthMessage(authMode === 'signin' ? 'Signing in…' : 'Creating your account…');
  try {
    if (authMode === 'signup') {
      await firebaseAuth.createUserWithEmailAndPassword(email, password);
    } else {
      await firebaseAuth.signInWithEmailAndPassword(email, password);
    }
    setAuthMessage('Success! You are signed in.');
  } catch (error) {
    setAuthMessage(friendlyAuthError(error), true);
  } finally {
    submit.disabled = false;
  }
});

$('#password-reset').addEventListener('click', async () => {
  if (!firebaseAuth) return setAuthMessage('Firebase is not initialized.', true);
  const email = $('#auth-email').value.trim();
  if (!email) return setAuthMessage('Enter your email address above first, then tap Forgot password again.', true);
  try {
    await firebaseAuth.sendPasswordResetEmail(email);
    setAuthMessage('Password reset email sent. Check your inbox (and spam folder).');
  } catch (error) {
    setAuthMessage(friendlyAuthError(error), true);
  }
});
makeFilters();renderMovies();renderWatchlist();
