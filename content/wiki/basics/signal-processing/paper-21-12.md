{
  "title": "奇谱与偶谱卷积的奇偶性",
  "description": "天津大学 2021 年 · 第一题第3小题(2)",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

若频域函数 \(A\) 为奇、\(B\) 为偶，判断其卷积是否为奇。

<div class="solve-flow" aria-label="推导顺序"><span>频率取负</span><span>积分变量反射</span><span>只剩一个负号</span></div>

## 原理与推导

在 \(C(-\omega)=\int A(v)B(-\omega-v)dv\) 中作 \(v=-q\)，积分方向换回，奇函数给一个负号，偶函数消去其自变量前的负号。

## 结论与核对

\[
C(-\omega)=-C(\omega).
\]

 在卷积存在时正确。结论不依赖两者是否实值。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-11/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-13/)
