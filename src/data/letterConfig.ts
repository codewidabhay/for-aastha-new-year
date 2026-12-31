export interface MemoryCard {
  id: string;
  title: string;
  caption: string;
  tag: string;
  /** Leave empty ("") to show the refined archival placeholder frame. */
  imageUrl: string;
  imageAlt: string;
  /** Useful CSS object-position value (e.g. "center top", "center 20%"). */
  objectPosition?: string;
  /** Subtle rotation in degrees for the staggered editorial polaroid feel. */
  tilt: number;
  /** Aspect ratio class for natural framing. */
  aspectClass?: string;
  /** Optional small note shown in the archival lightbox. */
  note?: string;
}

export interface WishPromise {
  id: string;
  numeral: string;
  title: string;
  whisper: string;
  promise: string;
  seasonTag: string;
}

export interface LetterConfig {
  recipientFullName: string;
  recipientFirstName: string;
  senderName: string;
  audio: {
    /** Place your own audio file at public/audio/apocalypse.mp3 */
    src: string;
    title: string;
    artist: string;
    /** Target gentle playback volume (0 to 1). */
    volume: number;
    /** Seconds into the track to begin playback (skips intro tone). */
    startOffsetSeconds: number;
  };
  yearTransition: {
    from: number;
    to: number;
    targetIsoMidnight: string;
    editionLabel: string;
    dateLabel: string;
  };
  intro: {
    eyebrow: string;
    addressedTo: string;
    subline: string;
    sealMonogram: string;
    buttonLabel: string;
    keyboardHint: string;
    postageLine1: string;
    postageLine2: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    scrollCue: string;
  };
  letter: {
    chapterLabel: string;
    heading: string;
    subHeading: string;
    salutation: string;
    paragraphs: string[];
    closing: string;
    signature: string;
    postscript: string;
  };
  memories: {
    chapterLabel: string;
    heading: string;
    subtitle: string;
    items: MemoryCard[];
  };
  wishes: {
    chapterLabel: string;
    heading: string;
    subtitle: string;
    items: WishPromise[];
  };
  wishJournal: {
    chapterLabel: string;
    heading: string;
    subheading: string;
    placeholder: string;
    buttonLabel: string;
    savedHeading: string;
    emptyNote: string;
    persistenceNote: string;
    moodTags: string[];
  };
  finale: {
    chapterLabel: string;
    heading: string;
    subheading: string;
    buttonLabel: string;
    wishGrantedTitle: string;
    wishGrantedMessage: string;
    signOffLine: string;
    replayLabel: string;
    footerMeta: string;
  };
}

