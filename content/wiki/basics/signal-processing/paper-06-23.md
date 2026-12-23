{
  "title": "三角低通留下锯齿波的哪些分量",
  "description": "东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

周期一秒的锯齿每周期从零线性升到 \(A\) 后复位。零相位三角频响峰值二，在 \(\pm4\pi\) 降为零，外侧为零。求零状态响应。

<div class="solve-flow" aria-label="推导顺序"><span>锯齿分解</span><span>直流加倍</span><span>基波保留</span><span>高次消失</span></div>

## 原理与推导

在一周期内对 \(At\) 作级数积分，均值为 \(A/2\)，非零次分部积分得 \(C_k=jA/(2\pi k)\)。各谱线间距 \(2\pi\)，直流乘二，正负基波乘一，二次及以上被抑制。

## 结论与核对

\[
y=A-\frac A\pi\sin(2\pi t).
\]

 图未标峰值，若按单位峰值取 \(A=1\)。对锯齿求导再积分会丢失均值，必须从原波形补回。

---

东北大学 2020 · 信号与系统 · 题册第 36 页 · 原题 四2 · 条件重述。本卷参考解见答案册 PDF 第 30–35 页。

[← 上一问](/wiki/basics/signal-processing/paper-06-22/)　[全卷目录](/wiki/basics/signal-processing/paper-06/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-06-24/)
