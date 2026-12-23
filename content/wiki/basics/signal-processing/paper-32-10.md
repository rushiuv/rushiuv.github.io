{
  "title": "无穷回声的收敛半平面",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 8(2) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果回声每次延迟 \(T>0\)、振幅乘 \(0<\alpha<1\)，系统函数为 \(1/(1-\alpha e^{-sT})\)。求收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>取公比模</span><span>取对数</span><span>解实部不等式</span><span>检查虚轴</span></div>

## 原理与推导

令 \(s=\sigma+j\omega\)。旋转部分只影响相位，实部决定每次回声在加权后的幅度。几何级数需要 \(\alpha e^{-\sigma T}<1\)，两侧取自然对数得

\[
\operatorname{Re}s>\frac{\ln\alpha}{T}
\]

## 结论与核对

边界严格小于零，收敛域包含虚轴，与回声绝对面积之和有限相符。边界上各项不趋零，不能包含等号。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 136 页 · 原题 8(2) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-09/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-11/)
