{
  "title": "第二次混频为何在中心拼出完整三角形",
  "description": "北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

以 \(\omega_m\) 为频率单位，第二节点的谱仅在 \(5\le|v|\le6\) 取值 \(|v|-5\)。再乘 \(\cos(6\omega_m t)\)，求第三节点频谱并画图。

![第二次混频为何在中心拼出完整三角形](/images/signal819/papers/paper-02-24.svg)

<div class="solve-flow" aria-label="推导顺序"><span>两条内侧斜边</span><span>再次双向平移</span><span>中央拼合</span><span>远端保留</span></div>

## 原理与推导

每段向左右各移动 6 并减半。正频率段左移到 −1 至 0，负频率段右移到 0 至 1，恰好拼合成底宽 2、高 0.5 的三角形。另两段向外移动。

\[
F_3(\omega)=\frac{F_2(\omega-6\omega_m)+F_2(\omega+6\omega_m)}2
\]

## 结论与核对

除中心三角形外，还要从 \((-12,0.5)\) 连到 \((-11,0)\)，从 \((11,0)\) 连到 \((12,0.5)\)。孤立端点按左右极限作图，不影响反变换。

---

北京航空航天大学 2021 · 通信类专业综合 · 题册第 17 页 · 原题 六(3) · 条件重述。本卷参考解见答案册 PDF 第 8–10 页。

[← 上一问](/wiki/basics/signal-processing/paper-02-23/)　[全卷目录](/wiki/basics/signal-processing/paper-02/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-02-25/)
