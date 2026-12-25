{
  "title": "所有有界输入都产生有界输出",
  "description": "中国科学院大学 2021 · 第三题第3小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第三题第3小题

对于一个系统，对于所有有界的输入信号，其输出也有界，则该系统为稳定系统。

## 解题过程

判断系统若对每种有界输入均有有界输出，是否可称稳定。

**第 1 步**　按题设任取有界输入，若其输出也有有限幅度上界，这与 BIBO 稳定的定义逐项一致。内部不可观测状态是否衰减不在这一定义内。

**第 2 步**　这里说的是输入输出稳定性。

**第 3 步**　量词要求对全部幅值有界的输入进行判断，某一条测试波形没有发散并不足够。

**第 4 步**　对 LTI 系统，还能用冲激响应的绝对可积性检验。

## 作答

按 BIBO 定义正确。若系统存在不可观测内部状态，这个判据不能直接替代内部稳定性检验。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-20/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-22/)
