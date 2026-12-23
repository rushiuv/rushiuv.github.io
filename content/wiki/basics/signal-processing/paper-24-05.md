{
  "title": "用能量等式积分矩形谱",
  "description": "西安邮电大学 2021 年 · 第一题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

以角频率形式的帕塞瓦尔等式求 \(2\sin t/t\) 的能量。

<div class="solve-flow" aria-label="推导顺序"><span>识别矩形</span><span>谱高平方</span><span>乘宽度再归一</span></div>

## 原理与推导

单位矩形谱在负一至一的逆变换为 \(\sin t/(\pi t)\)。故本题谱高 \(2\pi\)，宽二。平方后乘带宽再除以 \(2\pi\)。

## 结论与核对

\[
E=2(2\pi)^2/(2\pi)=4\pi.
\]

 能量积分需要模平方，不能直接用谱的面积。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-04/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-06/)
