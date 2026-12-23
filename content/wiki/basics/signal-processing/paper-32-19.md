{
  "title": "用微分实验辨识冲激响应",
  "description": "重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 15(1) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

零状态 LTI 系统对 \(f=e^{-3t}u(t)\) 响应为 \(r\)，对 \(f'\) 响应为 \(-3r+e^{-t}u(t)\)，求频响。

<div class="solve-flow" aria-label="推导顺序"><span>求导产生冲激</span><span>相减去掉旧响应</span><span>留下冲激响应</span><span>变换</span></div>

## 原理与推导

输入导数中有一份隐藏的测试冲激。阶跃求导后得到 \(f'=-3f+\delta\)。利用线性，输出必为 \(-3r+h\)。与实测逐项比较，直接得到 \(h=e^{-t}u(t)\)。

\[
H(j\omega)=\int_0^\infty e^{-(1+j\omega)t}dt=\frac1{1+j\omega}
\]

## 结论与核对

遗漏接通瞬间的跳变，就会错误地认为两次试验只相差一个倍数。这里正是跳变提供了额外信息。

---

重庆邮电大学 2021 · 信号与系统 · 题册第 138 页 · 原题 15(1) · 条件重述。本卷参考解见答案册 PDF 第 183–188 页。

[← 上一问](/wiki/basics/signal-processing/paper-32-18/)　[全卷目录](/wiki/basics/signal-processing/paper-32/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-32-20/)
