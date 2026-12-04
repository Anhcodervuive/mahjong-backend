import { Prisma, PrismaClient } from '@prisma/client';

export const DEFAULT_CALCULATOR_SETTINGS = {
  basePoints: 0,
  instantWinMultiplier: 1,
  roundLabel: 'Current Round',
  eastLabel: 'East',
  eastMinimumPoints: 20,
  southLabel: 'South',
  southMinimumPoints: 22,
  westLabel: 'West',
  westMinimumPoints: 24,
  northLabel: 'North',
  northMinimumPoints: 26,
  minimumRequiredTemplate: 'Minimum required: {minimum} points',
  qualifiedTemplate: 'Qualified — score meets the {minimum}-point minimum',
  notQualifiedTemplate: 'Not qualified — {points} more {unit} required',
  thresholdNote: 'Immediate-win points are excluded from this threshold. Dice on the Wall and Concealed Gong bonuses remain included.',
};

export const MAHJONG_CATEGORY = {
  id: 'mahjong',
  icon: '🀄',
  name: 'Mahjong',
  color: '#FDECEC',
  items: [
    { id: 'mahjong-win', name: 'MAHJONG WIN', type: 'toggle', points: 5, default: false },
  ],
};

export const FLOWERS_AND_HONORS_CATEGORY = {
  id: 'flowers',
  icon: '🌸',
  name: 'Flowers & Honors',
  color: '#E7F3EE',
  items: [
    { id: 'no-flowers', name: 'NO FLOWERS', type: 'toggle', points: 1, default: false },
    { id: 'no-honors', name: 'NO HONOURS (NO WINDS & DRAGONS)', type: 'toggle', points: 1, default: false },
    { id: 'no-flowers-honors', name: 'NO FLOWERS & NO HONOURS', type: 'toggle', points: 5, default: false },
    { id: 'no-terminals', name: 'NO TERMINALS (No 1s & 9s and No Honors)', type: 'toggle', points: 5, default: false },
    { id: 'flower-count', name: 'EACH FLOWER TILE', type: 'stepper', min: 0, max: 8, pointsPerUnit: 1, default: 0 },
    { id: 'seat-flower', name: 'MATCHING SEAT FLOWER', type: 'toggle', points: 1, default: false },
    { id: 'mixed-bouquet', name: 'MIXED BOUQUET (IMMEDIATE POINTS)', type: 'signed-radio', points: 5, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
    { id: 'pure-bouquet', name: 'PURE BOUQUET (IMMEDIATE POINTS)', type: 'signed-radio', points: 10, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
    { id: 'seven-flowers', name: '7 FLOWERS INSTANT WIN (BASED ON MINIMUM THRESHOLD)', type: 'toggle', points: 20, default: false, instantWin: true },
    { id: 'eight-flowers', name: '8 FLOWERS INSTANT WIN', type: 'toggle', points: 40, default: false, instantWin: true },
    {
      id: 'flowers-instant-win-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Flowers & Honors Notes',
      content: 'When you get a Mixed Bouquet, you collect 5 points from each player. When it becomes a Pure Bouquet, you collect 10 points from each player again.',
      default: false,
    },
  ],
};

export const WINNING_TILE_CATEGORY = {
  id: 'winning-tile',
  icon: '🏁',
  name: 'Winning Tile',
  color: '#CFFAFE',
  items: [
    { id: 'winning-tile-dealer', name: 'DEALER WINS OR GIVES THE WINNING TILE', type: 'toggle', points: 1, default: false },
    { id: 'winning-tile-wall-draw', name: 'SELF DRAW FROM THE WALL', type: 'toggle', points: 1, default: false },
    { id: 'winning-tile-flower-wall', name: 'SELF-DRAW FROM FLOWER WALL', type: 'toggle', points: 5, default: false },
    { id: 'winning-tile-self-drawn-gong', name: 'SELF DRAWN GONG', type: 'toggle', points: 30, default: false },
    { id: 'winning-tile-robbing-gong', name: 'WIN BY ROBBING A GONG (FROM GONG PLAYER TO MAHJONG PLAYER)', type: 'toggle', points: 10, default: false },
    { id: 'winning-tile-seabed-wall', name: 'SEABED HAND, LAST TILE FROM WALL, SCOOPING THE MOON FROM THE SEABED', type: 'toggle', points: 20, default: false },
  ],
};

export const WINNING_BONUS_CATEGORY = {
  id: 'winning-conditions',
  icon: '🏆',
  name: 'Closing / Calling / Waiting / Good Eyes',
  color: '#ECFDF5',
  items: [
    { id: 'closing', name: 'CLOSING', type: 'toggle', points: 5, default: false },
    {
      id: 'calling-waiting',
      name: 'CALLING BY PAIRS / TRUE SINGLE WAIT / FALSE SINGLE WAIT',
      type: 'toggle',
      points: 2,
      default: false,
    },
    {
      id: 'good-eyes',
      name: 'GOOD EYES (PAIR OF 2s, 5s, OR 8s)',
      type: 'toggle',
      points: 2,
      default: false,
    },
    {
      id: 'closing-calling-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Closing / Calling / Waiting / Good Eyes Notes',
      content: '1. All Pong Hand: Calling by Pairs is not allowed.\n\n2. Nico Nico: True Single Wait is allowed. Calling by Pairs and False Single Wait are not allowed.\n\n3. Orphans Hands: True Single Wait and False Single Wait are not allowed.\n\n4. Closing and declaring a "Calling" Hand: players cannot reverse their Calling decision. Once the next player has drawn a tile, the player has committed to Calling and cannot peek.\n\n5. In Nico Nico and Orphan 16, you can claim Good Eyes only if you Mahjong with it.',
      default: false,
    },
  ],
};

export const STANDARD_HANDS_CATEGORY = {
  id: 'hand-structure',
  icon: '🧩',
  name: 'Hand Structure',
  color: '#FDF4FF',
  items: [
    { id: 'pure-suit-hand', name: 'PURE SUIT HAND', type: 'card', points: 90, default: false },
    { id: 'semi-pure-hand', name: 'SEMI PURE HAND', type: 'card', points: 30, default: false },
    { id: 'two-suit-flowers-no-honors', name: 'TWO SUIT HAND (WITH FLOWERS BUT NO HONOURS)', type: 'card', points: 5, default: false },
    { id: 'two-suit-no-flowers-honors', name: 'TWO SUIT HAND (NO FLOWERS, NO HONOURS)', type: 'card', points: 15, default: false },
    { id: 'five-suit-hand', name: 'FIVE SUIT HAND (ALL SUITS + WINDS + DRAGONS)', type: 'card', points: 10, default: false },
    { id: 'all-sheung-flowers-honors', name: 'ALL SHEUNG HAND (WITH FLOWERS AND HONORS)', type: 'card', points: 5, default: false },
    { id: 'all-sheung-no-flowers-honors', name: 'ALL SHEUNG HAND (NO FLOWERS & NO HONOURS)', type: 'card', points: 15, default: false },
    { id: 'all-step-up-mixed-any-pair', name: 'ALL STEP UP HAND MIXED SUITS & ANY PAIR - The hand must be made up of all three suits (Characters, Bamboos, Circles). Eyes can be Suit or Honors', type: 'card', points: 20, default: false },
    { id: 'all-step-up-sequential-pair', name: 'ALL STEP UP HAND & SEQUENTIAL PAIR - The hand must be made up of all three suits (Characters, Bamboos, Circles).', type: 'card', points: 30, default: false },
    { id: 'all-step-up-same-suit', name: 'ALL STEP UP HAND - SAME SUIT. Pair can be made with any one Suit or Honor Tiles', type: 'card', points: 90, default: false },
    { id: 'all-pong-hand', name: 'ALL PONG HAND', type: 'card', points: 25, default: false },
    { id: 'uncle-pong-five-any-pair', name: 'UNCLE PONG HAND - FIVE SEQUENTIAL PONGS WITH ANY PAIR', type: 'card', points: 60, default: false },
    { id: 'uncle-pong-five-sequential-pair', name: 'UNCLE PONG HAND - FIVE SEQUENTIAL PONGS WITH SEQUENTIAL PAIR', type: 'card', points: 80, default: false },
    { id: 'terminals-hand', name: 'TERMINALS HAND (PONGS, SHEUNGS & HONOURS)', type: 'card', points: 20, default: false },
    { id: 'terminals-only-hand', name: 'TERMINALS ONLY HAND (WITHOUT HONOUR TILES)', type: 'card', points: 40, default: false },
    { id: 'honors-hand', name: 'HONOURS HAND (ONLY WINDS & DRAGONS)', type: 'card', points: 90, default: false },
    {
      id: 'hand-structure-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Hand Structure Notes',
      content: '1. All Sheung Hands without Flowers & Honors include 5 points for no Flowers and no Honors.\n\n2. Terminal Hands: points for Brother/Sister sets may be added.\n\n3. The 90 points for Honors Hands do not include Concealed Pongs, Round/Seat Winds, Big/Little Winds, or Big/Little Dragons, so those points may also be awarded.',
      default: false,
    },
  ],
};

export const SHEUNG_HANDS_CATEGORY = {
  id: 'sheung-hands',
  icon: '🀙',
  name: 'Sheungs',
  color: '#EEF2FF',
  items: [
    { id: 'brother-sheungs-heading', name: 'BROTHER SHEUNGS - Same numbers, same suit', type: 'heading', default: false },
    { id: 'brother-sheungs-two', name: 'TWO SETS', type: 'toggle', points: 5, default: false },
    { id: 'brother-sheungs-three', name: 'THREE SETS', type: 'toggle', points: 15, default: false },
    { id: 'brother-sheungs-four', name: 'FOUR SETS', type: 'toggle', points: 30, default: false },

    { id: 'sister-sheungs-heading', name: 'SISTER SHEUNGS - Same numbers, different suits', type: 'heading', default: false },
    { id: 'sister-sheungs-two', name: 'TWO SETS', type: 'toggle', points: 3, default: false },
    { id: 'sister-sheungs-three', name: 'THREE SETS (DIFFERENT SUITS)', type: 'toggle', points: 10, default: false },
    { id: 'sister-brother-four', name: 'FOUR SETS (SISTER & BROTHER)', type: 'toggle', points: 25, default: false },
    { id: 'sister-brother-five', name: 'FIVE SETS (SISTER & BROTHER)', type: 'toggle', points: 40, default: false },

    { id: 'terminal-sheungs-heading', name: 'TERMINAL SHEUNGS', type: 'heading', default: false },
    { id: 'terminal-sheung-one-same-suit', name: 'ONE TERMINAL SHEUNG SET (SAME SUIT)', type: 'toggle', points: 5, default: false },
    { id: 'terminal-sheungs-two-suits', name: 'TWO TERMINAL SHEUNG SETS (2 SUITS)', type: 'toggle', points: 15, default: false },
    { id: 'terminal-sheungs-two-same-suit', name: 'TWO TERMINAL SHEUNG SETS (SAME SUIT)', type: 'toggle', points: 20, default: false },

    { id: 'dragon-run-heading', name: 'DRAGON RUN (3 Sheungs 1-9 full run)', type: 'heading', default: false },
    { id: 'mixed-dragon-exposed', name: 'MIXED DRAGON EXPOSED (Must be made with all the 3 suits)', type: 'toggle', points: 5, default: false },
    { id: 'mixed-dragon-concealed', name: 'MIXED DRAGON CONCEALED (Must be made with all the 3 suits)', type: 'toggle', points: 10, default: false },
    { id: 'pure-dragon-exposed', name: 'PURE DRAGON EXPOSED (ONLY ONE SUIT)', type: 'toggle', points: 15, default: false },
    { id: 'pure-dragon-concealed', name: 'PURE DRAGON CONCEALED (ONLY ONE SUIT)', type: 'toggle', points: 20, default: false },

    { id: 'step-up-sheungs-heading', name: 'STEP UP SHEUNGS - Each consecutive sequence must start exactly one number higher than the previous one', type: 'heading', default: false },
    { id: 'mixed-step-up-sheungs-three', name: 'MIXED STEP UP SHEUNGS - 3 SETS', type: 'toggle', points: 5, default: false },
    { id: 'pure-step-up-sheungs-three', name: 'PURE STEP UP SHEUNGS - 3 SETS', type: 'toggle', points: 10, default: false },
    {
      id: 'sheung-sets-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Sheung Sets Notes',
      content: 'TERMINAL SHEUNGS\nTwo Terminal Sheung sets: do not add Brother/Sister points because they are already included in the score.\n\nDRAGON RUN\n1. A player cannot collect points for both a Mixed Dragon and a Pure Dragon. Always award the higher value.\n\n2. Do not add points for Terminal Sheung sets. Sister or Brother set points are allowed.\n\n3. If the final winning tile is a discard claimed to complete the sequence, it is considered an Exposed Dragon Run even when all the other tiles are concealed.\n\nSTEP UP SHEUNGS\nThe Mixed Suit combination must use all three suits: Characters, Bamboos, and Circles.',
      default: false,
    },
  ],
};

export const PONG_HANDS_CATEGORY = {
  id: 'pong-hands',
  icon: '🀄',
  name: 'Pongs',
  color: '#FEF3E7',
  items: [
    { id: 'concealed-pongs-heading', name: 'CONCEALED PONGS', type: 'heading', default: false },
    { id: 'concealed-pong-one', name: 'ONE CONCEALED PONG = 1 EXPOSED GONG', type: 'toggle', points: 1, default: false },
    { id: 'concealed-pongs-two', name: 'TWO CONCEALED PONGS', type: 'toggle', points: 5, default: false },
    { id: 'concealed-pongs-three', name: 'THREE CONCEALED PONGS', type: 'toggle', points: 15, default: false },
    { id: 'concealed-pongs-four', name: 'FOUR CONCEALED PONGS', type: 'toggle', points: 30, default: false },
    { id: 'concealed-pongs-five-exposed-gong', name: 'FIVE CONCEALED PONGS (ONE EXPOSED GONG ALLOWED)', type: 'toggle', points: 80, default: false },
    { id: 'concealed-pongs-five-self-draw', name: 'FIVE CONCEALED PONGS (CONCEALED PONGS/GONGS, SELF DRAW)', type: 'toggle', points: 100, default: false },

    { id: 'winds-pongs-heading', name: 'WINDS PONGS', type: 'heading', default: false },
    { id: 'wind-pong-one', name: '1 WIND PONG', type: 'toggle', points: 1, default: false },
    { id: 'seat-wind-pong', name: 'SEAT WIND PONG', type: 'toggle', points: 1, default: false },
    { id: 'round-wind-pong', name: 'WIND OF THE ROUND', type: 'toggle', points: 1, default: false },
    { id: 'little-three-winds', name: 'LITTLE THREE WINDS (2 PONGS + A PAIR)', type: 'toggle', points: 15, default: false },
    { id: 'big-three-winds', name: 'BIG THREE WINDS (3 PONGS)', type: 'toggle', points: 30, default: false },
    { id: 'little-four-winds', name: 'LITTLE FOUR WINDS (3 PONGS + A PAIR)', type: 'toggle', points: 60, default: false },
    { id: 'big-four-winds', name: 'BIG FOUR WINDS (4 PONGS)', type: 'toggle', points: 80, default: false },

    { id: 'dragons-heading', name: 'DRAGONS', type: 'heading', default: false },
    { id: 'dragon-pong-one', name: '1 DRAGON PONG', type: 'toggle', points: 2, default: false },
    { id: 'little-dragons', name: 'LITTLE DRAGONS (2 PONGS + A PAIR)', type: 'toggle', points: 20, default: false },
    { id: 'big-dragons', name: 'BIG DRAGONS (3 PONGS)', type: 'toggle', points: 40, default: false },

    { id: 'sister-pongs-heading', name: 'SISTER PONGS - Same Number Tile, Different Suits', type: 'heading', default: false },
    { id: 'sister-pongs-two', name: 'TWO SETS', type: 'toggle', points: 5, default: false },
    { id: 'sister-pongs-three', name: 'THREE SETS', type: 'toggle', points: 15, default: false },

    { id: 'uncle-pongs-heading', name: 'UNCLE PONGS - Sequential Pongs, Same Suit', type: 'heading', default: false },
    { id: 'uncle-pongs-two', name: 'TWO SETS', type: 'toggle', points: 5, default: false },
    { id: 'uncle-pongs-three', name: 'THREE SETS', type: 'toggle', points: 15, default: false },
    { id: 'uncle-pongs-four', name: 'FOUR SETS', type: 'toggle', points: 30, default: false },

    { id: 'terminal-pongs-heading', name: 'TERMINAL PONGS', type: 'heading', default: false },
    { id: 'terminal-pong-one', name: 'ONE TERMINAL PONG SET', type: 'toggle', points: 5, default: false },
    { id: 'terminal-pongs-two', name: 'TWO TERMINAL PONG SETS', type: 'toggle', points: 20, default: false },
    {
      id: 'pongs-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Pongs Notes',
      content: 'CONCEALED PONGS\nFive Concealed Pongs score includes 25 points for an All Pong Hand.\n\nWINDS PONGS\nFor Little/Big Winds Pongs, do not add Wind Pong points again. Only award additional points for Seat Wind and Wind of the Round.\n\nDRAGONS\nFor Little/Big Dragon Pongs, do not add Dragon Pong points again.',
      default: false,
    },
  ],
};

export const GONGS_CATEGORY = {
  id: 'gongs',
  icon: '🀫',
  name: 'Gongs',
  color: '#F0FDF4',
  items: [
    { id: 'exposed-gong', name: 'EXPOSED GONG = CONCEALED PONG', type: 'toggle', points: 1, default: false },
    { id: 'concealed-gong', name: 'CONCEALED GONG', type: 'toggle', points: 2, default: false },
    { id: 'concealed-gong-immediate', name: 'CONCEALED GONG (IMMEDIATE POINTS FROM EACH PLAYER)', type: 'signed-radio', points: 5, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
    { id: 'four-in-ways-heading', name: 'FOUR IN 2, 3, 4 WAYS', type: 'heading', default: false },
    { id: 'four-in-two-ways', name: 'FOUR IN 2 WAYS', type: 'toggle', points: 5, default: false },
    { id: 'four-in-three-ways', name: 'FOUR IN 3 WAYS', type: 'toggle', points: 15, default: false },
    { id: 'four-in-four-ways', name: 'FOUR IN 4 WAYS', type: 'toggle', points: 20, default: false },
  ],
};

export const SPECIAL_HANDS_CATEGORY = {
  id: 'special-hands',
  icon: '⭐',
  name: 'Special Hands',
  color: '#FFF7ED',
  items: [
    { id: 'jewel-hand', name: 'JEWEL HAND - JADE / RUBY / DIAMOND / SAPPHIRE', type: 'toggle', points: 20, default: false },
    { id: 'chicken-hand', name: 'CHICKEN HAND', type: 'toggle', points: 20, default: false },
    {
      id: 'special-hands-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Jewel Hands Note',
      content: 'In Jewel Hands, Dragons may be Pong or Eyes. Add points for Dragon Pongs.',
      default: false,
    },
  ],
};

export const CONCEALED_HANDS_CATEGORY = {
  id: 'concealed-hands',
  icon: '🀫',
  name: 'Special Concealed Hands',
  color: '#F5F3FF',
  items: [
    { id: 'orphan-hands-heading', name: 'ORPHAN HANDS', type: 'heading', default: false },
    { id: '13-orphans-hand', name: '13 ORPHANS HAND', type: 'toggle', points: 90, default: false },
    { id: '16-orphans-hand', name: '16 ORPHANS HAND', type: 'toggle', points: 50, default: false },
    { id: '16-orphans-mixed-step-up', name: '16 ORPHANS HAND, MIXED STEP UP', type: 'toggle', points: 55, default: false },
    { id: '16-orphans-terminals', name: '16 ORPHANS HAND WITH TERMINALS (ALL 3 SUITS)', type: 'toggle', points: 60, default: false },
    { id: 'nico-nico-heading', name: 'NICO NICO HANDS', type: 'heading', default: false },
    { id: 'nico-nico-hand', name: 'NICO NICO HAND', type: 'toggle', points: 40, default: false },
    { id: 'nico-nico-three-sequential-pairs', name: 'NICO NICO WITH 3 SEQUENTIAL PAIRS', type: 'toggle', points: 45, default: false },
    { id: 'nico-nico-one-gong', name: 'NICO NICO WITH 1 GONG', type: 'toggle', points: 50, default: false },
    { id: 'nico-nico-two-gongs', name: 'NICO NICO WITH 2 GONGS', type: 'toggle', points: 75, default: false },
    { id: 'nico-nico-big-seven-stars', name: 'NICO NICO WITH BIG SEVEN STARS', type: 'toggle', points: 90, default: false },
    {
      id: 'special-concealed-hands-notes',
      name: 'See notes',
      type: 'popup-note',
      title: 'Special Concealed Hands Notes',
      content: '1. Orphans Hands: 5 Suit Hand points are not allowed.\n\n2. Orphan 16: points may be awarded for Sister Sheungs, Step Ups & Good Eye.\n\n3. No Self Draw points are awarded for any Concealed Hands.',
      default: false,
    },
  ],
};

export const CONCEALED_EXPOSED_HANDS_CATEGORY = {
  id: 'concealed-exposed-hands',
  icon: '🀫',
  name: 'Concealed / Exposed Hands',
  color: '#E2E8F0',
  items: [
    { id: 'concealed-hand-self-drawn', name: 'CONCEALED HAND, SELF DRAWN. NO TILES EXPOSED, EXCEPT FOR FLOWERS & EXPOSED GONG(S).', type: 'toggle', points: 10, default: false },
    { id: 'concealed-hand-sea', name: 'CONCEALED HAND, WINNING TILE FROM THE SEA. NO TILES EXPOSED, EXCEPT FOR FLOWERS & EXPOSED GONG(S).', type: 'toggle', points: 5, default: false },
    { id: 'fully-exposed-self-drawn', name: 'FULLY EXPOSED HAND, LAST MAN STANDING, SELF DRAWN', type: 'toggle', points: 10, default: false },
    { id: 'exposed-last-tile-sea', name: 'EXPOSED, LAST MAN STANDING, LAST TILE FROM SEA', type: 'toggle', points: 15, default: false },
  ],
};

export const EARLY_WIN_BONUS_CATEGORY = {
  id: 'early-win-bonus',
  icon: '🏆',
  name: 'Early Win Bonus',
  color: '#FFE4E6',
  items: [
    { id: 'early-win-ten-discards', name: 'WIN WITH 10 OR LESS DISCARDS IN THE SEA', type: 'toggle', points: 10, default: false },
    { id: 'early-win-seven-discards', name: 'WIN WITH 7 OR LESS DISCARDS IN THE SEA', type: 'toggle', points: 50, default: false },
    { id: 'human-hand', name: 'HUMAN HAND - WIN WITH 4 OR LESS DISCARDS IN THE SEA', type: 'toggle', points: 80, default: false },
    { id: 'heavenly-hand-east', name: 'HEAVENLY HAND - EAST', type: 'toggle', points: 100, default: false },
    { id: 'earthly-hand', name: 'EARTHLY HAND - SOUTH, WEST, NORTH', type: 'toggle', points: 90, default: false },
  ],
};

export const IMMEDIATE_POINTS_CATEGORY = {
  id: 'immediate-points',
  name: 'Immediate Points',
  color: '#FEF3C7',
  description: 'Immediate payments between players.',
  items: [
    { id: 'triple-dice-one-to-five', name: 'THROWING A TRIPLE (1,1,1) FROM 1-5 (PLAYERS TO PAY THE DEALER)', type: 'signed-radio', points: 5, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
    { id: 'triple-dice-six', name: 'THROWING A TRIPLE (6,6,6) (PLAYERS TO PAY THE DEALER)', type: 'signed-radio', points: 10, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
    { id: 'chasing-honor-tile', name: 'CHASING AN HONOR TILE (INITIATOR TO PAY)', type: 'signed-radio', points: 5, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
    { id: 'chasing-suit-tile', name: 'CHASING A SUIT TILE (INITIATOR TO PAY)', type: 'signed-radio', points: 10, positiveMultiplier: 3, negativeMultiplier: 1, negativeFirst: true, immediatePayment: true, default: 0 },
  ],
};

export const DICE_ON_THE_WALL_CATEGORY = {
  id: 'dice-on-the-wall',
  icon: '🎲',
  name: 'Dice on the Wall',
  color: '#DBEAFE',
  description: 'Dealer has won consecutive games.',
  items: [
    {
      id: 'dice-on-the-wall-count',
      name: 'NUMBER OF DICE ON THE WALL',
      type: 'stepper',
      min: 0,
      pointsPerUnit: 2,
      pointsOffset: 1,
      unlimited: true,
      default: 0,
    },
    {
      id: 'dice-on-the-wall-score-note',
      name: '1 Dice on the Wall = 2 consecutive games = 3 points\n2 Dice on the Wall = 3 consecutive games = 5 points\n3 Dice on the Wall = 4 consecutive games = 7 points\n4 Dice on the Wall = 5 consecutive games = 9 points\n5 Dice on the Wall = 6 consecutive games = 11 points\n\nNo limit. For each win beyond 5, add an additional 2 points per sequence.',
      type: 'note',
      default: false,
    },
  ],
};

export const OTHERS_PENALTY_CATEGORY = {
  id: 'others-penalty',
  icon: '⚠️',
  name: 'Penalties',
  color: '#FEE2E2',
  description: 'Penalties',
  items: [
    { id: 'no-mahjong-pot', name: 'NO MAHJONG, EACH PLAYER ADDS TO THE POT', type: 'signed-radio', points: 5, negativeMultiplier: 1, default: 0 },
    { id: 'peeking-after-closing', name: 'PEEKING AFTER CLOSING', type: 'signed-radio', points: 5, negativeMultiplier: 3, default: 0 },
    { id: 'concealed-gong-not-shown', name: 'NOT SHOWING CONCEALED GONG AT MAHJONG', type: 'signed-radio', points: 10, negativeMultiplier: 3, default: 0 },
    { id: 'false-mahjong', name: 'FALSE MAHJONG', type: 'signed-radio', points: 25, negativeMultiplier: 3, default: 0 },
  ],
};

export const LOSER_POINTS_CATEGORY = {
  id: 'loser-points',
  name: 'Loser Points to Pay',
  color: '#FECACA',
  description: "Enter the loser's points. The amount is always deducted.",
  items: [
    { id: 'loser-points-to-pay', name: 'LOSER POINTS', type: 'negative-input', default: 0 },
  ],
};

export async function seed_points_calculator_flowers(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await prisma.cmsSection.updateMany({
    where: { pageId: page.id, key: 'category_winning_conditions' },
    data: { order: -105 },
  });

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_flowers' } },
    update: {
      name: 'Scoring Category: Flowers & Honors',
      content: FLOWERS_AND_HONORS_CATEGORY,
      order: -100,
    },
    create: {
      key: 'category_flowers',
      name: 'Scoring Category: Flowers & Honors',
      pageId: page.id,
      content: FLOWERS_AND_HONORS_CATEGORY,
      order: -100,
    },
  });
}

export async function seed_points_calculator_mahjong(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await seed_points_calculator_settings(prisma, page.id);
  await prisma.cmsSection.updateMany({
    where: { pageId: page.id, key: 'category_flowers' },
    data: { order: -100 },
  });

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_mahjong' } },
    update: { name: 'Scoring Category: Mahjong', content: MAHJONG_CATEGORY, order: -110 },
    create: {
      key: 'category_mahjong',
      name: 'Scoring Category: Mahjong',
      pageId: page.id,
      content: MAHJONG_CATEGORY,
      order: -110,
    },
  });
}

export async function seed_points_calculator_winning_tile(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_mahjong' }, data: { order: -110 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_winning_tile' } },
    update: { name: 'Scoring Category: Winning Tile', content: WINNING_TILE_CATEGORY, order: -90 },
    create: {
      key: 'category_winning_tile',
      name: 'Scoring Category: Winning Tile',
      pageId: page.id,
      content: WINNING_TILE_CATEGORY,
      order: -90,
    },
  });
}

