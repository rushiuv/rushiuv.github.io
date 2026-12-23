{
  "title": "欠采样形成的交错谱带",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入谱在 \(\pm3\omega_0\) 各有宽 \(0.8\omega_0\) 的斜带，正侧向右升、负侧向右降。以 \(T=\pi/(2\omega_0)\) 冲激采样，画采样谱。

![欠采样形成的交错谱带](/images/signal819/papers/paper-10-35.svg)

<div class="solve-flow" aria-label="推导顺序"><span>负三降带</span><span>负一升带</span><span>正一降带</span><span>正三升带</span></div>

## 原理与推导

频谱每隔 \(2\pi/T=4\omega_0\) 复制，且高度乘 \(1/T\)。

\[
X_s(\omega)=\frac1T\sum_{k\in\mathbb Z}X(\omega-4k\omega_0)
\]

用 \(\omega_0\) 归一化，升带中心是 \(-5,-1,3,7\) 等，降带中心是 \(-3,1,5\) 等。

## 结论与核对

每带向两边各展零点四，最近两中心相距二，因此副本没有交叠。横向画图应标中心和边沿。

---

国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五1 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-34/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-36/)
