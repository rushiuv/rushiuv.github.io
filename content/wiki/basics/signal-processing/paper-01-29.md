{
  "title": "虚奇频谱为何给出负斜率",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(b2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

频谱在正半带 \((0,1)\) 为 \(j\sqrt\pi\)，负半带 \((-1,0)\) 为 \(-j\sqrt\pi\)，其余为零。求原点导数。

![虚奇频谱为何给出负斜率](/images/signal819/papers/paper-01-29.svg)

<div class="solve-flow" aria-label="推导顺序"><span>虚奇频谱</span><span>频率加权</span><span>两侧同为负</span><span>斜率相加</span></div>

## 原理与推导

求导需要给每个谱值乘 \(j\omega\)。正半带上两个虚数单位相乘得到负号。负半带上频率和谱同时换号，乘积仍然为负。

\[
x'(0)=-\frac{2\sqrt\pi}{2\pi}\int_0^1\omega\,d\omega
\]



\[
=-\frac1{2\sqrt\pi}
\]

## 结论与核对

结果是负实数。也可以先逆变换得到 \((\cos t-1)/(\sqrt\pi t)\)，在原点展开，线性项的系数相同。

---

北京工业大学 2021 · 信号与系统 · 题册第 11 页 · 原题 22(b2) · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-28/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-30/)
