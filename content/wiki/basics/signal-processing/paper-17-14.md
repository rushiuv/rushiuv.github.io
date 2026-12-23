{
  "title": "卷积与时间反转能否交换",
  "description": "南京大学 2021 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

已知 \(g=x*y\)，判断 \(g(-t)=x(-t)*y(-t)\)。

<div class="solve-flow" aria-label="推导顺序"><span>写出积分</span><span>变量反向</span><span>对照卷积定义</span></div>

## 原理与推导

把右式写成 \(\int x(-v)y(v-t)dv\)，积分范围为整个实轴。用 \(w=-v\) 换元，上下限颠倒与微分符号抵消，得到 \(\int x(w)y(-t-w)dw\)。

## 结论与核对

成立。两个因子一起反转才对应整体反转，单独反转一个通常改变波形。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-13/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-15/)
