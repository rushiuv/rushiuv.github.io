{
  "title": "由阶跃响应辨识三条增益",
  "description": "西安理工大学 2020 年 · 第7题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

两积分器串接，一级和二级分别以 \(a,b\) 回加入口，输出为入口加二级的 \(c\) 倍。阶跃零状态响应为 \((1-5e^{-2t}+5e^{-3t})u(t)\)，求参数。

<div class="solve-flow" aria-label="推导顺序"><span>阶跃谱乘复频率</span><span>化简系统函数</span><span>框图列式</span><span>比较系数</span></div>

## 原理与推导

阶跃变换为 \(1/s\)，所以系统函数是响应变换乘 \(s\)，得

\[
H=1-\frac{5s}{s+2}+\frac{5s}{s+3}=\frac{s^2+6}{s^2+5s+6}
\]

由框图列式得 \(H=(s^2+c)/(s^2-as-b)\)。

## 结论与核对

逐项比较得 \(a=-5,b=-6,c=6\)。直接通路令阶跃在零时刻跳到 1，与给定波形吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-23-11/)　[全卷目录](/wiki/basics/signal-processing/paper-23/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-23-13/)