export async function seed_points_calculator_winning_bonus(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await prisma.cmsSection.updateMany({
    where: { pageId: page.id, key: 'category_flowers' },
    data: { order: -100 },
  });

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_winning_conditions' } },
    update: {
      name: 'Scoring Category: Closing / Calling / Waiting / Good Eyes',
      content: WINNING_BONUS_CATEGORY,
      order: -105,
    },
    create: {
      key: 'category_winning_conditions',
      name: 'Scoring Category: Closing / Calling / Waiting / Good Eyes',
      pageId: page.id,
      content: WINNING_BONUS_CATEGORY,
      order: -105,
    },
  });
}

export async function seed_points_calculator_standard_hands(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await prisma.cmsSection.updateMany({
    where: { pageId: page.id, key: 'category_flowers' },
    data: { order: -100 },
  });
  await prisma.cmsSection.updateMany({
    where: { pageId: page.id, key: 'category_winning_conditions' },
    data: { order: -105 },
  });

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_hand_structure' } },
    update: {
      name: 'Scoring Category: Hand Structure',
      content: STANDARD_HANDS_CATEGORY,
      order: -80,
    },
    create: {
      key: 'category_hand_structure',
      name: 'Scoring Category: Hand Structure',
      pageId: page.id,
      content: STANDARD_HANDS_CATEGORY,
      order: -80,
    },
  });
}

