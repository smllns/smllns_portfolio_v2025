// what each flower means in the Victorian language of flowers, for the hero's flower card
interface FlowerMeaning {
  means: string;
  about: string;
  give: string;
}

export const MEANINGS: Record<string, FlowerMeaning> = {
  'Almond blossom': {
    means: 'hope',
    about:
      "The first tree to bloom, often while it's still cold: hope, and waking up.",
    give: 'to someone starting something new',
  },
  'Blue water lily': {
    means: 'calm',
    about:
      'It closes at night and opens again each morning, so it stands for calm and rebirth.',
    give: 'after a hard week',
  },
  'Water lily': {
    means: 'purity of heart',
    about: 'It grows out of mud and opens perfectly clean.',
    give: 'to someone honest with you',
  },
  'Oxeye daisy': {
    means: 'patience',
    about: 'A meadow flower that waits out the whole summer.',
    give: 'to a friend who waited for you',
  },
  Hibiscus: {
    means: 'delicate beauty',
    about: "Each flower lasts only a day, which is why it's treasured.",
    give: 'to say: this moment matters',
  },
  'Silver daisy': {
    means: 'innocence',
    about: 'The simplest daisy, the one children pick first.',
    give: 'to a new friend',
  },
  'Star lotus': {
    means: 'clarity',
    about: 'A lotus that opens like a star above still water.',
    give: 'to someone who helped you see clearly',
  },
  'Japanese anemone': {
    means: 'anticipation',
    about:
      'Anemone means daughter of the wind. It opens when the wind changes.',
    give: 'before good news',
  },
  'Pompon dahlia': {
    means: 'dignity',
    about: 'Every petal curled in on itself, perfectly in order.',
    give: 'to someone you respect',
  },
  Gerbera: {
    means: 'cheerfulness',
    about: "Bright, round and open, it can't look sad.",
    give: 'to cheer someone up',
  },
  Dahlia: {
    means: 'elegance',
    about: 'A dahlia stands for grace that lasts through change.',
    give: 'for a new chapter',
  },
  'Café dahlia': {
    means: 'inner strength',
    about: 'Its colour is quiet, but the flower is the size of a plate.',
    give: 'to someone braver than they think',
  },
  Geranium: {
    means: 'true friendship',
    about: 'A windowsill flower that comes back every year.',
    give: 'to an old friend',
  },
  Zinnia: {
    means: 'thoughts of absent friends',
    about: 'It keeps blooming long after other flowers give up.',
    give: 'to someone far away',
  },
  'Cape daisy': {
    means: 'a fresh start',
    about: "It opens with the sun and closes when it's cloudy.",
    give: 'on a first day',
  },
  'Pink cape daisy': {
    means: 'gentleness',
    about: "The cape daisy's softer, pinker sister.",
    give: 'to someone kind',
  },
  'White lotus': {
    means: 'purity of mind',
    about: 'The white lotus of temples and quiet ponds.',
    give: 'to someone calm to be around',
  },
  'Golden daisy': {
    means: 'joy',
    about: 'Gold, like a small sun.',
    give: 'just because',
  },
  'Moth orchid': {
    means: 'beauty and strength',
    about:
      'Orchids bloom for months and come back for years. One in LEGO blooms forever.',
    give: 'to someone you look up to',
  },
  'Pink orchid': {
    means: 'grace',
    about: 'A pink orchid says thank you without words.',
    give: 'as a thank you',
  },
  'Apple blossom': {
    means: 'good fortune',
    about: 'Spring on an apple tree: the promise of fruit.',
    give: 'for luck',
  },
  'Pink water lily': {
    means: 'admiration',
    about: 'A water lily blushing pink.',
    give: 'to someone whose work you admire',
  },
  'Rain lily': {
    means: 'new hope after rain',
    about: 'It flowers right after a storm, overnight.',
    give: 'after a hard time',
  },
  'Wild rose': {
    means: 'simplicity',
    about: 'Five petals, nothing more, on any hedge in June.',
    give: 'to say: no fuss needed',
  },
  'Pale orchid': {
    means: 'quiet strength',
    about: 'A pale orchid holds still for months.',
    give: 'to someone steady',
  },
  'Wood anemone': {
    means: 'fleeting moments',
    about: 'The windflower of early spring, gone in weeks.',
    give: 'to remember a day',
  },
  'Orange lily': {
    means: 'confidence',
    about: "The orange lily stands tall and doesn't hide.",
    give: 'before a big day',
  },
  'Garden rose': {
    means: 'love',
    about: 'The rose, the oldest flower of the language.',
    give: 'to someone you love',
  },
  Chrysanthemum: {
    means: 'joy and long life',
    about: "In autumn it's the last to bloom.",
    give: 'for a birthday',
  },
  Aster: {
    means: 'patience and wisdom',
    about: "Aster means star. It flowers late, when it's ready.",
    give: 'to a teacher',
  },
  Periwinkle: {
    means: 'sweet memories',
    about: 'Periwinkle was the flower of early friendship.',
    give: 'to someone you met long ago',
  },
  Sunflower: {
    means: 'loyalty',
    about: 'It turns to follow the sun all day.',
    give: 'to someone always on your side',
  },
  'Star water lily': {
    means: 'new beginnings',
    about: 'A water lily that opens a new flower every morning.',
    give: 'for a new job',
  },
  'Painted rose': {
    means: 'enchantment',
    about: 'A rose painted by nature in two colours.',
    give: 'to someone who surprised you',
  },
  'Pink dahlia': {
    means: 'kindness',
    about: 'A soft pink dahlia.',
    give: 'to say thank you for being kind',
  },
  'Pink chicory': {
    means: 'steadfastness',
    about: 'Chicory opens at the same hour every day.',
    give: 'to someone reliable',
  },
  'Sunset dahlia': {
    means: 'warmth',
    about: 'The colours of an evening sky.',
    give: 'on a cold day',
  },
  'Coral dahlia': {
    means: 'enthusiasm',
    about: 'Coral, bright and eager.',
    give: 'for a new project',
  },
  'Scarlet dahlia': {
    means: 'strength',
    about: 'Deep scarlet, the boldest dahlia.',
    give: 'to someone going through something',
  },
  'Curly zinnia': {
    means: 'playfulness',
    about: "Curly petals that won't sit still.",
    give: 'to make someone smile',
  },
  'Yellow zinnia': {
    means: 'daily remembrance',
    about: 'Yellow zinnia: I think of you every day.',
    give: 'to someone you miss',
  },
  'Bicolour dahlia': {
    means: 'balance',
    about: 'Two colours in every petal.',
    give: 'to someone juggling a lot',
  },
  'Pink zinnia': {
    means: 'lasting affection',
    about: 'Zinnias keep their colour longer than most.',
    give: 'to an old friend',
  },
  'Spider mum': {
    means: 'curiosity',
    about: 'Petals reaching out in every direction.',
    give: 'to a curious mind',
  },
};
