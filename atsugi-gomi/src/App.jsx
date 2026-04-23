import { useState, useRef } from "react";

const GOMI_DATA = [
  // ── 素材によって分別が変わる品目 ──
  {
    keywords: ["ハンガー"],
    hasVariants: true,
    variantQuestion: "ハンガーの素材は？",
    variants: [
      { label: "プラスチック製", category: "もえるごみ", icon: "🔥", note: "プラスチックのみのハンガーはもえるごみです" },
      { label: "金属製（針金）", category: "もえないごみ（金物類）", icon: "🪨", note: "金属製ハンガーは金物類の日に出してください" },
      { label: "木製", category: "もえるごみ", icon: "🔥", note: "木製ハンガーはもえるごみです" },
    ],
  },
  {
    keywords: ["傘", "かさ", "アンブレラ", "折り畳み傘", "折りたたみ傘"],
    hasVariants: true,
    variantQuestion: "傘の種類は？",
    variants: [
      { label: "骨組み付き（一般的な傘）", category: "もえないごみ（金物類）", icon: "🪨", note: "金属の骨組みがある傘。50cm以上でも粗大ごみにはなりません" },
      { label: "ビニール傘（骨なし・全プラ）", category: "もえるごみ", icon: "🔥", note: "金属部品がないビニール傘はもえるごみです" },
    ],
  },
  {
    keywords: ["おもちゃ", "玩具", "ぬいぐるみ", "人形", "フィギュア"],
    hasVariants: true,
    variantQuestion: "おもちゃ・人形の主な素材は？",
    variants: [
      { label: "布・プラスチック主体（ぬいぐるみ・プラおもちゃ）", category: "もえるごみ", icon: "🔥", note: "布・プラスチック主体のものはもえるごみです" },
      { label: "金属部品が大部分を占める", category: "もえないごみ（金物類）", icon: "🪨", note: "金属部品が大部分を占めるものは金物類です" },
    ],
  },
  {
    keywords: ["シャンプー", "リンス", "コンディショナー", "洗剤ボトル", "ボディソープ", "ハンドソープ"],
    hasVariants: true,
    variantQuestion: "容器に「プラ」マークはついていますか？",
    variants: [
      { label: "「プラ」マークあり", category: "資源ごみ（プラ製容器包装）", icon: "♻️", note: "「プラ」マークのある容器。中をすすいでから出してください" },
      { label: "「プラ」マークなし", category: "もえるごみ", icon: "🔥", note: "プラマークのない容器はもえるごみです" },
    ],
  },
  {
    keywords: ["スプレー缶", "スプレー", "エアゾール缶", "ヘアスプレー", "殺虫剤缶"],
    hasVariants: true,
    variantQuestion: "スプレーの素材・マークは？",
    variants: [
      { label: "金属製スプレー缶", category: "資源ごみ（缶類）", icon: "♻️", note: "必ず中身を使い切り、穴を開けずに出してください" },
      { label: "プラスチック製（「プラ」マークあり）", category: "資源ごみ（プラ製容器包装）", icon: "♻️", note: "「プラ」マーク確認。中をすすいでください" },
      { label: "プラスチック製（「プラ」マークなし）", category: "もえるごみ", icon: "🔥", note: "プラマークのない容器はもえるごみです" },
    ],
  },
  {
    keywords: ["コップ", "カップ", "マグカップ", "タンブラー"],
    hasVariants: true,
    variantQuestion: "コップ・カップの素材は？",
    variants: [
      { label: "陶器・磁器・ガラス製", category: "もえないごみ（ガラス類）", icon: "🪨", note: "割れたものは紙に包んで「キケン」と書いて出してください" },
      { label: "プラスチック製（「プラ」マークあり）", category: "資源ごみ（プラ製容器包装）", icon: "♻️", note: "「プラ」マーク確認。洗って出してください" },
      { label: "プラスチック製（「プラ」マークなし）", category: "もえるごみ", icon: "🔥", note: "プラマークのないプラスチック製品はもえるごみです" },
      { label: "金属製（ステンレス等）", category: "もえないごみ（金物類）", icon: "🪨", note: "金属製カップは金物類です" },
    ],
  },
  {
    keywords: ["鍋", "なべ", "フライパン", "やかん", "ヤカン"],
    hasVariants: true,
    variantQuestion: "鍋・フライパンの素材は？",
    variants: [
      { label: "金属製（鉄・ステンレス・アルミ）", category: "もえないごみ（金物類）", icon: "🪨", note: "金属鍋・フライパンは金物類です" },
      { label: "土鍋（陶器製）", category: "もえないごみ（ガラス類）", icon: "🪨", note: "陶器製の土鍋はガラス類（陶磁器）扱いです" },
    ],
  },
  {
    keywords: ["椅子", "イス", "チェア", "スツール"],
    hasVariants: true,
    variantQuestion: "椅子のサイズは？",
    variants: [
      { label: "一辺50cm未満の小さな椅子（金属製）", category: "もえないごみ（金物類）", icon: "🪨", note: "小型の金属製椅子は金物類です" },
      { label: "一辺50cm以上（一般的な椅子・ソファ）", category: "粗大ごみ", icon: "🗑️", note: "事前に環境センター（TEL:046-225-2790）へ申し込みが必要です" },
    ],
  },
  {
    keywords: ["衣類", "服", "洋服", "Tシャツ", "ズボン", "ジャケット", "コート", "セーター", "下着", "靴下", "タオル"],
    hasVariants: true,
    variantQuestion: "衣類の状態は？",
    variants: [
      { label: "きれいで状態が良い（洗濯できる）", category: "資源ごみ（衣類）", icon: "♻️", note: "洗濯して乾かしてから透明・半透明の袋に入れて出してください" },
      { label: "汚れ・破れがひどい", category: "もえるごみ", icon: "🔥", note: "リユースできないものはもえるごみです" },
    ],
  },
  {
    keywords: ["電球", "蛍光灯", "蛍光管", "led"],
    hasVariants: true,
    variantQuestion: "電球・照明の種類は？",
    variants: [
      { label: "蛍光灯・蛍光管", category: "もえないごみ（蛍光灯・電球）", icon: "💡", note: "袋に「蛍光灯」と書いて出してください" },
      { label: "白熱電球・LED電球・電球型蛍光灯", category: "もえないごみ（蛍光灯・電球）", icon: "💡", note: "袋に「電球」と書いて出してください" },
      { label: "照明器具本体（電球を外したもの）", category: "もえないごみ（金物類）", icon: "🪨", note: "電球を取り除いた照明器具は金物類です" },
    ],
  },
  // ── 素材に関係なく分別が決まる品目 ──
  { keywords: ["生ごみ","野菜くず","魚の骨","肉","食べ残し","残飯","腐ったもの","台所ごみ","キッチンごみ"], category: "もえるごみ", icon: "🔥", note: "水気を切って出してください" },
  { keywords: ["ティッシュ","ちり紙","ティッシュペーパー","紙くず"], category: "もえるごみ", icon: "🔥", note: "資源にならない紙はもえるごみです" },
  { keywords: ["ポリ袋","レジ袋","ビニール袋","ラップ","プラスチックフィルム"], category: "もえるごみ", icon: "🔥", note: "プラマークのないものはもえるごみ" },
  { keywords: ["貝殻","卵の殻","たまごのから"], category: "もえるごみ", icon: "🔥" },
  { keywords: ["皮革","革製品","かばん","財布","ベルト","バッグ"], category: "もえるごみ", icon: "🔥", note: "資源にならないものはもえるごみ" },
  { keywords: ["おむつ","オムツ","紙おむつ"], category: "もえるごみ", icon: "🔥", note: "汚物を取り除いてから出してください" },
  { keywords: ["cd","dvd","ブルーレイ","ビデオテープ","カセットテープ","コンパクトディスク"], category: "もえるごみ", icon: "🔥" },
  { keywords: ["割り箸","割りばし","竹串","すだれ","木の板","木くず","木材"], category: "もえるごみ", icon: "🔥", note: "長さ50cm未満に切って出してください" },
  { keywords: ["石油ポリ容器","灯油缶","ポリタンク"], category: "もえるごみ", icon: "🔥", note: "中身を使い切ってから出してください" },
  { keywords: ["スニーカー","靴","シューズ","サンダル","ブーツ"], category: "もえるごみ", icon: "🔥" },
  { keywords: ["包丁","ナイフ","刃物","はさみ","カッター"], category: "もえないごみ（金物類）", icon: "🪨", note: "紙に包んで「キケン」と表記してください" },
  { keywords: ["金属くず","針金","番線"], category: "もえないごみ（金物類）", icon: "🪨" },
  { keywords: ["小型家電","ドライヤー","アイロン","電気ケトル","トースター","電気製品"], category: "もえないごみ（金物類）", icon: "🪨", note: "小型の電気製品は金物類です" },
  { keywords: ["釣り竿","つりざお","釣りざお"], category: "もえないごみ（金物類）", icon: "🪨", note: "50cm以上でも粗大ごみにはなりません" },
  { keywords: ["ガラス","割れたガラス","ガラスコップ","グラス"], category: "もえないごみ（ガラス類）", icon: "🪨", note: "紙に包んで「キケン」と表記してください" },
  { keywords: ["皿","茶碗","湯飲み","陶器","磁器","陶磁器"], category: "もえないごみ（ガラス類）", icon: "🪨" },
  { keywords: ["鏡","かがみ","ミラー"], category: "もえないごみ（ガラス類）", icon: "🪨", note: "紙に包んで「キケン」と表記してください" },
  { keywords: ["使い捨てカイロ","カイロ"], category: "もえないごみ（ガラス類）", icon: "🪨" },
  { keywords: ["乾電池","電池","アルカリ電池","マンガン電池"], category: "もえないごみ（乾電池）", icon: "🔋", note: "袋に「乾電池」と書いて出してください。充電式電池は電気店の回収ボックスへ" },
  { keywords: ["ライター","ガスライター","使い捨てライター"], category: "もえないごみ（ライター）", icon: "🔥", note: "中身を使い切って「ライター」と書いた袋に入れてください" },
  { keywords: ["体温計","温度計","水銀体温計"], category: "もえないごみ（体温計・温度計）", icon: "🌡️", note: "袋に「体温計」と書いて出してください" },
  { keywords: ["アルミ缶","スチール缶","缶","空き缶","ジュース缶","ビール缶","缶詰"], category: "資源ごみ（缶類）", icon: "♻️", note: "中をすすいでから出してください" },
  { keywords: ["びん","ガラス瓶","空きびん","ジュースびん","ビールびん","リターナブルびん","一升瓶"], category: "資源ごみ（びん類）", icon: "♻️", note: "リターナブルびん（生きびん）と他のびんは別の袋に分けてください" },
  { keywords: ["ペットボトル","pet","炭酸ボトル","水ボトル"], category: "資源ごみ（ペットボトル）", icon: "♻️", note: "キャップとラベルを取り、すすいでから出してください" },
  { keywords: ["プラスチック容器","プラ容器","プラマーク","プラスチック包装","カップ麺容器","食品トレー","豆腐パック"], category: "資源ごみ（プラ製容器包装）", icon: "♻️", note: "「プラ」マークのついたもの。汚れを落として出してください" },
  { keywords: ["発泡スチロール","発泡トレー","スチロール"], category: "資源ごみ（プラ製容器包装）", icon: "♻️", note: "食品の汚れを落として出してください" },
  { keywords: ["新聞","新聞紙","新聞チラシ"], category: "資源ごみ（紙類：新聞）", icon: "📰", note: "ひもで縛って出してください" },
  { keywords: ["雑誌","本","書籍","マンガ","週刊誌","カタログ","パンフレット"], category: "資源ごみ（紙類：雑誌）", icon: "📚", note: "ひもで縛って出してください" },
  { keywords: ["段ボール","ダンボール","ダンボール箱"], category: "資源ごみ（紙類：段ボール）", icon: "📦", note: "つぶして平らにし、ひもで縛って出してください" },
  { keywords: ["紙パック","牛乳パック","ジュースパック","豆乳パック"], category: "資源ごみ（紙類：紙パック）", icon: "🥛", note: "洗ってから開いて乾かし、ひもで縛って出してください" },
  { keywords: ["菓子箱","お菓子の箱","ティッシュの箱","包装紙","紙袋","その他の紙"], category: "資源ごみ（紙類：その他の紙）", icon: "📄", note: "透明または半透明の袋に入れて出してください" },
  { keywords: ["ソファ","ソファー","ベッド","ベッドマット","マットレス","タンス","たんす","自転車","カーペット","じゅうたん","ラグ","食器棚","書棚","本棚","物置"], category: "粗大ごみ", icon: "🗑️", note: "事前に環境センター（TEL:046-225-2790）へ申し込みが必要です" },
  { keywords: ["テーブル","机","つくえ","デスク"], category: "粗大ごみ", icon: "🗑️", note: "一辺50cm以上のものは粗大ごみです。事前申し込みが必要です" },
  { keywords: ["テレビ","TV","液晶テレビ","ブラウン管テレビ"], category: "家電リサイクル法対象品目", icon: "📺", note: "販売店か指定引取場所へ。市では収集できません" },
  { keywords: ["冷蔵庫","冷凍庫","れいぞうこ"], category: "家電リサイクル法対象品目", icon: "❄️", note: "販売店か指定引取場所へ。市では収集できません" },
  { keywords: ["洗濯機","洗濯乾燥機","せんたくき"], category: "家電リサイクル法対象品目", icon: "🫧", note: "販売店か指定引取場所へ。市では収集できません" },
  { keywords: ["エアコン","エアーコンディショナー","クーラー"], category: "家電リサイクル法対象品目", icon: "❄️", note: "販売店か指定引取場所へ。市では収集できません" },
  { keywords: ["パソコン","pc","ノートパソコン","デスクトップパソコン"], category: "小型家電（回収ボックス）", icon: "💻", note: "市の小型家電回収ボックス（環境センター等）へ" },
  { keywords: ["スマートフォン","スマホ","携帯電話","ケータイ"], category: "小型家電（回収ボックス）", icon: "📱", note: "市の小型家電回収ボックスへ" },
];

