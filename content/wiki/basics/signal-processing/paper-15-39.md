{
  "title": "初态翻倍后延迟一拍驱动",
  "description": "陆军工程大学 2021 · 第四题第6小题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(2)

已知某离散线性时不变系统，当激励为 \(u(n)\) 时，其全响应

\[
y_1(n)=(2^n+2\times3^n)u(n)
\]

若起始状态不变，当激励为 \(2u(n)\) 时，其全响应

\[
y_2(n)=(2^n+3^{n+1})u(n)
\]

（1）求激励为 \(u(n)\) 时，系统的零状态响应 \(y_{zs}(n)\)。

（2）求起始状态增大 1 倍，激励为 \(u(n-1)\) 时的系统全响应 \(y_3(n)\)。

**本题各问**　[相同初态下相减提取阶跃响应](/wiki/basics/signal-processing/paper-15-38/)　·　**初态翻倍后延迟一拍驱动**

## 解题过程

**本问**　初态翻倍后延迟一拍驱动

同初态时单位、双倍阶跃的全响应分别为 \((2^n+2\cdot3^n)u[n]\)、\((2^n+3^{n+1})u[n]\)。若初态增加一倍，输入改为 \(u[n-1]\)，求全响应。

**第 1 步**　令两次全响应为 \(r_1,r_2\)，初态相同。初始状态翻倍使初态项变为 \(2(2r_1-r_2)\)，而输入的时移只作用在差值 \(r_2-r_1\) 上。不能把整个全响应一同平移。

**第 2 步**　两次相减得阶跃零状态响应 \(g=3^nu[n]\)，首次减 \(g\) 得原自由响应 \(a=(2^n+3^n)u[n]\)。

**第 3 步**　初态翻倍仅使 \(a\) 翻倍，延迟只作用于 \(g\)。

## 作答

\[
y_3=2(2^n+3^n)u[n]+3^{n-1}u[n-1].
\]

 零拍应为四，汇编漏掉初态的二倍系数。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-38/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-40/)
