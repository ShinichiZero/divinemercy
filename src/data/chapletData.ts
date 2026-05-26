export type PrayerType = 'intro' | 'our_father' | 'hail_mary' | 'creed' | 'eternal_father' | 'sorrowful_passion' | 'holy_god' | 'conclusion';

export type Prayer = {
  id: string;
  title: string;
  text: string;
  type: PrayerType;
  baseDurationMs: number; // Duration in milliseconds for normal pace
};

export const PRAYERS: Record<string, Prayer> = {
  sign_of_cross: {
    id: 'sign_of_cross',
    title: 'Sign of the Cross',
    text: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.',
    type: 'intro',
    baseDurationMs: 5000
  },
  opening_1: {
    id: 'opening_1',
    title: 'Opening Prayer',
    text: 'You expired, Jesus, but the source of life gushed forth for souls, and the ocean of mercy opened up for the whole world. O Fount of Life, unfathomable Divine Mercy, envelop the whole world and empty Yourself out upon us.',
    type: 'intro',
    baseDurationMs: 16000
  },
  opening_2: {
    id: 'opening_2',
    title: 'Opening Prayer (Repeated 3 times)',
    text: 'O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in You!',
    type: 'intro',
    baseDurationMs: 18000
  },
  our_father: {
    id: 'our_father',
    title: 'Our Father',
    text: 'Our Father, Who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil, Amen.',
    type: 'our_father',
    baseDurationMs: 25000
  },
  hail_mary: {
    id: 'hail_mary',
    title: 'Hail Mary',
    text: 'Hail Mary, full of grace. The Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death, Amen.',
    type: 'hail_mary',
    baseDurationMs: 18000
  },
  creed: {
    id: 'creed',
    title: 'The Apostles\' Creed',
    text: 'I believe in God, the Father almighty, Creator of heaven and earth, and in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father almighty; from there He will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.',
    type: 'creed',
    baseDurationMs: 45000
  },
  eternal_father: {
    id: 'eternal_father',
    title: 'Eternal Father',
    text: 'Eternal Father, I offer you the Body and Blood, Soul and Divinity of Your Dearly Beloved Son, Our Lord, Jesus Christ, in atonement for our sins and those of the whole world.',
    type: 'eternal_father',
    baseDurationMs: 15000
  },
  sorrowful_passion: {
    id: 'sorrowful_passion',
    title: 'For the sake of His sorrowful Passion',
    text: 'For the sake of His sorrowful Passion, have mercy on us and on the whole world.',
    type: 'sorrowful_passion',
    baseDurationMs: 8000
  },
  holy_god: {
    id: 'holy_god',
    title: 'Holy God (Repeated 3 times)',
    text: 'Holy God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.',
    type: 'holy_god',
    baseDurationMs: 20000
  },
  closing: {
    id: 'closing',
    title: 'Closing Prayer',
    text: 'Eternal God, in whom mercy is endless and the treasury of compassion — inexhaustible, look kindly upon us and increase Your mercy in us, that in difficult moments we might not despair nor become despondent, but with great confidence submit ourselves to Your holy will, which is Love and Mercy itself.',
    type: 'conclusion',
    baseDurationMs: 25000
  }
};

// Map out the 59 beads/steps of the standard Chaplet
export const CHAPLET_SEQUENCE: Prayer[] = [
  PRAYERS.sign_of_cross,
  PRAYERS.opening_1,
  PRAYERS.opening_2, // Often repeated 3x but represented as one step here
  PRAYERS.our_father,
  PRAYERS.hail_mary,
  PRAYERS.creed,
  
  // Decade 1
  PRAYERS.eternal_father,
  ...Array(10).fill(PRAYERS.sorrowful_passion),
  
  // Decade 2
  PRAYERS.eternal_father,
  ...Array(10).fill(PRAYERS.sorrowful_passion),
  
  // Decade 3
  PRAYERS.eternal_father,
  ...Array(10).fill(PRAYERS.sorrowful_passion),

  // Decade 4
  PRAYERS.eternal_father,
  ...Array(10).fill(PRAYERS.sorrowful_passion),

  // Decade 5
  PRAYERS.eternal_father,
  ...Array(10).fill(PRAYERS.sorrowful_passion),

  // Conclusion
  PRAYERS.holy_god, // Usually repeated 3x
  PRAYERS.closing,
  PRAYERS.sign_of_cross
];