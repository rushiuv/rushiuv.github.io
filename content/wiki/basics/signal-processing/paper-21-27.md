{
  "title": "右边收敛域能否包含单位圆",
  "description": "天津大学 2021 年 · 第一题第7小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

正负半为零点，负一点五为唯一极点，冲激响应为右边序列。判断 BIBO 稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>外极点</span><span>外侧收敛</span><span>排除单位圆</span></div>

## 原理与推导

右边展开要求 \(|z|>1.5\)。单位圆半径一，不在域内。真实极点未被零点消去，右侧尾巴中有 \((-1.5)^n\) 的增长项。

## 结论与核对

不稳定。有限拍提前项不改变无穷尾部造成的发散。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-26/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-28/)
