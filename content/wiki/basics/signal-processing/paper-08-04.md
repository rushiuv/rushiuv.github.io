{
  "title": "平移递推式时哪个系数不跟着走",
  "description": "广东工业大学 2021 · 第一题第3小题(b) · 填空题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 填空题 · 第一题第3小题(b)

差分方程

\[
y(k)-ky(k-1)+y(k-2)=f(k)
\]

 所描述的系统是否线性＿＿（填“是”或“否”），是否时不变＿＿（填“是”或“否”）。

**本题各问**　[时变系数会破坏线性吗](/wiki/basics/signal-processing/paper-08-03/)　·　**平移递推式时哪个系数不跟着走**

## 解题过程

**本问**　平移递推式时哪个系数不跟着走

判断

\[
y[k]-ky[k-1]+y[k-2]=f[k]
\]

 所描述的零状态系统是否时不变。

**第 1 步**　设原输出为 \(y[k]\)，原方程整体推迟一拍，中间项成为 \(-(k-1)y[k-2]\)。若先延迟输入，再假设输出也只是延迟一拍，系统在当前拍用的却是 \(-ky[k-2]\)。比较这两个系数即可。

**第 2 步**　把原输出延迟一拍，原方程中的系数变为 \(k-1\)。

**第 3 步**　但给原系统输入延迟一拍的信号时，设备在当前时刻仍乘 \(k\)。

**第 4 步**　取零时刻冲激，头两拍输出为 1、1。

**第 5 步**　换成第一拍冲激，头两项非零输出为 1、2。

## 作答

系统时变。相同激励晚到一拍，响应形状发生变化，无法只用输出平移解释。

---

[← 上一问](/wiki/basics/signal-processing/paper-08-03/)　[全卷目录](/wiki/basics/signal-processing/paper-08/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-08-05/)
