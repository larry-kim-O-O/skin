import type { Quiz } from '../../types';
export default {
  "slug": "baumann-16",
  "title": "バウマン肌タイプ（16問・簡易）",
  "subtitle": "4軸×4設問の簡易版",
  "estTimeMin": 6,
  "scoring": "baumann16",
  "questions": [
    {
      "id": "do_wash_tight",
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
      "id": "do_tzone_oily",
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
      "id": "do_pores_visible",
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
      "id": "do_cheek_dry",
      "type": "likert",
      "title": "頬がカサつきやすい。",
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
      "id": "sr_new_sting",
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
      "id": "sr_fragrance",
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
      "id": "sr_weather",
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
      "id": "sr_recovery",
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
      "id": "pn_spots_history",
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
      "id": "pn_sunburn_last",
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
      "id": "pn_spf_daily",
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
      "id": "pn_reapply",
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
      "id": "wt_expression_lines",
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
      "id": "wt_uv_high",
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
      "id": "wt_sleep_poor",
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
      "id": "wt_antiox_habit",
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
