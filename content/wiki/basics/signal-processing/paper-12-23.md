{
  "title": "因果性有哪些等价检查",
  "description": "华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三2 · 条件重述",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

如何从定义、冲激响应和变换域判断系统因果性？

<div class="solve-flow" aria-label="推导顺序"><span>比较输入历史</span><span>检查负时响应</span><span>核实右边域</span></div>

## 原理与推导

定义上，两输入到当前为止完全相同，则同初态下当前输出必须相同。对 LTI 卷积，这要求 \(h(t)=0\) 对一切 \(t<0\) 成立，否则将引用未来。对通常的有理连续系统，右边响应的收敛域在最右极点右侧。

## 结论与核对

直接通路允许使用当前点。只看极点位置而不问收敛域，不能区分左右边实现。

---

华北电力大学 2021 · 信号与系统 · 题册第 58 页 · 原题 三2 · 条件重述。本卷参考解见答案册 PDF 第 62–68 页。

[← 上一问](/wiki/basics/signal-processing/paper-12-22/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-24/)
