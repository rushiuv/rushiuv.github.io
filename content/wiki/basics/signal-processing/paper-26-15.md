{
  "title": "用输入输出多项式验证冲激响应",
  "description": "西南交通大学 2021 年 · 第二题第5小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(F=1+z^2\)，\(Y=1-z^{-1}+3z^{-2}-z^{-3}+2z^{-4}\)。检查 \(h[n]=\delta[n-2]-\delta[n-3]+2\delta[n-4]\)。

<div class="solve-flow" aria-label="推导顺序"><span>候选响应变换</span><span>乘输入</span><span>合并同次项</span></div>

## 原理与推导

候选系统函数为 \(H=z^{-2}-z^{-3}+2z^{-4}\)。乘输入得到 \(H+z^2H\)，第二部分把每项提前两拍。常数 1 和一次负幂 −1 都来自这条提前路径。

## 结论与核对

相乘后在 \(z^{-2}\) 处合并为 3，其余项也完全吻合，候选响应正确。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-14/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-16/)
