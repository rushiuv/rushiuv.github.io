{
  "title": "幅频曲线的谷底真在四分之一周期吗",
  "description": "四川大学 2020 年 · 第六题第3小题",
  "layout": "signal-practice",
  "date": "2026-12-23",
  "question_bank": true,
  "exam": true
}

[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 题意

稳定系统 \(H=z^{-1}/[(1-1.5z^{-1})(1+0.5z^{-1})]\)，求频响并作幅度图。

<div class="solve-flow" aria-label="推导顺序"><span>单位圆取值</span><span>计算模平方</span><span>极值定位</span><span>镜像画图</span></div>

## 原理与推导

令 \(z=e^{j\omega}\) 得频响。记 \(c=\cos\omega\)，则

\[
|H|=[(13/4-3c)(5/4+c)]^{-1/2}
\]

根号内展开为 \(65/16-c/2-3c^2\)，在 \(c=-1/12\) 处最大。

## 结论与核对

中心为 \(4/3\)，两端 \(\pm\pi\) 为 \(4/5\)。谷底在 \(\pm\arccos(-1/12)\)，约 0.495。按偶对称连接，\(\pi/2\) 只是近似谷底。

---

[← 上一问](/wiki/basics/signal-processing/paper-20-34/)　[全卷目录](/wiki/basics/signal-processing/paper-20/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-20-36/)
