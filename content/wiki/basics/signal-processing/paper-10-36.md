{
  "title": "复本振怎样挑出一个边带",
  "description": "国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

原谱中心在 \(\pm3\omega_0\)，间隔 \(T=\pi/(2\omega_0)\) 冲激采样。要求基带正好为 \(X(\omega+3\omega_0)\)，求搬移信号和采样值。

<div class="solve-flow" aria-label="推导顺序"><span>选负一副本</span><span>向右搬一格</span><span>恢复幅值</span></div>

## 原理与推导

正侧原谱的一个副本位于 \(-\omega_0\)，乘 \(e^{j\omega_0t}\) 使它右移至零。若后续低通增益为一，还应补偿冲激采样的 \(1/T\)。

\[
d(t)=Te^{j\omega_0t},\qquad d(nT)=Tj^n
\]

## 结论与核对

也可把 \(T\) 放在低通增益里，此时本振样值依次为 \(1,j,-1,-j\)。乘积样值还要再乘 \(x(nT)\)，勿与本振样值混淆。

---

国防科技大学 2021 · 信号与系统 · 题册第 51 页 · 原题 五2 · 条件重述。本卷参考解见答案册 PDF 第 53–57 页。

[← 上一问](/wiki/basics/signal-processing/paper-10-35/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-37/)
