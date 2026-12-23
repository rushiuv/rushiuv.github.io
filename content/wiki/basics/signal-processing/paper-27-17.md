{
  "title": "由最高次项直接读初值",
  "description": "长安大学 2021 年 · 第二题第7小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

求 \(F=(s^2+2s+1)/[s(s+2)(s+3)]\) 对应因果函数的右初值。

<div class="solve-flow" aria-label="推导顺序"><span>先乘变量</span><span>约去原点因子</span><span>比较最高次</span></div>

## 原理与推导

函数无直接冲激，初值定理取 \(sF\) 在正无穷的极限。消掉分母的 \(s\) 后分子与分母同阶，首项均为一。

## 结论与核对

\[
f(0^+)=1.
\]

 分母中的原点极点会影响长期值，不妨碍此处初值计算。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-16/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-18/)
