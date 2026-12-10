'use client';

import { useState } from 'react';

interface Album {
  id: number;
  title: string;
  artist: string;
  year: string;
  genre: string;
  image: string;
  spotify: string;
  apple: string;
  youtube: string;
}

const albums: Album[] = [
  {
    id: 1,
    title: "Heavy Serenade",
    artist: "NMIXX",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/01_26_HeavySerenade_NMIXX.jpg",
    spotify: "https://open.spotify.com/album/0TOh2mF9pf00hxvePxpJFj",
    apple: "https://music.apple.com/kr/album/heavy-serenade-ep/1892954835",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_md4y1seQXLJ2UE-1bsVLeCjP4QvIbl4kM",
  },

  {
    id: 2,
     title: "Re-Make",
    artist: "Hyelyn Joo",
    year: "2025",
    genre: "Jazz",
    image: "/covers/02_25_ReMake_HyelynJoo.jpg",
    spotify: "https://open.spotify.com/album/7qjuU5f7Wh5XZ3OcCzOpOp",
    apple: "https://music.apple.com/kr/album/re-make/1852983533",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_kUtX0HHK6V3qJ4OkGtMpgzMBdxkDhoSFo",
  },

{
    id: 3,
    title: "WDA (Whole Different Animal)",
    artist: "aespa",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/03_26_WDA_aespa.jpg",
    spotify: "https://open.spotify.com/album/1zL6cXyNIMtyJtmj99fkSS",
    apple: "https://music.apple.com/kr/album/wda-whole-different-animal-feat-g-dragon-single/1894805931",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mGeBxJvlcXi_IDqkhzf-IPZRjkmGbr1X0",
  },

    {
    id: 4,
    title: "Say Yes!",
    artist: "FIFTY FIFTY & WeiBird",
    year: "2026",
    genre: "Mandopop",
    image: "/covers/04_26_SayYes!_FIFTYFIFTY.jpg",
    spotify: "https://open.spotify.com/album/0S7fk4aShJaOKaWz5iMjjp",
    apple: "https://music.apple.com/kr/album/say-yes-single/1889709882",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mPVkvbZjVxrFIB9lSgYC54gOrjhUSyp1o",
  },
    {
    id: 5,
    title: "Armageddon",
    artist: "aespa",
    year: "2024",
    genre: "K-Pop",
    image: "/covers/05_2024_Armageddon_aespa.webp",
    spotify: "https://open.spotify.com/album/3gHhPm8z8tid1kvpniUKuK",
    apple: "https://music.apple.com/kr/album/armageddon-the-1st-album/1745285216",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_lZOwc-leIEDyAvoSVhtHj4gNixHkQp6LI",
  },
    {
    id: 6,
    title: "The Chase",
    artist: "Hearts2Hearts",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/06_25_TheChase_H2H.webp",
    spotify: "https://open.spotify.com/album/2IjkSbisATTpSpVIlFVNkN",
    apple: "https://music.apple.com/kr/album/the-chase-single/1796402197",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mQaENdVi8R0G0p8Ha5r0dEr7hio8TiAhE",
  },
    {
    id: 7,
    title: "Bubee",
    artist: "ILLIT",
    year: "2026",
    genre: "J-Pop",
    image: "/covers/07_26_Bubee_ILLIT.webp",
    spotify: "https://open.spotify.com/album/7svAQjE0MysOpOEQRHD9D2",
    apple: "https://music.apple.com/kr/album/bubee-single/1890111381",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_l72KrfxAZhAed05BAhjrqNByJzD6J-6sA",
  },
   {
    id: 8,
    title: "Russian Roulette",
    artist: "Red Velvet",
    year: "2016",
    genre: "K-Pop",
    image: "/covers/08_16_RussianRoulette_RV.webp",
    spotify: "https://open.spotify.com/album/6MNlcai3skKLKv5syzFwC3",
    apple: "https://music.apple.com/kr/album/russian-roulette-the-3rd-mini-album/1151001050",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_msl4-ISMgc59nywaeB1A3WSt3Ei-MugeA",
  },
    {
    id: 9,
    title: "Imperfect-I'mperfect",
    artist: "FIFTY FIFTY",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/09_26_Imperfect-I'mperfect_FIFTYFIFTY.webp",
    spotify: "https://open.spotify.com/album/5swL0neEWqHIorlT8qTk2p",
    apple: "https://music.apple.com/kr/album/imperfect-imperfect-ep/6770401101",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_n4JT8cOSu1bp4nE8nRLJJ_lGVeZRU5GlM",
  },
   {
    id: 10,
    title: "Summer Tales",
    artist: "Lacuna",
    year: "2022",
    genre: "Rock",
    image: "/covers/10_22_SummerTales_Lacuna.webp",
    spotify: "https://open.spotify.com/album/4zOhFGKRXA7Mwe6c0sJRXD",
    apple: "https://music.apple.com/kr/album/summer-tales-ep/1610978557",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nZX1dicP-Fvs-PETeiLNy51d-Z9XgFMsI",
  },
   {
    id: 11,
    title: "Recipe of Summer",
    artist: "Jang kiki",
    year: "2025",
    genre: "R&B/Soul",
    image: "/covers/11_25_ReciptofSummer_Jangkiki.webp",
    spotify: "https://open.spotify.com/album/6KH3ojIirdLY8LaZdw7ft8",
    apple: "https://music.apple.com/kr/album/recipe-of-summer-ep/1828841860",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nMYVZ0fNxpYZPxbegFlj8veP3Tk-R4PGY",
  },
   {
    id: 12,
    title: "summer flows 0.02",
    artist: "wave to earth",
    year: "2020",
    genre: "Alternative",
    image: "/covers/12_20_summerflows0.02_wavetoearth.webp",
    spotify: "https://open.spotify.com/album/5wRgLTi838V7ZE7PXGfCS9",
    apple: "https://music.apple.com/kr/album/summer-flows-0-02-ep/1781856626",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mW2-HLlOsPoHUnVyM5KS1FOBHoN1xKYnM",
  },
    {
    id: 13,
    title: "How Sweet",
    artist: "NewJeans",
    year: "2024",
    genre: "K-Pop",
    image: "/covers/13_24_howsweet_newjeans.webp",
    spotify: "https://open.spotify.com/album/0EhZEM4RRz0yioTgucDhJq",
    apple: "https://music.apple.com/kr/album/how-sweet/1744448415",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_l0nFJiyQV7ZaVmRh1gW9g1tk3UANGUipc",
  },
    {
    id: 14,
    title: "Moment",
    artist: "Peggy Gou",
    year: "2019",
    genre: "Dance",
    image: "/covers/14_19_Moment_PeggyGou.webp",
    spotify: "https://open.spotify.com/album/0bYW9weJ7SXRaBFbWuBQeI",
    apple: "https://music.apple.com/us/album/starry-night/1677874605",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_l_amcZbkTjO0-zUm8Q1WzIDXZTAjyFIJ8",
  },
   {
    id: 15,
    title: "SUPER REAL ME",
    artist: "ILLIT",
    year: "2024",
    genre: "K-Pop",
    image: "/covers/15_24_SRM_ILLIT.webp",
    spotify: "https://open.spotify.com/album/6irebIc6UO8fN0jl4UlzBS",
    apple: "https://music.apple.com/us/album/super-real-me-ep/1734500886",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mMXS9WvSvyWnDxL1kysT1lwo_HjlLd6d8",
  },
   {
    id: 16,
    title: "Toki Yo Tomare",
    artist: "ILLIT",
    year: "2025",
    genre: "J-Pop",
    image: "/covers/16_25_TYT_ILLIT.webp",
    spotify: "https://open.spotify.com/album/31H9k0JQ0gQBO0PbhP52w8",
    apple: "https://music.apple.com/us/album/toki-yo-tomare-ep/1833184647",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_lKdGaJHXqZiC1oFpChKnxLlnCoSsbLaLE",
  },
   {
    id: 17,
    title: "NOT CUTE ANYMORE",
    artist: "ILLIT",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/17_25_NCA_ILLIT.webp",
    spotify: "https://open.spotify.com/album/6wKHLrZczZAhDVsMEG4JXt",
    apple: "https://music.apple.com/us/album/not-cute-anymore-single/1849105513",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_m22yyMNSqCGR5lMlu6aDGpBC9lyvnU9gM",
  },
   {
  id: 18,
  title: "Fire From The Hip",
  artist: "Finn Wolfhard",
  year: "2026",
  genre: "Rock",
  image: "/covers/18_26_FFTH_Finn.webp",
  spotify: "https://open.spotify.com/album/43mE12XfH3PQ7iX3mPj2Ri",
  apple: "https://music.apple.com/us/album/follow/1891844033?i=1891844356",
  youtube: "https://music.youtube.com/playlist?list=OLAK5uy_lcE9mBAKAVjXKHsh9GdIUatmY882uLqPU",
},
 {
  id: 19,
  title: "Epiphyllum Oxypetalum",
  artist: "Pictured Resort",
  year: "2026",
  genre: "R&B/Soul",
  image: "/covers/19_26_EO_PR.webp",
  spotify: "https://open.spotify.com/album/4OAGFbosMJpt2ALr1CDNIb?highlight=spotify:track:03gP5McXfMABal7NwfmCCM",
  apple: "https://music.apple.com/us/album/half-ice-half-fire/6768536645?i=6768536646",
  youtube: "https://music.youtube.com/playlist?list=OLAK5uy_loHLXxQ_y2jj6S6jpurkwbvInMZqoZToY",
},
 {
  id: 20,
  title: "Odd",
  artist: "SHINee",
  year: "2015",
  genre: "K-Pop",
  image: "/covers/20_15_Odd_SHINee.webp",
  spotify: "https://open.spotify.com/album/47zSQLQWjPLmiEbCpOOEJa",
  apple: "https://music.apple.com/us/album/odd-the-4th-album/994425103",
  youtube: "https://music.youtube.com/playlist?list=OLAK5uy_l0u4P1Iu9M1DjLfosZiEuTnzLTlMQQb-o",
},
{
    id: 21,
    title: "Velvet Summer",
    artist: "Red Velvet",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/21_26_VS_RV.webp",
    spotify: "https://open.spotify.com/album/0AzIvsw9Pq9De3vYFA01Rr",
    apple: "https://music.apple.com/us/album/velvet-summer-summer-mini-album-ep/6794291724",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_luZ0dBAFj-7vopQcxhIh7XaS2xaTPt0aY",
  },
  {
    id: 22,
    title: "If I'm with you",
    artist: "George, MINNIE",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/22_26_iiwy_gM.webp",
    spotify: "https://open.spotify.com/album/3AzI8LdP4LZ9wHRMqV3V2B",
    apple: "https://music.apple.com/us/album/if-im-with-you-single/6789457894",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nIKXalu2-9ACB9A6ebwEeiL5dd827wF-c",
  },
  {
    id: 23,
    title: "Wave",
    artist: "Antonio Carlos Jobim",
    year: "1967",
    genre: "Jazz",
    image: "/covers/23_67_wave_ACJ.webp",
    spotify: "https://open.spotify.com/album/5SSyex1jdJe9h3lbqESv1T",
    apple: "https://music.apple.com/us/album/wave/1484688152",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mMP_Lfy2IRk0Cw-prxQaEv9y2y-yVIURM",
  },
  {
    id: 24,
    title: "WhyKiiiKiii",
    artist: "KiiiKiii",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/24_Whykk_kk.jpeg",
    spotify: "https://open.spotify.com/album/5k18hWGQBeS8a0CchCJrf6",
    apple: "https://music.apple.com/us/album/whykiiikiii-ep/6796609538",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mgWhcdaHMjhs_2Qx7uAzxCwAIEyDpWjs0",
  },
    {
    id: 25,
    title: "LOVE DIVE",
    artist: "IVE",
    year: "2022",
    genre: "K-Pop",
    image: "/covers/25_22_LV_IVE.webp",
    spotify: "https://open.spotify.com/album/1AFVTHHm7kKoQ6Rgb25x3p",
    apple: "https://music.apple.com/us/album/love-dive-single/1616804151",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_n9Gf23ypkJ2x-xlXveQpPNh-tQEOt5psg",
  },
    {
    id: 26,
    title: "TUNE & PLAY",
    artist: "TUIDE",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/26_26_TP_TUIDE.webp",
    spotify: "https://open.spotify.com/album/6ctU4KzuUCZk9ZR8n0p6FN",
    apple: "https://music.apple.com/us/album/sun-kiss/6795782851",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_klafA1YFfIX7zxavXzsZbcb1kB3hYzvZ0",
  },
    {
    id: 27,
    title: "LOOP",
    artist: "Yves",
    year: "2024",
    genre: "K-Pop",
    image: "/covers/27_24_LOOP_Yves.webp",
    spotify: "https://open.spotify.com/album/1j8kzYnKuztDWliT8V8Qto",
    apple: "https://music.apple.com/us/album/loop-ep/1748507366",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mVu2bz7F9pqhT0X_vNMriH3rfeHzy6UzM",
  },
  {
    id: 28,
    title: "Soft Error",
    artist: "Yves",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/28_25_SE_Yves.webp",
    spotify: "https://open.spotify.com/album/1FKp8rzndJTPygzxV8rq98",
    apple: "https://music.apple.com/us/album/soft-error-ep/1827426894",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_l758208lN6L3ERFyWzXjhiiWLek5oVTBo",
  },
  {
    id: 29,
    title: "Less than a Lover",
    artist: "JENNIE",
    year: "2026",
    genre: "Pop",
    image: "/covers/29_26_LtaL_JN.webp",
    spotify: "https://open.spotify.com/album/5ROqmKvvTaQ9IOHlElStj2",
    apple: "https://music.apple.com/us/album/less-than-a-lover/6793277024",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nhJUUf2HaUZgNueaYN_EG4-MNhy71UT3U",
  },
  {
    id: 30,
    title: "Fallen Angel",
    artist: "JENNIE",
    year: "2026",
    genre: "Pop",
    image: "/covers/30_26_FA_JN.webp",
    spotify: "https://open.spotify.com/album/65w21mMPOHN63hNU5z1FYL",
    apple: "https://music.apple.com/us/album/fallen-angel/6804046952",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_lN4YSvus-9hFswCW9EQfjK-0h2XIn9DQ0",
  },
  {
    id: 31,
    title: "new trick",
    artist: "ROSÉ",
    year: "2026",
    genre: "Pop",
    image: "/covers/31_26_nt_ROSE.webp",
    spotify: "https://open.spotify.com/album/4HrG5QKffOfqTOoaSnAcq3",
    apple: "https://music.apple.com/us/album/new-trick/6812894902",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nxJ96ehbyX2b6i2xi0kq8YDNvNExvtUgM",
  },
  {
    id: 32,
    title: "Skibidi",
    artist: "Girls' Generation-HRS",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/32_26_Skibidi_HRS.webp",
    spotify: "https://open.spotify.com/album/1gOc9AX3LDW6Q84YCDO0Wq",
    apple: "https://music.apple.com/us/album/skibidi/6803731727",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_lbWtStmXPf_DV3hS4qaIAdnYcJ7L1l96k",
  },
  {
    id: 33,
    title: "Looks Can Kill",
    artist: "IVE",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/33_26_LCK_IVE.webp",
    spotify: "https://open.spotify.com/album/0Vq9KyuTQg7Wo1NJfXwyTm",
    apple: "https://music.apple.com/us/album/looks-can-kill/6822369065",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_k5b4-J3_AKPkCbd5KdGrWQ4q5XR9Dlz8M",
  },
  {
    id: 34,
    title: "NEON",
    artist: "A2O & A2O LITE",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/34_26_NEON_A2O.webp",
    spotify: "https://open.spotify.com/album/4LcuVwt8mIj0SIoWQqnDkd",
    apple: "https://music.apple.com/us/album/neon/6820428726",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mED9K-r1MWHYKBFcbTpn_DgEQ8HgKPnsI",
  },
  {
    id: 35,
    title: "Delulu Pack",
    artist: "KiiiKiii",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/35_26_delulu_KK.webp",
    spotify: "https://open.spotify.com/album/4TLi6XAREzVWWkgtMQagJc",
    apple: "https://music.apple.com/us/album/delulu-pack-ep/1866860579",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_niDXY6ppq697_xZEdJ9B7ltpp9iy5LhoM",
  },
  {
    id: 36,
    title: "DANCING ALONE (PARKMOONCHI Mix).zip",
    artist: "KiiiKiii",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/36_25_DA_KK.webp",
    spotify: "https://open.spotify.com/album/1SrurTNG8Dgx3St8pogUtV",
    apple: "https://music.apple.com/us/album/dancing-alone-parkmoonchi-mix-zip-ep/1833154691",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_m86SZu6WBLb4wRS4v3PDfwUqj1PnilbSM",
  },
  {
    id: 37,
    title: "UNCUT GEM",
    artist: "KiiiKiii",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/37_25_UCG_KK.webp",
    spotify: "https://open.spotify.com/album/588Ulu7KPAbdzX2arvqAnt",
    apple: "https://music.apple.com/us/album/uncut-gem-ep/1800872866",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nTZlQJWwMFdbgVDqFqEY2v5DQje2qEGDg",
  },
  {
    id: 38,
    title: "Aerotherapy",
    artist: "oftheblue",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/38_26_AT_otb.webp",
    spotify: "https://open.spotify.com/album/66pJWeAzkxLJ83YQmoVMry",
    apple: "https://music.apple.com/us/album/aerotherapy-single/6832663228",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_n5-aPQ25bXAu-HykdBN5RrpVIhxXt6S-4",
  },
  {
    id: 39,
    title: "NA-sty",
    artist: "NAYEON",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/39_26_NA_NA.webp",
    spotify: "https://open.spotify.com/album/51rRu095tBKzJNUCZJRhTF",
    apple: "https://music.apple.com/us/album/baby-angel/6828812151",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nYaWjCLA6jfWGsYksX9uKBdVhef2sHbk0",
  },
  {
    id: 40,
    title: "Love Got Me Ooh",
    artist: "A2O MAY & A2O",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/40_26_LGMO_A20MAY.webp",
    spotify: "https://open.spotify.com/album/1EmfhyS1btZFBq3RbxUn9b",
    apple: "https://music.apple.com/us/album/love-got-me-ooh-ep/6788713890",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_lIUiw9sU_5SHPABp4cTEnd2MnaZT8Ozms",
  },
  {
    id: 41,
    title: "I've IVE",
    artist: "IVE",
    year: "2023",
    genre: "K-Pop",
    image: "/covers/41_23_Ive_IVE.webp",
    spotify: "https://open.spotify.com/album/0HDHNz6LfL46dbl9pG51g4",
    apple: "https://music.apple.com/us/album/ive-ive/1680047093",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mufA6hBJcnOnOO5S3Zb8E7H6AK_tMSy3o",
  },
  {
    id: 42,
    title: "BANG BANG",
    artist: "IVE",
    year: "2026",
    genre: "K-Pop",
    image: "/covers/42_26_BB_IVE.webp",
    spotify: "https://open.spotify.com/album/5tBbxrd5aHP9Q8pv50pQgY",
    apple: "https://music.apple.com/us/album/bang-bang-single/1872627662",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_kSs-p39tDVTgSC24BF67UPIshyNjRjbFQ",
  },
  {
    id: 43,
    title: "IVE SECRET",
    artist: "IVE",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/43_25_IS_IVE.webp",
    spotify: "https://open.spotify.com/album/1rhedhcbhR9KQcFTSQ6sli",
    apple: "https://music.apple.com/us/album/ive-secret-ep/1831903462",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_krr30gFC6tosiB4NL1_TDVE-v0j-RG5uk",
  },
  {
    id: 44,
    title: "IVE EMPATHY",
    artist: "IVE",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/44_25_IE_IVE.webp",
    spotify: "https://open.spotify.com/album/0YaLbDxHTeZLT3CpDunKuT",
    apple: "https://music.apple.com/us/album/ive-empathy-ep/1789740675",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_nf9SJ3zB4g9BgNbkmqyoZ69vZjANcJlSY",
  },
  {
    id: 45,
    title: "REBEL HEART",
    artist: "IVE",
    year: "2025",
    genre: "K-Pop",
    image: "/covers/45_25_RH_IVE.webp",
    spotify: "https://open.spotify.com/album/0Facfeed2mATsDICeHBIz1",
    apple: "https://music.apple.com/us/album/rebel-heart-single/1786710182",
    youtube: "https://music.youtube.com/playlist?list=OLAK5uy_mw52p7P1m0FOIPVd7veyiygStW4ipFGds",
  },
  ];

