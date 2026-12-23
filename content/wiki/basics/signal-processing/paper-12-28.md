{
  "title": "稳定性与零点有何区别",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三4(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续有理系统 \(B(s)/A(s)\) 怎样检验 BIBO 稳定？

<div class="solve-flow" aria-label="推导顺序"><span>消去公共因子</span><span>定位极点</span><span>检查虚轴</span></div>

## 原理与推导

在因果、真有理或等阶条件下，约分后的全部极点应满足 \(\Re p<0\)。负实部使每个右边指数即使带有限次时间幂也绝对可积。若不给因果条件，则看收敛域是否包含虚轴。

## 结论与核对

右半平面零点不会单独破坏稳定，例如 \((s-1)/(s+1)\) 稳定但不是最小相位。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三4(2) · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-27/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-29/)
