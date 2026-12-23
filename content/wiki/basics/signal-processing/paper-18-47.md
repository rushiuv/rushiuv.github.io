{
  "title": "因果性如何由虚部恢复实部",
  "description": "清华大学 2022 年 · 第六题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

设因果冲激响应无直接冲激且满足傅里叶及主值积分条件，\(H=R+jX\)，证明实部与虚部的希尔伯特关系。

<div class="solve-flow" aria-label="推导顺序"><span>因果门乘积</span><span>阶跃谱卷积</span><span>比较实部</span></div>

## 原理与推导

因 \(h=hu\)，利用阶跃谱 \(\pi\delta(\omega)+1/(j\omega)\) 和时乘频卷，将右侧半个 \(H\) 移到左边。记 \(\mathcal H g=\frac1\pi\mathrm{pv}\int_{-\infty}^{\infty}\frac{g(\lambda)}{\omega-\lambda}d\lambda\)，则 \(H=-j\mathcal H H\)。

## 结论与核对

比较实部得

\[
R(\omega)=\frac1\pi\mathrm{pv}\int_{-\infty}^{\infty}\frac{X(\lambda)}{\omega-\lambda}d\lambda.
\]

 若存在直接常数增益，需要先扣除再恢复。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-46/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-48/)
