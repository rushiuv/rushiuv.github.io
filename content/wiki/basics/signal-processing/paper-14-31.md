{
  "title": "直接通路是否妨碍系统稳定",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四5(3) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果有理系统 \(H(s)=-3(s^2+s+1)/(s^2+2s+2)\)，判断稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>找闭环极点</span><span>分离直接项</span><span>估算输出上界</span></div>

## 原理与推导

分母为 \((s+1)^2+1\)，两个极点实部都是 −1。长除得 \(H=-3+3(s+1)/[(s+1)^2+1]\)。第一项只将当前输入放大并反号，其余核为衰减余弦。

## 结论与核对

系统稳定。对输入上界 \(M\)，直接项最多 \(3M\)，衰减项不超过 \(3M\int_0^\infty e^{-t}dt=3M\)，合计有界。

---

昆明理工大学 2021 · 信号与系统 · 题册第 68 页 · 原题 四5(3) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-30/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-32/)
