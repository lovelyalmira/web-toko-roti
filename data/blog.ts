export interface BlogPost {
   id: number;
   title: string;
   slug: string;
   date: string;
   excerpt: string;
   content: string;
   category: string;
 }
  export const blogPosts: BlogPost[] = [
   {
     id: 1,
     title: "Testimoni – Produk Bakery Mamira",
     slug: "Produk-Bakery-Mamira",
     date: "2024-03-15",
     excerpt: "Roti dari Mamira selalu fresh, lembut, dan aromanya wangi banget. Favorit keluarga!",
     content: `
     "Roti dari Mamira selalu fresh dan lembut banget. Rasanya nggak kalah dengan bakery terkenal, tapi lebih terjangkau. Favoritku roti isi coklatnya, lumer di mulut dan aromanya wangi sekali. Setiap kali beli selalu cepat habis karena keluarga juga suka. Benar-benar bakery yang wajib dicoba!"
   `,
   category: "Bakery"
   },
   {
     id: 2,
     title: "Testimoni – Cake Mamira",
     slug: "Cake-Mamira",
     date: "2024-03-20",
     excerpt: "Cake Mamira moist, lembut, dan dekorasinya cantik. Cocok banget untuk momen spesial.",
     content: `
    "Cake buatan Mamira bener-bener juara! Teksturnya moist, lembut, dan manisnya pas banget. Aku pesan untuk ulang tahun kemarin, hasilnya cantik sekali, dekorasinya rapi, dan semua tamu memuji rasanya. Mamira memang tahu cara bikin cake yang bikin momen jadi lebih spesial."
     `,
     category: "Cake"
   },
   {
    id: 3,
     title: "Testimoni – Pudding art Mamira",
     slug: "Pudding-art-Mamira",
     date: "2024-03-20",
     excerpt: "Pudding art Mamira bagaikan lukisan hidup—indah dilihat, enak disantap",
     content: `
    "Pudding art dari Mamira itu luar biasa indah, kayak karya seni yang bisa dimakan. Hiasan bunganya terlihat seperti lukisan hidup, detail banget dan penuh warna. Tapi bukan cuma cantik, rasanya juga super enak, segar, dan manisnya pas. Jarang ada pudding yang bisa memadukan seni dan rasa sesempurna ini."
     `,
     category: "Pudding art"
   },
   {
    id: 4,
     title: "Testimoni – Bakery Mamira",
     slug: "Bakery-Mamira",
     date: "2024-03-20",
     excerpt: "Rotinya empuk, isiannya melimpah, dan selalu bikin nagih untuk repeat order.",
     content: `
    "Bakery Mamira selalu jadi pilihan andalan kalau lagi pengen cemilan manis. Rotinya empuk, isiannya melimpah, dan variannya banyak banget jadi nggak pernah bosen. Selain enak, rotinya juga tahan lama dan tetap lembut meski disimpan. Pokoknya bikin nagih dan selalu pengen repeat order!"
     `,
     category: "Bakery"

   }
   
];
