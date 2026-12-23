{
  "title": "有限时移为何不改双边收敛域",
  "description": "西南交通大学 2021 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断连续时间信号有限平移会不会改变双边拉普拉斯变换的收敛域。

<div class="solve-flow" aria-label="推导顺序"><span>变量平移</span><span>分离指数因子</span><span>收敛条件不变</span></div>

## 原理与推导

延迟 \(t_0\) 后，换元得到 \(e^{-st_0}X(s)\)。每个固定有限 \(s\) 上，这个因子都有限且非零，所以原积分的绝对收敛性不变。

## 结论与核对

成立。这里使用双边变换；单边变换还需检查零时刻之前被截掉的部分。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-11/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-13/)
