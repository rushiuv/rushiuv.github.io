{
  "title": "希尔伯特变换器的正负频率相移",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

冲激响应按主值解释为 \(1/(\pi t)\)。求频率响应。

<div class="solve-flow" aria-label="推导顺序"><span>拆复指数</span><span>奇项消失</span><span>正弦积分</span><span>正负相反相移</span></div>

## 原理与推导

将指数拆成正弦和余弦，余弦除以时间为奇函数，在对称主值积分中消掉。正弦除以时间为偶函数。用衰减因子 \(e^{-\epsilon t}\) 正则化正半轴积分，它等于 \(\arctan(\omega/\epsilon)\)，令 \(\epsilon\) 趋向零。

\[
H_1(j\omega)=-j\operatorname{sgn}\omega
\]

## 结论与核对

正频率乘负虚数单位，负频率乘正虚数单位，直流按对称主值为零。幅度在非零频率不变，相位方向相反。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 140 页 · 原题 19(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-28/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-30/)
