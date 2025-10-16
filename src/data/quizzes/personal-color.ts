import type { Quiz } from '../../types';
export default {
  "slug": "personal-color",
  "title": "パーソナルカラー自己診断",
  "subtitle": "ウォームかクールかの簡易判定",
  "estTimeMin": 3,
  "scoring": "map",
  "questions": [
    {
      "id": "vein",
      "type": "single",
      "title": "手首の血管の色は？",
      "choices": [
        {
          "id": "warm",
          "label": "緑/オリーブに見える",
          "tags": [
            "warm"
          ]
        },
        {
          "id": "cool",
          "label": "青/紫に見える",
          "tags": [
            "cool"
          ]
        }
      ],
      "required": true
    },
    {
      "id": "jewelry",
      "type": "single",
      "title": "映えるアクセサリーは？",
      "choices": [
        {
          "id": "warm",
          "label": "ゴールド",
          "tags": [
            "warm"
          ]
        },
        {
          "id": "cool",
          "label": "シルバー",
          "tags": [
            "cool"
          ]
        }
      ],
      "required": true
    },
    {
      "id": "tan",
      "type": "single",
      "title": "日焼けすると？",
      "choices": [
        {
          "id": "warm",
          "label": "小麦色になりやすい",
          "tags": [
            "warm"
          ]
        },
        {
          "id": "cool",
          "label": "赤くなって戻る",
          "tags": [
            "cool"
          ]
        }
      ],
      "required": true
    },
    {
      "id": "white",
      "type": "single",
      "title": "白Tで映えるのは？",
      "choices": [
        {
          "id": "warm",
          "label": "生成り/アイボリー",
          "tags": [
            "warm"
          ]
        },
        {
          "id": "cool",
          "label": "純白/オフホワイト",
          "tags": [
            "cool"
          ]
        }
      ],
      "required": true
    }
  ],
  "resultBuckets": [
    {
      "id": "warm",
      "label": "ウォームベース",
      "description": "黄み寄りの色が調和しやすい。"
    },
    {
      "id": "cool",
      "label": "クールベース",
      "description": "青み寄りの色が調和しやすい。"
    }
  ]
} as Quiz;
