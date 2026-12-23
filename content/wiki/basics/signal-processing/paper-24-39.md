{
  "title": "写出后向差分方程",
  "description": "西安邮电大学 2021 年 · 第六题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统 \(H=(5-z^{-1})/(1-5z^{-1}/6+z^{-2}/6)\)，求后向差分式。

<div class="solve-flow" aria-label="推导顺序"><span>负幂变延迟</span><span>合并反馈</span><span>常输入核验</span></div>

## 原理与推导

交叉相乘，将负一次幂换成上一拍、负二次幂换成上两拍，输出项统一写在左侧。

## 结论与核对

\[
y[k]-\tfrac56y[k-1]+\tfrac16y[k-2]=5f[k]-f[k-1].
\]

 对常输入一令三拍输出相等，可得稳态十二。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-38/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-40/)
