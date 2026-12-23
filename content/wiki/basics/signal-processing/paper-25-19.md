{
  "title": "抵消单位圆极点后怎么判稳定",
  "description": "西北工业大学 2020 年 · 第五题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果流图传函 \(H=(1+z^{-1})/(1+0.8z^{-1}-0.2z^{-2})\)，判断稳定性。

<div class="solve-flow" aria-label="推导顺序"><span>找公共因子</span><span>判断外部稳定</span><span>单独查内部</span></div>

## 原理与推导

分母为 \((1+z^{-1})(1-0.2z^{-1})\)。约消后输入输出只剩 \(0.2\) 极点，冲激响应绝对和为 \(1/(1-0.2)=1.25\)。

## 结论与核对

外部 BIBO 稳定。未约简的内部节点含负一自然根，自由振荡不渐近衰减，交替输入甚至可使该节点累积。另一解法的临界稳定须限定为内部自然模态。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-18/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-20/)
