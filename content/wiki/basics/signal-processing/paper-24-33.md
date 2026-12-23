{
  "title": "衰减输入引入第三个极点",
  "description": "西安邮电大学 2021 年 · 第五题(4)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

因果 \(H=(2s+1)/[(s+1)(s+2)]\)，输入 \(2e^{-3t}u(t)\)，求零状态输出。

<div class="solve-flow" aria-label="推导顺序"><span>输入增一极点</span><span>三留数相加</span><span>检查初始斜率</span></div>

## 原理与推导

输入谱 \(2/(s+3)\)，乘系统函数后出现三个简单极点。依次在负一、负二、负三处求留数，得到负一、六、负五。

## 结论与核对

\[
y_{zs}=(-e^{-t}+6e^{-2t}-5e^{-3t})u(t).
\]

 起始值相消为零，初始斜率为四，与输入初值乘冲激响应初值相符。

---

[← 上一问](/wiki/basics/signal-processing/paper-24-32/)　[全卷目录](/wiki/basics/signal-processing/paper-24/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-24-34/)
