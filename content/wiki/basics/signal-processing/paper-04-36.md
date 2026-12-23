{
  "title": "因果性与频响实部的歧义",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果连续系统频率响应实部为 \(\sin\omega\)，求完整频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>提取共轭偶部</span><span>保留正时刻</span><span>检查直接项</span></div>

## 原理与推导

允许复冲激响应时，实部的逆变换给出共轭偶部 \([h(t)+h^*(-t)]/2\)。将正弦展开成两个指数，正时间部分乘二得到 \(j\delta(t-1)\)。

\[
H_0(j\omega)=je^{-j\omega}=\sin\omega+j\cos\omega
\]

## 结论与核对

这是无直接馈通时的常用答案。若允许额外 \(jc\delta(t)\)，实数 \(c\) 任取，实部不变。若限定实冲激响应，则实部必须为偶函数，题设无法成立。

---

北京邮电大学 2021 · 信号与系统 · 题册第 29 页 · 原题 十三1 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-35/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-37/)
