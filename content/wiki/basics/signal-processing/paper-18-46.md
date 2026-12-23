{
  "title": "两路相加怎样合成上边带",
  "description": "清华大学 2022 年 · 第五题⑦",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

令 \(a=\omega_m/2,c=\omega_c+a\)。在正带 \(|v|<a,v=\omega-c\)，上路为 \(1/2-|v|/(4a)\)，下路为 \(-v/(4a)\)，负侧镜像。求合成谱。

<div class="solve-flow" aria-label="推导顺序"><span>对齐实谱</span><span>左半斜率抵消</span><span>右半斜率叠加</span></div>

## 原理与推导

相加得到 \(1/2-(|v|+v)/(4a)\)。当 \(v<0\) 线性部分抵消，成为常数半。当 \(v>0\) 两路斜率相加，降到零。

## 结论与核对

正侧从 \(\omega_c\) 到 \(\omega_c+a\) 平顶半高，再到 \(\omega_c+2a\) 降零。负频镜像，得到上边带。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-45/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-47/)
