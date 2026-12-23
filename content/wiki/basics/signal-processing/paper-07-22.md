{
  "title": "延迟的是输出时如何求第一级传函",
  "description": "福州大学 2021 年 · 第八题第1小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

串联系统第一级满足 \(y_1[n-2]=x[n]-0.4x[n-1]\)，求 \(H_1=Y_1/X\)。

<div class="solve-flow" aria-label="推导顺序"><span>隔离延迟输出</span><span>除以延时因子</span><span>得到超前项</span></div>

## 原理与推导

双边 Z 变换把输出的两拍延时写成 \(z^{-2}Y_1\)。输入端只有当前和前一拍，故 \(z^{-2}Y_1=(1-0.4z^{-1})X\)。

\[
H_1(z)=z^2-0.4z
\]

## 结论与核对

正幂说明这一段单独看会用到未来输入。把原式整体提前两拍，得到 \(y_1[n]=x[n+2]-0.4x[n+1]\)，正好验证。

---

[← 上一问](/wiki/basics/signal-processing/paper-07-21/)　[全卷目录](/wiki/basics/signal-processing/paper-07/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-07-22b/)