const CATEGORY_COLORS = {
  "もえるごみ":                     { bg: "#fff5f5", border: "#e74c3c", badge: "#e74c3c" },
  "もえないごみ（金物類）":          { bg: "#f4f5f6", border: "#7f8c8d", badge: "#7f8c8d" },
  "もえないごみ（ガラス類）":        { bg: "#f4f5f6", border: "#95a5a6", badge: "#95a5a6" },
  "もえないごみ（乾電池）":          { bg: "#fffbf0", border: "#f39c12", badge: "#f39c12" },
  "もえないごみ（蛍光灯・電球）":    { bg: "#fffbf0", border: "#f39c12", badge: "#f39c12" },
  "もえないごみ（ライター）":        { bg: "#fffbf0", border: "#f39c12", badge: "#f39c12" },
  "もえないごみ（体温計・温度計）":  { bg: "#fffbf0", border: "#f39c12", badge: "#f39c12" },
  "資源ごみ（缶類）":                { bg: "#f0fff4", border: "#27ae60", badge: "#27ae60" },
  "資源ごみ（びん類）":              { bg: "#f0fff4", border: "#27ae60", badge: "#27ae60" },
  "資源ごみ（ペットボトル）":        { bg: "#f0fff4", border: "#27ae60", badge: "#27ae60" },
  "資源ごみ（プラ製容器包装）":      { bg: "#f0f7ff", border: "#3498db", badge: "#3498db" },
  "資源ごみ（紙類：新聞）":          { bg: "#faf5ff", border: "#8e44ad", badge: "#8e44ad" },
  "資源ごみ（紙類：雑誌）":          { bg: "#faf5ff", border: "#8e44ad", badge: "#8e44ad" },
  "資源ごみ（紙類：段ボール）":      { bg: "#faf5ff", border: "#8e44ad", badge: "#8e44ad" },
  "資源ごみ（紙類：紙パック）":      { bg: "#faf5ff", border: "#8e44ad", badge: "#8e44ad" },
  "資源ごみ（紙類：その他の紙）":    { bg: "#faf5ff", border: "#8e44ad", badge: "#8e44ad" },
  "資源ごみ（衣類）":                { bg: "#f0fffe", border: "#16a085", badge: "#16a085" },
  "粗大ごみ":                        { bg: "#fff0f0", border: "#c0392b", badge: "#c0392b" },
  "家電リサイクル法対象品目":        { bg: "#fff8f0", border: "#e67e22", badge: "#e67e22" },
  "小型家電（回収ボックス）":        { bg: "#fff8f0", border: "#e67e22", badge: "#e67e22" },
};

