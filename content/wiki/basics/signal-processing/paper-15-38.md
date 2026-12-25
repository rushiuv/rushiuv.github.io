{
  "title": "相同初态下相减提取阶跃响应",
  "description": "陆军工程大学 2021 · 第四题第6小题(1) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题第6小题(1)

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

**本题各问**　**相同初态下相减提取阶跃响应**　·　[初态翻倍后延迟一拍驱动](/wiki/basics/signal-processing/paper-15-39/)

## 解题过程

**本问**　相同初态下相减提取阶跃响应

同初态下，单位和双倍阶跃对应全响应 \((2^n+2\cdot3^n)u[n]\)、\((2^n+3^{n+1})u[n]\)。求单位阶跃零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　将两次实验分别写成 \(a+g\) 和 \(a+2g\)，初态产生的 \(a\) 相同。

**第 3 步**　第二次减第一次恰好保留一个单位激励的结果。

## 作答

\[
g[n]=3^nu[n].
\]

 在零拍，全响应从三变四，差为一，与结果吻合。

---

[← 上一问](/wiki/basics/signal-processing/paper-15-37/)　[全卷目录](/wiki/basics/signal-processing/paper-15/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-15-39/)
