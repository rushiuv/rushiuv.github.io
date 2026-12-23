{
  "title": "对频谱本身采样时最大间隔是什么",
  "description": "中国科学院大学 2021 年 · 第六题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

梯形波 \(f_0\) 在 \([-T/2,T/2]\) 外为零。要求在角频率轴对 \(F_0(j\omega)\) 均匀采样后能无失真重建，求最大步长。

<div class="solve-flow" aria-label="推导顺序"><span>频谱采样</span><span>时间轴复制</span><span>间距不小于底宽</span></div>

## 原理与推导

频率域按 \(\Delta\omega\) 取样会使原时间波形按 \(2\pi/\Delta\omega\) 周期复制。只要副本间距至少为底宽 \(T\)，就能截取完整原波形，因此无需以第一谱零点充当带宽。

## 结论与核对

\[
\Delta\omega_{\max}=2\pi/T
\]

若改问时域采样，梯形频谱有无限旁瓣，不存在严格无失真的有限采样率。按首零点估算，不能作精确重建条件。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-28/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-30/)
