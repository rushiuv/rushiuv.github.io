{
  "title": "无失真传输的频响条件",
  "description": "国防科技大学 2021 年 · 第二题第6小题（1）",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

连续 LTI 系统要使波形只改变整体幅度和到达时刻，频率响应需满足什么条件？

<div class="solve-flow" aria-label="推导顺序"><span>同一幅度倍率</span><span>线性相位</span><span>波形整体平移</span></div>

## 原理与推导

把理想输出写为 \(Ax(t-t_0)\)。由时移定理，频域的输出等于输入乘同一个常数和线性相位因子，故在输入占用的频带内应有

\[
H(j\omega)=Ae^{-j\omega t_0}
\]

## 结论与核对

\(A\ne0\)，因果纯延迟取 \(t_0\ge0\)。仅有平坦幅度仍可能让不同谐波错开，须同时保证群延迟不随频率改变。

---

[← 上一问](/wiki/basics/signal-processing/paper-10-20/)　[全卷目录](/wiki/basics/signal-processing/paper-10/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-10-21b/)
