{
  "title": "镜像零极点能否低通",
  "description": "北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二1 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果系统 \(H(s)=3(s-1)(s-2)/[(s+1)(s+2)]\)，判断是否为低通。

<div class="solve-flow" aria-label="推导顺序"><span>镜像距离相同</span><span>模值抵消</span><span>全频增益三</span></div>

## 原理与推导

在虚轴取值时，\(j\omega-a\) 和 \(j\omega+a\) 到原点的距离相同。两个零点分别与极点关于虚轴对称，每对都只改相位。

\[
|H(j\omega)|=3
\]

## 结论与核对

判断为假。高频与低频的增益相同，属于带常数增益的全通结构。

---

北京邮电大学 2021 · 信号与系统 · 题册第 25 页 · 原题 二1 · 条件重述。本卷参考解见答案册 PDF 第 19–25 页。

[← 上一问](/wiki/basics/signal-processing/paper-04-10/)　[全卷目录](/wiki/basics/signal-processing/paper-04/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-04-12/)
