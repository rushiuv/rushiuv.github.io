(() => {
  'use strict';
  const tau = 2 * Math.PI;
  const rad = Math.PI / 180;
  const fmt = n => Number(n.toPrecision(7)).toString();
  const wrap = x => x - Math.floor(x);
  const signed = x => wrap(x + .5) - .5;
  const field = (name, label, value, min, max, integer = false) =>
    ({name, label, value, min, max, integer});
  const diameter = field('d', '磁铁直径 mm', 10, .1, 500);
  const thickness = field('t', '厚度 mm', 2.5, .01, 500);
  const rpm = field('rpm', '机械转速 rpm', 6000, 0, 1e7);
  const fields = {
    resolution: [field('bits','单圈位数 bit',16,1,32,true), field('angle','输入角度 °',42.12,0,360)],
    magnet: [diameter, thickness, field('gap','表面气隙 mm',1,0,100),
      field('depth','感应层深度 mm',.4,0,50), field('br','剩磁 Br · T',1.2,.01,2),
      {name:'direction',label:'充磁方式',options:['直径向','轴向'],value:0}],
    latency: [rpm, field('pairs','电机极对数',7,1,1000,true),field('us','总延时 μs',10,0,1e6)],
    abz: [field('p','A 相每圈周期数',1024,1,1e7,true), rpm,
      field('khz','单相频率上限 kHz',200,.001,1e6),field('rate','四倍频计数上限 · 万次/s',60,.001,1e6)],
    vernier: [field('n','高码道周期数 N',32,2,1024,true),
      field('angle','机械角 °',123.4,0,360),field('a','N 道相位偏差 °',0,-180,180),
      field('b','N−1 道相位偏差 °',0,-180,180)],
    eccentricity: [diameter,thickness,field('z','端面至感应点 mm',1.4,.01,100),
      field('e','磁铁随轴偏心 mm',.3,0,100),field('s','芯片固定偏移 mm',.2,0,100)],
    disk: [field('d','外径 mm',40,1,500),field('hole','轴孔直径 mm',6,.1,499),
      field('inner','码道内径 mm',30,.2,499),field('outer','码道外径 mm',38,.3,500),
      field('p','透光窗数 / 圈',64,2,4096,true),field('duty','透光占比 %',50,1,99)],
  };
  const sample = (limit, count, calc) => Array.from({length:count+1}, (_,i) => {
    const x = limit*i/count;
    return [x,calc(x)];
  });
  const result = (values, data, x, y) => ({values,data,x,y});
  function resolution({bits,angle}) {
    const size = 2**bits;
    const pitch = 360/size;
    const code = x => Math.floor(x/pitch+.5)%size;
    const error = x => (Math.round(x/pitch)-x/pitch)*pitch*3600;
    return result([['码距',fmt(pitch*3600)+'″'],['最近码',code(angle)],['还原角',fmt(code(angle)*pitch)+'°'],
      ['量化误差',fmt(error(angle))+'″'],['半格',fmt(pitch*1800)+'″']],
      sample(3,300,x=>(Math.round(x)-x)*pitch*3600),'输入位置 / 格','误差 / 角秒');
  }
  function magnet({d,t,gap,depth,br,direction}) {
    const F = z => z/Math.hypot(z,d/2);
    const B = g => 1000*br*(F(g+depth+t)-F(g+depth))/(direction===0?4:2);
    return result([['感应点场幅值',fmt(B(gap))+' mT'],['轴向距离',fmt(gap+depth)+' mm'],
      ['再远 0.5 mm',fmt(B(gap+.5))+' mT']],sample(Math.max(d/2,gap*1.5),150,B),'气隙 / mm','磁场 / mT');
  }
  function latency({rpm,pairs,us}) {
    const mechanical = 6*rpm*us*1e-6;
    return result([['电角滞后',fmt(mechanical*pairs)+'°'],['机械角滞后',fmt(mechanical)+'°'],
      ['相当于电周期',fmt(mechanical*pairs/360)]],sample(Math.max(1,rpm*1.5),100,x=>6*x*us*1e-6*pairs),'转速 / rpm','电角度 / °');
  }
  function abz({p,rpm,khz,rate}) {
    const hz = p*rpm/60;
    const cap = Math.min(khz*1000,rate*10000/4)*60/p;
    return result([['信号转速上限',fmt(cap)+' rpm'],['A、B 各相',fmt(hz)+' Hz'],
      ['四倍频计数',fmt(4*hz)+' 次/s'],['Z 相',fmt(rpm/60)+' Hz'],
      ['当前工况',rpm>cap?'超过信号上限':rpm===cap?'已到上限':'在信号范围内']],
      sample(Math.max(cap,rpm)*1.1,100,x=>100*x/cap),'转速 / rpm','限值占用 / %');
  }
  function vernier({n,angle,a,b}) {
    const phaseA = wrap(n*angle/360+a/360);
    const phaseB = wrap((n-1)*angle/360+b/360);
    const coarse = wrap(phaseA-phaseB);
    const period = Math.floor(n*coarse-phaseA+.5);
    const fine = wrap((period+phaseA)/n);
    const margin = .5-Math.abs(((n-1)*a-n*b)/360);
    const output=result([['解算机械角',fmt(fine*360)+'°'],['N 道相位',fmt(phaseA*360)+'°'],
      ['N−1 道相位',fmt(phaseB*360)+'°'],['粗角',fmt(coarse*360)+'°'],
      ['解算误差',fmt(signed(fine-angle/360)*360)+'°'],['选周期裕量',fmt(margin)+' 格'+(margin<=0?' · 有歧义风险':'')]],
      sample(720/n,400,x=>360*wrap((n*x+a)/360)),'机械角 / °','N 道与 N−1 道相位 / °');
    output.second=sample(720/n,400,x=>360*wrap(((n-1)*x+b)/360));
    return output;
  }
  // Integrate the charged cylindrical side wall analytically along z.
  // Common field scale cancels when taking the direction.
  function eccentricity({d,t,z,e,s}) {
    const R=d/2;
    if(e+s>R/2) throw Error('两项偏移之和应小于等于 '+fmt(R/2)+' mm。');
    const wall=Array.from({length:128},(_,i)=>{
      const phi=tau*i/128;
      return [Math.cos(phi),Math.sin(phi)];
    });
    function angleAt(deg) {
      const x=s*Math.cos(deg*rad)-e, y=-s*Math.sin(deg*rad);
      let bx=0, by=0;
      for(const [c,h] of wall) {
        const dx=x-R*c, dy=y-R*h, rho2=dx*dx+dy*dy;
        const weight=c*((z+t)/Math.sqrt(rho2+(z+t)**2)-z/Math.sqrt(rho2+z*z))/rho2;
        bx+=weight*dx;
        by+=weight*dy;
      }
      return Math.atan2(-by,-bx)/rad;
    }
    const zero=angleAt(0);
    const data=sample(360,360,x=>{
      const diff=angleAt(x)-zero;
      return Math.abs(diff)<1e-10?0:diff;
    });
    const values=data.map(row=>row[1]);
    const high=Math.max(...values), low=Math.min(...values);
    return result([['角误差峰峰值',fmt(high-low)+'°'],['最大值',fmt(high)+'°'],['最小值',fmt(low)+'°']],
      data,'转轴角 / °','首点校零误差 / °');
  }
  function disk({d,hole,inner,outer,p,duty}) {
    if(!(hole<inner && inner<outer && outer<d)) throw Error('尺寸应满足轴孔 < 码道内径 < 码道外径 < 外径。');
    const radius=d/2, ri=inner/2, ro=outer/2;
    const xy=(r,a)=>[r*Math.cos(a),r*Math.sin(a)].map(x=>x.toFixed(8)).join(' ');
    const windows=[];
    for(let i=0;i<p;i++) {
      const a=tau*i/p,b=a+tau/p*duty/100;
      windows.push('M'+xy(ri,a)+'L'+xy(ro,a)+'A'+ro+' '+ro+' 0 0 1 '+xy(ro,b)+'L'+xy(ri,b)+'A'+ri+' '+ri+' 0 0 0 '+xy(ri,a)+'Z');
    }
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+d+'mm" height="'+d+'mm" viewBox="0 0 '+d+' '+d+'">'+
      '<g transform="translate('+radius+' '+radius+')"><circle fill="black" r="'+radius+'"/>'+
      '<path id="windows" fill="white" d="'+windows.join('')+'"/>'+
      '<g id="cut" stroke="none"><circle fill="white" r="'+hole/2+'"/><circle fill="none" r="'+radius+'"/></g></g></svg>';
    const pitch=Math.PI*inner*1000/p;
    return {svg,values:[['周期角',fmt(360/p)+'°'],['内缘节距',fmt(pitch)+' μm'],
      ['透光弧长',fmt(pitch*duty/100)+' μm'],['遮光弧长',fmt(pitch*(100-duty)/100)+' μm']]};
  }
  const calculators={resolution,magnet,latency,abz,vernier,eccentricity,disk};
  function element(tag,text) {
    const el=document.createElement(tag);
    if(text!==undefined) el.textContent=text;
    return el;
  }
  function draw(canvas,model,preview=false) {
    const ctx=canvas.getContext('2d');
    const w=canvas.width,h=canvas.height;
    ctx.fillStyle='#eef3ed';
    ctx.fillRect(0,0,w,h);
    ctx.lineWidth=preview?4:3;
    ctx.strokeStyle='#126d71';
    if(model?.y==='限值占用 / %' && preview) {
      ctx.lineWidth=4;
      for(let j=0;j<2;j++) {
        const base=65+j*65;
        ctx.strokeStyle=j?'#b2672e':'#126d71';
        ctx.beginPath();ctx.moveTo(20,base);
        for(let k=0;k<4;k++) {
          const x=32+105*k+26*j;
          ctx.lineTo(x,base);ctx.lineTo(x,base-40);ctx.lineTo(x+52,base-40);ctx.lineTo(x+52,base);
        }
        ctx.lineTo(460,base);ctx.stroke();
      }
      return;
    }
    if(!model) {
      for(let i=0;i<3;i++) {
        ctx.fillStyle=['#285875','#227a78','#bc8343'][i];
        [55,90,70,105].forEach((v,j)=>ctx.fillRect(70+j*92+i*21,133-v*(1-i*.19),16,v*(1-i*.19)));
      }
      return;
    }
    if(model.svg) {
      ctx.translate(w/2,h/2);
      ctx.lineWidth=26;
      ctx.beginPath();ctx.arc(0,0,46,0,tau);ctx.setLineDash([5,5]);ctx.stroke();
      return;
    }
    const left=preview?22:125,right=w-(preview?22:38),top=preview?18:72,bottom=h-(preview?18:90);
    const ys=model.data.concat(model.second||[]).map(row=>row[1]);
    const min=Math.min(0,...ys),max=Math.max(0,...ys);
    const scale=max-min||1;
    const xMax=model.data.at(-1)[0];
    ctx.font='24px sans-serif';
    ctx.fillStyle='#294654';
    const tick=x=>Number(x.toPrecision(4)).toString();
    for(let i=0;i<=4;i++) {
      const y=bottom-(bottom-top)*i/4;
      ctx.fillRect(left,y,right-left,1);
      if(!preview) {
        ctx.textAlign='right';
        ctx.fillText(tick(min+scale*i/4),left-10,y+8,108);
        ctx.textAlign='center';
        ctx.fillText(tick(xMax*i/4),left+(right-left)*i/4,bottom+33,102);
      }
    }
    if(!preview) {
      ctx.textAlign='left';ctx.fillText(model.y,left,36);
      ctx.textAlign='center';ctx.fillText(model.x,(left+right)/2,h-12);
    }
    for(const data of [model.data,model.second].filter(Boolean)) {
      ctx.beginPath();
      if(data===model.second) {ctx.strokeStyle='#b2672e';ctx.setLineDash([9,5]);}
      data.forEach(([x,y],i)=>{
      const px=left+(right-left)*x/xMax,py=bottom-(bottom-top)*(y-min)/scale;
      if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
    });
    ctx.stroke();
    }
  }
  document.querySelectorAll('[data-preview]').forEach(canvas=>{
    const id=canvas.dataset.preview;
    const values=Object.fromEntries((fields[id]||[]).map(f=>[f.name,f.value]));
    draw(canvas,calculators[id]?.(values),true);
  });
  const key=document.querySelector('[data-tool]')?.dataset.tool;
  if(!key)return;
  if(key==='compare') {compare();return;}
  const form=document.querySelector('#inputs'),results=document.querySelector('#results');
  const plot=document.querySelector('#plot'),exportBtn=document.querySelector('#export');
  const inputs=new Map();
  for(const f of fields[key]) {
    const label=element('label',f.label);
    const input=element(f.options?'select':'input');
    input.name=f.name;
    if(f.options) f.options.forEach((title,i)=>input.add(new Option(title,i)));
    else {
      input.type='number';input.required=true;
      input.min=f.min;input.max=f.max;input.step=f.integer?'1':'any';input.defaultValue=f.value;
    }
    label.append(input);
    if(f.name==='angle') {
      const range=element('input');
      range.type='range';range.min=0;range.max=360;range.step=.01;range.defaultValue=f.value;
      range.setAttribute('aria-label','拖动机械角');
      range.oninput=()=>{input.value=range.value;};
      input.oninput=()=>{range.value=input.value;};
      label.append(range);
    }
    inputs.set(f.name,input);
    document.querySelector('#fields').append(label);
  }
  let model;
  function refresh() {
    plot.replaceChildren();results.replaceChildren();exportBtn.disabled=true;
    try {
      const values={};
      for(const f of fields[key]) {
        const input=inputs.get(f.name);
        if(!input.validity.valid)throw Error(f.label+' 请输入 '+f.min+' 至 '+f.max+' 之间的'+(f.integer?'整数':'数值'));
        values[f.name]=Number(input.value);
      }
      model=calculators[key](values);
      for(const [title,value] of model.values) {
        const block=element('div');
        block.append(element('span',title),element('strong',value));results.append(block);
      }
      if(model.svg) {
        plot.innerHTML=model.svg;
        exportBtn.textContent='下载 1:1 SVG 码盘';
      } else {
        const canvas=element('canvas');
        canvas.width=800;canvas.height=430;
        canvas.setAttribute('aria-label',model.x+' 与 '+model.y+' 关系曲线');
        plot.append(canvas);draw(canvas,model);
        if(model.second)plot.append(element('p','实线为 N 道，虚线为 N−1 道。图示从零位开始的两个高码道周期。'));
      }
      exportBtn.disabled=false;
    } catch(error) {
      results.textContent=error.message;
    }
  }
  form.oninput=refresh;
  form.onsubmit=event=>event.preventDefault();
  form.onreset=()=>requestAnimationFrame(refresh);
  exportBtn.onclick=()=>{
    const rows=model.second ? [[model.x,'N 道 / °','N−1 道 / °'],...model.data.map((row,i)=>[...row,model.second[i][1]])] : [[model.x,model.y],...(model.data||[])];
    const body=model.svg||'\ufeff'+rows.map(row=>row.join(',')).join('\r\n');
    const a=element('a');
    a.href=URL.createObjectURL(new Blob([body],{type:model.svg?'image/svg+xml':'text/csv;charset=utf-8'}));
    a.download='sensor-fans-'+key+(model.svg?'.svg':'.csv');a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  refresh();

  function compare() {
    const catalog=JSON.parse(document.querySelector('#catalog').textContent);
    const picks=document.querySelector('#picks'),view=document.querySelector('#comparison');
    const select=[];
    const byKey=new Map(catalog.map(m=>[m.key,m]));
    const requested=new URLSearchParams(location.hash.slice(1)).get('model');
    const defaults=[...new Set([requested,'kth7812','as5047p','mt6835'].filter(k=>byKey.has(k)))].slice(0,3);
    const cache=new Map();
    let generation=0;
    async function specs(item) {
      if(cache.has(item.key))return cache.get(item.key);
      const response=await fetch(item.url);
      if(!response.ok)throw Error(item.title+' 资料读取失败，请重试。');
      const doc=new DOMParser().parseFromString(await response.text(),'text/html');
      const table=[...doc.querySelectorAll('.wiki-content table')].find(t=>t.rows[0]?.cells.length===2);
      const rows=new Map();
      const groups={
        '单圈角度':['角度编码','角度分辨率','绝对角度','核心分辨率'],
        '转速范围':['最高转速','转速能力','目录最高转速'],
        '电源条件':['工作供电','供电电压','目录供电','推荐供电','供电'],
        '信号接口':['输出','绝对值输出','数字接口','输出接口'],
        '增量与换向':['ABZ/UVW','增量 ABZ','ABI 二进制模式','ABI 十进制模式','ABZ增量输出','UVW增量输出','换向 UVW'],
        '温度与封装':['工作温度','温度范围','温度／封装','封装']
      };
      for(const tr of table?.querySelectorAll('tbody tr')||[]) {
        const cells=[...tr.cells].map(cell=>cell.textContent.trim());
        if(cells.length!==2 || !cells[0]) continue;
        const group=Object.keys(groups).find(k=>groups[k].includes(cells[0]));
        const field=group || cells[0];
        const text=group ? cells[0]+' · '+cells[1] : cells[1];
        rows.set(field,[rows.get(field),text].filter(Boolean).join(' / '));
      }
      cache.set(item.key,rows);
      return rows;
    }
    async function render() {
      const id=++generation;
      const keys=select.map(el=>el.value).filter(Boolean);
      if(keys.length<2 || new Set(keys).size!==keys.length) {
        view.textContent='请选择至少两个不同型号，请勿重复。';return;
      }
      const all=keys.map(k=>byKey.get(k));
      view.textContent='正在读取型号页…';
      try {
        const sheets=await Promise.all(all.map(specs));
        if(id!==generation)return;
        const table=element('table');
        const header=table.createTHead().insertRow();
        header.append(element('th','参数'));
        for(const m of all) {
          const th=element('th'),link=element('a',m.title+' ↗');
          link.href=m.url;th.append(link);header.append(th);
        }
        const body=table.createTBody();
        const row=title=>{
          const r=body.insertRow();r.append(element('th',title));return r;
        };
        const desc=row('参数分组');
        sheets.forEach(sheet=>desc.insertCell().textContent=sheet.size?sheet.size+' 组':'暂无双列表格，请查型号页');
        const names=[...new Set(sheets.flatMap(s=>[...s.keys()]))];
        const hits=name=>sheets.filter(sheet=>sheet.has(name)).length;
        for(const name of names.sort((a,b)=>hits(b)-hits(a))) {
          const r=row(name);sheets.forEach(s=>r.insertCell().textContent=s.get(name)||'—');
        }
        const refs=row('原厂资料');
        for(const m of all) {
          const cell=refs.insertCell();
          if(!m.source) {cell.textContent='—';continue;}
          const link=element('a','打开资料 ↗');link.href=m.source;cell.append(link);
        }
        view.replaceChildren(table);
      } catch(error) {if(id===generation)view.textContent=error.message;}
    }
    catalog.sort((a,b)=>a.title.localeCompare(b.title,'zh-CN',{numeric:true}));
    for(let i=0;i<4;i++) {
      const label=element('label','型号 '+(i+1)),input=element('select');
      input.add(new Option('请选择',''));
      for(const m of catalog)input.add(new Option(m.title,m.key));
      input.value=defaults[i]||'';input.onchange=render;
      select.push(input);label.append(input);picks.append(label);
    }
    render();
  }
})();
