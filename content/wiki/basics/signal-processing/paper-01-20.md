{
  "title": "为什么最外层区域也救不了超前项",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 18(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

继续考察分子为 \(z(z-1)^2\)、分母为 \(z^2+z/4+1/8\) 的系统，解释其他收敛域是否可能使其因果。

<div class="solve-flow" aria-label="推导顺序"><span>两极点同模</span><span>内区向左</span><span>外区仍有提前项</span></div>

## 原理与推导

两极点为 \((-1\pm j\sqrt7)/8\)，半径均为 \(\sqrt2/4\)，没有中间环带。内侧展开对应左边序列。外侧长除则有

\[
H(z)=z-\tfrac94+O(z^{-1})
\]

其中 \(z\) 对应 \(\delta[n+1]\)，卷积输出要读取 \(x[n+1]\)。

## 结论与核对

内侧不含无穷远，外侧在无穷远仍有极点。仅仅看到收敛区向外延伸，不能替代检查无穷远是否有限。

---

北京工业大学 2021 · 信号与系统 · 题册第 10 页 · 原题 18(2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-19/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-21/)
