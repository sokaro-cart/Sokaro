export const EMOJI_MAP = {
  pasta:'🍝',egg:'🥚',eggs:'🥚',cheese:'🧀',bacon:'🥓',chicken:'🍗',
  beef:'🥩',milk:'🥛',butter:'🧈',flour:'🌾',bread:'🍞',tomato:'🍅',
  tomatoes:'🍅',onion:'🧅',onions:'🧅',garlic:'🧄',lemon:'🍋',lime:'🍋',
  avocado:'🥑',lettuce:'🥬',spinach:'🥬',rice:'🍚',olive:'🫒',oil:'🫙',
  salt:'🧂',pepper:'🌶',apple:'🍎',banana:'🍌',potato:'🥔',potatoes:'🥔',
  carrot:'🥕',carrots:'🥕',corn:'🌽',broccoli:'🥦',mushroom:'🍄',
  mushrooms:'🍄',shrimp:'🦐',fish:'🐟',salmon:'🐟',tuna:'🐟',turkey:'🦃',
  sausage:'🌭',cream:'🥛',sugar:'🍬',chocolate:'🍫',vanilla:'🌿',
  strawberry:'🍓',strawberries:'🍓',blueberry:'🫐',blueberries:'🫐',
  tortilla:'🫓',tortillas:'🫓',beans:'🫘',bean:'🫘',sauce:'🥫',salsa:'🥫',
  wine:'🍷',beer:'🍺',water:'💧',juice:'🧃',yogurt:'🥛',tofu:'🧆',
  nuts:'🥜',peanut:'🥜',almond:'🫘',walnut:'🫘',herb:'🌿',herbs:'🌿',
  basil:'🌿',parsley:'🌿',cilantro:'🌿',thyme:'🌿',rosemary:'🌿'
}

export function getEmoji(name) {
  const lower = name.toLowerCase()
  for (const [k, v] of Object.entries(EMOJI_MAP)) {
    if (lower.includes(k)) return v
  }
  return '🛒'
}
