{
  "title": "零号样值门控需要存储吗",
  "description": "中国海洋大学 2021 年 · 第一题(2)（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

系统只把 \(n=0\) 的输入置零，其余时刻原样输出。判断是否无记忆。

<div class="solve-flow" aria-label="推导顺序"><span>读取当前下标</span><span>选择增益</span><span>只处理当前值</span></div>

## 原理与推导

把规则写成逐样点相乘。

\[
y[n]=(1-\delta[n])x[n]
\]

其中 \(\delta[n]\) 为离散单位样值序列。任意给定下标都只需当前输入，零号更是直接输出常数零。

## 结论与核对

无记忆。根据时钟选择当前增益不等于使用历史输入。

---

[← 上一问](/wiki/basics/signal-processing/paper-28-01e/)　[全卷目录](/wiki/basics/signal-processing/paper-28/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-28-02b/)
