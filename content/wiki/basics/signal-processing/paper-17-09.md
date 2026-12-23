{
  "title": "环形收敛域中的负时间样值",
  "description": "南京大学 2021 年 · 第一题第7小题(a)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

\(X(z)=(z+2)/(2z^2-7z+3)\)，\(1/2<|z|<3\)，求 \(x[-1]\)。

<div class="solve-flow" aria-label="推导顺序"><span>按极点分解</span><span>大极点向内展开</span><span>读一次幂</span></div>

## 原理与推导

分解得 \(X=1/(z-3)-1/[2(z-1/2)]\)。第一项在内侧展开为 \(-(1+z/3+\cdots)/3\)，第二项在外侧只含负幂。负一拍对应 \(z^1\) 的系数。

## 结论与核对

\(x[-1]=-1/9\)。题中末行漏了负号，直接按几何级数展开可核对。

---

[← 上一问](/wiki/basics/signal-processing/paper-17-08/)　[全卷目录](/wiki/basics/signal-processing/paper-17/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-17-10/)
