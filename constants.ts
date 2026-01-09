
import { TarotCardData, Suit, Spread } from './types';

// Using a reliable Rider-Waite image repository
const BASE_IMAGE_URL = 'https://raw.githubusercontent.com/K-at-A/tarot-api/master/static/cards/';

export const TAROT_CARDS: TarotCardData[] = [
  // Major Arcana
  { id: 'm00', name: '愚者 (The Fool)', suit: Suit.MAJOR, value: 0, image: 'm00.jpg', description: '新开始，冒险，纯真。' },
  { id: 'm01', name: '魔术师 (The Magician)', suit: Suit.MAJOR, value: 1, image: 'm01.jpg', description: '创造力，行动，潜能。' },
  { id: 'm02', name: '女祭司 (The High Priestess)', suit: Suit.MAJOR, value: 2, image: 'm02.jpg', description: '直觉，潜意识，神秘。' },
  { id: 'm03', name: '皇后 (The Empress)', suit: Suit.MAJOR, value: 3, image: 'm03.jpg', description: '丰饶，母性，自然。' },
  { id: 'm04', name: '皇帝 (The Emperor)', suit: Suit.MAJOR, value: 4, image: 'm04.jpg', description: '权威，秩序，稳定。' },
  { id: 'm05', name: '教皇 (The Hierophant)', suit: Suit.MAJOR, value: 5, image: 'm05.jpg', description: '传统，信仰，社会规则。' },
  { id: 'm06', name: '恋人 (The Lovers)', suit: Suit.MAJOR, value: 6, image: 'm06.jpg', description: '选择，爱情，结合。' },
  { id: 'm07', name: '战车 (The Chariot)', suit: Suit.MAJOR, value: 7, image: 'm07.jpg', description: '意志力，胜利，决心。' },
  { id: 'm08', name: '力量 (Strength)', suit: Suit.MAJOR, value: 8, image: 'm08.jpg', description: '勇气，内心力量，耐性。' },
  { id: 'm09', name: '隐士 (The Hermit)', suit: Suit.MAJOR, value: 9, image: 'm09.jpg', description: '寻求真理，独处，内省。' },
  { id: 'm10', name: '命运之轮 (Wheel of Fortune)', suit: Suit.MAJOR, value: 10, image: 'm10.jpg', description: '轮回，机遇，改变。' },
  { id: 'm11', name: '正义 (Justice)', suit: Suit.MAJOR, value: 11, image: 'm11.jpg', description: '均衡，公平，责任。' },
  { id: 'm12', name: '倒吊人 (The Hanged Man)', suit: Suit.MAJOR, value: 12, image: 'm12.jpg', description: '牺牲，换位思考，等待。' },
  { id: 'm13', name: '死神 (Death)', suit: Suit.MAJOR, value: 13, image: 'm13.jpg', description: '终结，转化，新生。' },
  { id: 'm14', name: '节制 (Temperance)', suit: Suit.MAJOR, value: 14, image: 'm14.jpg', description: '调和，适度，自制。' },
  { id: 'm15', name: '恶魔 (The Devil)', suit: Suit.MAJOR, value: 15, image: 'm15.jpg', description: '束缚，物质欲望，阴影。' },
  { id: 'm16', name: '高塔 (The Tower)', suit: Suit.MAJOR, value: 16, image: 'm16.jpg', description: '剧变，崩溃，启示。' },
  { id: 'm17', name: '星星 (The Star)', suit: Suit.MAJOR, value: 17, image: 'm17.jpg', description: '希望，治愈，灵感。' },
  { id: 'm18', name: '月亮 (The Moon)', suit: Suit.MAJOR, value: 18, image: 'm18.jpg', description: '迷茫，不安，潜意识。' },
  { id: 'm19', name: '太阳 (The Sun)', suit: Suit.MAJOR, value: 19, image: 'm19.jpg', description: '成功，喜悦，生命力。' },
  { id: 'm20', name: '审判 (Judgement)', suit: Suit.MAJOR, value: 20, image: 'm20.jpg', description: '觉醒，评判，新生。' },
  { id: 'm21', name: '世界 (The World)', suit: Suit.MAJOR, value: 21, image: 'm21.jpg', description: '完成，圆满，成就。' },
  
  // Representative Minor Arcana
  { id: 'w01', name: '权杖首牌 (Ace of Wands)', suit: Suit.WANDS, value: 1, image: 'w01.jpg', description: '行动，灵感，动力。' },
  { id: 'w10', name: '权杖十 (Ten of Wands)', suit: Suit.WANDS, value: 10, image: 'w10.jpg', description: '重压，负担，责任。' },
  { id: 'c01', name: '圣杯首牌 (Ace of Cups)', suit: Suit.CUPS, value: 1, image: 'c01.jpg', description: '情感，爱，直觉。' },
  { id: 'c10', name: '圣杯十 (Ten of Cups)', suit: Suit.CUPS, value: 10, image: 'c10.jpg', description: '家庭幸福，圆满，满足。' },
  { id: 's01', name: '宝剑首牌 (Ace of Swords)', suit: Suit.SWORDS, value: 1, image: 's01.jpg', description: '理智，突破，真相。' },
  { id: 's10', name: '宝剑十 (Ten of Swords)', suit: Suit.SWORDS, value: 10, image: 's10.jpg', description: '痛苦，背叛，彻底的终结。' },
  { id: 'p01', name: '星币首牌 (Ace of Pentacles)', suit: Suit.PENTACLES, value: 1, image: 'p01.jpg', description: '财富，契机，实际的开始。' },
  { id: 'p10', name: '星币十 (Ten of Pentacles)', suit: Suit.PENTACLES, value: 10, image: 'p10.jpg', description: '遗产，财富，稳固的基础。' },
];

export const SPREADS: Spread[] = [
  {
    id: 'single',
    name: '单牌指引 (Daily Guidance)',
    description: '抽一张牌，获取今日的整体运势或问题的简单建议。',
    positions: ['今日核心能量']
  },
  {
    id: 'three-card',
    name: '三牌牌阵 (Past/Present/Future)',
    description: '最经典的牌阵，洞悉事物的来龙去脉。',
    positions: ['过去 (Past)', '现状 (Present)', '未来 (Future)']
  },
  {
    id: 'love-triangle',
    name: '恋爱三要素 (Love/Relationship)',
    description: '分析感情中的双方状态与连接纽带。',
    positions: ['你的状态', '对方的状态', '你们的连接']
  },
  {
    id: 'decision',
    name: '抉择牌阵 (Two Paths)',
    description: '当你犹豫不决时，分析两种选择的可能性。',
    positions: ['现状', '选择A的结果', '选择B的结果']
  }
];

export const getCardImageUrl = (filename: string) => `${BASE_IMAGE_URL}${filename}`;
export const CARD_BACK_IMAGE = 'https://raw.githubusercontent.com/K-at-A/tarot-api/master/static/cards/back.jpg';
