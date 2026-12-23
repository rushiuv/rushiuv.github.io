{
  "title": "正实极点为何对应左边信号",
  "description": "西安邮电大学 2021 年 · 第一题第6小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(1/(j\omega-1)\) 的傅里叶逆变换。

<div class="solve-flow" aria-label="推导顺序"><span>定位正实极点</span><span>虚轴在左域</span><span>左侧指数反号</span></div>

## 原理与推导

将频谱视为 \(1/(s-1)\) 在虚轴的值。收敛域必须含虚轴，因此只能选 \(\Re s<1\)。左边指数积分带一个负号。

## 结论与核对

\[
f=-e^tu(-t).
\]

 右侧增长的 \(e^tu(t)\) 没有普通傅里叶变换，不能选右边解。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-05/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-07/)
