{
  "title": "四级延迟串成直接型结构",
  "description": "海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 三3 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

将 \((3+6z^{-1})(z^{-2}+z^{-3}/3)\) 画成直接型结构。

![四级延迟串成直接型结构](/images/signal819/papers/paper-11-13.svg)

<div class="solve-flow" aria-label="推导顺序"><span>输入延迟一拍</span><span>二拍乘三</span><span>三拍乘七</span><span>四拍乘二</span><span>三路相加</span></div>

## 原理与推导

令 \(D\) 表示单位延迟。展开多项式得到 \(3D^2+7D^3+2D^4\)。从输入依次串联四级延迟，第二、三、四级输出分别接乘法器 3、7、2，三条支路汇入同一输出加法器。

## 结论与核对

第一延迟级只负责传递，无须抽头。最大延迟为四拍，即使只有三个非零系数也要保存四拍历史。

---

海南大学 2021 · 信号与系统 · 题册第 54 页 · 原题 三3 · 条件重述。本卷参考解见答案册 PDF 第 58–61 页。

[← 上一问](/wiki/basics/signal-processing/paper-11-12/)　[全卷目录](/wiki/basics/signal-processing/paper-11/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-11-14/)
