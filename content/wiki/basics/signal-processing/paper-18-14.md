{
  "title": "两拍纯延迟的因果性",
  "description": "清华大学 2022 年 · 第一题第14小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(y[n]=x[n-2]\) 是否因果。

<div class="solve-flow" aria-label="推导顺序"><span>保存当前</span><span>延迟两拍</span><span>输出历史值</span></div>

## 原理与推导

当前输出只读取前两拍的输入。任意两个输入若到当前为止一致，前两拍当然也一致。等价地冲激响应 \(\delta[n-2]\) 在负拍全为零。

## 结论与核对

因果，且严格因果。若把减二改成加二，则会引用未来值。

---

[← 上一问](/wiki/basics/signal-processing/paper-18-13/)　[全卷目录](/wiki/basics/signal-processing/paper-18/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-18-15/)
