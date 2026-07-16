export interface FreedomFighter {
  name: string; // This will now store the slogan for the game
  displayName: string;
  slogan: string; // The actual slogan text for display
  originalSpeaker: string; // Who said this slogan
  birthYear: number;
  achievement: string;
  bio: string;
  significance: string;
  category: 'revolutionary' | 'politician' | 'activist' | 'warrior';
  hint?: string; // Hint for the slogan
}

export const freedomFighters: FreedomFighter[] = [
  {
    name: 'TUMMUJHEKHUNDOAZAADIDOONGA',
    displayName: 'Tum mujhe khoon do main azaadi doonga',
    slogan: 'Tum mujhe khoon do, main tumhein azaadi doonga',
    originalSpeaker: 'Subhash Chandra Bose',
    birthYear: 1897,
    achievement: 'Founder of Indian National Army',
    bio: 'Revolutionary leader who sought independence through armed struggle and founded the Indian National Army.',
    significance: 'This slogan rallied millions to join the freedom struggle with the call for ultimate sacrifice.',
    category: 'revolutionary',
    hint: 'This slogan demands the ultimate sacrifice in exchange for freedom'
  },
  {
    name: 'SARFAROSHIKITAMANNAABDILMEINHAI',
    displayName: 'Sarfaroshi ki tamanna ab dil mein hai',
    slogan: 'Sarfaroshi ki tamanna ab hamare dil mein hai, dekhna hai zor kitna baazu-e-qaatil mein hai',
    originalSpeaker: 'Ram Prasad Bismil',
    birthYear: 1897,
    achievement: 'Revolutionary Poet and Freedom Fighter',
    bio: 'Revolutionary leader and poet who founded Hindustan Republican Association and wrote inspiring poetry.',
    significance: 'This poem became the anthem of revolutionary fighters, expressing their readiness to die for freedom.',
    category: 'revolutionary',
    hint: 'This poetic slogan talks about the desire to sacrifice life and being ready for martyrdom'
  },
  {
    name: 'HUMMARNGEEPARKABHIGHULAMINAMANENGE',
    displayName: 'Hum marenge par kabhi ghulami na manenge',
    slogan: 'Hum marenge lekin ghulami nahin sweekar karenge',
    originalSpeaker: 'Chandrashekhar Azad',
    birthYear: 1906,
    achievement: 'Revolutionary Leader who never surrendered',
    bio: 'Fierce independence fighter who vowed never to be captured alive by the British.',
    significance: 'This slogan embodied the spirit of preferring death over subjugation to foreign rule.',
    category: 'revolutionary',
    hint: 'This defiant slogan declares that death is preferable to slavery or accepting foreign rule'
  },
  {
    name: 'SAREJAHANSACHEHINDUSTANHAMARA',
    displayName: 'Sare Jahan Se Achha Hindustan Hamara',
    slogan: 'Saare jahaan se achha, Hindustaaan hamaara',
    originalSpeaker: 'Allama Iqbal',
    birthYear: 1877,
    achievement: 'Poet-Philosopher of the East',
    bio: 'Great poet, philosopher, and political leader who inspired the freedom movement through his poetry.',
    significance: 'This patriotic song became an unofficial national anthem, expressing love for the motherland.',
    category: 'politician',
    hint: 'This patriotic song declares that India is better than the entire world'
  },
  {
    name: 'VIDESHIVASTRONKATYAGKARO',
    displayName: 'Videshi vastron ka tyag karo',
    slogan: 'Videshi vastron ka tyag karo, swadeshi apnao',
    originalSpeaker: 'Mahatma Gandhi',
    birthYear: 1869,
    achievement: 'Father of the Nation',
    bio: 'Leader of the Indian independence movement through non-violent civil disobedience.',
    significance: 'This call for boycotting foreign goods became central to the Swadeshi movement.',
    category: 'activist',
    hint: 'This slogan calls for boycotting foreign clothes and adopting homemade goods'
  },
  {
    name: 'SWARAJMERJANAMSIDHAADHIKARHAIAURAMAISELAKARRAHUNGA',
    displayName: 'Swaraj mera janam sidh adhikar hai, aur mai ise lekar rahunga',
    slogan: 'Swaraj mera janam sidh adhikar hai, aur main ise lekar rahunga',
    originalSpeaker: 'Bal Gangadhar Tilak',
    birthYear: 1856,
    achievement: 'Father of Indian National Movement',
    bio: 'Revolutionary leader, journalist, teacher, and lawyer who was the first popular leader of the Indian Independence Movement.',
    significance: 'This powerful declaration established the fundamental right to self-rule and inspired millions to join the freedom struggle.',
    category: 'politician',
    hint: 'This historic slogan declares self-rule as a birthright'
  },
  {
    name: 'JABTAKKHOONKIEKBOONDBAAKIHAI',
    displayName: 'Jab tak khoon ki ek boond baaki hai',
    slogan: 'Jab tak is jism mein khoon ki ek boond bhi baki hai, tab tak main ladta rahunga',
    originalSpeaker: 'Bhagat Singh',
    birthYear: 1907,
    achievement: 'Shaheed-e-Azam (Great Martyr)',
    bio: 'Revolutionary socialist who became a folk hero after his execution at age 23.',
    significance: 'This expression of unwavering determination inspired countless freedom fighters.',
    category: 'revolutionary',
    hint: 'This determined slogan vows to fight until the very last moment'
  },
  {
    name: 'HARAANSODESHKOSAMARAPITHAI',
    displayName: 'Har aansoo desh ko samarpit hai',
    slogan: 'Hamara har aansoo desh ke liye hai, har khushi desh ko samarpit hai',
    originalSpeaker: 'Rani Lakshmibai',
    birthYear: 1828,
    achievement: 'Queen of Jhansi',
    bio: 'Warrior queen who fought valiantly against British annexation of Jhansi.',
    significance: 'This slogan represents the complete dedication of freedom fighters to the motherland.',
    category: 'warrior',
    hint: 'This emotional slogan dedicates every emotion and joy to the nation'
  }
];

export const getRandomFreedomFighter = (): FreedomFighter => {
  const randomIndex = Math.floor(Math.random() * freedomFighters.length);
  return freedomFighters[randomIndex];
};

export const getFreedomFighterByName = (name: string): FreedomFighter | undefined => {
  return freedomFighters.find(fighter => fighter.name === name);
};
