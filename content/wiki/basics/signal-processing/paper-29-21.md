{
  "title": "所有有界输入都产生有界输出",
  "description": "中国科学院大学 2021 年 · 第三题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断系统若对每种有界输入均有有界输出，是否可称稳定。

<div class="solve-flow" aria-label="推导顺序"><span>检查输入有界</span><span>判断全部输出</span><span>区分内部状态</span></div>

## 原理与推导

这里说的是输入输出稳定性。量词要求对全部幅值有界的输入进行判断，某一条测试波形没有发散并不足够。对 LTI 系统，还能用冲激响应的绝对可积性检验。

## 结论与核对

按 BIBO 定义正确。若系统存在不可观测内部状态，这个判据不能直接替代内部稳定性检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-20/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-22/)
