{
  "title": "双边拉氏变换的核",
  "description": "天津大学 2021 年 · 第一题第4小题(定义1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

写出双边拉普拉斯变换，并解释实部作用。

<div class="solve-flow" aria-label="推导顺序"><span>实部加权</span><span>虚部旋转</span><span>全轴积分</span></div>

## 原理与推导

令 \(s=\sigma+j\omega\)，则

\[
F(s)=\int_{-\infty}^{\infty}f(t)e^{-st}dt.
\]

 其中 \(e^{-\sigma t}\) 调整信号两端的增长与衰减，余下的复指数分析频率。

## 结论与核对

应随表达式注明收敛域。虚轴在域内时令 \(\sigma=0\) 才能直接得到普通傅里叶变换。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-12/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-14/)