export async function seed_points_calculator_sheung_hands(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_sheung_hands' } },
    update: {
      name: 'Scoring Category: Sheungs',
      content: SHEUNG_HANDS_CATEGORY,
      order: -70,
    },
    create: {
      key: 'category_sheung_hands',
      name: 'Scoring Category: Sheungs',
      pageId: page.id,
      content: SHEUNG_HANDS_CATEGORY,
      order: -70,
    },
  });
}

export async function seed_points_calculator_pong_hands(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_winds_dragons' } },
    update: {
      name: 'Scoring Category: Pongs',
      content: PONG_HANDS_CATEGORY,
      order: -60,
    },
    create: {
      key: 'category_winds_dragons',
      name: 'Scoring Category: Pongs',
      pageId: page.id,
      content: PONG_HANDS_CATEGORY,
      order: -60,
    },
  });
}

export async function seed_points_calculator_gongs(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winds_dragons' }, data: { order: -60 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_gongs' } },
    update: {
      name: 'Scoring Category: Gongs',
      content: GONGS_CATEGORY,
      order: -50,
    },
    create: {
      key: 'category_gongs',
      name: 'Scoring Category: Gongs',
      pageId: page.id,
      content: GONGS_CATEGORY,
      order: -50,
    },
  });
}

export async function seed_points_calculator_special_hands(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winds_dragons' }, data: { order: -60 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_gongs' }, data: { order: -50 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_special_hands' } },
    update: { name: 'Scoring Category: Special Hands', content: SPECIAL_HANDS_CATEGORY, order: -40 },
    create: {
      key: 'category_special_hands',
      name: 'Scoring Category: Special Hands',
      pageId: page.id,
      content: SPECIAL_HANDS_CATEGORY,
      order: -40,
    },
  });
}

