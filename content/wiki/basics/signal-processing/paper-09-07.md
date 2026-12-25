{
  "title": "无失真传输的等增益条件",
  "description": "广州大学 2021 · 第一题第7小题 · 判断题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 判断题 · 第一题第7小题

对无失真传输系统而言，其系统函数的幅频特性是常数。

## 解题过程

无失真传输系统的幅频特性是否为常数？

**第 1 步**　若波形只允许整体乘常数和平移，则

\[
y(t)=Kx(t-t_0)\Longrightarrow Y=Ke^{-j\omega t_0}X
\]

只需在输入谱非零处相除。没有输入能量的频率不能据此约束。

**第 2 步**　若允许整体增益 \(K\) 和固定延迟 \(t_0\)，频域应满足 \(Y=Ke^{-j\omega t_0}X\)。

**第 3 步**　复指数模为一，故所有参与传输的分量都按相同比例缩放。

## 作答

正确，范围是信号所占频带。仅等幅尚不足以保证无失真，频率相关的延迟也会改变波形。

---

[← 上一问](/wiki/basics/signal-processing/paper-09-06/)　[全卷目录](/wiki/basics/signal-processing/paper-09/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-09-08/)
