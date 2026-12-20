// Google reviews, copied word for word from the Google Business listing.
// To add a new review, add an entry at the top of the list and update
// GOOGLE_REVIEW_COUNT below.

export type Review = {
  name: string;
  rating: number;
  text: string;
};

export const GOOGLE_RATING = 5.0;
export const GOOGLE_REVIEW_COUNT = 9;

// Public Google Maps listing for the school.
export const GOOGLE_LISTING_URL =
  "https://maps.google.com/?cid=11857559036113313366";

export const reviews: Review[] = [
  {
    name: "Poppy Jones",
    rating: 5,
    text: "I've had the fortune to have Michael teaching my daughter to play piano. He's fabulously patient, fairly priced and naturally good with children. I highly recommend him for any piano/guitar lessons.\n\n💚",
  },
  {
    // Google name "dany c"; she signed the review "Dana A., Plymouth",
    // so her signature (without the town) is shown as the name.
    name: "Dana A.",
    rating: 5,
    text: "Michael has been teaching my two sons 9 y. - piano and 14 y. - guitar for almost 3 years now. My boys really enjoy each lesson with Michael and are progressing nicely. Their confidence is growing and are happy to perform in front of audience. Michael is extremely patient, creative, versatile teacher with very good knowledge and understanding of different musical styles. He tries hard to keep my boys enthusiastic about their music and creativity. Sharing music and talking about music is important part of their everyday lives. During lockdown we had to transfer our lessons to zoom but that did not affect Michael's ability to deliver excellent lessons as usual.",
  },
  {
    name: "Martha Nash",
    rating: 5,
    text: "I have been playing guitar for many years, and wanted to learn more about theory, using both keyboard and guitar. Michael asked me how much I already knew and went through the basics in a way that was logical and flowing, at a pace that was right for me. He has a very good understanding of talking about theoretical concepts in a way I can relate to, and was patient when I asked him questions. Highly recommended to all!",
  },
  {
    name: "Edward Howard",
    rating: 5,
    text: "I needed tuition for Grade 5 theory so as to be able to progress further with performance exams.\n\nMichael taught me on line and I found him clear, patient, and friendly.\n\nI got a distinction in my exam on eight months tuition from a standing start and I would not have achieved this without Michael's help.\n\nRecommended",
  },
  {
    name: "Elisabetta",
    rating: 5,
    text: "Michael is a patient, empathic and attentive teacher. I did some guitar classes with him and he was able to understand my strengths and give me advice on what I was doing right and wrong, always with a great deal of respect. He also has a lot of knowledge about music theory, and you can easily tell that music is his passion. I would recommend him to anyone who wants to learn an instrument or improve their music skills.",
  },
  {
    name: "Annika Hamalainen",
    rating: 5,
    text: "As a complete beginner, I really like Michael's teaching style. He explains everything very clearly, patiently, and in a highly personalised way. He tries to understand my interests, as well as my preferences when it comes to theory vs. practice, so the balance has been just right for me. I can definitely recommend his classes to anyone that would like to learn to play the guitar.",
  },
  {
    name: "Ricky Burke",
    rating: 5,
    text: "Michael takes an attentive interest in my learning and builds lessons around music and theory aligned with my existing interests, while maintaining a trajectory to develop my core skills. Michael’s conversational approach reveals a love for music matched in an enthusiasm for teaching. Sessions are always a pleasure.",
  },
  {
    name: "Camsell Downing",
    rating: 5,
    text: "Michael is a great teacher with an in depth knowledge of music, his approach mixes improvisation and practiced music in a welcoming and inspiring way.",
  },
];