export async function seed_points_calculator_concealed_hands(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winds_dragons' }, data: { order: -60 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_gongs' }, data: { order: -50 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_special_hands' }, data: { order: -40 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_concealed_hands' } },
    update: { name: 'Scoring Category: Special Concealed Hands', content: CONCEALED_HANDS_CATEGORY, order: -30 },
    create: {
      key: 'category_concealed_hands',
      name: 'Scoring Category: Special Concealed Hands',
      pageId: page.id,
      content: CONCEALED_HANDS_CATEGORY,
      order: -30,
    },
  });
}

export async function seed_points_calculator_concealed_exposed_hands(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winds_dragons' }, data: { order: -60 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_gongs' }, data: { order: -50 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_special_hands' }, data: { order: -40 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_concealed_hands' }, data: { order: -30 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_concealed_exposed_hands' } },
    update: { name: 'Scoring Category: Concealed / Exposed Hands', content: CONCEALED_EXPOSED_HANDS_CATEGORY, order: -89 },
    create: {
      key: 'category_concealed_exposed_hands',
      name: 'Scoring Category: Concealed / Exposed Hands',
      pageId: page.id,
      content: CONCEALED_EXPOSED_HANDS_CATEGORY,
      order: -89,
    },
  });
}

export async function seed_points_calculator_early_win_bonus(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_concealed_exposed_hands' }, data: { order: -89 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_early_win_bonus' } },
    update: { name: 'Scoring Category: Early Win Bonus', content: EARLY_WIN_BONUS_CATEGORY, order: -88 },
    create: {
      key: 'category_early_win_bonus',
      name: 'Scoring Category: Early Win Bonus',
      pageId: page.id,
      content: EARLY_WIN_BONUS_CATEGORY,
      order: -88,
    },
  });
}