function searchItems(q) {
  if (!q.trim()) return [];
  const query = q.trim().toLowerCase();
  const seen = new Set();
  const results = [];
  for (const item of GOMI_DATA) {
    for (const kw of item.keywords) {
      if (kw.toLowerCase().includes(query) || query.includes(kw.toLowerCase())) {
        const key = item.keywords[0];
        if (!seen.has(key)) {
          seen.add(key);
          results.push(item);
        }
        break;
      }
    }
  }
  return results;
}

const EXAMPLES = ["ハンガー", "牛乳パック", "乾電池", "フライパン", "衣類", "ソファー", "ペットボトル", "段ボール"];

function ResultCard({ item, animDelay }) {
  const [selectedVariant, setSelectedVariant] = useState(null);

  if (item.hasVariants && !selectedVariant) {
    return (
      <div style={{
        background: "#fff",
        border: "2px dashed #b0bec5",
        borderRadius: "16px",
        padding: "18px",
        marginBottom: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        animation: `slideIn 0.3s ease ${animDelay}s both`,
      }}>
        <div style={{
          display: "inline-block",
          background: "#e8f5e9",
          color: "#2d8659",
          fontSize: "11px",
          fontWeight: "700",
          padding: "3px 10px",
          borderRadius: "20px",
          marginBottom: "10px",
          letterSpacing: "0.5px",
        }}>
          素材・状態を選んでください
        </div>
        <div style={{ fontSize: "14px", fontWeight: "700", color: "#333", marginBottom: "12px", lineHeight: "1.5" }}>
          ❓ {item.variantQuestion}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {item.variants.map((v, i) => (
            <button
              key={i}
              onClick={() => setSelectedVariant(v)}
              className="variant-btn"
              style={{
                padding: "11px 14px",
                background: "#f8fafc",
                border: "1.5px solid #d1d8e0",
                borderRadius: "10px",
                fontSize: "13px",
                color: "#444",
                cursor: "pointer",
                textAlign: "left",
                fontFamily: "inherit",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: "18px", flexShrink: 0 }}>{v.icon}</span>
              <span>{v.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const display = item.hasVariants ? selectedVariant : item;
  const cat = display.category;
  const colors = CATEGORY_COLORS[cat] || { bg: "#fff", border: "#ccc", badge: "#999" };

  return (
    <div style={{
      background: colors.bg,
      border: `2px solid ${colors.border}`,
      borderRadius: "16px",
      padding: "16px",
      marginBottom: "12px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      animation: `slideIn 0.3s ease ${animDelay}s both`,
    }}>
      {item.hasVariants && selectedVariant && (
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: "10px",
        }}>
          <span style={{
            fontSize: "11px", background: "rgba(0,0,0,0.06)",
            padding: "3px 10px", borderRadius: "20px", color: "#555", fontWeight: "600",
          }}>
            ✔ {selectedVariant.label}
          </span>
          <button
            onClick={() => setSelectedVariant(null)}
            style={{
              fontSize: "11px", color: "#888", background: "none",
              border: "1px solid #ccc", borderRadius: "6px",
              padding: "2px 8px", cursor: "pointer", fontFamily: "inherit",
            }}
          >選び直す</button>
        </div>
      )}
      <div style={{
        display: "inline-flex", alignItems: "center",
        background: colors.badge, color: "#fff",
        fontSize: "14px", fontWeight: "800",
        padding: "8px 16px", borderRadius: "8px",
        marginBottom: display.note ? "10px" : 0,
        letterSpacing: "0.3px",
      }}>
        <span style={{ fontSize: "18px", marginRight: "6px" }}>{display.icon}</span>
        {cat}
      </div>
      {display.note && (
        <div style={{
          fontSize: "12px", color: "#555",
          padding: "8px 10px", background: "rgba(0,0,0,0.04)",
          borderRadius: "8px", lineHeight: "1.7",
        }}>
          ℹ️ {display.note}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const inputRef = useRef(null);

  const doSearch = (q) => {
    const trimmed = (q !== undefined ? q : query).trim();
    if (!trimmed) return;
    setResults(searchItems(trimmed));
    setSearched(true);
    setAnimKey(k => k + 1);
  };

  const handleExample = (ex) => {
    setQuery(ex);
    doSearch(ex);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setQuery("");
    setResults([]);
    setSearched(false);
    inputRef.current?.focus();
  };

  const hasVariantItems = results.some(r => r.hasVariants);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #e8ecf0 100%)",
      fontFamily: "'Noto Sans JP', 'Hiragino Kaku Gothic ProN', sans-serif",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&display=swap');
        * { box-sizing: border-box; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        input:focus { border-color: #2d8659 !important; box-shadow: 0 0 0 3px rgba(45,134,89,0.15); }
        .ex-chip:hover   { background: #f0f8f4 !important; border-color: #2d8659 !important; color: #1a5f3f !important; }
        .srch-btn:hover  { opacity: 0.85; transform: scale(0.97); }
        .clr-btn:hover   { background: #f0f0f0 !important; }
        .variant-btn:hover { background: #eef4ff !important; border-color: #3498db !important; color: #1a3a6a !important; }
      `}</style>

      <div style={{
        background: "linear-gradient(135deg, #1a5f3f 0%, #2d8659 50%, #1a5f3f 100%)",
        padding: "28px 20px 24px", textAlign: "center",
        boxShadow: "0 4px 20px rgba(26,95,63,0.3)",
      }}>
        <div style={{
          display: "inline-block", background: "rgba(255,255,255,0.2)",
          color: "rgba(255,255,255,0.9)", fontSize: "11px", fontWeight: "700",
          letterSpacing: "3px", padding: "4px 12px", borderRadius: "20px", marginBottom: "10px",
        }}>厚木市</div>
        <h1 style={{ color: "#fff", fontSize: "24px", fontWeight: "900", margin: "0 0 4px", letterSpacing: "-0.5px" }}>
          ごみ分別かんたん検索
        </h1>
        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", margin: 0 }}>
          品目名を入力 → 素材を選ぶ → 分別区分が分かります
        </p>
      </div>

      <div style={{ maxWidth: "480px", margin: "0 auto", padding: "24px 16px 80px" }}>
        <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
          <input
            ref={inputRef}
            style={{
              flex: 1, padding: "14px 16px", fontSize: "16px",
              border: "2px solid #d1d8e0", borderRadius: "12px",
              outline: "none", background: "#fff", fontFamily: "inherit",
            }}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === "Enter" && doSearch()}
            placeholder="例：ハンガー、乾電池、フライパン…"
            autoComplete="off"
          />
          <button className="srch-btn" onClick={() => doSearch()} style={{
            padding: "14px 20px",
            background: "linear-gradient(135deg, #1a5f3f, #2d8659)",
            color: "#fff", border: "none", borderRadius: "12px",
            fontSize: "20px", cursor: "pointer",
            boxShadow: "0 2px 8px rgba(26,95,63,0.3)", transition: "all 0.15s",
          }}>🔍</button>
        </div>

        <div style={{ fontSize: "11px", color: "#888", marginBottom: "8px", letterSpacing: "0.5px" }}>
          よく検索されるもの
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "24px" }}>
          {EXAMPLES.map(ex => (
            <button key={ex} className="ex-chip" onClick={() => handleExample(ex)} style={{
              padding: "5px 12px", background: "#fff",
              border: "1.5px solid #d1d8e0", borderRadius: "20px",
              fontSize: "12px", color: "#555", cursor: "pointer",
              fontFamily: "inherit", transition: "all 0.15s",
            }}>{ex}</button>
          ))}
        </div>

        {searched && (
          results.length > 0 ? (
            <div key={animKey}>
              {hasVariantItems && (
                <div style={{
                  fontSize: "12px", color: "#1a7a4a", background: "#f0fff4",
                  border: "1px solid #a5d6a7", borderRadius: "10px",
                  padding: "9px 13px", marginBottom: "14px", lineHeight: "1.6",
                }}>
                  💡 この品目は<strong>素材・状態によって分別が変わります</strong>。下のボタンで選択してください。
                </div>
              )}
              {results.map((r, i) => (
                <ResultCard key={`${animKey}-${i}`} item={r} animDelay={i * 0.06} />
              ))}
              <button className="clr-btn" onClick={handleClear} style={{
                display: "block", width: "100%", padding: "10px", marginTop: "8px",
                background: "transparent", border: "1.5px solid #d1d8e0",
                borderRadius: "10px", fontSize: "13px", color: "#888",
                cursor: "pointer", fontFamily: "inherit", transition: "background 0.15s",
              }}>クリアして最初から</button>
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 20px", color: "#888" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>🤔</div>
              <div style={{ fontSize: "14px", lineHeight: "1.8" }}>
                「{query}」は見つかりませんでした。<br />
                別の名前で検索するか、<br />
                厚木市環境センター（046-225-2790）<br />
                にお問い合わせください。
              </div>
              <button className="clr-btn" onClick={handleClear} style={{
                display: "block", width: "100%", padding: "10px", marginTop: "16px",
                background: "transparent", border: "1.5px solid #d1d8e0",
                borderRadius: "10px", fontSize: "13px", color: "#888",
                cursor: "pointer", fontFamily: "inherit",
              }}>クリアする</button>
            </div>
          )
        )}

        {!searched && (
          <div style={{ textAlign: "center", color: "#bbb", fontSize: "13px", marginTop: "32px", lineHeight: "2.2" }}>
            捨てたいものの名前を入力してください<br />
            素材が複数ある品目は選択肢が表示されます
          </div>
        )}
      </div>
    </div>
  );
}
