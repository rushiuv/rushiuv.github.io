{
  "title": "在指定数字频率求复增益",
  "description": "清华大学 2022 年 · 第三题(3)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

反馈 \(a_1=-1,a_2=-0.99\)，前馈仅 \(b_1=1\)，按图正反馈。求双边 \(\cos(\pi n/3)\) 的输出。

<div class="solve-flow" aria-label="推导顺序"><span>核对反馈符号</span><span>代入原频率</span><span>复增益定幅相</span></div>

## 原理与推导

正确分母为 \(1+z^{-1}+0.99z^{-2}\)，极点模为 \(\sqrt{0.99}<1\)。令 \(\theta=\pi/3\)，则

\[
H=\frac1{e^{j\theta}+1+0.99e^{-j\theta}}=\frac1{1.995+j0.005\sqrt3}.
\]

## 结论与核对

令 \(d=0.005\sqrt3\)，输出为 \(\cos(\theta n-\arctan(d/1.995))/\sqrt{1.995^2+d^2}\)。题中在分母误换符号并改变输入频率，不能沿用百倍结果。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-34/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-36/)
