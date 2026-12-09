"""Portfolio videos shown on /work/. Files live in work/v/<id>.mp4 and work/v/<id>.jpg.
Ids starting with "ig:" are Instagram Reels, embedded by shortcode."""

# duration in seconds, filled from ffprobe when the files are encoded
WORKS = [
    {
        "id": "tiexin",
        "client": "貼心海外僱傭",
        "tag": "AI 短劇",
        "blurb": "僱傭中心 IG Reels：廣東話 AI 短劇，一集一個僱主同姐姐嘅生活位。",
        "items": [
            ("tx-lost", "姐姐迷路了"),
            ("tx-shrink", "縮水衫"),
            ("tx-softrice", "軟飯"),
        ],
    },
    {
        "id": "shuixianb",
        "client": "水仙B",
        "tag": "AI 動畫",
        "blurb": "品牌吉祥物 3D 動畫：港產片致敬、如果系列同 Follower 系列。",
        "items": [
            ("sxb-tribute-01", "港產片致敬：神仙B"),
            ("sxb-ifonly-01", "如果系列"),
            ("sxb-ep03", "Follower 系列：開檔大作戰"),
        ],
    },
    {
        "id": "tonglou",
        "client": "同撈同煲",
        "tag": "真人實拍",
        "blurb": "港味打邊爐餐廳宣傳片。",
        "items": [
            ("tlb-promo", "港味打邊爐宣傳片"),
        ],
    },
    {
        "id": "fion",
        "client": "Fion 髮型師",
        "tag": "真人實拍",
        "blurb": "髮型師個人 IP：男士改造系列同女士銀灰變身。",
        "items": [
            ("ig:DWl3ByNilxt", "男士改造系列"),
            ("fion-silver", "銀灰變身"),
        ],
    },
]

# Instagram shortcode -> poster file in work/v/
IG_POSTERS = {"DWl3ByNilxt": "fion-men.jpg"}

# id -> (seconds, upload date); written by the encode step
META = {
    "sxb-ep03": (29.8, '2026-12-01'),
    "fion-silver": (11.4, '2026-11-13'),
    "sxb-ifonly-01": (32.7, '2026-12-01'),
    "sxb-tribute-01": (33.6, '2026-12-01'),
    "tlb-promo": (66.8, '2026-12-09'),
    "tx-lost": (37.1, '2026-12-01'),
    "tx-shrink": (29.9, '2026-12-01'),
    "tx-softrice": (44.5, '2026-12-01'),
}
