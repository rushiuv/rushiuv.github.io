{
  "title": "双边指数标定传函",
  "description": "武汉理工大学 2021 年 · 第八题(1)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统零点零、极点负二和负一。输入双边 \(e^{3t}\)，输出 \(3e^{3t}/20\)。求 \(H\)。

<div class="solve-flow" aria-label="推导顺序"><span>读取根</span><span>代入指数底参数</span><span>标定增益</span></div>

## 原理与推导

双边指数是 LTI 的特征函数，输入输出之比给出变换在三处的值。由零极点设 \(H=Ks/[(s+1)(s+2)]\)，则 \(H(3)=3K/20\)，所以 \(K=1\)。\(H(s)=\frac{s}{(s+1)(s+2)}\)

## 结论与核对

收敛域应包含三，故选 \(\Re s>-1\)。输入若带阶跃，启动瞬态会破坏简单的比例关系。

---

[← 上一问](/wiki/basics/signal-processing/paper-22-22/)　[全卷目录](/wiki/basics/signal-processing/paper-22/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-22-23b/)
