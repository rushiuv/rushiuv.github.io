{
  "title": "高通先切除基带",
  "description": "陆军工程大学 2021 · 第四题第3小题(A) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第3小题(A)

信号 \(f(t)\) 经过图 9（a）所示系统时，分别画出 A、B、C 三点的频谱图。其中信号频谱 \(F(\omega)\)、系统函数 \(H_1(\omega)\) 和 \(H_2(\omega)\) 分别如图 9（b）所示。

![题图](/images/signal819/diagrams/15-28.svg)

**本题各问**　**高通先切除基带**　·　[乘余弦后四块谱怎样摆放](/wiki/basics/signal-processing/paper-15-29/)　·　[阶梯滤波器截短外侧谱块](/wiki/basics/signal-processing/paper-15-30/)

## 解题过程

**本问**　高通先切除基带

输入谱在 \(|\omega|<20\) 高一、其余零，首级在 \(|\omega|>10\) 增益一、其余零。求 A 点谱。

**第 1 步**　按正频率半轴检查：低于 10 时被高通挡住，高于 20 时输入谱本身已为零。只有两个条件同时满足时才有非零乘积。负频率取镜像区间。

**第 2 步**　频域逐点相乘，两者共同非零的频段才有输出。

**第 3 步**　输入限制外边界，高通限制内边界，中心区被全部切除。

![解答图](/images/signal819/diagrams/ans-15-28.svg)

## 作答

A 在 \((-20,-10)\) 和 \((10,20)\) 高一，其余零。两块宽度均为十，仍为实偶谱。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-27/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-29/)