export async function seed_points_calculator_immediate_points(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_immediate_points' } },
    update: { name: 'Scoring Category: Immediate Points', content: IMMEDIATE_POINTS_CATEGORY, order: -15 },
    create: {
      key: 'category_immediate_points',
      name: 'Scoring Category: Immediate Points',
      pageId: page.id,
      content: IMMEDIATE_POINTS_CATEGORY,
      order: -15,
    },
  });
}

export async function seed_points_calculator_dice_on_the_wall(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winds_dragons' }, data: { order: -60 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_gongs' }, data: { order: -50 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_special_hands' }, data: { order: -40 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_concealed_hands' }, data: { order: -30 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_concealed_exposed_hands' }, data: { order: -89 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_early_win_bonus' }, data: { order: -88 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_immediate_points' }, data: { order: -15 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_dice_on_the_wall' } },
    update: { name: 'Scoring Category: Dice on the Wall', content: DICE_ON_THE_WALL_CATEGORY, order: -10 },
    create: {
      key: 'category_dice_on_the_wall',
      name: 'Scoring Category: Dice on the Wall',
      pageId: page.id,
      content: DICE_ON_THE_WALL_CATEGORY,
      order: -10,
    },
  });
}

export async function seed_points_calculator_others_penalty(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  await Promise.all([
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_flowers' }, data: { order: -100 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winning_conditions' }, data: { order: -105 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_hand_structure' }, data: { order: -80 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_sheung_hands' }, data: { order: -70 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_winds_dragons' }, data: { order: -60 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_gongs' }, data: { order: -50 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_special_hands' }, data: { order: -40 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_concealed_hands' }, data: { order: -30 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_concealed_exposed_hands' }, data: { order: -89 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_early_win_bonus' }, data: { order: -88 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_immediate_points' }, data: { order: -15 } }),
    prisma.cmsSection.updateMany({ where: { pageId: page.id, key: 'category_dice_on_the_wall' }, data: { order: -10 } }),
  ]);

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_others_penalty' } },
    update: { name: 'Scoring Category: Penalties', content: OTHERS_PENALTY_CATEGORY, order: 0 },
    create: {
      key: 'category_others_penalty',
      name: 'Scoring Category: Penalties',
      pageId: page.id,
      content: OTHERS_PENALTY_CATEGORY,
      order: 0,
    },
  });
}

