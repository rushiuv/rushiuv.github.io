{
  "title": "反馈和前馈共享两级存储",
  "description": "南京大学 2021 年 · 第十题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

用最少延迟器实现 \(H=(1-q/2)/(1+3q/4+q^2/8)\)，其中 \(q=z^{-1}\)。

<div class="solve-flow" aria-label="推导顺序"><span>入口求和</span><span>两级延迟</span><span>两路负反馈</span><span>当前与前拍作差</span></div>

## 原理与推导

将入口内部值 \(w\) 串接两级延迟，两个抽头各乘 −3/4、−1/8 后回到入口。

\[
w[n]=x[n]-3w[n-1]/4-w[n-2]/8
\]

输出加法器取当前值与第一级抽头。

## 结论与核对

\[
y[n]=w[n]-w[n-1]/2
\]

两个极点都未抵消，二阶最小实现需要两只单位延迟。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-32/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-34/)
