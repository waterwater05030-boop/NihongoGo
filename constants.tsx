import React from 'react';
import { BookOpen, Map, GraduationCap } from 'lucide-react';
import { KanaChar, Phrase, RoadmapStep } from './types';

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    title: "Phase 1: 基礎奠定",
    duration: "第 1-2 個月",
    description: "專注於五十音（平假名與片假名）的記憶與發音。這是所有日語學習的基石。",
    color: "bg-[#FF5A5F]",
    icon: <BookOpen className="w-6 h-6 text-white" />
  },
  {
    title: "Phase 2: 旅遊生存",
    duration: "第 3 個月",
    description: "學習核心旅遊會話。購物、點餐、問路。準備好你的日本之旅！",
    color: "bg-[#00A699]",
    icon: <Map className="w-6 h-6 text-white" />
  },
  {
    title: "Phase 3: 文法與沉浸",
    duration: "第 4-6 個月",
    description: "開始接觸基礎文法 (N5/N4)，並透過日劇、動漫進行沉浸式學習。",
    color: "bg-blue-500",
    icon: <GraduationCap className="w-6 h-6 text-white" />
  }
];

// Simplified Kana Data (A-row to N-row for demo completeness)
export const HIRAGANA_DATA: KanaChar[] = [
  { char: 'あ', romaji: 'a', type: 'hiragana', group: 'vowel' },
  { char: 'い', romaji: 'i', type: 'hiragana', group: 'vowel' },
  { char: 'う', romaji: 'u', type: 'hiragana', group: 'vowel' },
  { char: 'え', romaji: 'e', type: 'hiragana', group: 'vowel' },
  { char: 'お', romaji: 'o', type: 'hiragana', group: 'vowel' },
  { char: 'か', romaji: 'ka', type: 'hiragana', group: 'k' },
  { char: 'き', romaji: 'ki', type: 'hiragana', group: 'k' },
  { char: 'く', romaji: 'ku', type: 'hiragana', group: 'k' },
  { char: 'け', romaji: 'ke', type: 'hiragana', group: 'k' },
  { char: 'こ', romaji: 'ko', type: 'hiragana', group: 'k' },
  { char: 'さ', romaji: 'sa', type: 'hiragana', group: 's' },
  { char: 'し', romaji: 'shi', type: 'hiragana', group: 's' },
  { char: 'す', romaji: 'su', type: 'hiragana', group: 's' },
  { char: 'せ', romaji: 'se', type: 'hiragana', group: 's' },
  { char: 'そ', romaji: 'so', type: 'hiragana', group: 's' },
  { char: 'た', romaji: 'ta', type: 'hiragana', group: 't' },
  { char: 'ち', romaji: 'chi', type: 'hiragana', group: 't' },
  { char: 'つ', romaji: 'tsu', type: 'hiragana', group: 't' },
  { char: 'て', romaji: 'te', type: 'hiragana', group: 't' },
  { char: 'と', romaji: 'to', type: 'hiragana', group: 't' },
  { char: 'な', romaji: 'na', type: 'hiragana', group: 'n' },
  { char: 'に', romaji: 'ni', type: 'hiragana', group: 'n' },
  { char: 'ぬ', romaji: 'nu', type: 'hiragana', group: 'n' },
  { char: 'ね', romaji: 'ne', type: 'hiragana', group: 'n' },
  { char: 'の', romaji: 'no', type: 'hiragana', group: 'n' },
];

export const KATAKANA_DATA: KanaChar[] = [
  { char: 'ア', romaji: 'a', type: 'katakana', group: 'vowel' },
  { char: 'イ', romaji: 'i', type: 'katakana', group: 'vowel' },
  { char: 'ウ', romaji: 'u', type: 'katakana', group: 'vowel' },
  { char: 'エ', romaji: 'e', type: 'katakana', group: 'vowel' },
  { char: 'オ', romaji: 'o', type: 'katakana', group: 'vowel' },
  { char: 'カ', romaji: 'ka', type: 'katakana', group: 'k' },
  { char: 'キ', romaji: 'ki', type: 'katakana', group: 'k' },
  { char: 'ク', romaji: 'ku', type: 'katakana', group: 'k' },
  { char: 'ケ', romaji: 'ke', type: 'katakana', group: 'k' },
  { char: 'コ', romaji: 'ko', type: 'katakana', group: 'k' },
  { char: 'サ', romaji: 'sa', type: 'katakana', group: 's' },
  { char: 'シ', romaji: 'shi', type: 'katakana', group: 's' },
  { char: 'ス', romaji: 'su', type: 'katakana', group: 's' },
  { char: 'セ', romaji: 'se', type: 'katakana', group: 's' },
  { char: 'ソ', romaji: 'so', type: 'katakana', group: 's' },
  { char: 'タ', romaji: 'ta', type: 'katakana', group: 't' },
  { char: 'チ', romaji: 'chi', type: 'katakana', group: 't' },
  { char: 'ツ', romaji: 'tsu', type: 'katakana', group: 't' },
  { char: 'テ', romaji: 'te', type: 'katakana', group: 't' },
  { char: 'ト', romaji: 'to', type: 'katakana', group: 't' },
];

