{
  "title": "DTFT 是连续变量就一定连续吗",
  "description": "南京大学 2021 年 · 第二题第2小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断任意序列的离散时间傅里叶变换一定连续。

<div class="solve-flow" aria-label="推导顺序"><span>连续自变量</span><span>矩形谱反例</span><span>补绝对可和条件</span></div>

## 原理与推导

DTFT 的自变量连续且谱以 \(2\pi\) 为周期，这不保证函数值处处连续。取 \(x[n]=\sin(\pi n/2)/(\pi n)\)，零处补 \(1/2\)，频谱在半个圆周率处发生跳变。

## 结论与核对

无附加条件时错误。若序列绝对可和，级数一致收敛，此时能保证连续。题中未区分连续频率和连续函数。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-11/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-13/)
