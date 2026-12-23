{
  "title": "线性相位 FIR 零点的倒数关系",
  "description": "清华大学 2022 年 · 第一题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

线性相位实 FIR 的零点是全部在圆内、圆外、关于单位圆镜像，还是都在圆上？

<div class="solve-flow" aria-label="推导顺序"><span>系数对称</span><span>根取倒数</span><span>结合共轭镜像</span></div>

## 原理与推导

对称或反对称系数满足 \(H(z)=\pm z^{-N}H(1/z)\)。非零根与倒数配对，实系数另给共轭配对，故一般存在 \(z_0,1/z_0^*\) 这对镜像。

## 结论与核对

普遍规律为 C。D 是可能的特例，如两抽头平均器。选 D 若理解为必然则不成立，对称系数 \([1,3,1]\) 就有圆内外实根。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-02/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-04/)