export const PHRASES: Phrase[] = [
  // Universal
  { id: 'u1', japanese: 'すみません', romaji: 'Sumimasen', chinese: '不好意思 / 對不起', category: 'Universal' },
  { id: 'u2', japanese: 'ありがとうございます', romaji: 'Arigatou gozaimasu', chinese: '謝謝', category: 'Universal' },
  { id: 'u3', japanese: 'はい', romaji: 'Hai', chinese: '是 / 好的', category: 'Universal' },
  { id: 'u4', japanese: 'いいえ', romaji: 'Iie', chinese: '不 / 不是', category: 'Universal' },
  { id: 'u5', japanese: 'おはようございます', romaji: 'Ohayou gozaimasu', chinese: '早安', category: 'Universal' },
  { id: 'u6', japanese: 'こんにちは', romaji: 'Konnichiwa', chinese: '你好 (白天)', category: 'Universal' },
  { id: 'u7', japanese: 'こんばんは', romaji: 'Konbanwa', chinese: '晚上好', category: 'Universal' },
  { id: 'u8', japanese: 'おやすみなさい', romaji: 'Oyasuminasai', chinese: '晚安 (睡前)', category: 'Universal' },
  { id: 'u9', japanese: '大丈夫です', romaji: 'Daijoubu desu', chinese: '沒關係 / 沒問題', category: 'Universal' },
  { id: 'u10', japanese: 'わかりません', romaji: 'Wakarimasen', chinese: '我不懂', category: 'Universal' },
  { id: 'u11', japanese: '日本語が話せません', romaji: 'Nihongo ga hanasemasen', chinese: '我不會說日文', category: 'Universal' },
  { id: 'u12', japanese: 'もう一度言ってください', romaji: 'Mou ichido itte kudasai', chinese: '請再說一次', category: 'Universal' },
  { id: 'u13', japanese: 'ゆっくり話してください', romaji: 'Yukkuri hanashite kudasai', chinese: '請說慢一點', category: 'Universal' },
  
  // Shopping
  { id: 's1', japanese: 'これをください', romaji: 'Kore o kudasai', chinese: '請給我這個', category: 'Shopping' },
  { id: 's2', japanese: 'いくらですか', romaji: 'Ikura desu ka', chinese: '多少錢？', category: 'Shopping' },
  { id: 's3', japanese: '免税できますか', romaji: 'Menzei dekimasu ka', chinese: '能退稅嗎？', category: 'Shopping' },
  { id: 's4', japanese: '試着できますか', romaji: 'Shichaku dekimasu ka', chinese: '可以試穿嗎？', category: 'Shopping' },
  { id: 's5', japanese: 'クレジットカードは使えますか', romaji: 'Kurejitto kaado wa tsukaemasu ka', chinese: '可以用信用卡嗎？', category: 'Shopping' },
  { id: 's6', japanese: '現金だけですか', romaji: 'Genkin dake desu ka', chinese: '只收現金嗎？', category: 'Shopping' },
  { id: 's7', japanese: '袋をください', romaji: 'Fukuro o kudasai', chinese: '請給我袋子', category: 'Shopping' },
  { id: 's8', japanese: 'レシートをください', romaji: 'Reshiito o kudasai', chinese: '請給我收據', category: 'Shopping' },
  { id: 's9', japanese: 'おすすめは何ですか', romaji: 'Osusume wa nan desu ka', chinese: '有什麼推薦的嗎？', category: 'Shopping' },
  { id: 's10', japanese: 'もっと大きいのはありますか', romaji: 'Motto ookii no wa arimasu ka', chinese: '有更大的嗎？', category: 'Shopping' },
  { id: 's11', japanese: 'もっと小さいのはありますか', romaji: 'Motto chiisai no wa arimasu ka', chinese: '有更小的嗎？', category: 'Shopping' },
  { id: 's12', japanese: '他の色はありますか', romaji: 'Hoka no iro wa arimasu ka', chinese: '有別的顏色嗎？', category: 'Shopping' },
  { id: 's13', japanese: '見ているだけです', romaji: 'Mite iru dake desu', chinese: '我只是看看', category: 'Shopping' },

  // Dining
  { id: 'd1', japanese: '英語のメニューはありますか', romaji: 'Eigo menyu wa arimasu ka', chinese: '有英文菜單嗎？', category: 'Dining' },
  { id: 'd2', japanese: 'お会計お願いします', romaji: 'Okaikei onegaishimasu', chinese: '麻煩結帳', category: 'Dining' },
  { id: 'd3', japanese: '2人です', romaji: 'Futari desu', chinese: '兩位', category: 'Dining' },
  { id: 'd4', japanese: '注文をお願いします', romaji: 'Chuumon o onegaishimasu', chinese: '我要點餐', category: 'Dining' },
  { id: 'd5', japanese: 'お水をください', romaji: 'O-mizu o kudasai', chinese: '請給我水', category: 'Dining' },
  { id: 'd6', japanese: 'これは何ですか', romaji: 'Kore wa nan desu ka', chinese: '這是什麼？', category: 'Dining' },
  { id: 'd7', japanese: '美味しいです', romaji: 'Oishii desu', chinese: '很好吃', category: 'Dining' },
  { id: 'd8', japanese: 'ごちそうさまでした', romaji: 'Gochisousama deshita', chinese: '謝謝招待', category: 'Dining' },
  { id: 'd9', japanese: '取り皿をください', romaji: 'Torizara o kudasai', chinese: '請給我分裝盤', category: 'Dining' },
  { id: 'd10', japanese: '肉を抜くことはできますか', romaji: 'Niku o nuku koto wa dekimasu ka', chinese: '可以不要肉嗎？', category: 'Dining' },
  { id: 'd11', japanese: 'おすすめをください', romaji: 'Osusume o kudasai', chinese: '請給我推薦的料理', category: 'Dining' },
  { id: 'd12', japanese: '写真を撮ってもいいですか', romaji: 'Shashin o totte mo ii desu ka', chinese: '可以拍照嗎？', category: 'Dining' },

  // Help & Transport
  { id: 'h1', japanese: 'トイレはどこですか', romaji: 'Toire wa doko desu ka', chinese: '廁所在哪裡？', category: 'Help' },
  { id: 'h2', japanese: '駅はどこですか', romaji: 'Eki wa doko desu ka', chinese: '車站哪裡？', category: 'Help' },
  { id: 'h3', japanese: 'コンビニはどこですか', romaji: 'Konbini wa doko desu ka', chinese: '便利商店在哪？', category: 'Help' },
  { id: 'h4', japanese: 'Wi-Fiはありますか', romaji: 'Wi-Fi wa arimasu ka', chinese: '有Wi-Fi嗎？', category: 'Help' },
  { id: 'h5', japanese: '道に迷いました', romaji: 'Michi ni mayoi mashita', chinese: '我迷路了', category: 'Help' },
  { id: 'h6', japanese: '助けてください', romaji: 'Tasukete kudasai', chinese: '請幫幫我', category: 'Help' },
  { id: 'h7', japanese: '病院はどこですか', romaji: 'Byouin wa doko desu ka', chinese: '醫院在哪？', category: 'Help' },
  { id: 'h8', japanese: 'タクシー乗り場はどこですか', romaji: 'Takushii noriba wa doko desu ka', chinese: '計程車乘車處在哪？', category: 'Help' },
  { id: 'h9', japanese: '切符売り場はどこですか', romaji: 'Kippu uriba wa doko desu ka', chinese: '售票處在哪？', category: 'Help' },
  { id: 'h10', japanese: '地図を書いてください', romaji: 'Chizu o kaite kudasai', chinese: '請畫地圖給我', category: 'Help' },
  { id: 'h11', japanese: 'ここはどこですか', romaji: 'Koko wa doko desu ka', chinese: '這裡是哪裡？', category: 'Help' },
  { id: 'h12', japanese: '警察を呼んでください', romaji: 'Keisatsu o yonde kudasai', chinese: '請叫警察', category: 'Help' },
];