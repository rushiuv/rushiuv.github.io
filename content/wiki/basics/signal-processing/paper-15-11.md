{
  "title": "两抽样函数相乘的临界间隔",
  "description": "陆军工程大学 2021 年 · 第二题第4小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

对 \(\mathrm{Sa}(40\pi t)\mathrm{Sa}(60\pi t)\) 等距抽样，\(\mathrm{Sa}(x)=\sin x/x\)，求最大无混叠间隔。

<div class="solve-flow" aria-label="推导顺序"><span>矩形谱卷积</span><span>正端点相加</span><span>每秒一百点</span></div>

## 原理与推导

时域乘积变为矩形频谱卷积，两个支撑端点相加，得到最高角频率 \(100\pi\) rad/s，即 50 Hz。临界频率为每秒一百点。

## 结论与核对

\[
T_{\max}=0.01\ \mathrm s.
\]

 若改成相加才取较宽频带，本题必须加两者带宽。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-10/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-12/)