export async function seed_points_calculator_loser_points(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'category_loser_points' } },
    update: { name: 'Scoring Category: Loser Points to Pay', content: LOSER_POINTS_CATEGORY, order: 10 },
    create: {
      key: 'category_loser_points',
      name: 'Scoring Category: Loser Points to Pay',
      pageId: page.id,
      content: LOSER_POINTS_CATEGORY,
      order: 10,
    },
  });
}

export async function seed_points_calculator_settings(prisma: PrismaClient, pageId?: number) {
  const page = pageId
    ? { id: pageId }
    : await prisma.cmsPage.findFirst({
        where: { slug: { in: ['points-calculator', 'taiwanese-points-calculator'] } },
        select: { id: true },
      });

  if (!page) throw new Error('Points calculator CMS page not found');

  const existing = await prisma.cmsSection.findUnique({
    where: { pageId_key: { pageId: page.id, key: 'multipliers' } },
  });
  const existingContent =
    existing?.content && typeof existing.content === 'object' && !Array.isArray(existing.content)
      ? existing.content
      : {};
  const content = { ...DEFAULT_CALCULATOR_SETTINGS, ...existingContent, basePoints: 0 } as Prisma.InputJsonValue;

  return prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'multipliers' } },
    update: { content },
    create: {
      key: 'multipliers',
      name: 'Calculator Settings & Multipliers',
      pageId: page.id,
      content,
    },
  });
}

