{
  "title": "环形收敛域的常数项",
  "description": "南京大学 2021 年 · 第一题第7小题(b)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X(z)=(z+2)/(2z^2-7z+3)\)，\(1/2<|z|<3\)，求 \(x[0]\)。

<div class="solve-flow" aria-label="推导顺序"><span>分离两极点</span><span>选展开方向</span><span>找常数项</span></div>

## 原理与推导

写成 \(1/(z-3)-1/[2(z-1/2)]\)。第一项按 \(z/3\) 展开，常数为 \(-1/3\)。第二项先提取 \(z^{-1}\) 后按 \(1/(2z)\) 展开，没有常数。

## 结论与核对

故 \(x[0]=-1/3\)。不能在收敛域外取 \(z=0\) 代替寻找常数项。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-09/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-11/)
