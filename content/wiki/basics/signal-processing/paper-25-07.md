{
  "title": "负频率的复特征函数",
  "description": "西北工业大学 2020 年 · 第一题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(H(j\omega)=1/(2+j\omega)\)，输入为双边 \(e^{-2jt}\)，求输出。

<div class="solve-flow" aria-label="推导顺序"><span>识别负频率</span><span>代入复增益</span><span>保留旋转方向</span></div>

## 原理与推导

复指数的角频率由 \(jt\) 前带符号的系数确定。把负二代入频响，得到 \(1/(2-2j)=(1+j)/4\)。

\[
y(t)=\tfrac{1+j}{4}e^{-2jt}
\]

## 结论与核对

幅度缩为 \(\sqrt2/4\)，相位增加四十五度。正频率代入会把相位符号反过来。

---

[← 上一问](/wiki/basics/signal-processing/paper-25-06/)　[全卷目录](/wiki/basics/signal-processing/paper-25/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-25-08/)