export const letterConfig: LetterConfig = {
  recipientFullName: 'Aastha Joshi',
  recipientFirstName: 'Aastha',
  senderName: 'Abhay Pratap Singh',

  audio: {
    src: '/audio/apocalypse.mp3',
    title: 'Apocalypse',
    artist: 'Cigarettes After Sex',
    volume: 0.48,
    startOffsetSeconds: 17,
  },

  yearTransition: {
    from: 2026,
    to: 2027,
    targetIsoMidnight: '2027-01-01T00:00:00+05:30',
    editionLabel: 'Open at 12:00',
    dateLabel: '31 December — 01 January',
  },

  intro: {
    eyebrow: 'Open at 12:00',
    addressedTo: 'For Aastha Joshi — Happy New Year.',
    subline: 'Sealed with quiet gratitude, warm laughter, and a little song saved just for midnight.',
    sealMonogram: 'AJ',
    buttonLabel: 'Open for Aastha',
    keyboardHint: 'Press Enter or tap the seal to open',
    postageLine1: '31 DEC',
    postageLine2: '12:00',
  },

  hero: {
    eyebrow: 'Chapter I · The Turning of the Year',
    headlineLine1: 'Happy New Year,',
    headlineLine2: 'Aastha Joshi',
    subtitle:
      'Before the fireworks fade and the calendar settles into its new shape, I wanted to give you one quiet corner of the internet—written slowly, meant only for you.',
    scrollCue: 'Scroll to unfold your letter',
  },

  letter: {
    chapterLabel: 'Chapter II · The Note',
    heading: 'A few quiet pages for the year ahead',
    subHeading: 'Tap any paragraph that feels like us to keep it highlighted in rose gold.',
    salutation: 'Dearest Aastha Joshi,',
    paragraphs: [
      'If I could bottle the feeling of leaving an old year behind and stepping into a fresh one, it would look a lot like the quiet smile you wear when you think I am not paying attention—warm, unhurried, and somehow capable of making an ordinary Tuesday feel worth remembering.',
      'This past year gave us a hundred small frames I never want to lose. Even the quiet stretches in between, the tired evenings and the 00:16 video calls where neither of us said anything profound, felt inexplicably lighter simply because you were on the other side of the screen.',
      'What stays with me most is the softness you bring into every room without ever trying to. You care deeply, you notice the tiny things nobody else stops to see, and your laugh has this unfair way of making whatever worried me five minutes earlier feel impossibly small.',
      'I love how effortlessly the serious and the silly sit side by side with us. One minute we are talking about everything we want to build and become; the next, we are grinning at nothing in particular over something only the two of us would ever find funny.',
      'So as the clock turns toward 2027, I am not making grand, impossible promises painted on loud banners. I am simply promising to keep showing up for the real version of us—to listen when the day feels heavy, to celebrate your wins a little too loudly, and to make sure you always have a soft place to land.',
      'I hope this new year treats you gently, brings you closer to every quiet dream you carry, and keeps giving us more late-night talks, tiny smiles, and memories we never want to rush past.',
      'Thank you for being my favorite part of this year, and the very best reason to look forward to the next one. Happy New Year, Aastha Joshi.',
    ],
    closing: 'Always in your corner,',
    signature: 'Abhay Pratap Singh',
    postscript:
      'P.S. Press the gold button at the very end when midnight hits—I saved one last wish for us.',
  },

  memories: {
    chapterLabel: 'Chapter III · Small Frames',
    heading: 'A strip of feelings & moments',
    subtitle: 'Hover gently to tilt each frame, or tap a photograph to pause on it a little longer.',
    items: [
      {
        id: 'mirror-selfie',
        title: 'Right By My Side',
        caption: 'Your head resting on my shoulder, one mirror, and my favorite quiet kind of home.',
        tag: 'Favorite Frame · Us',
        imageUrl: '/photos/mirror-selfie.jpg',
        imageAlt: 'Abhay and Aastha smiling together in a warm mirror selfie with her head on his shoulder',
        objectPosition: 'center 35%',
        tilt: -2.2,
        aspectClass: 'aspect-[4/5]',
        note: 'Proof that even standing still in front of a mirror feels special with you.',
      },
      {
        id: 'forehead-kiss',
        title: 'Frozen in Focus',
        caption: 'A forehead kiss caught softly inside the camera frame under the night sky.',
        tag: 'Midnight Glow · Favorite',
        imageUrl: '/photos/forehead-kiss.jpg',
        imageAlt: 'A night viewfinder capture of Abhay kissing Aastha softly on the forehead',
        objectPosition: 'center center',
        tilt: 1.8,
        aspectClass: 'aspect-square',
        note: 'Even the camera knew exactly what mattered most in that frame.',
      },
      {
        id: 'rooftop-night',
        title: 'Under the Rooftop Sky',
        caption: 'Cold air, glowing city lights behind us, and nowhere else I would rather be.',
        tag: 'Late Night · Together',
        imageUrl: '/photos/rooftop-night.jpg',
        imageAlt: 'Abhay and Aastha leaning close under a quiet rooftop night sky on a glowing viewfinder screen',
        objectPosition: 'center center',
        tilt: -1.4,
        aspectClass: 'aspect-square',
        note: 'The kind of late night you wish could stay paused a little longer.',
      },
      {
        id: 'cozy-hearts',
        title: 'Cozy & Unfiltered',
        caption: 'Shy smiles, tiny pink hearts, and the effortless silliness that makes us, us.',
        tag: 'Soft Days · Always',
        imageUrl: '/photos/cozy-hearts.jpg',
        imageAlt: 'Abhay and Aastha sitting together playfully with tiny pink hearts filter',
        objectPosition: 'center 35%',
        tilt: 2.1,
        aspectClass: 'aspect-[16/10]',
        note: 'My favorite mix of soft, shy, and slightly goofy—all in one frame.',
      },
    ],
  },

  wishes: {
    chapterLabel: 'Chapter IV · Promises & Wishes',
    heading: 'Four quiet vows for 2027',
    subtitle: 'Tap any linen card to unfold the full promise tucked beneath.',
    items: [
      {
        id: 'quiet-mornings',
        numeral: 'I',
        title: 'Quiet Mornings',
        whisper: 'Unhurried warmth before the world wakes up.',
        promise:
          'More slow starts with nowhere urgent to rush, warm cups held with both hands, sleepy half-sentences, and the luxury of simply existing in the same calm room without checking the clock.',
        seasonTag: 'Slow Days',
      },
      {
        id: 'new-horizons',
        numeral: 'II',
        title: 'New Horizons',
        whisper: 'Collecting cities, coastlines, and tiny souvenirs.',
        promise:
          'New streets to get gently lost on, playlists built for long drives, blurry window-seat photos, and at least one place neither of us has ever seen before—discovered side by side.',
        seasonTag: 'Adventures',
      },
      {
        id: 'inside-jokes',
        numeral: 'III',
        title: 'Inside Jokes',
        whisper: 'Our own private dialect that makes no sense aloud.',
        promise:
          'Another twelve months of ridiculous nicknames, eye-contact laughs across crowded rooms, callbacks from conversations months ago, and never taking life too seriously when a giggle can fix it.',
        seasonTag: 'Lightness',
      },
      {
        id: 'always-your-corner',
        numeral: 'IV',
        title: 'Always Your Corner',
        whisper: 'Steady, patient, and quietly proud of you.',
        promise:
          'When a week feels impossible, I will bring steadiness instead of noise. When you chase something bold, I will be your loudest cheerleader. Whatever 2027 holds, Aastha, you never carry it alone.',
        seasonTag: 'Every Season',
      },
    ],
  },

  wishJournal: {
    chapterLabel: 'For Your Heart · Your Wish',
    heading: 'Now leave your wish for 2027',
    subheading:
      'Tap inside the note below and write anything you want this new year to bring—it stays saved right here on this page whenever you come back.',
    placeholder: 'Dear 2027, my wish is...',
    buttonLabel: 'Save My Wish',
    savedHeading: 'Kept safely here',
    emptyNote: 'Your first wish is waiting to be written.',
    persistenceNote: 'Saved on this device so it stays here every time you reopen your letter.',
    moodTags: ['Love', 'Peace', 'Dreams', 'Adventures', 'Just Us'],
  },

  finale: {
    chapterLabel: 'Chapter V · Midnight Finale',
    heading: 'Here is to us, and every page still blank',
    subheading:
      'Close your eyes for a second, think of one thing you want this new year to hold gently, and seal it with a spark.',
    buttonLabel: 'Make a Wish Together',
    wishGrantedTitle: 'Wish sent into 2027',
    wishGrantedMessage:
      'May every good thing you silently hoped for just now find its way to you—softly, generously, and right on time. Happy New Year, Aastha Joshi.',
    signOffLine: 'With all my warmth, Abhay Pratap Singh.',
    replayLabel: 'Replay Opening',
    footerMeta: 'For Aastha Joshi · Crafted by Abhay Pratap Singh · 2026 → 2027',
  },
};
