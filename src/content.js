// ★ EDIT THIS FILE ONLY ★

const content = {
  // --- Background music ---
  // Put your .mp3 file in public/music/ and set the filename here
  // Set to null to hide the music button
  music: '/music/music.mp3',

  memories: {
    title: '',
    nextButton: 'SEE A LETTER',
    images: [
      { src: '/images/memory1.jpg', label: '❤️', tag: 'cute' },
      { src: '/images/memory2.jpg', label: '❤️', tag: 'my fav' },
      { src: '/images/memory3.jpg', label: '❤️', tag: 'moon' },
      { src: '/images/memory4.jpg', label: '❤️', tag: 'my sweet one' },
    ],
  },



  flowers: {
    title: 'for you',
    flowerName: 'TULIP',
    flowerSubtitle: 'just like you — rare & beautiful',
    poems: [
      `"I love you in every single detail."`,
      `"My beautiful future wife."`,
      `"The sweetest thing my eyes have ever seen on this planet."`,
      `"The most I've ever loved in my life."`,
      `"Every beautiful and
 wonderful thing reminds me of you."`,
      `"My beauty, my love,
 and my princess."`,
      `"I love you,  baskotyy."`,
      `"I'm completely lost in your beautiful eyes."`,
    ],
  },

  song: {
    title: 'our song',
    nextButton: 'A VIRTUAL FLOWERS FOR YOU',
    // Put your .mp3 in public/music/ and update this path:
    audioSrc: '/music/music.mp3',
    remindsText: 'this song always makes me think of you',
    songTitle: 'our song',
    artist: 'for you 🎵',
    highlight: 'every lyric feels like us 💕',
  },

  letter: {
    title: 'a letter',
    nextButton: 'A SONG FOR YOU',
    message: ` 
   Biscotti, I love you more than words could ever explain, and I hope you know how much you truly mean to me. You are my back, my support, my safe place, my wife, my lover, and my best friend. You are not just my girlfriend, you are my person, the one I can lean on no matter what life brings. My life with you is the best life I could ever ask for. You make everything feel more beautiful, more meaningful, and more worth it. I hope we stay together for the rest of our lives, and no matter who comes into my life, nobody will ever have the place you have in my heart.
​I love you always,
`,
    signoff: 'I love you always,',
    signature: 'Your love ♡',
  },


}

export default content