export async function seed_points_calculator(prisma: PrismaClient) {
  console.log('Seeding points-calculator...');
  
  const page = await prisma.cmsPage.upsert({
    where: { slug: 'points-calculator' },
    update: { title: 'Points Calculator' },
    create: { slug: 'points-calculator', title: 'Points Calculator' },
  });


  await seed_points_calculator_winning_bonus(prisma, page.id);

  await seed_points_calculator_pong_hands(prisma, page.id);

  await prisma.cmsSection.upsert({
    where: { pageId_key: { pageId: page.id, key: 'hero' } },
    update: { content: {
      "desc": "Calculate your Taiwanese Mahjong score instantly. Select your combinations and let the calculator do the math for you. 213",
      "badge": "Taiwanese Mahjong. 312",
      "title": "Points Calculator. 213",
      "subtitle": "Score with Confidence. Play with Precision 123"
    } },
    create: {
      key: 'hero',
      name: 'Hero Section',
      pageId: page.id,
      content: {
        "desc": "Calculate your Taiwanese Mahjong score instantly. Select your combinations and let the calculator do the math for you. 213",
        "badge": "Taiwanese Mahjong. 312",
        "title": "Points Calculator. 213",
        "subtitle": "Score with Confidence. Play with Precision 123"
      }
    }
  });

  await seed_points_calculator_settings(prisma, page.id);
  await seed_points_calculator_mahjong(prisma, page.id);

  await seed_points_calculator_flowers(prisma, page.id);
  await seed_points_calculator_winning_tile(prisma, page.id);

  await seed_points_calculator_gongs(prisma, page.id);

  await seed_points_calculator_standard_hands(prisma, page.id);
  await seed_points_calculator_sheung_hands(prisma, page.id);

  await seed_points_calculator_special_hands(prisma, page.id);
  await seed_points_calculator_concealed_hands(prisma, page.id);
  await seed_points_calculator_concealed_exposed_hands(prisma, page.id);
  await seed_points_calculator_early_win_bonus(prisma, page.id);
  await seed_points_calculator_immediate_points(prisma, page.id);
  await seed_points_calculator_dice_on_the_wall(prisma, page.id);
  await seed_points_calculator_others_penalty(prisma, page.id);
  await seed_points_calculator_loser_points(prisma, page.id);
}
