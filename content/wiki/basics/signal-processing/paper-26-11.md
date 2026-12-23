{
  "title": "奇偶分量的平方和对复数是否成立",
  "description": "西南交通大学 2021 年 · 第二题第1小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

判断 \(\sum x^2=\sum x_e^2+\sum x_o^2\) 对任意序列是否成立。

<div class="solve-flow" aria-label="推导顺序"><span>展开平方</span><span>正负索引配对</span><span>核查收敛</span></div>

## 原理与推导

若序列平方可和且按普通平方理解，交叉项 \(x_e[n]x_o[n]\) 在相反索引互为负数，连复数也会相消。按能量理解应全部改用模平方，此时交叉项实部同样奇对称。

## 结论与核对

无条件说任意序列并不严谨，级数可能不存在。但题中限定只有实序列才成立也过强。可和条件下普通平方和模平方两种对应等式都成立。

---

[← 上一问](/wiki/basics/signal-processing/paper-26-10/)　[全卷目录](/wiki/basics/signal-processing/paper-26/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-26-12/)
