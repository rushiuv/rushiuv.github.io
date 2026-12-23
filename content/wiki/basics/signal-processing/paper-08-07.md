{
  "title": "绝对值频谱的广义反变换",
  "description": "广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一6 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(-\pi|\omega|\) 的傅里叶反变换。

<div class="solve-flow" aria-label="推导顺序"><span>识别符号谱</span><span>乘角频率</span><span>负导数</span><span>有限部分</span></div>

## 原理与推导

这个频谱随频率增长，普通反演积分不收敛。利用主值分布 \(1/t\) 对应 \(-j\pi\operatorname{sgn}\omega\)。对时域取负导数，频域乘 \(-j\omega\)，恰好得到题设。

## 结论与核对

\[
-\frac{d}{dt}\operatorname{pv}\frac1t=\operatorname{Fp}\frac1{t^2}
\]

离开原点就是 \(1/t^2\)，在原点须按有限部分分布理解，不能直接当成可积函数。

---

广东工业大学 2021 · 信号与系统 · 题册第 40 页 · 原题 一6 · 条件重述。本卷参考解见答案册 PDF 第 41–44 页。

[← 上一问](/wiki/basics/signal-processing/paper-08-06/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-08/)
