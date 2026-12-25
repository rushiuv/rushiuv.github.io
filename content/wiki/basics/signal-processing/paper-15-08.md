{
  "title": "平方操作破坏哪条线性条件",
  "description": "陆军工程大学 2021 · 第二题第2小题(1) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第二题第2小题(1)

某系统的激励 \(f(t)\) 与响应 \(y(t)\) 的关系可表示为

\[
y(t)=f^2(t)\cos100\pi t
\]

则该系统是＿＿（线性、非线性）＿＿（时变、非时变）的。

**本题各问**　**平方操作破坏哪条线性条件**　·　[本地振荡器带来的时变性](/wiki/basics/signal-processing/paper-15-09/)

## 解题过程

**本问**　平方操作破坏哪条线性条件

判定

\[
S[f]=f^2(t)\cos(100\pi t)
\]

 的线性。

**第 1 步**　令输入放大两倍。

\[
S[2f]=4f^2(t)\cos(100\pi t)=4S[f]
\]

线性系统应给出两倍输出。只要选择使原输出不恒为零的输入，就构成反例。

**第 2 步**　把输入扩大两倍，得到 \(S[2f]=4S[f]\)。

**第 3 步**　对恒为一的输入，在原点可直接观测到四倍而非两倍输出，因此齐次性不满足。

## 作答

非线性。仅乘固定时间函数可以线性，输入平方才是这里的关键。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-07/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-09/)
