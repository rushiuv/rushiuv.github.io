{
  "title": "载频为何要高于基带宽度三倍",
  "description": "电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

带宽 \(\omega_m\) 的输入与余弦载波相加后平方，希望仅以带通提取调制项，载频需满足什么限制？

<div class="solve-flow" aria-label="推导顺序"><span>基带平方展宽</span><span>比较下边带</span><span>确认临界频率</span></div>

## 原理与推导

最低目标频率为 \(\omega_c-\omega_m\)，基带平方项可能延伸到 \(2\omega_m\)。若二者重叠，频率相同的成分经过同一滤波器就无法区分。高侧还要求 \(\omega_c+\omega_m<2\omega_c\)，约束较弱。

## 结论与核对

理论临界为 \(\omega_c=3\omega_m\)。对任意可能带边有谱线的信号应取 

\[
\omega_c>3\omega_m
\]

实际滤波器还需给过渡带留空间。

---

电子科技大学 2021 · 信号与系统 · 题册第 32 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 26–29 页。

[← 上一问](/wiki/basics/signal-processing/paper-05-14/)　[全卷目录](/wiki/basics/signal-processing/paper-05/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-05-16/)
