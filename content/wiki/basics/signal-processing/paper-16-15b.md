{
  "title": "画以余弦为参考的单边相位谱",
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

**本题各问**　[画单边幅度谱](/wiki/basics/signal-processing/paper-16-15/)　·　**画以余弦为参考的单边相位谱**　·　[谐波正交与平均功率](/wiki/basics/signal-processing/paper-16-16/)

## 解题过程

**本问**　画以余弦为参考的单边相位谱

画

\[
3\cos t+\sin(5t+\pi/6)-2\cos(8t-2\pi/3)
\]

 的单边相位谱。

**第 1 步**　统一采用幅值非负的余弦表示。

\[
\sin(5t+\pi/6)=\cos(5t-\pi/3)
\]

\[
-2\cos(8t-2\pi/3)=2\cos(8t+\pi/3)
\]

因此单边幅度依次为 3、1、2，相位应在相同的三个频率位置标出。

**第 2 步**　统一成正幅度余弦形式。

**第 3 步**　正弦变余弦需减 \(\pi/2\)，负余弦改为正系数需额外加 \(\pi\)。

**第 4 步**　因此第二项相角为 \(\pi/6-\pi/2\)，第三项为 \(-2\pi/3+\pi\)。

**第 5 步**

\[
\phi_1=0,\qquad\phi_5=-\pi/3,\qquad\phi_8=\pi/3
\]

![画以余弦为参考的单边相位谱](/images/signal819/papers/paper-16-15b.svg)

## 作答

对应标出零度、负六十度和正六十度。没有幅度谱线的位置不定义相位。

---

[← 上一问](/wiki/basics/signal-processing/paper-16-15/)　[全卷目录](/wiki/basics/signal-processing/paper-16/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-16-16/)
