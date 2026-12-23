{
  "title": "希尔伯特变换的符号",
  "description": "国防科技大学 2021 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H(j\omega)=-j\,\mathrm{sgn}(\omega)\)，输入 \(2\cos\omega_0t+3\sin\omega_0t\)，\(\omega_0>0\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>正频滞后</span><span>负频超前</span><span>两路正交旋转</span></div>

## 原理与推导

正频率乘负虚数单位，相位减九十度。负频率取相反相移，维持实信号所需的共轭对称性。因此余弦变成正弦，正弦变成负余弦。

\[
y(t)=2\sin\omega_0t-3\cos\omega_0t
\]

## 结论与核对

两路振幅均保持，合成幅度仍是 \(\sqrt{13}\)。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-16b/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-18/)
