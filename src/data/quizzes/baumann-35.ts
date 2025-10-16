import type { Quiz } from '../../types';
export default {
  "slug": "baumann-35",
  "title": "バウマン肌タイプ（35問・正式）",
  "subtitle": "4軸をより精密に評価する35問テスト",
  "estTimeMin": 12,
  "scoring": "baumann16",
  "questions": [
    {
      "id": "do1",
      "type": "likert",
      "title": "洗顔直後、肌がつっぱる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "D",
      "required": true
    },
    {
      "id": "do2",
      "type": "likert",
      "title": "日中、Tゾーンがテカりやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "O",
      "required": true
    },
    {
      "id": "do3",
      "type": "likert",
      "title": "毛穴が目立つ。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "O",
      "required": true
    },
    {
      "id": "do4",
      "type": "likert",
      "title": "保湿してもすぐ乾く。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "D",
      "required": true
    },
    {
      "id": "do5",
      "type": "likert",
      "title": "午後になると皮脂が戻ってくる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "O",
      "required": true
    },
    {
      "id": "do6",
      "type": "likert",
      "title": "頬のカサつきを感じやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "D",
      "required": true
    },
    {
      "id": "do7",
      "type": "likert",
      "title": "季節の変化で乾燥しやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "D",
      "required": true
    },
    {
      "id": "do8",
      "type": "likert",
      "title": "軽い保湿でもべたつきやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "O",
      "required": true
    },
    {
      "id": "do9",
      "type": "likert",
      "title": "化粧が油っぽく崩れやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "DO",
      "towards": "O",
      "required": true
    },
    {
      "id": "sr1",
      "type": "likert",
      "title": "新しい化粧品でピリつきを感じる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr2",
      "type": "likert",
      "title": "香料で刺激や頭痛が出る。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr3",
      "type": "likert",
      "title": "風や寒暖差で赤みが出る。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr4",
      "type": "likert",
      "title": "髭剃り/摩擦でしみる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr5",
      "type": "likert",
      "title": "AHA/BHAがしみる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr6",
      "type": "likert",
      "title": "レチノイドで刺激が出やすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr7",
      "type": "likert",
      "title": "アルコール配合でしみる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "S",
      "required": true
    },
    {
      "id": "sr8",
      "type": "likert",
      "title": "肌トラブルが起きても回復が早い。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "R",
      "required": true
    },
    {
      "id": "sr9",
      "type": "likert",
      "title": "日々の変化にあまり左右されない。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "SR",
      "towards": "R",
      "required": true
    },
    {
      "id": "pn1",
      "type": "likert",
      "title": "しみ・そばかすができやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "pn2",
      "type": "likert",
      "title": "日焼けの跡が残りやすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "pn3",
      "type": "likert",
      "title": "ニキビ跡の色が長く残る。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "pn4",
      "type": "likert",
      "title": "摩擦のあとに色が残る。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "pn5",
      "type": "likert",
      "title": "ホルモン変化で色ムラが出やすい。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "pn6",
      "type": "likert",
      "title": "SPFを毎日十分量使っている。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "N",
      "required": true
    },
    {
      "id": "pn7",
      "type": "likert",
      "title": "日中にSPFを塗り直している。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "N",
      "required": true
    },
    {
      "id": "pn8",
      "type": "likert",
      "title": "屋外活動が多い。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "pn9",
      "type": "likert",
      "title": "窓際で過ごす時間が長い。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "PN",
      "towards": "P",
      "required": true
    },
    {
      "id": "wt1",
      "type": "likert",
      "title": "笑ったときの表情じわが気になる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "W",
      "required": true
    },
    {
      "id": "wt2",
      "type": "likert",
      "title": "乾燥による小じわが気になる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "W",
      "required": true
    },
    {
      "id": "wt3",
      "type": "likert",
      "title": "肌の弾力低下を感じる。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "W",
      "required": true
    },
    {
      "id": "wt4",
      "type": "likert",
      "title": "紫外線を浴びる時間が長い。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "W",
      "required": true
    },
    {
      "id": "wt5",
      "type": "likert",
      "title": "睡眠不足が続きがちだ。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "W",
      "required": true
    },
    {
      "id": "wt6",
      "type": "likert",
      "title": "喫煙/受動喫煙の機会がある。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "W",
      "required": true
    },
    {
      "id": "wt7",
      "type": "likert",
      "title": "抗酸化ケアやUV対策を習慣にしている。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "T",
      "required": true
    },
    {
      "id": "wt8",
      "type": "likert",
      "title": "保湿とUVの基本ケアを毎日行う。",
      "likertScale": {
        "min": 1,
        "max": 4,
        "labels": [
          "まったく当てはまらない",
          "あまり当てはまらない",
          "まあ当てはまる",
          "とても当てはまる"
        ]
      },
      "axis": "WT",
      "towards": "T",
      "required": true
    }
  ],
  "resultBuckets": [
    {
      "id": "DSPW",
      "label": "ドライ・センシティブ・色素が出やすい・しわが出やすい",
      "description": "DSPW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DSPT",
      "label": "ドライ・センシティブ・色素が出やすい・しわが出にくい",
      "description": "DSPT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DSNW",
      "label": "ドライ・センシティブ・色素が出にくい・しわが出やすい",
      "description": "DSNW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DSNT",
      "label": "ドライ・センシティブ・色素が出にくい・しわが出にくい",
      "description": "DSNT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DRPW",
      "label": "ドライ・レジスタント・色素が出やすい・しわが出やすい",
      "description": "DRPW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DRPT",
      "label": "ドライ・レジスタント・色素が出やすい・しわが出にくい",
      "description": "DRPT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DRNW",
      "label": "ドライ・レジスタント・色素が出にくい・しわが出やすい",
      "description": "DRNW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "DRNT",
      "label": "ドライ・レジスタント・色素が出にくい・しわが出にくい",
      "description": "DRNT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "OSPW",
      "label": "オイリー・センシティブ・色素が出やすい・しわが出やすい",
      "description": "OSPW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "OSPT",
      "label": "オイリー・センシティブ・色素が出やすい・しわが出にくい",
      "description": "OSPT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "OSNW",
      "label": "オイリー・センシティブ・色素が出にくい・しわが出やすい",
      "description": "OSNW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "OSNT",
      "label": "オイリー・センシティブ・色素が出にくい・しわが出にくい",
      "description": "OSNT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "ORPW",
      "label": "オイリー・レジスタント・色素が出やすい・しわが出やすい",
      "description": "ORPW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "ORPT",
      "label": "オイリー・レジスタント・色素が出やすい・しわが出にくい",
      "description": "ORPT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "ORNW",
      "label": "オイリー・レジスタント・色素が出にくい・しわが出やすい",
      "description": "ORNW タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    },
    {
      "id": "ORNT",
      "label": "オイリー・レジスタント・色素が出にくい・しわが出にくい",
      "description": "ORNT タイプの傾向。各軸に応じた成分/習慣を優先しましょう。"
    }
  ]
} as Quiz;
