{
  "title": "画单边幅度谱",
  "description": "南昌大学 2021 · 第14题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第14题(1)

已知

\[
f(t)=3\cos t+\sin(5t+\tfrac\pi6)-2\cos(8t-\tfrac23\pi)
\]

（1）画出单边幅度谱图、相位谱图。（2）计算功率。

**本题各问**　**画单边幅度谱**　·　[画以余弦为参考的单边相位谱](/wiki/basics/signal-processing/paper-16-15b/)　·　[谐波正交与平均功率](/wiki/basics/signal-processing/paper-16-16/)

## 解题过程

**本问**　画单边幅度谱

画

\[
3\cos t+\sin(5t+\pi/6)-2\cos(8t-2\pi/3)
\]

 的单边幅度谱。

**第 1 步**　统一采用幅值非负的余弦表示。

\[
\sin(5t+\pi/6)=\cos(5t-\pi/3)
\]

\[
-2\cos(8t-2\pi/3)=2\cos(8t+\pi/3)
\]

因此单边幅度依次为 3、1、2，相位应在相同的三个频率位置标出。

**第 2 步**　三项的正角频率分别为一、五、八。

**第 3 步**　单边谱已合并正负频率，因此直接取实正弦或余弦的振幅绝对值，不再除以二。

**第 4 步**

\[
A_1=3,\qquad A_5=1,\qquad A_8=2
\]

![画单边幅度谱](/images/signal819/papers/paper-16-15.svg)

## 作答

只在这三处画向上的谱线。负的余弦系数需要在相位中补偿，幅度仍取正二。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-14/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-15b/)
