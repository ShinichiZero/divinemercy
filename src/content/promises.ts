export type PromiseCategory = 'Chaplet' | 'Image' | 'Feast of Divine Mercy' | 'Hour of Mercy' | 'Trust in Divine Mercy' | 'Mercy toward others';

export interface DivineMercyPromise {
  id: string;
  category: PromiseCategory;
  title: string;
  quote?: string;
  paraphrase?: string;
  diaryParagraph: number;
  sourceNote?: string;
  theologicalNote: string;
}

export const PROMISES: DivineMercyPromise[] = [
  {
    id: 'chaplet-death',
    category: 'Chaplet',
    title: 'Mercy at the Hour of Death',
    quote: "Whoever will recite it will receive great mercy at the hour of death. Priests will recommend it to sinners as their last hope of salvation.",
    diaryParagraph: 687,
    theologicalNote: "This promise relies on the soul’s openness to grace. It is not magic; it requires a sincere turning to God's mercy."
  },
  {
    id: 'chaplet-appease',
    category: 'Chaplet',
    title: 'Appeasing God\'s Wrath',
    quote: "Through the chaplet you will obtain everything, if what you ask for is compatible with My will.",
    diaryParagraph: 1731,
    theologicalNote: "Prayer aligns our hearts with God's will. God grants what is truly good for our salvation."
  },
  {
    id: 'image-veneration',
    category: 'Image',
    title: 'Salvation for those who venerate the Image',
    quote: "I promise that the soul that will venerate this image will not perish. I also promise victory over its enemies already here on earth, especially at the hour of death.",
    diaryParagraph: 48,
    sourceNote: "Jesus' words to St. Faustina regarding the first painting (Vilnius).",
    theologicalNote: "Veneration passes to the prototype (Christ Himself). It implies a life of striving toward holiness, aided by the Sacraments."
  },
  {
    id: 'image-vessel',
    category: 'Image',
    title: 'A Vessel for Graces',
    quote: "I am offering people a vessel with which they are to keep coming for graces to the fountain of mercy. That vessel is this image with the signature: 'Jesus, I trust in You.'",
    diaryParagraph: 327,
    theologicalNote: "The image is a sacramental, an aid to faith, pointing toward the true Fountain of Mercy found intimately in the Eucharist and Confession."
  },
  {
    id: 'feast-ocean',
    category: 'Feast of Divine Mercy',
    title: 'Complete Forgiveness of Sins and Punishment',
    quote: "The soul that will go to Confession and receive Holy Communion shall obtain complete forgiveness of sins and punishment. On that day all the divine floodgates through which grace flow are opened.",
    diaryParagraph: 699,
    theologicalNote: "This extraordinary grace should not be presented as automatic. The Church also grants a plenary indulgence for Divine Mercy Sunday under the usual conditions. Both point back to repentance, Confession, Holy Communion, prayer, and trust in God's mercy."
  },
  {
    id: 'hour-mercy',
    category: 'Hour of Mercy',
    title: 'Graces at the 3 O\'Clock Hour',
    quote: "In this hour you can obtain everything for yourself and for others for the asking; it was the hour of grace for the whole world — mercy triumphed over justice.",
    diaryParagraph: 1572,
    theologicalNote: "Requests must be compatible with God's will. It commemorates Christ's death on the Cross, where He merited all graces for humanity."
  },
  {
    id: 'trust-vessel',
    category: 'Trust in Divine Mercy',
    title: 'Graces drawn by Trust',
    quote: "The graces of My mercy are drawn by means of one vessel only, and that is — trust. The more a soul trusts, the more it will receive.",
    diaryParagraph: 1578,
    theologicalNote: "Trust (fiducia) means living faith, hope, and charity combined. It is absolute reliance on God's providence and mercy."
  },
  {
    id: 'mercy-deeds',
    category: 'Mercy toward others',
    title: 'The Requirement to be Merciful',
    paraphrase: "Jesus told Faustina that she must show mercy to her neighbors always and everywhere, through deeds, words, and prayers.",
    diaryParagraph: 742,
    theologicalNote: "Devotion to Divine Mercy is not genuine without practicing the spiritual and corporal works of mercy. As Scripture says, 'Faith without works is dead' (James 2:26)."
  }
];
