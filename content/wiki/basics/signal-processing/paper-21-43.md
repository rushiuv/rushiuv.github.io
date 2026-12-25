{
  "title": "由阶跃谱求零状态部分",
  "description": "天津大学 2021 · 第四题(2) · 计算题",
  "layout": "signal-practice",
  "date": "2026-12-25",
  "question_bank": true,
  "exam": true,
  "exam_revised": true,
  "typed_stem": true
}

[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)

## 计算题 · 第四题(2)

已知

\[
y''(t)+3y'(t)+2y(t)=2f'(t)+6f(t)
\]

\(f(t)=\varepsilon(t)\)，\(y(0^-)=2\)，\(y'(0^-)=2\)，求零输入响应、零状态响应和全响应。

**本题各问**　[用阶跃造成的导数跳变还原初态](/wiki/basics/signal-processing/paper-21-42/)　·　**由阶跃谱求零状态部分**　·　[全响应为何少一种自然模态](/wiki/basics/signal-processing/paper-21-44/)

## 解题过程

**本问**　由阶跃谱求零状态部分

\(y''+3y'+2y=2f'+6f\)，输入单位阶跃，求零状态响应。

**第 1 步**　把输入分成移位的单位冲激，每一份只引起冲激响应的平移和加权。连续与离散两种写法分别为

\[
y_{\rm zs}(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)d\tau
\]

\[
y_{\rm zs}[n]=\sum_k x[k]h[n-k]
\]

只有两个因子同时非零的部分对结果有贡献。

**第 2 步**　把初态清零后，

\[
Y=(2s+6)/[s(s+1)(s+2)]
\]

**第 3 步**　在零、负一、负二极点分别取留数得到三、负四、一。

## 作答

\[
y_{zs}=(3-4e^{-t}+e^{-2t})u(t).
\]

 初值零，右导数二，末值三。

---

[← 上一问](/wiki/basics/signal-processing/paper-21-42/)　[全卷目录](/wiki/basics/signal-processing/paper-21/)　[多校试题](/wiki/basics/signal-processing/papers/)　[下一问 →](/wiki/basics/signal-processing/paper-21-44/)
