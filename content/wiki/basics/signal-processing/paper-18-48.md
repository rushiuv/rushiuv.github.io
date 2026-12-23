{
  "title": "由实部恢复虚部时为何带负号",
  "description": "清华大学 2022 年 · 第六题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

假定因果 \(h\) 无直接冲激且主值积分存在，频响 \(H=R+jX\)，证明虚部对实部的关系。

<div class="solve-flow" aria-label="推导顺序"><span>乘因果阶跃</span><span>提取负虚单位</span><span>比较虚部</span></div>

## 原理与推导

由 \(h=hu\) 变换得 \(H=H/2+H*[1/(j\omega)]/(2\pi)\)。移项后卷积核外提出 \(1/j=-j\)，乘 \(R+jX\) 变为 \(X-jR\)，因此虚部来自负实部的主值积分。

## 结论与核对

\[
X(\omega)=-\frac1\pi\mathrm{pv}\int_{-\infty}^{\infty}\frac{R(\lambda)}{\omega-\lambda}d\lambda.
\]

 采用正变换核 \(e^{-j\omega t}\)，改变约定时须同时调整符号。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-47/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)
