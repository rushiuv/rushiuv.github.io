{
  "title": "利用电流连续性检查放电解",
  "description": "南京大学 2021 年 · 第八题第2小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

1 H 电感初流向下 5 A，0.2 F 电容上正初压 5 V，串联总电阻 2 Ω，断开外源后求原方向电流。

<div class="solve-flow" aria-label="推导顺序"><span>确定电流方向</span><span>求初始斜率</span><span>解阻尼振荡</span><span>核验连续性</span></div>

## 原理与推导

沿电感电流方向，\(i'+2i=v_C\)，电容放电满足 \(v_C'=-5i\)。消去电压得 \(i''+2i'+5i=0\)，初始导数为 \(5-10=-5\)。根为 \(-1\pm2j\)。

## 结论与核对

\[
i(t)=5e^{-t}\cos(2t)\ \mathrm A,\quad t\ge0
\]

若误取电流在零时为 −5 A，与图示初流不连续。按初值直接检查可纠正符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-25/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-27/)