const PER_PAGE = 20;

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const [selected, setSelected] = useState<Album | null>(null);

  const totalPages = Math.ceil(albums.length / PER_PAGE);
  const start = currentPage * PER_PAGE;
   const slice = [...albums].reverse().slice(start, start + PER_PAGE);

  return (
    <main style={{ background: '#F8F8F6', minHeight: '100vh', fontFamily: 'Pretendard, -apple-system, sans-serif' }}>

      {/* 네비게이션 */}
      <nav style={{
        display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end',
        padding: '56px 40px 48px', borderBottom: '0.5px solid rgba(0,0,0,0.1)',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0a0b0b" strokeWidth="1.5" style={{ cursor: 'pointer' }}>
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
      </nav>

      {/* 그리드 */}
      <div style={{ padding: '32px 40px' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '24px 16px',
        }}>
          {slice.map((album) => (
            <div
              key={album.id}
              onClick={() => setSelected(album)}
              style={{ cursor: 'pointer' }}
            >
              <div
                style={{ position: 'relative', aspectRatio: '1', borderRadius: '16px', overflow: 'hidden' }}
                className="album-item"
              >
                <img
                  src={album.image}
                  alt={album.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.style.background = '#ddd';
                  }}
                />
                <div className="hover-info" style={{
                  position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                  justifyContent: 'space-between', padding: '14px', opacity: 0,
                  transition: 'opacity 0.35s ease', background: 'transparent', transform: 'inherit',
                }}>
                  <div>
                    <div style={{ fontFamily: 'Baumans, Pretendard, sans-serif', fontSize: '21px', color: '#ffffff', letterSpacing: '0.06em', marginBottom: '3px' }}>{album.year}</div>
                    <div style={{ fontFamily: 'Baumans, Pretendard, sans-serif', fontSize: '28px', fontWeight: 500, color: '#fff' }}>{album.artist}</div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {album.spotify && (
                      <a href={album.spotify} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: '#0a0b0b', fontSize: '13px' }}>
                        S
                      </a>
                    )}
                    {album.apple && (
                      <a href={album.apple} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: '#0a0b0b', fontSize: '13px' }}>
                        A
                      </a>
                    )}
                    {album.youtube && (
                      <a href={album.youtube} target="_blank" rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: '#0a0b0b', fontSize: '13px' }}>
                        Y
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <p style={{ fontSize: '16px', color: '#0a0b0b', fontWeight: 500, textAlign: 'center', marginTop: '10px', letterSpacing: '0.01em', fontFamily: 'Baumans, Pretendard, sans-serif' }}>{album.title}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 페이지네이션 */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 40px 28px' }}>
        <span style={{ fontSize: '11px', color: '#aaa' }}>
          {start + 1}–{Math.min(start + PER_PAGE, albums.length)} / {albums.length} covers
        </span>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <button onClick={() => setCurrentPage(p => Math.max(0, p - 1))} disabled={currentPage === 0}
            style={{ fontFamily: 'Pretendard, sans-serif', fontSize: '11px', color: '#999', background: 'none', border: 'none', padding: '6px 10px', cursor: 'pointer', opacity: currentPage === 0 ? 0.3 : 1 }}>
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i} onClick={() => setCurrentPage(i)}
              style={{ fontFamily: 'Pretendard, sans-serif', fontSize: '11px', color: currentPage === i ? '#0a0b0b' : '#bbb', fontWeight: currentPage === i ? 600 : 400, background: 'none', border: 'none', padding: '6px 10px', cursor: 'pointer' }}>
              {i + 1}
            </button>
          ))}
          <button onClick={() => setCurrentPage(p => Math.min(totalPages - 1, p + 1))} disabled={currentPage === totalPages - 1}
            style={{ fontFamily: 'Pretendard, sans-serif', fontSize: '11px', color: '#999', background: 'none', border: 'none', padding: '6px 10px', cursor: 'pointer', opacity: currentPage === totalPages - 1 ? 0.3 : 1 }}>
            →
          </button>
        </div>
      </div>

      {/* 푸터 */}
      <footer style={{
        background: '#F8F8F6', borderTop: '0.5px solid rgba(0,0,0,0.1)',
        padding: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
      }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 400, lineHeight: 1.7, letterSpacing: '0.04em', color: '#0a0b0b', marginBottom: '14px' }}>
            Album Cover Archive
          </div>
          <div style={{ fontSize: '11px', color: '#aaa', lineHeight: 1.7, maxWidth: '380px' }}>
            This website is operated for non-commercial purposes only.<br />
            All rights to the images belong to their respective owners.
          </div>
        </div>
        <div style={{ fontSize: '11px', color: '#bbb', textAlign: 'right', lineHeight: 2 }}>
          © 2026 Album Cover Archive<br />
          Instagram
        </div>
      </footer>

      {/* 상세 오버레이 */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(248,248,246,0.55)',
            backdropFilter: 'blur(28px)', WebkitBackdropFilter: 'blur(28px)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            gap: '22px', animation: 'fadeIn 0.4s ease',
          }}>
          <button onClick={() => setSelected(null)}
            style={{ position: 'absolute', top: '28px', left: '36px', background: 'none', border: 'none', cursor: 'pointer', color: '#0a0b0b', fontFamily: 'Pretendard, sans-serif', fontSize: '12px', letterSpacing: '0.04em' }}>
            ✕ Close
          </button>
          <div
            onClick={e => e.stopPropagation()}
            style={{ width: 'min(60vh, 80vw)', aspectRatio: '1', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', animation: 'scaleIn 0.5s cubic-bezier(0.16,1,0.3,1)' }}>
            <img src={selected.image} alt={selected.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
          <div onClick={e => e.stopPropagation()} style={{ fontFamily: 'Baumans, Pretendard, sans-serif', textAlign: 'center', animation: 'slideIn 0.5s cubic-bezier(0.16,1,0.3,1) 0.1s both' }}>
            <div style={{ fontSize: '16px', fontWeight: 500, color: '#0a0b0b' }}>{selected.title}</div>
            <div style={{ fontSize: '12px', color: '#777', marginTop: '4px' }}>
              {selected.artist} · {selected.year} · {selected.genre}
            </div>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '14px' }}>
              {[
                { href: selected.spotify, label: 'Spotify' },
                { href: selected.apple, label: 'Apple Music' },
                { href: selected.youtube, label: 'YouTube Music' },
              ].map(({ href, label }) => href && (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#0a0b0b', textDecoration: 'none', borderBottom: '0.5px solid rgba(0,0,0,0.4)', paddingBottom: '2px' }}>
                  {label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        @import url('https://fonts.googleapis.com/css2?family=Baumans&display=swap');
        .album-item { transition: transform 0.3s ease; overflow: hidden; }
        .album-item:hover { transform: scale(0.93); }
        .album-item:active { transform: scale(0.98); }
        .album-item img { transition: filter 0.35s ease; }
        .album-item:hover img { filter: grayscale(100%); }
        .album-item:active img { filter: grayscale(0%); }
        .album-item:hover .hover-info { opacity: 1 !important; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { transform: scale(0.96); } to { transform: scale(1); } }
        @keyframes slideIn { from { transform: translateX(24px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
      `}</style>
    </main>
  );
}
