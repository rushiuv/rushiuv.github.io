{
  "title": "保留初值计算零输入部分",
  "description": "中国科学院大学 2021 年 · 第五题第1小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(r''+3r'+2r=e'+3e\)，初值 \(r(0^-)=1,r'(0^-)=2\)。求零输入响应。

<div class="solve-flow" aria-label="推导顺序"><span>清空激励</span><span>保留初值项</span><span>分解自然模式</span></div>

## 原理与推导

令外部激励为零，单边变换中二阶导数带来 \(s+2\) 的初值贡献，一阶项再带来 3。故

\[
R_{zi}=\frac{s+5}{(s+1)(s+2)}=\frac4{s+1}-\frac3{s+2}
\]

## 结论与核对

非负时间 \(r_{zi}=4e^{-t}-3e^{-2t}\)。起点是 1，导数为 \(-4+6=2\)，两个初值都满足。

---

[← 上一问](/wiki/basics/signal-processing/paper-29-22/)　[全卷目录](/wiki/basics/signal-processing/paper-29/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-29-24/)
