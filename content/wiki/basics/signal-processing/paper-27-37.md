{
  "title": "从积分器反馈环消去状态",
  "description": "长安大学 2021 年 · 第四题第5小题(1)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两个积分器满足 \(p'=f-5p-6q,q'=p\)，输出 \(y=p+4q\)。求系统函数。

<div class="solve-flow" aria-label="推导顺序"><span>标记积分输出</span><span>消去中间量</span><span>读出分子分母</span></div>

## 原理与推导

从第二个积分器反推 \(p=q'\)，代入第一个积分器得 \(q''+5q'+6q=f\)。零初值下微分对应乘 \(s\)，输出由一阶导数和四倍原变量相加。

## 结论与核对

\[
H(s)=\frac{s+4}{s^2+5s+6}
\]

两个反馈系数决定分母，输出抽头决定分子。

---

[← 上一问](/wiki/basics/signal-processing/paper-27-36/)　[全卷目录](/wiki/basics/signal-processing/paper-27/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-27-38/)
