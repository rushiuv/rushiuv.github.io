{
  "title": "差分方程如何变成频率响应",
  "description": "北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 25 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

前馈系数为 \(b_0\) 至 \(b_M\)，分母常数项为 1，其余系数为 \(a_1\) 至 \(a_N\)，各项按拍延迟。单位圆在收敛域内，求频响通式。

<div class="solve-flow" aria-label="推导顺序"><span>逐拍延迟</span><span>转成相移</span><span>两组加权和</span><span>取复数比值</span></div>

## 原理与推导

一拍延迟让复指数乘 \(e^{-j\omega}\)。第 \(k\) 拍自然多出 \(k\) 倍相移。前馈路径的贡献在分子相加，含输出的各项移到同侧后成为分母。

\[
H(e^{j\omega})=\frac{\sum_{k=0}^{M}b_ke^{-jk\omega}}{1+\sum_{\ell=1}^{N}a_\ell e^{-j\ell\omega}}
\]

## 结论与核对

令频率为零，得到前馈系数和除以分母系数和。若只有一拍纯延迟，模应为 1，相位为 \(-\omega\)。

---

北京工业大学 2021 · 信号与系统 · 题册第 13 页 · 原题 25 · 条件重述。本卷参考解见答案册 PDF 第 2–7 页。

[← 上一问](/wiki/basics/signal-processing/paper-01-33/)　[全卷目录](/wiki/basics/signal-processing/paper-01/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-01-35/)
