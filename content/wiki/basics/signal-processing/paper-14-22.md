{
  "title": "提前两秒的阶跃可以实时实现吗",
  "description": "昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 三(b) · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

输入 \(u(t)\)，观察到输出 \(2u(t+2)\)。按线性时不变零状态传输判断波形和可实现性。

<div class="solve-flow" aria-label="推导顺序"><span>比较波形</span><span>求阶跃导数</span><span>检查负时间</span></div>

## 原理与推导

输出形状保留，只是幅度翻倍且提前两秒。对零状态线性时不变系统，阶跃响应求导得到 \(h(t)=2\delta(t+2)\)，冲激响应在负时间非零。

## 结论与核对

按允许提前的波形定义属无失真，但不能实时因果实现。若没有线性时不变假设，仅凭一组输入输出不能证明对任意信号都无失真。

---

昆明理工大学 2021 · 信号与系统 · 题册第 67 页 · 原题 三(b) · 条件重述。本卷参考解见答案册 PDF 第 75–79 页。

[← 上一问](/wiki/basics/signal-processing/paper-14-21/)　[全卷目录](/wiki/basics/signal-processing/paper-14/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-14-23/)
