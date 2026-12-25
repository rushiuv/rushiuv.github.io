{
  "title": "因果性有哪些等价检查",
  "description": "华北电力大学 2021 · 第三题第2小题 · 简答题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 简答题 · 第三题第2小题

概述判断因果系统的基本方法。

## 解题过程

如何从定义、冲激响应和变换域判断系统因果性？

**第 1 步**　固定一个观察时刻，列出输出实际使用的输入时刻集合。只用当前样值是无记忆，只用当前和过去是因果。若存在未来时刻且其系数非零，改变该处输入就可以构造反例。

**第 2 步**　定义上，两输入到当前为止完全相同，则同初态下当前输出必须相同。

**第 3 步**　对 LTI 卷积，这要求 \(h(t)=0\) 对一切 \(t<0\) 成立，否则将引用未来。

**第 4 步**　对通常的有理连续系统，右边响应的收敛域在最右极点右侧。

## 作答

直接通路允许使用当前点。只看极点位置而不问收敛域，不能区分左右边实现。

---

[← 上一问](/wiki/basics/signal-processing/paper-12-22/)　[全卷目录](/wiki/basics/signal-processing/paper-12/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-12-24/)
