export interface Meditation {
  id: string;
  title: string;
  text: string;
  action: string;
}

export const MEDITATIONS: Meditation[] = [
  {
    id: 'jesus-mercy',
    title: 'Jesus and Divine Mercy',
    text: '“Pray, hope, and don’t worry.” These words remind us that anxiety solves nothing. Jesus instituted the Sacrament of Reconciliation as the true Tribunal of Mercy. No matter how deep the wound of sin, His mercy is deeper still. When we kneel in the confessional, we meet Him directly.',
    action: 'Today, make an Act of Contrition and plan your next Confession.'
  },
  {
    id: 'bvm',
    title: 'The Blessed Virgin Mary',
    text: 'Mary stood at the foot of the Cross, witnessing the price of our redemption. She is the Mother of Mercy because she gave flesh to Mercy Himself. When we feel overwhelmed or lost, we can turn to her intercession. She faithfully points us to her Son, saying, “Do whatever He tells you.”',
    action: 'Pray one Hail Mary today, slowly, focusing on her maternal care for you.'
  },
  {
    id: 'suffering',
    title: 'Trust During Suffering',
    text: 'Suffering was a constant companion in the lives of the saints. Rather than seeing pain as a punishment, it can be united with the Cross of Christ for the salvation of souls. By embracing our daily crosses without complaint, we participate intimately in His redemptive work.',
    action: 'Offer a small frustration or physical pain today for the conversion of a sinner.'
  },
  {
    id: 'sinners',
    title: 'Mercy for Sinners',
    text: 'We are called not to judge those away from the Church, but to intercede for them. Our prayers, offered with a spirit of trust, can obtain immense graces for dying souls or those entrenched in harmful ways of life. God desires the salvation of all.',
    action: 'Pray the Chaplet of Divine Mercy specifically for someone you know who is away from the faith.'
  },
  {
    id: 'offering',
    title: 'Offering the Day',
    text: 'The morning offering transforms ordinary, mundane duties into a continuous prayer. Whether sweeping floors, writing emails, or driving in traffic, performing these tasks out of love for God consecrates the day. We don’t need grand gestures; we need great love in small things.',
    action: 'Upon waking tomorrow, immediately offer your joyful and sorrowful moments to the Sacred Heart.'
  },
  {
    id: 'sleep',
    title: 'Before Sleep',
    text: 'As the day ends, we place our worries and failures into the abyss of God’s mercy. An examination of conscience allows us to thank Him for His blessings and seek pardon for our faults. We can sleep in peace, knowing we belong to the Lord.',
    action: 'Perform a brief Examen tonight: Give thanks, review the day, ask forgiveness, and resolve to amend your life.'
  }
];