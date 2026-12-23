{
  "title": "右半平面零点为何破坏最小相位",
  "description": "中国科学院大学 2021 年 · 第三题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断极点全在左侧、零点全在右侧的有理连续系统是否为最小相位。

<div class="solve-flow" aria-label="推导顺序"><span>检查零点</span><span>求逆变极点</span><span>判断逆稳定性</span></div>

## 原理与推导

最小相位要求有限零点也位于左半平面。右侧零点一旦作逆，就会成为逆系统的右侧极点，使因果逆系统不稳定。

## 结论与核对

判断错误。例如 \((s-1)/(s+1)\) 幅度恒定却有右半平面零点，稳定的原系统并不保证最小相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-19/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-21/)
