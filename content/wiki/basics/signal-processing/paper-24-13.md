{
  "title": "全响应中怎样识别零输入项",
  "description": "西安邮电大学 2021 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(y'+2y=2u(t)\)，\(y(0^-)=4/3\)，全响应为 \(1+e^{-2t}/3\)。如何分类 \(4e^{-2t}/3\)？

<div class="solve-flow" aria-label="推导顺序"><span>关闭激励</span><span>保留初值</span><span>得零输入指数</span></div>

## 原理与推导

令右边为零，保持原初值，解齐次方程得到 \(4e^{-2t}/3\)。另一个零状态项为 \(1-e^{-2t}\)，两者合并后实际指数系数只有三分之一。

## 结论与核对

选 A，零输入响应。不能把合并后的全部自然模态系数与初始储能所给的系数混同。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-12/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-14/)
