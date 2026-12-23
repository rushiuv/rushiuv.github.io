{
  "title": "双边功率谱如何标权重",
  "description": "福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

画 \(4\cos(700\pi t+4\pi/3)+8\sin(2100\pi t+7\pi/16)\) 的双边角频率功率谱。

<div class="solve-flow" aria-label="推导顺序"><span>负高频强</span><span>负低频弱</span><span>正低频弱</span><span>正高频强</span></div>

## 原理与推导

每个实正弦的平均功率为幅度平方的一半，再均分给正负两边。角频率谱的面积要除以 \(2\pi\) 才是功率，故每根箭头的权重是 \(\pi A^2/2\)。

\[
P_{\pm700\pi}:8\pi,\qquad P_{\pm2100\pi}:32\pi
\]

## 结论与核对

四根向上箭头，从左到右外高、内低、内低、外高。原点没有冲激，外侧的面积是内侧四倍。

---

福州大学 2021 · 信号与系统 · 题册第 38 页 · 原题 五3 · 条件重述。本卷参考解见答案册 PDF 第 36–40 页。

[← 上一问](/wiki/basics/signal-processing/paper-07-15/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-17/)
