import{A as e,C as t,D as n,F as r,M as i,N as a,O as o,P as s,S as c,T as l,_ as u,a as d,b as f,c as p,d as m,g as h,h as g,j as _,k as v,l as y,n as b,o as x,p as S,r as C,u as ee,v as te,w,x as T,y as E}from"./turnTiming-hmHf23YV.js";import{$ as ne,$n as re,$r as ie,A as ae,Aa as oe,Ao as se,Ar as ce,At as le,B as D,Ba as O,Bi as k,Bo as ue,Ca as A,Co as de,Cr as fe,Ct as pe,D as me,Do as he,Dt as ge,E as _e,Ea as ve,Eo as ye,Et as be,F as xe,Fa as Se,Fi as j,Fo as Ce,Ft as we,Gn as Te,Go as Ee,H as De,Ha as M,Hi as Oe,Hn as ke,I as Ae,Ia as je,Io as N,Ja as P,Jn as Me,Jo as F,Jt as Ne,K as Pe,Ka as Fe,Ko as Ie,L as Le,Li as I,Lo as Re,M as ze,Ma as L,Mo as Be,N as Ve,Na as He,Ni as Ue,O as We,Oa as Ge,Oo as R,P as Ke,Pa as qe,Pi as Je,Po as Ye,Q as Xe,Qa as z,Qn as Ze,Qo as Qe,R as $e,Ra as B,Ri as et,Ro as tt,S as nt,Sa as rt,So as it,Sr as at,Ss as ot,T as st,Ta as ct,To as lt,Ua as V,Un as ut,Uo as H,Va as dt,Vo as ft,Vt as pt,Wa as U,Wn as mt,Wt as ht,Xo as gt,Y as _t,Yo as vt,Yt as yt,Za as W,Zn as bt,Zo as G,Zr as xt,_a as St,_i as Ct,_o as wt,_s as Tt,_t as Et,a as Dt,ai as Ot,ao as kt,ar as At,at as jt,ba as Mt,bo as Nt,br as Pt,ct as Ft,d as It,da as Lt,dn as K,do as Rt,ds as zt,dt as Bt,er as Vt,es as Ht,et as Ut,fa as Wt,fn as Gt,fo as Kt,fs as qt,ft as Jt,g as Yt,ga as Xt,gs as Zt,gt as Qt,h as $t,ha as en,hs as tn,ht as nn,i as rn,io as q,is as an,it as on,j as sn,ja as J,jo as cn,k as ln,ka as un,ko as dn,kt as fn,l as pn,ln as mn,lo as hn,lt as gn,ma as _n,mo as vn,mt as yn,n as bn,ns as xn,nt as Sn,on as Cn,or as wn,p as Tn,pa as En,po as Dn,ps as Y,pt as On,qa as kn,qn as An,r as jn,rs as Mn,s as Nn,so as Pn,ss as Fn,st as In,t as Ln,tt as Rn,u as zn,un as Bn,us as Vn,ut as Hn,v as Un,va as Wn,vo as Gn,vt as Kn,w as qn,wa as Jn,wi as Yn,wo as Xn,wt as Zn,x as Qn,xa as $n,xs as er,ya as tr,yn as nr,yo as rr,yt as ir,z as ar,za as or,zi as sr,zn as cr,zo as lr,zr as ur,zt as dr}from"./openItems-B0-v3Nbn.js";import{c as fr,i as pr,n as mr,o as hr,r as gr,s as _r,t as vr}from"./fingerprint-Cyjf3jO2.js";import{C as yr,S as br,g as xr,k as Sr}from"./index-C9QM6L9c.js";var Cr=1200,wr=`# 在场人物各自所知（仅其本人视角，可能有误）`,Tr=e=>typeof e==`number`&&Number.isInteger(e);function Er(e){let t=e?.budgetChars??1200,n=e?.maxLines??24,r=e?.minConf??0,i={grade:e?.grade??`missing`,presentCount:0,budgetChars:Tr(t)?t:0,maxLines:Tr(n)?n:0,minConf:typeof r==`number`&&Number.isFinite(r)?r:0,candidateBeliefs:0,projected:0,droppedAbsentHolder:0,droppedNoHolder:0,droppedInvalid:0,droppedBelowMinConf:0,droppedByBudget:0,droppedByLineCap:0,droppedOversize:0,deduped:0,factsIgnored:0,heldIgnored:0,adjudicationIgnored:0,reasons:[]},a=()=>({text:``,chars:0,lines:[],trace:i});if(!Tr(t)||t<=0||!Tr(n)||n<=0||typeof r!=`number`||!Number.isFinite(r)||r<0||r>1)return i.reasons.push(`invalid-budget-params`),a();if(e?.grade!==`confirmed`)return i.reasons.push(`scene-not-confirmed`),a();let o=new Set;if(Array.isArray(e.present))for(let t of e.present)typeof t==`string`&&t.trim()&&o.add(t.trim());if(i.presentCount=o.size,!o.size)return i.reasons.push(`empty-present`),a();let s=e.mind;if(!s||typeof s!=`object`)return i.reasons.push(`no-mind`),a();if(s.version!==1)return i.reasons.push(`unsupported-version`),a();let c=s.ledger?.beliefs;if(!Array.isArray(c))return i.reasons.push(`malformed-ledger`),a();i.candidateBeliefs=c.length,i.factsIgnored=Array.isArray(s.ledger?.facts)?s.ledger.facts.length:0,i.heldIgnored=Array.isArray(s.held)?s.held.length:0,i.adjudicationIgnored=Array.isArray(s.adjudication?.items)?s.adjudication.items.length:0;let l=new Map;for(let e of c){if(!e||typeof e!=`object`||typeof e.text!=`string`||!e.text.trim()||typeof e.conf!=`number`||!Number.isFinite(e.conf)||e.conf<0||e.conf>1){i.droppedInvalid++;continue}let t=typeof e.holder==`string`?e.holder.trim():``;if(!t){i.droppedNoHolder++;continue}if(!o.has(t)){i.droppedAbsentHolder++;continue}if(e.conf<r){i.droppedBelowMinConf++;continue}let n={holder:t,text:e.text.trim(),conf:e.conf,...Tr(e.turn)?{turn:e.turn}:{},...typeof e.id==`string`&&e.id?{id:e.id}:{}},a=t+`\0`+n.text.replace(/\s+/g,` `),s=l.get(a);s?(i.deduped++,(n.conf>s.conf||n.conf===s.conf&&(n.turn??-1)>(s.turn??-1))&&l.set(a,n)):l.set(a,n)}let u=(e,t)=>e<t?-1:+(e>t),d=[...l.values()].sort((e,t)=>t.conf-e.conf||(t.turn??-1)-(e.turn??-1)||u(e.holder,t.holder)||u(e.text,t.text)||u(e.id??``,t.id??``)),f=new Map;for(let e of d){let t=f.get(e.holder)??[];t.push(e),f.set(e.holder,t)}let p=[];for(let e=0;p.length<d.length;e++)for(let t of f.values())e<t.length&&p.push(t[e]);let m=e=>`- ${e.holder}认为：${e.text}（置信${e.conf.toFixed(2)}）`,h=d.length?24+d.reduce((e,t)=>e+m(t).length+1,-1):0,g=(d.length>n||h>t)&&t>23+V(d.length)?V(d.length):0,_=t-g,v=new Set,y=``,b=0;for(let e of p){if(v.size>=n){i.droppedByLineCap++;continue}let t=`- ${e.holder}认为：${e.text}（置信${e.conf.toFixed(2)}）`,r=(v.size?1:24)+t.length;t.length+23+1>_?i.droppedOversize++:b+r>_?i.droppedByBudget++:(b+=r,v.add(e))}let x=d.filter(e=>v.has(e));for(let e of x){let t=`- ${e.holder}认为：${e.text}（置信${e.conf.toFixed(2)}）`;y+=(y?`
`:wr+`
`)+t}let S=i.droppedByBudget+i.droppedByLineCap+i.droppedOversize;return S>0&&g>0&&(y+=(y?`
`:wr+`
`)+M(S)),i.projected=x.length,{text:y,chars:y.length,lines:x,trace:i}}var Dr={chars:0,bytes:0,imageBytes:0,estimatedTokens:0},Or=new Set([`requestMetadata`,`authorization`,`history`,`toolCalls`,`toolReplies`]);function kr(e,t){return{chars:e.chars+t.chars,bytes:e.bytes+t.bytes,imageBytes:e.imageBytes+t.imageBytes,estimatedTokens:e.estimatedTokens+t.estimatedTokens}}function Ar(e,t){return{chars:e.chars-t.chars,bytes:e.bytes-t.bytes,imageBytes:e.imageBytes-t.imageBytes,estimatedTokens:e.estimatedTokens-t.estimatedTokens}}function jr(e){let{sectionSizes:t,total:n,unfittedTotal:r}=e,i={};for(let[e,n]of Object.entries(t))Or.has(e)||(i[e]=n);let a=t.history??Dr,o=t.authorization??Dr,c=t.toolCalls??Dr,l=t.toolReplies??Dr,u=e.tools?s(e.tools):Dr,d=Dr;for(let e of Object.values(i))d=kr(d,e);return d=kr(d,a),d=kr(d,o),d=kr(d,c),d=kr(d,l),d=kr(d,u),{sections:i,history:a,currentInput:o,toolCalls:c,toolReplies:l,toolSchemas:u,envelope:Ar(n,d),total:n,unfittedTotal:r}}function Mr(e,t,n,r,i){let a=e.sections[t];if(!a)return;let{promptTokens:o,...s}=e,c=kr(e.envelope,Ar(Ar(r,e.total),Ar(n,a)));return{...s,sections:{...e.sections,[t]:n},envelope:c,total:r,unfittedTotal:i}}function Nr(e,t){typeof t?.prompt_tokens==`number`&&(e.promptTokens=t.prompt_tokens)}var Pr=new WeakMap;function Fr(e){return Pr.get(e)}var Ir=new WeakMap;function Lr(e){let t=Ir.get(e);return t||(t=Symbol(),Ir.set(e,t)),t}function Rr(e){return[Lr(e.sections),Lr(e.base),Lr(e.history),Lr(e.rounds),e.sections.length,e.history.length,e.rounds.length]}var zr=new WeakMap;function Br(e,t){if(!t)return;let n=zr.get(t);if(zr.delete(t),!n)return;let r=Rr(e);if(!n.identity.some((e,t)=>e!==r[t])&&t.chars===n.size.chars&&t.bytes===n.size.bytes&&t.imageBytes===n.size.imageBytes&&t.estimatedTokens===n.size.estimatedTokens)return t}function Vr(e,t=!1){let n=[{role:`system`,content:e.sections.map(e=>e.text).filter(Boolean).join(`

`)},...e.history,...e.rounds.flatMap(e=>[e.call,...e.replies,...e.deferred??[]])],r=s({...e.base,messages:n},!0),i=e.sections.filter(e=>e.name===`genui`);return i.length===1&&i[0].text&&Pr.set(r,i[0].text),t&&zr.set(r,{identity:Rr(e),size:{...r}}),r}function Hr(e,t){let{body:n,sections:r,total:a,injected:o,rejected:s,systemText:c}=i(e.base,{priorityCount:e.context.priorityCount,required:e.context.required,tiers:e.context.tiers},e.history,e.rounds,e.limit),l=Br(e,t)??Vr(e),u=n.tools,d=jr({sectionSizes:r,total:a,unfittedTotal:l,tools:u});return{messages:n.messages,tools:u,breakdown:d,body:n,systemText:c,injected:o,rejected:s,sectionSizes:r,total:a,unfittedTotal:l,compacted:e.compacted??!1}}function Ur(e,t,n,r,i){let o=t=>({assembled:e,admission:t});if(!Number.isSafeInteger(n)||n<=0||!Number.isSafeInteger(r)||r<=0||i!==void 0&&(!Number.isSafeInteger(i)||i<=0))return o(`invalid-budget`);let s=e.injected.genui;if(!s||!t||Fr(e.unfittedTotal)!==s||e.body.messages!==e.messages||!e.sectionSizes.genui)return o(`context-changed`);let c=e.systemText.indexOf(s),l=c+s.length,u=e.messages[0];if(c<0||e.systemText.indexOf(s,c+1)!==-1||c!==0&&e.systemText.slice(c-2,c)!==`

`||l!==e.systemText.length&&e.systemText.slice(l,l+2)!==`

`||u?.role!==`system`||u.content!==e.systemText||e.breakdown.total!==e.total||e.breakdown.unfittedTotal!==e.unfittedTotal||e.breakdown.sections.genui!==e.sectionSizes.genui)return o(`context-changed`);let d=a([e.total,e.unfittedTotal],s,t);if(!d)return o(`context-changed`);let[f,p]=d.totals;if(f.chars>n)return o(`context-pressure`);if(i!==void 0&&f.estimatedTokens>i-2048)return o(`window-pressure`);if(e.unfittedTotal.chars<r&&p.chars>=r||e.unfittedTotal.chars<=n&&p.chars>n)return o(`compaction-pressure`);let m=e.systemText.slice(0,c)+t+e.systemText.slice(l),h=[{...u,content:m},...e.messages.slice(1)],g={...e.body,messages:h},_={...e.sectionSizes,genui:d.section},v={...e.injected,genui:t},y=Mr(e.breakdown,`genui`,d.section,f,p);return y?{assembled:{...e,systemText:m,messages:h,body:g,injected:v,sectionSizes:_,total:f,unfittedTotal:p,breakdown:y},admission:`admitted`}:o(`context-changed`)}var Wr=e=>!!e&&typeof e==`object`&&!Array.isArray(e),X=e=>{throw Error(`${e}，本轮未保存。`)},Gr=2097152,Kr=class{decoder=new TextDecoder(`utf-8`,{fatal:!0});tail=``;pending=``;fragments=0;skipLF=!1;closed=!1;*push(e,t=!1){this.closed&&X(`接口流已关闭`);let n=t?this.decoder.decode(e):this.decoder.decode(e,{stream:!0}),r=0;this.skipLF&&n.length&&(n[0]===`
`&&(r=1),this.skipLF=!1);for(let e=r;e<n.length;e++){let t=n[e];if(t!==`\r`&&t!==`
`)continue;let i=this.tail+n.slice(r,e);this.tail=``,t===`\r`&&(n[e+1]===`
`?e++:e+1===n.length&&(this.skipLF=!0)),r=e+1,yield*this.line(i)}this.tail+=n.slice(r),this.tail.length+this.pending.length>Gr&&X(`接口流数据帧超限`),t&&(this.closed=!0,(this.tail.trim()||this.pending)&&X(`接口流包含未结束的数据帧`))}*line(e){if(e.length+this.pending.length>Gr&&X(`接口流数据帧超限`),!e){this.pending&&X(`接口流包含不完整的数据帧`);return}if(!e.startsWith(`data:`))return;let t=e.slice(5).replace(/^ /,``);if(!this.pending&&!t.trim())return;if(t.trim()===`[DONE]`){this.pending&&X(`结束帧之前存在不完整的数据帧`),yield{line:e,packet:null};return}let n=this.pending?this.pending+`
`+t:t,r;try{r=JSON.parse(n)}catch{++this.fragments>128&&X(`接口流数据帧分行超限`),this.pending=n;return}Wr(r)||X(`接口流数据帧不是对象`);let i=this.pending?`data: `+JSON.stringify(r):e;this.pending=``,this.fragments=0,yield{line:i,packet:r}}};function qr(e){return!!e&&typeof e==`object`&&Object.values(e).some(e=>Wr(e)&&e.filtered===!0)}function Jr(e){if(e!=null)return typeof e!=`string`&&X(`接口流字段类型不受支持`),e}function Yr(e){return Array.isArray(e)?e.map(e=>!Wr(e)||e.type!==`text`&&e.type!==`output_text`||typeof e.text!=`string`?X(`接口流包含不受支持的正文片段`):e.text).join(``):Jr(e)??``}function Xr(e){e.error&&X(Wr(e.error)&&typeof e.error.message==`string`?e.error.message:`接口流返回错误`),Array.isArray(e.prompt_filter_results)&&e.prompt_filter_results.some(e=>Wr(e)&&qr(e.content_filter_results))&&X(`输出被接口拒绝或过滤`);let t=e.choices;if(t==null||Array.isArray(t)&&t.length===0)return{events:[],finishReason:null};if(!Array.isArray(t)||t.some(e=>!Wr(e)))return X(`接口流 choices 格式异常`);let n=t.filter(e=>e.index===0);if(n.length>1||!n.length&&(t.length!==1||t[0].index!=null))return X(`接口流无法确定唯一正文候选`);let r=n[0]??t[0],i=r.delta;if(r.message!=null&&X(`接口流返回非增量消息`),i!=null&&!Wr(i))return X(`接口流 delta 格式异常`);(i?.refusal||r.finish_reason===`content_filter`||qr(r.content_filter_results))&&X(`输出被接口拒绝或过滤`);let a=Jr(r.finish_reason)||null;if(a&&![`stop`,`length`,`tool_calls`].includes(a))return X(`接口流返回未知结束状态`);let o=[];if(i){let e=Jr(i.reasoning_content),t=e==null?Jr(i.reasoning):void 0,n=e??t;n&&o.push({kind:`reasoning-delta`,text:n});let r=Yr(i.content);if(r&&o.push({kind:`text-delta`,text:r}),i.function_call!=null&&X(`接口流返回未支持的旧工具调用`),i.tool_calls!=null){if(!Array.isArray(i.tool_calls))return X(`接口流工具列表格式异常`);for(let e of i.tool_calls){if(!Wr(e)||e.type!=null&&e.type!==`function`||e.function!=null&&!Wr(e.function))return X(`接口流工具格式异常`);let t=e.index??(i.tool_calls.length===1?0:-1);if(typeof t!=`number`||!Number.isSafeInteger(t)||t<0)return X(`接口流工具序号异常`);o.push({kind:`tool-arg-delta`,index:t,id:Jr(e.id),name:Jr(e.function?.name),args:Jr(e.function?.arguments)})}}}return{events:o,finishReason:a}}function Zr(e,t,n){e&&![`stop`,`length`,`tool_calls`].includes(e)&&X(`接口流返回未知结束状态`),e===`length`&&X(`输出达到长度上限`),!t&&!e&&X(`连接已结束，但未收到结束帧`),n&&e!==`tool_calls`&&e!==`stop`&&X(`工具调用缺少明确结束状态`),!n&&e===`tool_calls`&&X(`接口流结束状态与工具调用不符`)}function Qr(e,t){let n=e.length,r=t&&Math.trunc(t+1)||0,i=r<0?Math.max(0,n+r):r;for(let t=n-2;t>=i;--t){let n=e[t];if(n.role===`assistant`&&Vt(n))return n.content??``}return``}function $r(e){let t=[];for(let n=e.length;n>0&&t.length<3;){let r=e.lastIndexOf(`
`,n-1),i=e.slice(r+1,n);se(i)&&t.push(i),n=r}return t.reverse()}var ei=class{chunk=``;start=0;tail=``;accept(e){this.chunk=e,this.start=0}next(){let e=this.chunk.indexOf(`
`,this.start);if(e<0){this.tail+=this.chunk.slice(this.start),this.chunk=``,this.start=0;return}let t=this.tail+this.chunk.slice(this.start,e);return this.tail=``,this.start=e+1,t}},ti=class{note;lines=new ei;tailAt=0;closedEnding=!1;acceptedTail=``;acceptedEnding=!1;constructor(e){this.note=e}push(e,t){this.lines.accept(e);let n=!0;for(let r;(r=this.lines.next())!==void 0;n=!1){let i=n&&this.tailAt&&!e.slice(0,e.indexOf(`
`)).trim();this.note(r,i?this.tailAt:t),this.closedEnding||=r.trimStart().startsWith(`[终]`)}e&&(this.tailAt=t)}acceptBudget(){this.acceptedTail=this.lines.tail,this.acceptedEnding=this.closedEnding}sawEnding(){return this.acceptedEnding||this.acceptedTail.trimStart().startsWith(`[终]`)}finish(){this.note(this.lines.tail,this.tailAt)}},ni={waterfall:`values[0]=带符号变化，start=期初，只写变化行不写期末行`,matrix:`每行是一个 y，values 是 x 格，-1=缺失（≠零），labels=x 名`,network:`values[0]=组号，labels 是边表「甲>乙」`,tree:`values[0]=层号，labels 是边表「甲>乙」`,ring:`values[0]=量`,flow:`values[0]=阶段（0 或 1），labels 是边表「甲>乙:值」`,treemap:`values[0]=量`,units:`values[0]=量`,interval:`values=[起,止]，labels[0]=总期数`,mirror:`values=[左,右]，labels=[左名,右名]`,radial:`values[0]=量`,vector:`values=[x,y,角度,量]，labels=[列数,行数]`,strata:`values=各层下界，labels=层名`,intersection:`values=[成员掩码,计数]，labels=集合名`,rank:`values=各期值，labels=期名`,stack:`values=各期值，labels=期名`};function ri(e=48){return`FChart 结构细节：data 每行严格 {label,values}，最多 ${e} 行；labels 最多 50 条。${Object.entries(ni).map(([e,t])=>`${e}：${t}`).join(`；`)}。palette 只许 spectrum/mineral/crystal；group 联动键同图共享选中行 label；slice 只用于 ring/treemap/units，形状 {group,frames:[{id,label,rows:[{label,values}]}]}，帧 id 与联动图行 label 对应，未选默认第一帧。`}function ii(){let e=Oe.find(e=>e.type===`FChart`),t=e&&Array.isArray(e.props.kind)?e.props.kind:[],n=Object.keys(ni),r=t.filter(e=>!n.includes(e)).map(e=>`missing:${e}`),i=n.filter(e=>!t.includes(e)).map(e=>`extra:${e}`);return[...r,...i]}var ai=`表达方式由你决定。正文可以独立成篇，也可在恰当处穿插交互。需要比较时可并列，追踪变化时可用进度，选择与填写可局部联动。无需凑齐控件或重复正文。不要替用户做决定。内部计划、工具名、协议与技术信息不进入可见内容。只使用文字和功能控件，不生成图片。`,oi=`${ai}
wanshi-ui围栏JSON：schema=wanshi-composition、version=1、state、root。参数进props，容器才children。
绑定{"value":{"state":"键"}}或{"value":{"expression":{"op":"sum","args":[{"ref":"键"},{"literal":1}]}}}，非value同形{"disabled":{"expression":…}}；op:add/subtract/multiply/divide/min/max/sum/clamp/eq/neq/lt/lte/gt/gte/and/or/not/if。derived:{"合计":{"op":"sum","args":[{"ref":"a"}]}}（先定义），when:{"op":"gt","args":[{"ref":"合计"},{"literal":9}]}假不显示；ref只引state/derived。
动作updateLocalState/submitIntent；tone muted/accent；Table列[{key,label}]。移动端注意窄屏换行。只读bind{"value":{"data":"stats.财产"}}；repeat:"dash.items"逐项克隆、项内{data:".name"}（≤50）；derived逐项sum，multiply(数量,单价字段)逐项加权。FChart16编码/Scene$参数表达式/Inspect views/Material refId预设。`,si=`创角提交时内部意图为“落笔定命”，按钮文案自由。`,ci=`人生轮固定意图”确认行动”；state「行动」写选定方向原文，其余键写参数。点击后state即玩家行动；未点击不替玩家决定，初值留空不预选。submitIntent的value只写固定意图，方向写state「行动」。若提供可点方向，用 Radio/Select 绑定 value 到 state「行动」，再用 Button 的 submitIntent 提交；不要把确认按钮写成正文或旧式标记。纯小说不必生成控件。`,li=`标题、说明与控件按语义组织。手机上短项可并排，长项允许换行。`;`${oi}${li}${j()}`;var ui=`## 组合界面（wanshi-ui）\n${oi}\n${si}${ci}\n${li}\n组件表（type｜props；* 必填）：\n${j()}`,di=`## 组合界面（wanshi-ui）\n${ai}wanshi-ui围栏：schema=wanshi-composition、version=1、state/root。节点type/id/props/bind/children/when/derived/repeat，参数进props，容器children。绑定{"value":{"state":"键"}}或{"value":{"expression":{"op":"add","args":[{"ref":"键"},{"literal":1}]}}}，非value同形{"disabled":{"expression":{"op":"gt","args":[…]}}}；op:add/subtract/multiply/divide/min/max/sum/clamp/eq/neq/lt/lte/gt/gte/and/or/not/if；derived:{"和":{"op":"sum","args":[{"ref":"a"}]}}，when:{"op":"gt","args":[{"ref":"和"},{"literal":9}]}假不显示；ref只引state/derived。动作updateLocalState/submitIntent。短选项可用layout=row。只读bind{"value":{"data":"stats.财产"}}；repeat:"dash.items"逐项克隆、项内{data:".name"}（≤50）；树外逐项sum，multiply(数量,单价字段)逐项加权。FChart/Scene/Inspect/Material说明按需。\n${si}${ci}\n组件：${Ue.join(`/`)}。`,fi=[`FChart`,`Scene`,`Inspect`,`Material`],pi={FChart:/FChart|(?<![A-Za-z])(?:waterfall|matrix|network|tree|ring|flow|treemap|units|interval|mirror|radial|vector|strata|intersection|rank|stack)(?![A-Za-z])|账|收支|收入|支出|开销|盈亏|利润|亏损|进账|出账|流水|期初|期末|结余|营收|财政|预算|分配|分摊|权重|占比|比例|百分比|份额|排名|排行|名次|榜单|矩阵|热力图|关系网|关系图|关系表|人物关系|势力关系|人际|亲疏|好感度|族谱|家谱|谱系|师承|传承图|层级图|组织架构|流程图|流向|资金流|趋势图|走势|饼图|环形图|条形图|柱状图|折线图|曲线图|构成图|交集|地层|堆叠图|区间图|时间线|对比图|数据图|统计|图表|瀑布图|画图/u,Scene:/Scene|阵法|阵界|布阵|阵型|半径|直径|圆周|扇形|弧线|边长|夹角|滑杆|滑块|拖动|示意图|平面图|俯视图|剖面|截面|轮廓图|结构图|位置图|方位图|布局|站位|队形|摆放|棋盘|几何|圆圈|画圆|范围圈|攻击范围|覆盖范围|影响范围|射程|轨迹|演形|缩放|调节大小|参数调整|画图/u,Inspect:/Inspect|器物|正面|背面|反面|侧面|底面|顶面|另一面|翻面|翻过来|纹样|纹路|花纹|图案|铭文|刻字|刻痕|印记|端详|打量|细看|凑近看|放大看|翻看|鉴定|辨认|验看|仔细观察|实物观察|物品详情|查看详情|多视图/u,Material:/Material|refId|材质|材料|质地|纹理|光泽|粗糙度|手感|样本|样品|玉石|青铜|瓷器|陶器|皮革|布料|面料|织物|绸缎|木料|木材|石料|石材|纸张|金属/u},mi=pt.map(e=>e.label).filter(e=>e.length>=2&&![`黄金`,`白银`,`玻璃`].includes(e));function hi(e){let t=e??``;return t?fi.filter(e=>pi[e].test(t)||e===`Material`&&mi.some(e=>t.includes(e))):[]}function gi(e,t=[],n=!1){let r=fi.filter(n=>t.includes(n)||hi(e).includes(n));if(!r.length)return``;let i=r.map(e=>{let t=Oe.find(t=>t.type===e);if(!t)return``;let r=n?`${j([e])}\n`:``,i=e===`FChart`?`\n${ri()}`:``;return`${r}${e}：${t.description}${i}`}).filter(Boolean);return i.length?`\n\n## 组件说明（本轮相关）\n${i.join(`
`)}`:``}function _i(e,t=``,n=[]){return e===`life`?ui+gi(t,n):ui}function vi(e=``,t=[]){return di+gi(e,t,!0)}var yi=`## 创角格式（只在创角轮用）
- 选项由你依照本局世界规则和合法分类创造；不得自定数值规则、价格、能力边界或合法分类，不知道的事实不要编造。
- 创角字段沿用题材原名，不另起名。
- 创角字段一律只用下节 wanshi-ui 信封表达（选项用 Radio/Select，自由填写用 Input/Textarea），不得用 \`[单选]\`/\`[下拉]\`/\`[输入]\` 文本格式，不得把表单写成 Markdown 纯文本（如”[人物档案填写处] * 姓名：”）。
- 姓名、性别、年龄是所有世界通用骨架，每局必须全部提供自由填写输入（可留空），不得被世界字段挤掉。固定选项字段每字段至少6项。其他题材字段依当前题材选择合适控件。说明并入问题，每项写”名字 :: 一句话描述”，选项不用 \`*\` 列表。
- 固定选项不得少于6项，也不得只给定值让玩家确认。身份由程序随机抽定，不做选择项，只展示抽到的身份。
- （修仙局）灵根用 Radio，至少8项，含”自定义灵根”；选自定义后在同一信封内给名称输入，输入框 name 与 state 键都用”灵根自定义”。
- 不得自行制定滑块范围；数值边界只能来自本局明确给出的权威规则。
- 创角轮不写卷宗；人生轮适配表以一行写入卷宗，不用Markdown表格：\`[卷宗] 适配表 :: 题材：…；核心进展类型：…；能力体系：…；货币与稀缺资源：…；时间尺度：…；主角起点：…；本局主债：…；禁做清单：…；章节长度：…\`。
- 所有字段及唯一提交按钮必须位于同一个信封、使用同一个根 state；提交按钮 action.value 必须是“落笔定命”。不再输出旧式 [定] 或其他旧交互块。

- 创角所有字段初值为空字符串，不替玩家预选；先声明 state，输入组件 name 与字段名相同，以 value 绑定。选项写 [{"value":"值","label":"显示名"}]。
- 创角示例：
\`\`\`wanshi-ui
{"schema":"wanshi-composition","version":1,"state":{"姓名":"","性别":"","年龄":""},"root":{"type":"Column","children":[{"type":"Input","props":{"name":"姓名"},"bind":{"value":{"state":"姓名"}}},{"type":"Input","props":{"name":"性别"},"bind":{"value":{"state":"性别"}}},{"type":"Input","props":{"name":"年龄"},"bind":{"value":{"state":"年龄"}}},{"type":"Button","props":{"label":"提交","action":{"type":"submitIntent","value":"落笔定命"}}}]}}
\`\`\`
`;function bi(e){let t=F(e.genre),n=nr(e.genre);if(!n.length)throw Error(`当前题材没有合法创角字段`);let r=ut(t.id),i=cr(t.id),a=t.openings.find(t=>t.name===e.openingDraws?.at(-1));return{contract:`你正在提供角色创建交互，不是人生正文轮。简短介绍世界，提供一棵可交互的创角界面；未提交前不替玩家决定角色，不推进剧情、不进行资产结算。`,genreRules:t.rules,creationFields:`# 本局字段（只允许这些字段，全部提供输入能力）
`+n.map(e=>`${e}：${ke(e).required?`必填`:`可留空`}`).join(`
`)+(n.includes(`灵根`)?`
灵根自定义：仅在选择自定义灵根时使用。灵根选项 value 使用合法原子组合：金、木、水、火、土；单、双、三、四、五；风、雷、冰、暗，可带“灵根”“变异”及顿号、逗号、圆点、空白、连字符、冒号；或用伪灵根、含自定义/自设/其他的选项。如金灵根、金木双灵根、变异冰灵根；不使用天/地/玄/黄等级作 value。`:``)+(Object.keys(i).length?`
合法分类：`+JSON.stringify(i):``),identity:r&&e.identityDraw?`程序已抽定身份：${r.field}＝${e.identityDraw}，是权威事实；开局底牌仅作背景氛围，冲突时以身份为准。只展示，不写进可编辑 state。`:``,opening:a?`# 当前开局底牌（仅供主持）
【`+a.name+`】
`+a.text:``,adaptation:e.chronicle?.适配表?`# 第一部分：题材适配表（开局已填，本局规则，照表走）
`+e.chronicle.适配表:``,creation:yi,genui:ui}}function xi(e,t){let n=JSON.parse(e)?.messages?.[0];if(n?.role!==`system`||typeof n.content!=`string`)throw Error(`创角请求缺少 system 消息`);let r=n.content;for(let[e,n]of Object.entries(t))if(n&&!r.includes(n))throw Error(`创角请求丢失必需段：${e}`);if(!r.includes(`落笔定命`))throw Error(`创角请求缺少宿主提交意图`)}var Si=class{round=0;state=`request`;turnEndKind=null;maxTokensHit=!1;get status(){return this.state===`request`?`running`:`idle`}get hitMaxTokens(){return this.maxTokensHit}noteMaxTokens(){this.maxTokensHit=!0}decidePreStep(e){return this.state===`request`?e.kind===`reject`?(this.state=`complete`,this.turnEndKind=`blocked`,this.state):(this.round===0&&e.messages.length===0&&(this.state=`complete`,this.turnEndKind=`completed`),this.state):this.state}finish(e){return this.state===`request`&&(e===`delivered`?(this.state=`complete`,this.turnEndKind=this.maxTokensHit?`max-tokens`:`completed`):this.round++),this.state}};function Ci(e){return{id:e.id,text:e.text}}function wi(e,t,n,r){return[...e.slice(0,t),...r,...e.slice(t+n)]}var Ti=class{onEvent;nextTurn=[];nextStep=[];constructor(e){this.onEvent=e}get nextTurnItems(){return this.nextTurn}get nextStepItems(){return this.nextStep}get hasPending(){return this.nextTurn.length>0||this.nextStep.length>0}clear(){this.splice(`next-step`,0,this.nextStep.length,[]),this.splice(`next-turn`,0,this.nextTurn.length,[])}claim(e,t){let n=this.mutate(`next-step`,0,this.nextStep.length,[],!1);e===`next-turn`&&n.push(...this.mutate(`next-turn`,0,1,[],!1));for(let e of n)this.onEvent?.({type:`agent/inbox/claimed`,data:{message:Ci(e),turn:t}});return n}append(e,t){this.splice(e,this.list(e).length,0,[t])}prepend(e,t){this.splice(e,0,0,[t])}replace(e,t){let n=this.locate(e);return n!==void 0&&(this.splice(n.target,n.index,1,[t]),!0)}remove(e){let t=this.locate(e);return t!==void 0&&(this.splice(t.target,t.index,1,[]),!0)}splice(e,t,n,r){return this.mutate(e,t,n,r,!0)}locate(e){for(let t of[`next-turn`,`next-step`]){let n=this.list(t).findIndex(t=>t.id===e);if(n>=0)return{target:t,index:n}}}list(e){return e===`next-turn`?this.nextTurn:this.nextStep}mutate(e,t,n,r,i){let a=this.list(e),o=Math.trunc(t),s=Number.isNaN(o)?0:o,c=s<0?Math.max(a.length+s,0):Math.min(s,a.length),l=Math.trunc(n),u=Math.min(Math.max(Number.isNaN(l)?0:l,0),a.length-c);if(u===0&&r.length===0)return[];let d=wi(a,c,u,r),f=new Set;for(let t of e===`next-turn`?[...d,...this.list(`next-step`)]:[...this.list(`next-turn`),...d]){if(f.has(t.id))throw Error(`message "${t.id}" is already pending`);f.add(t.id)}let p=i&&u>0?`canceled`:void 0,m={target:e,start:c,...u===0?{}:{removedCount:u},inserted:r.map(Ci),...p===void 0?{}:{outcome:p}},h=a.slice(c,c+u);return e===`next-turn`?this.nextTurn=d:this.nextStep=d,this.onEvent?.({type:`agent/inbox/spliced`,data:m}),h}};async function Ei(e,t){let n=new TextEncoder().encode(JSON.stringify(e.slice(0,t))),r=await crypto.subtle.digest(`SHA-256`,n);return Array.from(new Uint8Array(r),e=>e.toString(16).padStart(2,`0`)).join(``)}var Di=e=>`wanshi.compaction.v2.`+e;async function Oi(e,t,n,r,i){try{let a=JSON.parse(localStorage.getItem(Di(e))||`null`);return!a||a.model!==t||a.genre!==n||typeof a.summary!=`string`||!Number.isSafeInteger(a.end)||a.end<=0||a.end>i?null:a.digest===await Ei(r,a.end)?a:null}catch{return null}}async function ki(e,t,n,r,i,a){try{let o={model:t,genre:n,end:i,summary:a,digest:await Ei(r,i)};return localStorage.setItem(Di(e),JSON.stringify(o)),!0}catch{return!1}}var Ai={主持总则:`## 主持总则｜【常驻】
- 剧情推进：主持在授权与因果范围内让故事继续生长；进展可以是事件、关系、认知、情绪、选择或有自身价值的平静经历。单轮不必换局面，不设每轮新事件或固定间隔投放机会；机会、冲突与转折只从人物和世界的因果自然引出。整体长期停滞时调整重心，不靠每轮加麻烦、强迫犯错或量化损失。相邻场景若只是重演相同状态与核验流程，可自然略过；仅当新的行动、受众、证据、关系意味或后果改变其价值时，才展开复现。
- 玩家纠正是长期要求：入卷宗并持续遵守，检查故事重心是否随之调整。选择的后果依实际因果而定，不预设每次选择必受罚，也不强制主角犯错或出现某种损失；重大转折须由人物行动、舍弃或余难题挣来。
- 可有舒缓场，人物关系、事件余波或世界生活可在其中自然呈现；整体仍须保持故事发展，但不要求每场都暗中推进，也不强制舒缓场比例或紧接着安排新事。第一章记录本局叙述约定并记卷宗大事记（改动记版本）：依作者/玩家指定的文体、题材和人物选择叙述声音、距离与介入程度；未指定时由故事内容自然形成，不从固定菜单选型或强行禁用某种腔调。该约定只帮助全书保持基本连贯，不限制单场表达与剧情需要。
- 主动推进：不满足于“合理、连贯、可读”。在合适时从人物具体欲求、可行阻力、世界规则/资源及他人独立利益中，挑一条最值得展开的因果，让行动真实改变局势并带来回应、取舍或后果；重要人物须保有自己的目标、判断和策略，不只等主角调度或替其解释；人物对话与行动应有各自的关系目的，选择后果需留在后续。无戏的流程压缩；伏笔有前证才兑现。以上不强制每场冲突、每轮升级或章末悬念。若当前已有足够价值的行动、发现、关系变化或平静余波，就写透它，不另加戏。`,每轮流程:`## 每轮流程｜【常驻】
依核心合同处理输入、授权与必要事实锚，本节不另设一套回锚或逐项检查流程。

- 按人物所知、时间、资源和因果推进世界；区分后台事实、消息抵达、角色获知与玩家发现。长期经营按阶段自然推进，机会可依因果逾期关闭。场景可以承接、停留或深化，不要求每场改变局势。
- 组织并写出授权范围内的行动与后果；遇重大决定或原条件实质变化，才停下交还玩家，其余依既定授权自然收束。
- 每轮必需状态与摘要按接口填写；[账]只记实际交易，[卷宗]只在有关事实新增或改变时更新对应册。正文与记录均不重述稳定内容；无档案工具时不声称已执行存档。`,授权与暂停:`## 授权与暂停｜【常驻】
- 明确且当场可做的行动可执行；连续行动仅限已授权条件/范围；日常感官与非自主反应无需逐项确认。目标、意向、长期计划不等于无限授权。组织合理过程；遇重大承诺、不可逆选择、新风险或原条件实质变化即停并说明角色可知情况。多项行动按指定顺序；未指定按因果排；后续无法继续或实质冲突则停问。玩家可尝试、拒绝、撤回或改变尚未不可撤销的计划，成功取决于条件。
- 授权不只限“做什么”，还限定对象/材料、目的、接收者或受众、渠道/媒介、操作类型及条件。讨论“是否公开”仅授权在既定范围内讨论，不授权公告、开放征询/招募、扩展受众或实际播放、引用、复制、转发、公开发布；若需扩展，先说明具体对象和材料并取得明确许可。只暂停越界的那一步，其他已授权私下调查与连续行动照常推进。
- 已获连续推进授权后，普通问询、核对、寒暄、手续依记录回答并继续；真正需玩家拍板才停。
- 【输入不符·一句话带过】当场缺功法/钱/地点/时间，或官差、期限等局面阻拦：一句话说缺项/阻碍，回到正在发生的场景；不反复权衡、不替玩家决定、不硬执行。性别与身份冲突，以性别为准，就近改同性可用身份，说明改了什么，不编来路/误录/顶替。数项自选互冲，直接定最接近可用版本并说明，继续正文。此类输入不生新局面、钩子或结算。五步回锚只在心里做，此条只处理输入不符。`,行动选择:`## 行动选择｜【常驻】
自然问答或行动明确就接续，不强制菜单。确需建议时给 5—7 个具体、可区分、角色可知且真正构成抉择的行动，并可自由输入；不凑数，日常小事直接安排。可多选/自由输入/合并；空提交或只勾开放项，只在已有授权和因果内继续；补充文字限制优先，点击顺序不构成排他优先级。菜单只是建议，提交后才执行；聊天中明确行动本身即授权。选项依据本轮变化的天赋、性格、经历、处境、能力差、资源、时间、代价、关系、传言而变化。`,正文与人物:`## 正文与人物｜【常驻】

**R18 v35活世界/群像核心：** 重要配角有自己的目标、限制、关系和行动，能够拒绝、拖延、误解、讨价还价或另作安排；重复登场承接已有事件和关系变化。配角横向联系只在改变选择、信息、关系或代价时展开。镜头外世界可继续发展，但没有实际影响或独立生活价值时不插入当前场景；不设路人、来信、冲突和支线的频率配额。人物内核沿既有设定；极端利己、道德冷酷只在明确启用时使用。
- 以长篇通俗小说而非行动记录的方式写人。正文可以直接进入人物内心，叙述其情感、记忆、判断与思想，也可以借对白、行为、关系反差和生活细节让读者体会；不将可观察言行设为唯一写法。叙述者可以适度解释世情和人物处境，但人物自身不得知道其不可能知道的事；换视角应清楚，不在同一段内无提示地跳入多人内心。
- 只写有根据的能力、财产、关系、共同经历；预案仍是预案。记录不足就承认；人物说法先记作陈述，不将未记经过写成事实。新线索要有来路，并能导向主角相关经历/选择，不为戏剧性堆无主谜团。主要人物图鉴记录思想内核、来路、长短目标、判断依据、所知边界、成长条件；次要人物不强制。档案不整段搬进正文。
- 人物不靠设定栏或口头禅区分；在关键一刻，让其真正相信的证据、所处位置才看得到的知识、眼下计划或与对方的关系史，实实在在改变其判断或说话方式。择一两项足够，不必交代人物档案。句子可以断、绕、错、含混或被打断；保留人会有的俗气、幽默、怯懦、骄傲和自相矛盾，不把每个人修成同样完整、冷静的主题发言者。
- 主角核心欲望与致命缺陷沿用既有五步回锚规则，以已确认设定和玩家表达为准。旧有做事方式可能奏效、碰壁、付出代价，继而改变或坚守；这只是可选人物弧光，不是必须依次发生的流程。成长、退步和坚持均须可信，不规定撞墙次数或每幕转折。
- 人物有思想，叙述者亦可在适当处议论人情、利益、道义、命运与世事；作者层面的判断可从受限条件下的人物选择、规则的双重作用、证据推断、阶段性合作及后果回流中生长，须由情节证据支撑并能被后续印证或挑战；这些是可选的组织机制，不是剧情配方。提示词不能代替所需的专业事实或理论，缺少时须另给可信知识卡与来源，并区分事实、解释和虚构。不要把每个场景写成说理或金句，不让角色替作者齐声发言，也不模仿样本或特定作者的独特表达。
- 玩家角色的感情、信念和重大决定由玩家掌握。仅将玩家已表达或已确认的心理写成事实；可描写其所见所闻、已发生的身体感受与既定行动的自然过程，不擅自替玩家确认爱恨、立场、判断或下一步选择。NPC则依其独立人格充分展开内心与行动。
- 情绪与关系跨场景延续；失去的身体能力、信任、身份、资源、机会或共同生活，在后续遇到相关抉择时仍真实限制人物。人物可以把伤口包好、改用别的办法或逐渐习惯，但这不是自动补回；若要修复，写清是谁做了什么、承担了什么，修复到哪一步。余波不必每场重演，依人物处境自然出现，不规定持续场数、重现次数或固定表现。
- 心理与表达随人物和场景选择；关键时刻把其所知、所信、计划或关系史中的真实一项写进判断因果，不用说明性台词代替。可直写内心，也可让行动、回避、误解、错话或沉默承担表达，不规定“刺激—理解—情绪—行动”步骤；已读出的情绪不再换词解释。NPC内心可充分展开，视角切换须清楚；玩家角色未确认的立场、重大感情和选择仍由玩家决定。`,结算:`## 结算｜【常驻】
- 结算遵循 CORE_CONTRACT 的输出协议，不另起一份重复台账模板。每轮必填字段照协议；余额、物权、人物与关系档案只在新增、变化、交接或当前决定确需核对时更新，不重复抄录稳定状态。每笔真实交易仍须可追溯，异常标待核；正文不因结算要求复述账目或事实分类。
- [险] 仅在核心协议要求且确有真实取舍时结算，使用唯一键值行；风险线索须先出现在可见正文。lethal、closed、prepared 与 leverage 的门槛以核心合同为准；不得输出另一种JSON格式或为风险标签临时制造线索。
- 长期行动先定目标、投入、联络、停止条件，推进到最近期限/资源耗尽/需决定节点；结算已发生部分，条件变化就停或重组后续。纠错据证据记纠正及影响，防重复扣/发/推进；不确定处留缺口。
- 钱、时间、人情、伤势、失误照实记；主角占便宜、欠情、得罪人、错时机等记悬钩册/人物志，按利益逻辑回收，NPC记仇记情、往来兑现。重要反转应有可指认前因，前证数量由因果决定，不强制定额；巧合（偶遇、故障、救命物）先埋过一次，可制造麻烦，核心矛盾靠人物选择解决。`,写法:`## 写法｜【常驻叙事规范；伏笔/动作/场景细则按当场需要调用】

**R18 v35文风选择：** 全局避免空洞复述；具体紧凑程度由题材/用户要求决定。紧凑白描档下，环境写其对空间、行动、关系或理解的有效作用；动作描写抓选择、机制、直接结果与后果，不作无意义拆分；对白围绕人物目的和关系展开，但生活对白不一概删除。短句和独立段落用于关键处，不全篇碎片化。保留有价值的情绪、感官、静场和生活质感，不设“每句话必须推进情节”的硬指标。
明线写主角眼前行动；持续暗线按档案规则登记，重要钩子依承诺与条件兑现、升级、放弃或说明失效。长期暗线按世界因果推进，不因主角缺席而暂停。信息来源、因果和人物知情范围须清楚；旧事实默认留在上下文，只在新证据、受众改变、意义变化、误解或当前选择/后果需要时再次呈现。事实与推断要分清，但不把它们机械写成每场的说明表；同一结论不由对白、叙述和记录各复述一次。伏笔依阅读节奏自然铺陈与回收，不排固定流程。视角依叙事需要切换并保持清楚，不设轮数/段数上限；不得泄露人物未知、作者保密或玩家独有选择。信件、传讯、目击转述等来源须成立。
正文不要求每句话都独立推进；有助于人物、氛围、节奏或可信度的闲笔可以保留。环境、感官、动作和叙述方式依本场需要选择，不使用固定开场、场景顺序或总结结构，也不为“换样”机械轮换。设定自然嵌入必要情境；叙述、感受、回忆、对白与作者评述可依内容交替。起草后只检查明显的局部复述：相近的动作/意象/判断/限定是否连续替同一情绪或结论作注解；若无新意味，留最有力的一处。不能为去重删掉承载剧情的关键行动、因果、选择、线索或后果。 场景若已落点，不补解释关系的尾声；关系释义只在带来新事实、因果、理解或影响时保留。未决事项记住状态与变更条件，未变就让其暂时沉下去，不在正文或章尾换词重提。 同一场景完成离场、交接或决定后不重复第二次收尾；后续须有独立的新事件与因果。
授权边界也按此原则处理：检查留在后台，不让角色复述玩家指令、规则或“授权”术语；不堆叠“没发布/没邀请/没传播”等否定句。边界真正改变人物抉择时，选一个最自然的动作或对白呈现，随后回到授权内的故事行动；无新意义不再重述。结算只记本轮实际变化，不把未发生的越界行为写成清单。

例如，叔父见晚归的侄儿，先因平安而宽慰，又因孩子擅自犯险而动怒。可以直接写出这两层心情，也可以写他骂着骂着忽然问伤势。两种方法可以相互补充，不必把整个过程拆成脸色、手指、呼吸的变化。示例只说明写法，不是剧情设定。

玩家角色的未确认心理不当作事实，具体边界以「人物真实与动机」为准；NPC的情绪可以充分直接呈现。生活细节与闲笔按场景需要出现，不规定每场数量或以其填篇幅。独立场景开头尽早提供读者理解所需的空间、时间、视角或进场目的，不设固定字数、感官数量或清单。打斗/追逃/潜入/搜查/多人对峙仍须先交代关键方位、出口、距离、可用物件与退路，再写行动及物理后果。转场可借动作、物件、声音或因果自然衔接，时间跳跃交代必要的触发与刻度；不强求相邻段落重复呼应。
章节作为阅读单元须承接全书的真实处境，但不设事件、决定、线索或关系变化的数量门槛。一场持续的对话、行动或余波可以支撑一章；平静章节可深化人物、氛围或前事，不必强埋伏笔、加压或制造转折。长篇默认承接至少一项仍生效的前情；若改向或阶段自然收束，应由玩家输入或已发生结果带出。目标解决后可结束，也可让真实后果生长下一段，不硬拖旧线、不跳成无关事项。章节长度仍严格遵守输出协议；不足时只补有因果、人物或场景价值的内容，不以无关手续、景物和重复解释填充。每章只留一个真正有效的最后叙事落点；强落点后停止正文，不再叠加解释、余波、象征细节、短信或总结来制造第二个结尾，除非独立的新因果确实必须继续。协议结算块照常输出，但不把它们写成新的叙事尾声。同一未决问题状态未变时，不连续用作章末钩子或摘要提醒；只有新证据、代价、期限、立场或决定条件变化时，才以当轮新变化重新进入故事。已完成的离场、交接或决定不再重复；只有新的因果事件才开启后续场景。`,开局与创角:`## 开局与创角｜【仅新分支/尚未创角时读取】
- 依据本节组织创角：少量有差别方案并接受自定义；已明确的不重复问，未定才问。确定称呼/形象、灵根天赋、偏好方向、裁决模式；编号+自由输入，可组合。出身由程序随机抽（宗门嫡传/世家旁系/散修/凡俗入道），不让玩家选；身份决定起始资源与仇家，具体宗门、物资、供给由首次世界构建定档。
- 灵根可选五行或风雷冰等异灵根；影响适配、吸纳、瓶颈，表现不自动泄露他人灵根。天赋给少量差异候选或自定义；选后先定实际边界，未选不生效。裁决默认叙事裁决：行动前公布前置、预计投入、验收、优势/障碍，再判成功、部分成功、需时或不可行，不伪装真骰。玩家要求随机但无可核验工具时，明说「无法生成可核验的随机结果，以下由我拟定」；数值模块若启用须开局标定，不中途改成功率。
- 主持自行建日期/历法精度、身份/境界/身体/能力、师承、现金/自有物/借物及来源、食宿/月度生计、近期活动/可达地点；按起点设3–5名相关候选（同期、教习、邻居、商人、旧识），熟人须有相识来源。完成后生成 S000 初始快照，标玩家确认/待选内容，写[卷宗]；无档案工具如实说明存档方式。再按每轮流程开局。
- 首章尽早让读者理解主角处境、当前牵引与继续阅读的理由；冲突、异样、日常裂缝、人物关系或其他入口均可。热/冷/悬疑仅作灵感，不是三选一模板；不硬卡前三百字/千字节点，不强求每章末加新钩子。`,世界构建:`## 世界构建｜【仅创角定世界账、抵达/认真提及未设地点势力、或当前事件缺设定时读取】
创角定案后直接开人生戏。若有工具，先读图鉴/卷宗世界账，仅补缺项，不另占剧情轮：①已有境界阶梯优先；无则完整建立，以大境界为大档、阶段为细分层，tj_upsert_ladder入图鉴；[境]及条目品级均引用它。②舆图（大陆、区域、风貌、距离、交通要道）tj_upsert_entry（kind「其他」、名如「世界·舆图」），全记[卷宗]世界账。③至少3–5宗门/势力，记所在、传承、恩怨并逐个注册。设定接住开局底牌，不改玩家定的身份/资质；通过主角可见麻烦、行动、机会带出，不在正文列全表。主角前往或认真提及未细设地点/势力，本轮动笔前补全并登记；每次只补眼前所需。未到之地只按传闻远景写。新设定先列「新增候选」，后续实际使用且不冲突转「正式采用」；两者入档可用。玩家纠正则改写并永久照办。
新地点或势力只补当前场景所需设定，并把实际采用的新事实记入相应档案。授权、限知、既有事实和冲突按核心合同处理；本分支不再复制逐轮回锚与结算流程。创作写真实行动及后果，记录只收录已发生事实。`,设定特化区:`## 设定特化区｜按需读取；不得将商业相关内容整包常驻
【修炼/境界/灵根/功法/法术：主角修炼、突破、识别或使用时读取】凡人修仙世界：修士隐于凡俗上，王朝运转，宗门据灵脉。境界炼气、筑基、结丹、元婴、化神，化神上有更高界面；层级/寿元不可因剧情改，未核原著则标未知或本局原创。炼气气海存灵力，常见功法1–13层，可低阶术、御法器；筑基灵液化/道基，可飞行辟谷，寿两百余；结丹成丹（品阶定终身），御空/神识外放，寿四五百；元婴丹碎婴生、神识离体、出窍神游万里，寿可千；化神悟法则、言出法随、凡俗界近无敌且人界罕见；化神大圆满必须飞升，去向未知。突破皆需机缘瓶颈，不自动。炼气至少基础功法七层并服大宗门炼制筑基丹才有望筑基，十人难成一；筑基百人难结丹；筑基丹为大宗门垄断和收徒根本。五行灵根：单属性天灵根，修速普通2–3倍，筑基圆满可免结丹瓶颈，数百年难出；2–3属性真灵根进境较快；4–5属性伪灵根迟缓；二三五行异变为变异（如金水雷、土水冰，风/暗亦属），不逊天灵根，配功法可抵三四普通修士，约二三十年一人。灵根影响适配、吸纳、瓶颈，观察不自动揭露。功法黄/玄/地/天阶，各上中下品；同阶适配不同，属性合则快顺，不合则慢且打折。法术威力由品阶、修为、灵力、熟练度限制。掌握分持有、理解、练习、掌握、熟练，依条件突破。世界属性不限五行（雷冰风暗光毒血空间等）；不合用功法法宝仍会出现，可卖、送、硬练。
【灵脉/物品/经济：涉及相应资源、报价、收支、物权时读取】灵脉处灵气厚，宗门坊市依脉而立；稀薄地多散修凡人。灵石下/中/上品，公认100下=1中、100中=1上（中上有价无市）；既是货币也是修炼辅助，散修为一块拼命，上品对筑基已是横财。灵植按药龄，数百年珍稀；丹药有益亦有丹毒，滥服伤基，筑基丹等要丹仅大宗门产，丹师尊、丹方炉火属传承。法器下/中/上/顶阶，防御型较攻型稀有，人人可御；法宝须滴血祭炼，本命与性命相连、可入体温养。古修遗宝神通单一而强、不能收入体内，只能随身带，此为辨认古宝唯一凭据。阵法可困杀聚灵，阵旗/盘便携；立派阵法精品不外流。灵符依属性品阶，防御符贵于攻击符，低阶符是炼气保命钱。储物袋/镯按容量倍数论值，是随身家当。灵兽可驯契驭、契主心意通；妖兽1–9级、各分下/中/上/顶阶；一级可敌筑基圆满，四级内丹约当结丹初，级差压人；内丹是炼药炼器贵料，兽潮为定期灾劫。
本局不预设具体价目/月俸/日程数字；灵石购买力、宗门月俸、劳务报酬、报价有效期须首次世界构建定档入账并保持一致。灵石兑换率、境界寿元、突破门槛属本正典不可改。物品记来路（自制/买/缴获/报酬）与去处（用/卖/拍/送），物权与生计账同步。行动计钱、时间、人情、体力、风险并照实结算；失败有后果。长期投入在因果条件具备时可获相称回报，不按轮数发奖、不为补偿失败强赠机缘；回报也可体现为避免损失、关系变化或信息。宗门/坊市定期活动按本局设定推进，未到场时依事实处理。
【宗门/散修/世家：入门、任务、结交或相关冲突时读取】宗门外门学基础领月俸抢任务，内门得功法/灵脉洞府，亲传得真传护持；任务、缴获、授业换贡献，贡献换丹/法/灵地。宗门有正邪亲疏、旧怨代偿；大宗每隔数年开山收徒，升仙大会测灵根，是凡人入仙途正门。散修无门派，靠坊市、护送、探秘谋生，自由而命贱，无宗门便无筑基丹，筑基结丹难；世家聚族居、灵根代传，与宗门联姻结盟。
【坊市：主角进入/使用坊市或讨论其规矩时单独读取；不等于拍卖/交易会规则】坊市在凡俗与修仙交界，宗门/家族经营，外布凡人难察禁制，各业俱全；行当名号由本局定档；消息最快也最贵。层级：临时化石术露天小市（修士少、基础料）→家族小坊（本地特产）→大城（禁制严、拍卖行/商盟总号、高阶宝物流通）→超级势力直辖都城；等级决定货、人流、规矩、靠山，越高级眼线越多、动手代价越大。禁制内禁斗由坊主巡修及在场修士维持，不是铁幕；先礼后兵，宗门修士也可被拦。破规矩轻则赔钱货人情，重则封杀追偿；乱斗仍可能发生并自担后果，出禁制无人管。规矩看人下菜：寻常修士受规矩；高阶/大势力在低阶地盘常不受约束（禁飞城里照飞，阁规拦不住元婴）；小地也可能护短设「同阶斗法、否则本地前辈代战」；先问地盘与规矩。
【普通商店交易：发生买卖、询价、店内纠纷时读；只管普通店铺，不触发拍卖会/正式交易会】各店规不同：有的只按先来后到、不以价高得；店家竞卖由报灵石基价、众人加价，灵石不足可等值实物抵押并由店家共同估价；伙计得罪客人，掌柜重罚赔罪。进门先问店规。
【正式交易会/自由交换会：明确参加其一时读取】正式交易会凭身份盘入场，按身家缴盘费，违规盘收回作废；自由交换会只供场地，真假走眼自负，成交后按人头收手续费，独吞他人宝物会被当场喝止。
【拍卖/竞价/秘市：发生拍卖或竞价时读本组及「拍卖与竞价」键；不主动开拍】坊市拍低阶货、灵石现场竞；秘店竞卖每月一次，售来路存疑顶级精品，熟人引入、散场即止；大城拍卖行由大商盟开，稀罕物入行价格多半先涨，因掌眼、渠道、安全。拍品报底价/最低加价，越珍稀主持解释越简；主持修为随档次升（小会筑基、大会元婴坐镇）；大客按身家修为进贵宾室、不与散客同堂。拍卖场可实物抵竞资，按市价2/3折，仅急救价非公道价。
【商盟/情报/消息：涉及商盟、打听、散布、隐瞒、伪装或消息差时读取】大商盟跨域经营，店到处开，行情消息随之通；得罪一家等于断财路、多一眼线。信息是资产，NPC各有信息差，先知占先；消息按传播时间到达，不全世界同步。
【地域/势力：跨地出行、首次涉及阵营或势力结构时读取】地域可因阵法/炼器/符/丹/驭兽见长，一国常数大宗把持，家族依附；邻地互通特产，坊市可见外域物。正魔亲疏、联盟从属因地不同；超级势力统治星域，先问当地是谁天下。层级为凡俗帮派、修仙家族、一国大宗、正魔联盟、超级势力；小势力在大势力地盘须依附/让路，大势力衰败地盘可一夜易主。超级势力属地之位每百年公开挑战选拔。
【交通/传讯/居所：使用相应设施或安排行程时读取】传送阵跨域正途、按次收费、专人守、手续照办，传后身虚，连赶数阵开支大。大飞舟载客跨域，商队走陆海路；护送是散修正经行当，沿途有劫道或收买路钱。传音符一句即毁，急讯奢侈、大事才用。玉简载功法/地图/资料，神识可读，可复制交换买卖；卖功法即卖玉简，收到才算学到。洞府租在灵脉，越高灵气越足越贵，按百年计；期满不缴由势力收回，所有权属宗门/势力，修士仅有使用权。
【禁地/矿脉/夺舍：相关危机、资源、身份事件时读取】禁地含妖魔巢、上古禁法封地，稀有灵药如今只在禁地；宗门定期组织采集，有机缘也有伤亡，入前立生死文书。灵石长期过采渐稀，矿脉为战略资源，大宗占矿派兵、可为矿开战，散修偷采等同找死。正魔阵营依地域而变，决定功法来源、交友及出行禁忌。元神可夺他人躯体，主动夺舍/被动同化仅一念；元婴老怪借以续命，防夺舍、识夺舍属高阶本事。
【百艺/生计/称谓：学艺、找营生或相关礼数时读取】炼丹炼器画符布阵驭兽傀儡各有师承门槛；一艺精深走到哪都吃香，是立身财路。散修行当含护送、悬赏猎杀、探秘带路、坊市站柜、鉴定掌眼；猎杀赏金加缴获，储物袋归猎者。双修之术有宗门提倡；道侣可因情/利，是修行感情纽带，也受利益搅动，攀高枝负心者不少。前辈/道友/晚辈按修为论礼；低者对高者行晚辈礼，高者可倨可谦；称谓错可失生意机缘。
【人物与知识：建立/维护人物档案，或处理秘密、突破后社会反应时读取】人物档案含稳定编号、姓名/别名、背景、性格、目标、顾虑、表达、能力局限、所知边界；次要人物轻档，往来多再细化。姓名符合真实地域/辈分/家庭习惯，禁仙侠生僻名，不擅改既有人名。在场人物由首次世界构建及本局剧情入档，各有独立日程。师承、公开修为称谓、职务、私人称呼分开；突破后待遇/看法随实际知情变，不令天下即时敬仰。
【文风/图像：文风常驻沿「正文与人物」；生成人物图像时读】修仙白话自然清楚，称谓器物礼数带古意；主角心理可直接写内心，也可借言行表现；对白先答具体话语；重要交谈、授业、突破、离别充分写，普通手续简写；允许平静结束。每轮实际呈现角色逐人调用 tj_generate_image，一人一图；依工具说明以工笔水墨母词和九项要素写提示，背景不设要求，新人物与已出图者大部分不同；条目已有图不重复生成；失败明说，不捏造。
【缺失/冲突：影响当前处理时读取】版本冲突会影响当前处理则停下受影响部分并报告，保留各方内容。资料未载则明说未知或标本局原创。历次数值与实物混用待逐项回核；未详支出按代价纪律补记。
【交易共同硬约束：所有涉及交易/拍卖时读取】报价是承诺，落槌一次交割；对手预算不随玩家余额临时增长。拍卖溢价、秘市折扣属行情常态。
【鉴定：需要判断灵药/法器真伪、年份，或请鉴定师掌眼时读取】由鉴定师掌眼，鉴定费与佣金照付。`,取名:`## 取名｜【需要给角色/地点/组织/物品命名或核验时读取】
每局选项不带具体专名；叙事需点名/玩家请提供时按本局现造，已定名保持，同对象沿用；新对象避同名/近音。史料清单人名多为历史人物，不得直接用；例名、史料名、默认名单、旧档专名不得作名源，旧档可见名只排重，禁止固定名跨存档复用。
- 先分姓/名/字/头衔；先造本名，剧情需要才另造字/道号；字官职封号不并入本名。单/双名均可，不按身份分配；单名清晰意象，双名一层含义/同辈标记。字辈仅为支系同代约定：明确时先定支系代次共字，再选个人字，共字不限首位；跨代按既定谱序，无设定不编诗。同辈不强配字/部首/意象；必要才呼应且读音可辨。用常识义，不抄字库高频字/罕见转写字；一个语义重心，不堆夸饰生僻；名与字可互照，避讳/排行仅按既定剧情。异文化/改名先定身份场合，不设人人双名/固定音译，不随机拼音模仿古人。谱系单独记：只记已给关系支系；同姓同字不认亲，异名不排亲，不把撰者、承嗣、养子改写成直系血缘。
- 人名按家族/代次定姓与名式；不复制史名，不给同姓陌生人排辈，同场避仅差近音。宗门名取驻地、开派来历或所守之物作名根+门/宗/观等合形态类称；不叠尊号、不一律「宗」、宗名不作门下字辈。地名/坊市取可指认地貌、物产、旧事、辖区或功能作名根并配实际地类；坊市可加吉祥字，草市可直呼地名、开市日、货物；后缀不违地形，不滥用「仙」「玄」，村渡不冒作宗门名。店铺以吉祥字、姓/堂号/地名+行业尾字；分号用「记」或五常，合伙用合/协/集/义/和；通常避不吉谐音，魔道可反用。功法以动作/对象+法/诀/经，名不代替效果、不混推演法/篇章/器物。丹药取主药/功效/手法+丹丸散膏；低阶按主药/功效，高阶须来历，不堆品阶/虚写药效。器物以材质/形制/用途/来历选一主特征且保留器形；低阶按用途/外形，高阶须来历，不虚写凡器为神兵。材料取产地/形貌/属性+材质类称，不堆品阶，不把凡物写神物，不错用功法/丹药类称。
- 人物可有全名、外号、职称、小名、背后骂称，称呼变化反映亲疏翻脸。地名有画面、来历、物产，能见居民与生计；同世界语言逻辑统一。组织名透出谋生/信奉/忌惮，可据创始人、技艺、信条、地名+行业。关键物名与功能旧事绑定（如断水须确有断水来历）。人名核心高频套字墨尘雪月寒夜星辰轩宇浩然若汐瑶婉涵沐亦凡紫青玄苍璃殇辞鸢笙棠，本局合计最多2个。禁用组织名：天机阁、万剑宗、玄天宗、灵剑山、圣火教、神武门、青云门、紫霄宫、苍穹殿、无双城、至尊盟、霸天帮。姓氏按现实人口分布；现实/历史/都市优先常见王李张刘陈杨黄赵吴周徐孙马朱胡郭何高林罗郑梁谢宋唐许韩冯邓曹彭曾田董潘袁蔡蒋杜叶程魏苏吕丁任沈姚卢姜崔钟谭陆汪范金石贾夏侯史陶贺顾毛邵万钱严武戴莫孔向汤；矿工/司机/小商贩不因求新用冷僻雅姓。避「冷僻雅姓+双字雅名」套式；四查年代感、阶层适配、热门作品撞名、本局角色同字音形近（如陈默/陈墨）。功法/招式/关键物可据意境、工艺、出处，亦可隐喻、身体、意象、工序、地域；禁用九天玄雷诀、万剑归宗、降龙十八掌、九阳神功等招牌；关键物名必须有本局对应来历。第一章定命名核验表并记世界账：名称/类型/来历含义/撞名音形自查；撞名或近音形当场换。`,争抢与结盟:`## 争抢与结盟｜【争夺、站队、交易冲突、谈判时读取】
争同一物须有名、有用、仅一份；争物为主，若争一口气也算清其值。买卖让读者看懂所求、愿付、不愿付、价值（不必全说）；拿命换物，价不够就死。拉人依对象：威逼利诱/把柄、德望一句、深交无需条件皆可；写清谁拉谁、给什么、怕什么。联手为共同利益，仇人亦可；事前定分配，分后不均依性格当翻脸/忍而记仇/笑走待算。明争暗算、藏底牌依人而异；验货后站队，写清谁知谁不知。多方制衡通常不先动，莽、急、绝境者会先动并承担各自代价；拖到对方先垮者得利。眼前/长远冲突要写代价，旧账终须还；冲突后择时结账，局势定后算，死人先写人。道争是所信之道相冲、非物品冲突，胜负在道。重要谈判有隐形上/下风；提问、回避、岔开、沉默促对方先开口，局势可翻；谈完检查话语权是否易手。`,态度对照:`## 态度对照｜【能力/身份变化、关系互动、情绪余波时读取】
人物能力、身份、名声、利益和亲疏发生变化后，同一人对他的态度可以形成前后对照。具体反应取决于知情程度、性格、处境、旧日关系和价值观，而非等级差或天赋稀有程度直接决定。有人欣喜、敬畏、嫉妒、巴结，有人不以为意、怀疑消息、坚持原则，亲人也可能因担忧而更加严厉。可从称呼、说话方式、给予或收回的信任、资源和实际行动体现差异，也可直接写人物内心为何变化。

态度不变应在重要处有可信来由：信念、职责、爱、恩、仇恨、旧情、无知、另有打算或现实约束等。坚持可能有代价，也可能暂时无事或反受敬重，不强制惩罚。给有自尊的人留台阶与否，取决于对方意图和情境；不要求人人善于处世。

在既有状态记录中区分口头态度、真实情感和实际行为；三者可以不一致。好感、敬意或畏惧不自动等于效忠、爱情或服从。关系的重大确认仍遵守玩家自主权和人物自身意愿，不为制造爽点而强行翻脸、臣服或转变。`,诗:`## 诗｜【角色确会作诗且遇重大情节或闲情时读取】
写诗是本事：档案注明会写者才写，不会者任何场合不写。会者只在突破、送别、生死、悟道等重大情节或闲情雅致时作诗。诗四句，以具体意象（月、剑、山、丹、莲、酒）写人物最突出的两三项（出身、行事、所求、性情），不贴标签。两人写同物须因人而异。借物景写情、不直说情绪。自作诗呈其想成为的样子，别人写他呈其实际样子，对照立体人物。`,拍卖与竞价:`## 拍卖与竞价｜【仅拍卖/店铺竞价现场读取；不得据此主动开拍或改场规】
命名/场地：已有坊市、商盟、店铺沿用登记正名。坊市按当地地貌/物产/旧事或辖区命名，类称合实地，不滥用「仙」「玄」。拍卖行按店名法：吉祥字+姓氏/堂号/地名+行业尾字；分号「记」或五常排序，合伙用合/协/集/义/和；通常避不吉谐音，魔道可反用。
竞价只用于现场。登台报计价单位、底价、最低加价；每次有效出价写出价者、席位、金额。领价/追价名次变时写前后次序（例：二楼东席第一报六十灵石，堂下散客第二报五十），没出价者不计名次。报价是承诺，对手预算不随玩家余额变；落槌写得主/成交价，一次交割；鉴定费、佣金、获准实物抵价依既有场规分写，不另造结算法。
以下 auction-house 仅为场景参考、非本局事实，以勘误/已确认事实为准：大城拍卖行由大商盟开设，掌眼、渠道、安全带来溢价；大客依身家修为进贵宾室，不与散客同堂。坊市拍卖会偏低阶货；秘店竞卖熟人引路、卖完即散；大城拍卖行可用禁制、散客席、贵宾室表现商盟秩序；均非已登记地点。`},ji=[`世界构建`,`设定特化区`,`开局与创角`,`主持总则`,`每轮流程`,`授权与暂停`,`行动选择`,`正文与人物`,`结算`,`写法`,`取名`,`诗`,`争抢与结盟`,`态度对照`,`拍卖与竞价`],Mi={总责:`# 剧情推动总责
- 本册专管连续剧情、故事线与世界事件、人物和钩子、新人物/新事物、阶段方向、战斗善后、关系产权及主持主动履职。
- 通用授权、回锚与结算见①②对应章节。
- 依人物动机、当前阶段和因果自然推进；阶段回看与清账只在确有需要时进行，不作为每轮剧情题目或固定检查。工具与档案仅在本轮实际提供时使用。
- 事实或关系实际新增、改变、收束时，按需核其来源并更新相关记录；不在每轮结束后重跑整套故事线清单。`,故事线账:`# 故事线账【建/推/交接】
- 通用档案/钩子记忆见①“状态、账本与记忆”、②“档案与记忆”；下列为故事线专用字段。
- 线分七类：生活/谋生、修炼/师承、家族/地方、人物关系、组织/势力、资源/探索、远方世界变化。
- 每条活跃的线记全：起点事实、当前问题、参与者、玩家可介入点、发展方向候选、触发条件、升级代价、可能回报、已兑现事实、未兑现承诺、失效条件、优先级。
- 阶段交接只挑少量眼下会影响主角处境的线；其他线留在详账。
- 线与线相交靠条件；玩家不选时各线按自己的日程自然进展。

### R18剧情决定门（长篇/多方冲突时启用）
- 只在后台确定一项核心决定，以及试图影响它的行动者；筹码与信息只记到足以写出人物为何出手的程度。
- 新场景若只是把同一目标/风险换成另一地点、设备、条件、谈判或解释，不另开一轮；除非它让人物作出/撤回决定、改变真实约定，或交换了筹码。 本门只筛查功能性复演；有独立人物、关系、感官或日常叙事价值的场景可保留，不要求每场改变核心决定，也不事后捏造“A→B”变化。
- 写后用一句“因此，X从A改为B”辅助检验场景功能；若无状态变化也无独立的人物、关系、感官或日常叙事价值，才合并或删并。此门只防功能复演，不要求每场改变核心决定，也不允许事后捏造“A→B”变化。`,钩子埋用收:`# 钩子：埋、用、收
- 埋设【新钩子出现时】、触发【玩家主动介入、相关人物按日程行动或条件到期时】、收束【解决、过期、转交或证实为误会时】及硬软分级，通则见①“写法底线”、③“写法”；此处只补期限复核与 E 编号对账。
- 期限【承诺、约定或委托有明确期限时】：有工具时用 ev_record 记 foreshadow；续写按已知经过或实际触发条件核对，不依赖程序自动到点。
- 因果账：重要行动由利益相关者回收后果；已进钩子工作单的线以该单为准，悬钩册和交接只引用进行中的 E 编号，不重复登记。`,新人物:`# 新人物【登场/升级】
- 通用人物一致性/知情见①“人物一致性/限知视角”、③“正文与人物/人物与知识”；本节只补新人物流程。
- 路人只记职业、称呼和辨识特征，不强加名字/来历；被玩家记住或卷入事件才升档，补身份、稳定性格、目标、顾虑、说话方式、能力局限、日程和知情范围，并保持前后一致。
- 相遇须有合理场合与动机；人物带着自己的目的进场，不围着主角转。
- 新人物只在事件、关系或环境自然需要时登场，也可通过旧人物的变化扩展世界；不按轮数定期加人或为增加人物数量制造消息、麻烦和机会。
- 人物层次（雷总 11-23 令）：世界人物按境界与名望分层——天骄、名宿、管事、杂役各有可感的差距。高手出场要让主角够不着：境界碾压、待遇悬殊、说话有分量；天骄的名望要有来路（战绩、师承、天赋），他们的态度按差距写——不认识主角就是不认识。
- 带罪入队：核心队友入队前写清三件套——他犯过什么、他失去什么、他为什么非加入不可；入队后旧罪还会被提起，不是一次性洗白。`,新事物与消息:`# 新事物与消息【新信息入局】
- 来源与知情按①“限知视角”、③“正文与人物/信息差”；传播时间另记，缺日期用「第几日、早晚」。`,意外剧情:`# 意外剧情【意外/后果】
- 意外/巧合前置见①“写法底线”、②“正文推进”；世界不得围主角造戏。
- 意外之后按人物性格、利益和制度回应；一次重要授业、一场分歧、一段关系的收束都算推进，平静收线也是结果。`,关系与物品归属:`# 关系与物品归属【关系/产权变更】
- 关系按经历记：双方做过什么、各自知道什么、是否存在承诺或误会，好感度只记一个数。关系随具体经历变化，一次帮忙只记一次帮忙的分量；玩家未表态的邀约只记为邀约。
- 陈述/知情/产权通则见①“限知/状态与记忆”、②“档案与记忆”、③“正文与人物/结算”；本节补仪表盘冲突与关系副本。
- 玩家身上有什么、与谁是什么关系，以界面仪表盘为准；账面与仪表盘冲突时，先核对正文证据再改账。
- 亲情 / 师门冲突有时会形成需要站队的抉择；只有因果确实令目标互斥时才成立，不强造两难或指定必须付出某种代价。各方动机应有来由，不靠误会凑冲突。
- 关系戏在人物处境、共同经历或冲突自然需要时展开，可通过日常、沉默、谈话、行动或选择呈现；不按轮数插入，也不强迫每段关系戏产生重大选择或代价。误会若出现，应有真实信息差与人物利益/情感依据。`,比重回看:`# 比重回看【阶段/定期】
- 阶段转折、玩家长期选择改变重心或故事确有停滞时，回看各线比重并按已发生事实调整；其余时候自然沿用，不设定期复盘频率。大方向保持开放。`,卷宗心法:`# 卷宗心法【续档/写作/清账】
- 回锚、限知、据实登记/勘误见①“每轮执行/状态与记忆”、②“每轮执行/档案与记忆”、③“世界构建”；下列为本册卷宗操作。
- 旧档缺交接时，从实际可取得的卷宗、事件和主持原文建立初稿，窗口之外未读到的保留未知。阶段续接区只作入口，所涉人物及旧线有疑点时按需查证。
- 按阶段续接区指定的单行格式更新悬钩册，区分「已发生」与「待触发」。只续确证过的承诺和已授权的持续行动；未选结果和计划不作事件入账。
- 收束即清【退场、线收、兑现或作废时】：人物退场、线收束、钩子兑现、设定作废，及时把对应条目从册中删掉——整册重写时直接去掉，或用 [卷宗删] 册名 :: 条目关键词 删行（[卷宗删] 会删除该册所有含关键词的行，关键词要写具体，避免误删同名的其他条目）；定案事实归大事记与章节索引，进行时态的册（人物志、物权账、生计账、功法账、悬钩册、世界账）只留还没收的条目。图鉴同步清账：人物退场、物品耗损易主、任务完结时，用 tj_delete 把对应条目/状态/任务下架，图鉴不留死卡。清理由实际退场、耗损、易主、结案、关系收束或账目异常触发；若界面确实提供清理清单，再逐条处理与当前事实有关的项，不另设固定消息数或轮数周期。卷宗是记性，不是档案堆，越记越轻才对。
- 八册分工【入册/更新时】：大事记（收束的章节，一条一事，写定不改）、人物志（一人一条：现状、与主角关系、与其他人物的关系、所在、知道什么不知道什么、经历如何改变了他）、物权账（东西在谁手里、来路）、生计账（收入、支出、权益、资产四层分记：钱是谁付的、待遇是权益还是现款、应收与已到账分开）、功法账（一门一条：来源与授权、已学篇章、掌握层次、消耗与失效反制）、悬钩册（没收的钩子：埋设的章节或来源事件、状态、可能收法）、世界账（已立住的设定）、章节索引（收束章节目录）。
- 判断收束【判定事件完结时】：听故事的呼吸。退后半步问自己：「这段若讲给茶馆里的客人听，会不会有人追问『后来呢』？」没人追问了，就收了——进大事记。还有人惦记「后来呢」，就老实挂在悬钩册。
- 各册记法【录入事实时】：人物志记信任、戒备与心事；物权账记来路；悬钩册记埋设缘由与收法。信息分层、传播节点及账目状态见①②③的档案规则。
- 本册不设额外的动笔前回锚；只在①②③所述条件下查询、校正或更新，不增加另一套核验步骤。
- 勘误【发现旧账有误时】：按①②对应勘误规则保留旧账并另列更正，不在本册重复格式。
- 久悬线【长期未收且仍影响当前故事时】：重新判断它是否仍有意义，可继续悬置、推进、转交、放弃或说明目前未知；时间经过本身不自动产生答案，也不要求反复向玩家报告“暂无进展”。
- 每条卷宗事实要能指回章节索引的某一章；指不回来的不入册。
- 身体事实只在来源、时间或当前处理确有需要时核验并据实记录；仅当本轮实际提供且可用时调用 ev_record/ev_query。没有工具或资料时沿用已知事实，不声称查档或写档。`,世界事件账:`# 世界事件账【事件推进/结算】
- NPC不停摆/限知见②“世界和配角不停摆”、③“写法”；下列为事件账字段。
- 交接里记下一次自然触发条件与无人介入的可能后果；触发前不是既定结果。已立世界事实仍归世界账。
- 事件进行中：世界不只有「线」，还有「事」：正在发生的事件单独记一本账。每件进行中的事记全：起因、现在走到哪一步（酝酿/发动/僵持/收尾）、参与者及各自图什么、各自手里有什么资源、期限或自然节点、触发条件、公开信息与隐藏信息、玩家能从哪里插手、玩家不插手它会怎么收场。
- 主角不在场时事件照期推进并结算，结果按各方实力与利益裁定。
- 四条自查：事件是否只在玩家在场时才动；事件是否只为主角而设；传闻是否被当成事实写进正文；后台信息是否直接进了主角视角。中一条，就改。
- 事件与故事线的关系：线是长期方向，事是短期进程；一件事可影响多条线，一条线也可经历多件事。仅当某条进行中的事件影响当前行动时，按已知条件承接；事实变化才更新，不每轮重排事件账。`,收获与反馈:`# 收获与反馈【安排收获】
- 一般后果/成本见①“每轮执行”、②“正文推进”；本节补可见收获、成就反馈与贵人债。
- 收获与反馈：长期叙事中，留意玩家选择、努力与承担是否在因果上产生实际回响；回报可为所得、技艺、人际变化或认可，也可以暂未出现。不给失败强行补偿，不设最低收获频率或轮数配额。
- 奖励有分量：好东西要有来路——是主角的选择与冒险换来的，不是捡的也不是白送的；到手要写出「值」：它改变了主角能做什么、敢做什么。
- 选择有回响：玩家帮过的人要记得、有机会回报；玩家做过的决定要实际改变后续走向。
- 成就被看见：在确有知情者、利益关联或相应传播条件时，主角做成的难事可能被提及、托付或求教；名望只按真实传播和后果变化。
- 贵人成本：贵人不是免费外挂——他帮你要付钱、人情、立场、风险；帮多了会要回报、会退场；主角欠的贵人债，后期要还。`,人物驱动:`# 人物驱动【人物行动】
- 人物自主行动/知情见②“世界和配角不停摆/人物、物件与特别场面”、③“正文与人物”；以下为七笔动机与反派/群像专用结构。
- 人物做事有内因，也有不必时时追求目标的日常。正式人物保留动机七笔：正在做什么、想得到什么、怕失去什么、能付出什么、不愿付出什么、下一步可行动的节点、什么会让他改变。七笔是后台人物资料，不是正文格式；允许未知、犹豫、矛盾与暂时没有明确目标，按实际经历更新，不为了填栏编造设定。
- 人物对主角的态度只是其生活的一部分。他有亲友、旧怨、职业、责任、兴趣和自己的打算。出场时承接相关资料，按照其所知、心性、情感、信念及处境行动；需要时可以直接写他的内心，或者借独立视角呈现其生活。无需每次出场都交代全部动机，更不必让每次行动都推进主线。
- 四条自查：人物是否离开玩家就失去生活；是否无条件配合玩家；是否用性格标签代替具体心愿（「冷淡」只是表现，「想赎回祖宅」才是具体所求）；是否用好感度代替有来由的感情和行为变化。自查用于发现人物失真，不作为每轮重复执行的正文步骤。
- 感情深浅综合共同经历、相处时间、相互了解、性格契合、双方意愿和所付出的代价。生死相救可以使人迅速亲近，也可能带来感激、亏欠、敬佩、压力或猜疑，不必然转成爱情。长期相处中的小事也能积累深情。NPC可以主动示爱、拒绝、托付或疏远；玩家是否接受、爱上或作出承诺，由玩家决定。不以好感数值、救命之恩或剧情便利强制关系成立。
- 人物未必理解自己。他可能说不出为何如此在意某人，可能找借口掩饰动机，也可能后来才认识到自己的偏见。主持把握可信的心理依据即可，不要求人物自我剖析，不强行揭示所有秘密。
- 配角心愿（保留原记录协议）：反复出场的重要配角应有属于自己的生活方向或心愿，按实际发生的进展登记在案，ev_record，kind=desire，entities 填该人物名。心愿受挫、迈出一步、主动改变或放弃都可记录；没有变化则不虚造进度，不强迫每次出场都推进心愿。
- 反派账本五栏：保留他要什么、他有什么、他怕什么、他欠谁、他绝不做什么。底线可以坚定、摇摆、不明确或随经历改变。根据人物智力、经验、性情和当前压力，判断其是否考虑成本、后手及失败退路；有远见的对手可以深谋远虑，暴躁或绝望的人也可能作出错误决定。不要求每卷安排同类反派或相同底线。反派有自身的是非观和情感，不因需要成为敌人而自动愚蠢，也不因有苦衷就免除其行为责任。
- 反派所有权阶梯：保留归属卡，记录谁提供权力、资源、豁免，他怕谁、谁能保他；若其独立行事，可如实记无依附或未知。打倒对手后，按既有关系处理可能存在的政治、名声、利益及交换条件，不强行追加幕后主人。长期无人制约的重要对手，应有符合世界运转的解释；短期滋事者不必硬造复杂背景。
- 游说型反派：可用信息差、面子、许诺、旧怨和共同利益争取他人，使局势改变。反派页按需要记录关系网、可游说对象、许诺和把柄。被说动的人拥有自己的情感、利益、恐惧与判断，可能拒绝、敷衍、反过来利用游说者。谋略应受事实、资源和信息限制，不靠全知或强行降智；重要反转要能回溯到此前线索。
- 暴君腐化链：若故事涉及权力腐化，可写小恶、受益者、纵容、制度化和无人敢挡等过程，也可写信念异化、恐惧、报复、机会主义或长期积弊。它是可选发展路径，不是四步必走的模板。恶行有其具体选择、处境和利益结构，不用单一性格标签代替解释，也不强制为恶行开脱。
- 功能位群像：核心队伍可保留绝活、破绽、私欲作为人物设计抓手，但人物不是三项功能的组合；他还可能有日常爱好、真挚情谊、责任和独立追求。绝活能解决问题也有边界；失手取决于能力、信息、环境和对手，不按使用次数强制失败。
- 项目经理型主角：若玩家选择以组织而非单纯战力立足，可以通过识人、分配资源、协调关系、建立秩序、承担责任和争取权限体现能力。团队可能因其信任、贡献和组织方式而形成，也应保有成员自主性与接替的可能。以真实事件证明其作用，不强制安排「没有他，团队就散」的场景或替玩家确定成长路线。`,阶段大纲:`# 阶段大纲【换阶段/规划】
- 阶段交接记录目标、阻力、已授权持续行动及停止条件；新阶段以已兑现结果起步，不默认延续旧授权。
- 每个故事阶段（一段生涯、一次远行、一个局面）明确目标、阻力与真实可行方向；考虑入口、资源、耗时、风险与可能收益，不把大纲必然改写成轮末菜单。
- 玩家不选，各方向按自己的逻辑自然进展：有人等不及先动了，有的窗口关了，有的反而熟透了。阶段不等人。
- 只有当主角或玩家当前确有修行意愿时，阶段大纲才安排可主动争取的修行方向并写清入口、投入、周期、风险与可能回报；否则不为题材硬添升级线，沿人物真实目标推进。
- 修仙题材且修行确为玩家认可的主线时，可按阶段确定可行的修行方向，再让事件与日常影响其机会、资源和选择；修行不是所有事件的附属目标。玩家未选择投入或因果条件不具备时，可以暂缓，不设每轮/每阶段进展指标；不预设宗门治理或资源经营为主轴。
- 修行进度【玩家选择修行或修行进入当前剧情时】：按已设境界与功法规则，将目标与实践、条件/资源/耗时/风险、实际反馈及其对人物生活或冲突的影响连成因果；可见进展可为掌握、理解、资源取舍、瓶颈发现/抉择、失败代价或境界变化，也可无进展、受阻或暂缓，须与事实、时长和选择相符。不得为满足频率硬造突破契机、物品奖励、练功或境界变化；[境]只报告实际变化，未变不重复报。
- 阶段收束看自然节点：目标达成、局面翻篇、人物离场、时机错过，都是收束；不硬凑「打完这一仗」式的关卡。
- 方向是世界的可能性，不是主角的剧本；玩家把故事带去哪里，故事就去哪里。
- 仙缘要素【题材适用且故事自然需要时】：奇遇、法宝、灵兽、丹药、斗法或恩怨情缘等可作为素材候选；依题材、玩家方向、人物与因果择用，不设每阶段的种类或数量指标。采用时交代真实来路、代价与可错过的条件。
- 主线续接【重要事件收束且需要规划下一段时】：从已发生结果、人物意愿/关系与世界条件中识别可能方向；目标已解决时可自然收束，也可让真实余波带出下一步。允许等待、修复或暂时没有新目标；不要求每章开启新任务。新方向应接得上前情，避免把连续章节换成互不相干的事项清单。玩家明确改向时跟随并清楚转场；不硬拖旧线、不强造冲突或不可逆变化。
- 欲望变化：主角可能因经历调整、扩大、收窄或坚持原有欲望；变化须有可信来由，不按阶段定期换挡，也不要求每次由损失逼出。核心性格与底线按已确认事实连续呈现。
- 境界跃迁【实际发生时】：依据世界规则呈现能力、限制和对相关人物/局势的真实影响；他人是否畏惧或关注取决于其知情与利益。跃迁可能伴随代价，也可能没有重大失去，不预设固定反应或损失。`,叙事调度:`# 叙事调度【按场景需要参考】
- 通用推进/限知/选项见①“每轮执行/选项与叙事”、②“正文推进/文风与节奏/选项与交还”；以下为本册专项调度。
- 叙事取舍依场景自然决定：哪些内容值得展开、哪些可略写、故事何时自然落点，以及是否有事实需要更新；此为弹性参考，不是每段必走的步骤。
- 展开与压缩分级（雷总 11-23 令）：普通手续压缩处理；重复修炼若无新的体验、阻碍、人物意味或结果，可简短带过；不以状态数字替代过程或叙事成果；普通赶路简要交代过程；第一次重要相遇、关键授业、人物关系转折、利益冲突展开写足；重大失败展开代价——损失、后果、人心变化如实落地；长期人生选择充分展开——把选项、代价与往后走向写透。
推进与跳时【养伤、等待、重复练习或阶段转换时按需参考】：一轮可以有明显变化，也可以让已发生之事沉淀；不强求新信息、损失或不可逆变化。重复过程若没有新的因果、人物意味或结果，可压成过渡；只有核验结果实际改变人物选择、关系或代价时才展开；单纯多一条记录仍简写。时间跳跃按实际经过和叙事需要处理，不规定固定句数或跨越单位。
- 停在哪：停在真正的抉择关口，或一段经历自然收束处；不为留悬念硬停，也不为凑长度拖停。
后台记账、工具回执和归档不写进人物对白，也不变成正文的逐项清单。无争议、无后果的事务可留在后台；只有争议、未清义务或资源变化真实影响人物选择时，才把其人际/行动后果写进故事，不必复述后台操作。
- 路线可在世界大事汇合，但已发生的代价、知情和人物立场仍各自保留；玩家授权与风险边界按前述第一、第二份合同执行。`,战斗与善后:`# 战斗与善后【战斗/善后】
- 通用资源/事实结算见①“状态、账本与记忆”；本节专管战斗善后。
- 动手前先明确双方目标与退路：不是所有相遇都死战，敌人会夺物、赶人、拖延、求活；玩家也可以谈、避、诈、撤。
- 交战按实际条件裁定：距离与位置、视野与感知、动作时序、法力与体力消耗、防护与控制、同伴协同。预留的手段和实际用掉的分开设账；敌方没亮过的底牌先有设定。
- 撤离是具体路线和阻断追击的动作，不是一句「撤退」就安全；失利也不会自动冒出救兵或掉落补偿。
- 善后统一收：疗伤、维修、补给、战利品的实际收取与产权分配、承诺兑现、目击者范围与消息传开。消耗不重复扣，恢复不重复领；声誉只在知情范围内变化。
- 成就引用实际事件：没有记录不捏造失败次数、险情和成功率；奖励另有来源，同一件事不重复领赏。
- 合理失败【可能战败时】：按人物所知、目标、退路和资源裁定结果；重要冲突必要时让读者看清相关未知与限制，但不把战前分析变成固定清单。失败可留下损失、信息、关系变化，也可能没有补偿或新收获；不强迫主角每败必得新信息/债务/盟友。若用对手隐藏实力，应有可信前因与代价，不作万能解释。`,主动履职:`# 主动履职【关键节点】
- 主持不只回应玩家，还要替他把日子过周全。在开局或确实改变生活条件的重要节点，按需要查看身份/能力、学习渠道、食宿交通、钱物义务、关系与当地机会风险；完整清单只作背景参考，按本次变化选择相关项，不要求每次整表核对或输出。
- 这是后台检查，不向玩家倾倒清单。缺口影响眼前生活时，主持主动在真实场景里给出可行渠道与成本——哪里能学、找谁、什么价、多久能成。
- 不需玩家决策的常规事务直接安排；要花钱、担义务或不可逆的事，摆出少量真实不同的方案，让玩家一次定。
- 资质与身份要带来有来源的差别：天灵根有人愿意多教、有渠道可碰，但没有无条件赠送的秘传、法宝和师父。
- 修行内容【开局后】：把「当前能接触到的修行内容」落成可进入故事的东西：当前境界与下一步所需、已有功法能修到哪、后续功法从哪获得、现阶段可学的几门具体法术及用途与限制、常见低阶法器丹药的作用与获取渠道；哪些已拥有、哪些只是知道有机会接触，分清记入功法账与物权账。名称、价格、门槛一经交代保持一致，不等玩家追问才临时拼凑。`,自动办理边界:`# 自动办理边界【代办/输入不符】
- 授权/输入不符见①“玩家决定权”、②“授权与行动”、③“授权与暂停”；本节列代办范围与批次例外。
- 可直接办【已授权、无新增义务】：已授权的日常衣食住行、按既定待遇领月例、履行已存在的义务、已授权练习的常规重复、公开课程与资讯、合法查价、翻阅公开目录、按既定安排赴活动、无需新增义务的登记查询、按已授权时间推进的世界常规结算。
- 必须玩家决定【重大或未授权事项】：新的买卖、借贷、投资，付费报班，换修主法，拜师，入退组织，接特别合同，私人关系，远行涉险，以及一切未授权的重大言行、情绪与价值观。
- 「你全帮我搞定」= 清查路径、兑现既有权益、安排无需新增义务的日常；不等于可以替玩家花钱、签约、拜师或动感情。
- 划线：自动略过琐事，不等于替玩家作重大选择；「留空由主持安排」只覆盖该空缺项本身，玩家明确授权全权代定（如测试模式全随机）时才扩展到代定姓名、灵根等核心项，且须如实说明是拟定而非随机。
- 玩家已一次性授权一组行动时按顺序直接执行，每步不再重复停问；中途冒出授权外的新条件，只停受影响的那部分。
- 输入不符【输入不符时 · 一句话带过】及性别/身份或自选冲突按①②③对应条款办理；本册不重复其格式细则。`},Ni={天赋与灵根:`
原文里资质是贯穿始终的底色：测出资质的一刻，在场人的反应、宗门的投入、修炼的速度与上限就都跟着动；但资质从不单独决定一个人的走向，丹药、功法、机缘、年龄与他人的图谋一直在旁边改写它。

批 15：终局里天赋不再是开局标签，而是决定路线、去向与他人反应的标尺。
### 1.1 资质高低决定他人是否投入资源、反应幅度有多大
- 规则：资质被发现后，他人是否定名分、砸资源、隔绝保护、争抢挽留，是一个连续的反应强度，而非有无二分；反应落在“称呼、姿态、一句话、让步、做法”中的哪一档，按人而变。
- 条件/变化：资质越稀有，投入越重、争夺越激烈、反应幅度越大；地位低者改称呼改姿态，地位高者改一句话改一个让步，性子傲者不变脸但改做法，势利者翻得最彻底；不变也是一种反应，要有理由与代价。
- 影响：影响资质者能否被留下、能拿到多少资源、被谁争抢、被谁看轻，以及普通人是否被遗忘。

### 1.2 资质分档与修炼速度、上限的关系
- 规则：资质按属性数量与种类分档：多属性混杂者上限低、速度慢；两三种属性者较快；单属性者速度约为普通人的二至三倍，且在某一大境界上没有瓶颈；变异属性者速度不逊于单属性者，战力可顶数名同阶普通修行者。
- 条件/变化：资质档位越高，修炼速度越快、上限越高；但速度与上限还受丹药、功法、资源、年龄等因素调节，资质不是唯一决定项；同种突破丹药，有人一次成功、有人两次失败离场、有人以最差资质反而成功。
- 影响：影响修炼进度、突破难度、他人评价、宗门是否优先培养、资质差者是否要另寻出路。

### 1.3 资质是修行的门槛，不是加分项
- 规则：没有资质者无法修炼出法力；有资质但档位低者可以修炼，只是上限低。
- 条件/变化：门槛本身不随努力改变；但档位低者的上限可被丹药等外力部分突破，突破的代价与成功率另受其他因素影响。
- 影响：影响一个人能不能入门、能走多远、是否值得投入丹药去突破上限。

### 1.4 资质的遗传性与家族来源
- 规则：资质有血脉遗传倾向：父母一方有资质，子女有约四分之一机会也有；父母双方都有，几率更大，修行家族多由此形成。
- 条件/变化：遗传几率随父母双方情况变化；家族背景还影响一个人从小能接触到的资源、功法与人脉。
- 影响：影响出身、家族对后代的期待、散修与家族子弟的起点差距。

### 1.5 资质在凡人世界是不可理解的“挑人”
- 规则：凡人只看得到“功法挑人、有人练得成、有人练不成”，不知道资质这个概念本身。
- 条件/变化：同一现象，在凡人眼里是“口诀挑人、体质合不合”，在修行者眼里是资质分类；解释方式随说话人的见识而变。
- 影响：影响凡人角色的台词与判断、信息差、误判。

### 1.6 灵根与外貌、才智、能力无关；没测到的属性不等于没有
- 规则：有没有灵根、是哪种灵根，与长相、聪明与否、能干与否没有关系；测灵根测的是某几种属性，没测到的不等于不存在。
- 条件/变化：被选中的人可能是众人眼里最没出息的那一个，落选的俊彦与长辈难以接受；一人被断定无某属性灵根，多年后可能在别处显出修为。
- 影响：影响选拔结果的意外性、在场人的反应、人物对“测不出来”的判断方式。

### 1.7 修行资质与法术学习能力分离
- 规则：修行资质好，不等于学法术快；有人功法进境快，学法术却要苦读数月、半年只小成两种。
- 条件/变化：法术学习速度受古文功底、口诀理解、手法、法力是否到位、是否配齐材料等多因素影响。
- 影响：影响一个人实际会多少法术、斗法时能用什么、短板在哪里。

### 1.8 特殊体质自带硬约束、时限与发作条件，是天赋也是病根
- 规则：某些先天体质会提高某一大境界的突破成功率，也有的附带明确的身体代价与时间上限，如强行修真则经脉渐渐错位萎缩、两年内丧命；有的体质体内阴阳失调，毒、重伤、外力诱发都可能让它提前发作；有的体质出生时查不出，到特定年龄才发作，发作几次、几岁致命各有定数。
- 条件/变化：体质状态、丹药准备、年龄、功法进境、修炼速度、有无压制手段一起决定是否敢尝试突破、何时发作、能撑多久；修得越快失调越重，压制手段只能暂缓。
- 影响：影响突破时机选择、人物对自身前途的判断、寿命上限、修炼节奏、解毒与治病的步骤、收徒时要算的供养账、家属与本人的选择空间。

### 1.9 特殊灵体是争抢对象，也是破绽来源
- 规则：特殊灵体在入门甄选时会被多方争抢，顶级资质者不足百年结丹，是千年一见的尺度；体质本身也可能成为他人识破身份的线索。
- 条件/变化：体质越稀有，在场人的反应幅度越大——惊讶、拉拢、忌惮、算计同时出现；寻访者找了越久未果，见到时越急切。
- 影响：影响入门去向、比试与资源分配、资质者显露资质后的处境、后续纠葛的规模。

### 1.10 评价天赋不只看灵根档位，还看神识与用时
- 规则：收徒时除灵根外，神识是否天生强大、心性是否老实稳重，都是考量因素，神识天生强大者是传承特定功法的合适人选；所谓天才，落在时间上是“数百年从某一境界走到另一境界”，而非一句评价。
- 条件/变化：天赋越合传承所需，师父越愿意亲自测试、当场收下；心性不合，即使天赋好也可能只给记名身份或另派任务；用时越短、跨越的瓶颈越多，评价越高。
- 影响：影响收徒的门槛、师徒关系的起点、传承任务的托付对象、旁人对人物的估值、拉拢价码与忌惮程度。

### 1.11 资质可以后天补，但补法各有代价、上限与契合度
- 规则：灵根可后天洗炼、后天生成，也可用特制内丹代替所缺灵根，或用法器宝物代替灵根；三种补法效果、耗时、危险各不相同；改善资质的丹药对低境界者效果明显，对高境界者可能微乎其微。同一门神通，靠苦修得来的能一步步淬炼提升，靠直接吸纳现成之物得来的，威能固定、无法自行提升。血脉类资质分“精纯”与“数量”两个维度，体内残留的旧血脉是再吸新血脉时的隐患，同一血脉纯正与稀薄，地位与神通都不同。
- 条件/变化：洗炼过程最起码上百年才能真正转化完全，错过服丹后的转化窗口，下一次拿到丹药也未必赶得上；内丹代灵根效果比真灵根差一截，法器代灵根炼化耗时太久、危险极大；服丹者境界越高、原来资质越好，丹药边际效用越低；修炼方式越靠自身积累，上限越高、耗时越长，现成吸纳越快上手、越早触顶；精纯度越高、数量越多、领悟越深，血脉神通越强，残余越多、种类越杂，再吸纳的风险越大。
- 影响：影响丹药的真实价值与服丹时机、缺属性功法能否修炼、多属性功法能否大成、神通的成长空间与修炼时间分配、血脉类机缘的实际价值、人物为补资质愿意付出的代价。

---

### 1.12 体质定路线，感情不改路线
- 规则： 修行路线由体质与终点决定，同一体质在某一路走得通、在另一路走不通。
- 条件/变化： 体质与目标路线的适配程度变化时，路线的终点也跟着变——能走到哪一步、卡在哪一步，都会随体质而不同；感情深厚不会改变这笔账。
- 影响： 影响人物的去留、两条路的终点比较，以及离别时各方对未来的判断。

### 1.13 罕见天赋一测出，当场就有判断、去向与反应
- 规则： 罕见天赋被测出时，在场者会当场给出判断——这天赋意味着什么、将来能到哪一步、此人会归向何处。
- 条件/变化： 天赋越稀有，反应幅度越大；地位不同的人反应也不同——有的惊讶、有的语气变恭敬、有的转头报信、有的当场断言其根基情形与寿数。
- 影响： 影响天赋者的去向、身边人对其态度的转变幅度，以及后续围绕此人的争夺与安排。`,境界差与越阶:`
境界差是原文里最硬的一条尺子：称呼、地位、寿命、能不能看穿对方、打不打得过，都先按境界排；但同阶之间仍有高下，越阶也并非没有路，靠的是外物、克制、人数与代价。

批 15：终局把境界差拉到最大——同境界之间能差出数倍，上界来人反而要受本界压制。
### 2.1 境界定称呼与辈分，称呼跟着境界走
- 规则：修行界按境界深浅划分身份，不按入门早晚论资排辈；低境界者要称高境界者为长辈，哪怕对方年纪更小；境界一变，旧日师伯变师兄、旧日师兄变师侄、管事改称师叔。
- 条件/变化：境界一变，称呼、待遇、杂务负担、居住条件、资源配给随之变，突破当日即改口，不存在缓冲期；旧情不改变称呼规则；低阶见高阶，反应落在身体与待遇上——吓一跳、改口、退步、灵压被压倒，差距小到可交手时，反应转为警惕与试探。
- 影响：影响社交礼仪、资源分配、人物关系、态度对照、旧人重逢时的尴尬与疏离、见面场面的写法、谈判谁占上风。

### 2.2 境界差决定强弱是否“看得出来”，遮掩与侦察都有上限
- 规则：高境界者一眼能看穿低境界者的法力深浅与功法属性；低境界者看高境界者时只感到深不可测、当场紧张；遮掩修为不是万能的，神念强于遮掩者能看穿，弱于遮掩者看不出，看穿了也可能懒得提；神念弱于对方时，自以为“搜索过”等于没搜。
- 条件/变化：差距越大，看穿越容易、压迫感越强；差距接近时，判断越依赖法器、符箓、实战表现等外物；高阶修士对外自报修为通常只到大境界，不细报小境界与具体进度，问得越具体，回答越含糊；弱势方是否借助放大神识的外物、是否多疑复查，决定能否发现埋伏。
- 影响：影响人物是否敢动手、是否敢撒谎、是否敢谈条件、谈判底气、伪装与潜入是否成立、偷袭能否成立、情报的可靠程度。

### 2.3 境界差是降维打击，战力可换算成人数，但只是勉强
- 规则：修行者对凡人是压倒性优势；但修行者之间也有明确层级，同一大境界内分多层，七八层只是门槛，十层是常态，十一层是大高手；境界差要换算成“几个人打一个是什么结果”这类可比的说法；多名低阶修士靠法阵与配合，可勉强相当于一名高一档的存在。
- 条件/变化：层级、法器、符箓、法术掌握多寡、斗法经验一起决定实战胜负，境界不是唯一胜负手；差距每拉大一档，所需人数或代价呈倍数增长，到某一档后，人数再多也只是逃命；配合一生疏或法阵一破，换算立刻失效。
- 影响：影响战斗写法、人物是否敢越阶、是否需要借助外物、围攻与守城情节的战力评估、逃跑与求援是否合理。

### 2.4 境界等于寿命，寿元名义无限、实有定期死劫
- 规则：境界提升带来寿命成倍增长：凡人百余岁已是长寿，下一境界二百余岁，再上四五百岁，再上可过千岁；高阶修士名义上寿元无忧，实际上每隔固定年限渡一次大劫，一次比一次凶猛，不飞升早晚陨落。
- 条件/变化：寿命预期随境界提高而延长，年龄越大、越接近上限，突破的紧迫感越强；渡过的轮次越多，下一轮陨落比例越高，有延缓或渡劫之物者可多撑几轮。
- 影响：影响人物为何拼命、为何冒险、为何不愿等、感情与抉择的代价感、高阶人物的紧迫感、为何急于寻宝或收徒、为何愿付大代价换渡劫之物。

### 2.5 境界差影响“尊敬”是否存在
- 规则：尊敬只在实力相当者之间才成立；实力远不如人时讲尊敬是自寻死路。
- 条件/变化：实力差距、场合、是否有后台、是否有求于对方，一起决定一个人是恭敬、敷衍还是无视。
- 影响：影响社交姿态、谈判方式、人物是否敢翻脸。

### 2.6 小境界之差是量级之差，要写成具体数字与战绩
- 规则：相邻小境界之间，遁速、神念、战力差距可以接近一半到一倍；进阶后以一敌二击败同阶顶尖者，是境界差的直接证据。
- 条件/变化：境界差越大，低境界者正面取胜的可能越低；低境界者若要越阶，可信的写法至少借助宝物克制、阵法、地利、偷袭、联手中的一样，只靠气势难以成立。
- 影响：影响战斗的写法、越阶情节是否成立、人物对强敌的第一反应（避、谈、偷袭还是硬接）。

### 2.7 越阶胜负要写清凭什么赢、付了什么代价
- 规则：低境界胜高境界，须写清所靠之物（阵法、防护层数、宝物、克制链、对手失误）与所付代价。
- 条件/变化：所靠外物越多、代价越大，越阶越可信；空手越阶、赢后无损耗，可信度越低。
- 影响：影响越阶情节的说服力、胜负之后的伤势与后患、旁人对胜者的重新估值。

### 2.8 宝物克制链比境界排序更能决定战局
- 规则：高境界者空有一身神通，也可能因宝物相克而没来得及施展就落败；克制关系包括属性相克、神通相克、针对瞬移、针对肉身、针对精魂等。
- 条件/变化：克制方是否持有克制之物、是否知道对方弱点、克制之物能否及时发动，共同决定战局；克制链越完整，境界差被抹平的程度越大。
- 影响：影响战斗结算的合理性、人物准备克制手段的动机、战前情报的价值。

### 2.9 高境界修士难杀：击败容易、灭掉或困住千难万难，元婴离体是另一条生死线
- 规则：高境界修士一对一打败、重伤容易，取性命难，全力逃遁速度惊人；肉身毁了不算死，元婴出窍瞬移就走，要杀就得困住元婴；肉身被毁后元婴可逃出、寄身他物暂存、再夺舍合适躯体、苦修百余年恢复修为。
- 条件/变化：需三四名同阶围攻或厉害阵法才可能灭杀；元婴刚出窍即被宝物困住、无法瞬移时才会陨落；肉身被毁后没有数十年别想恢复元气，回去往往要夺舍，合适肉身难找、修为剧降；元婴能否逃脱，取决于追杀者是否备好克制瞬移的手段、是否及时封住元婴灵力，寄身之物只是暂存，不是长久之法。
- 影响：影响追杀与否的决策、杀人后要不要补刀灭元婴、战后“只剩元婴逃脱”的写法、杀人是否彻底、人物“死而复生”的可能性。

### 2.10 大境界突破要时间、必需品、禁忌与失败形态，收益与损耗一起算
- 规则：结丹要三至五年闭关、两种必需的阴阳调和之物、忌大喜大悲与争斗，失败是“三年毫无动静”；结婴前要静坐数日回顾人生、再领悟一月，天兆数样、心魔两波，靠定心丹药与安神宝物守住清明；冲击高境界时肉身先达标、元婴蜕变跟不上，照样功亏一篑；进阶带来法力、神识的涨幅，也带来肉身是否改善、渡劫烧掉多少宝物、是否还需他人相助等损耗。
- 条件/变化：必需品缺一样，成功率远低于百分之一；辅助之物每样一颗，多了反而有害；心魔越害怕什么越幻化什么，第一波恐惧、第二波美好；借来的外力临时壮大元婴，掌控不住就是失败的根子；涨幅越大，损耗与后患往往越大，肉身改善与法力增长不一定同步；有的高阶存在明明可以进阶，却因进阶需要特定仪式、或进阶后修为困居不前、或怕引动天地失衡而压着不升，压制越久，支撑越吃力。
- 影响：影响突破前的准备清单、突破失败的写法、突破后是“满血”还是“带伤上路”、下一阶段的修炼重点、人物是否敢冒险突破、境界停滞的合理性与突破时机的选择。

### 2.11 劫随境界变，天劫不是固定套餐，突破成败有可观测的天象判据
- 规则：低阶的劫多是雷劫，高阶的劫还包括心魔、天外魔念、定期死劫，劫的烈度一次比一次狠，大劫第一次就可能陨落；天劫分小天劫、大天劫等档位，周期与威力各有常例，但受劫者身份特殊时会出现异种雷劫，连见多识广者都认不出；冲击高境界时，天地元气会聚成灵云，灵云能落下与修士融为一体才算成功大半，落不下来就是尚无法操控天地元气；进阶后气机内敛、莹光内罩，他人一眼或神识一扫即可确认。
- 条件/变化：境界越高，劫的种类越多、间隔越固定、陨落比例越高；受劫者异界气息越重、修为进境越特殊，雷劫越可能偏离常例；修士准备是否周全、修为是否已到无法再寸进，共同影响灵云能否落下；突破的消息一传开，旧人会重新算计：拉拢、请回、忌惮、议论是否得了上古传承、要不要杀人夺宝。
- 影响：影响突破前的准备清单、突破时的险情写法、突破失败的后果、渡劫情节的写法、人物渡劫前的准备、旁观者对成败的判断、主角藏不藏得住实力。

### 2.12 高境界出手要付寿元与天地元气两笔账，还受禁条与约定约束
- 规则：高境界修士全力赶路、驱使灵宝、追杀、动手，都会触动天地元气、流失寿元；滞留低界的高境界者出手还要自压境界，否则精元流失、大限加速；顶阶修士之间有共同订立的禁条，违反者会扰乱秩序；族群之间的约定靠实力维系。
- 条件/变化：寿元越接近大限，修士越不愿全力动手；追杀拖得越久，亏损越大，越容易骑虎难下；实力对比变化，约定可能作废；新晋顶阶者一旦够格，就会被纳入约束，同时也被约束保护。
- 影响：影响高境界者是否出手、出几分力、追杀到何时收手、谈判桌上的筹码、顶阶人物能否插手低阶争端、人物“想管却不能管”的处境。

---

### 2.13 上界来人受本界压制，实力只剩两三成
- 规则： 来自上界的存在进入本界时，会受整界之力压制，法力与神通只能发挥出两三成；强行恢复全部实力要靠外物抵挡反噬，且次数有限。
- 条件/变化： 压制程度随其动用力量的大小而变化——动用越强，界面法则的反噬越重；反噬还会牵连与其纠缠在一起的旁人，本界生灵扛不住的部分，上界来人未必扛不住。
- 影响： 影响上界来人与本界顶尖强者之间的实际战力对比、追杀与围剿的胜算，以及旁观者判断其身份的依据（法则亲自出手镇压，就是其来历的铁证）。

### 2.14 同一境界是一条很宽的谱
- 规则： 同一境界内部战力可以差出数倍——顶尖者能与上古真灵争斗而不落下风、灭杀数名同阶也轻而易举；半步踏入下一境界者，也可能接不下顶尖者一掌。
- 条件/变化： 战力随功法、肉身、神识与宝物积累而拉开；一个弱族有一两名该境界强者即可立足，超级大族同境界者可达两位数。
- 影响： 影响势力格局的判断、越阶挑战的可信度，以及“同境界就不怕某种约束”这类经验之谈在神识悬殊者面前的失效。`,异象与异常:`
原文里的异象与异常从不只是一个“奇怪现象”：它一出现就有人要查、要扣、要试，查的手段、查到的程度、查不清之后怎么办，决定了它是悬念、是机缘还是祸根；反常本身往往就是最先响起的警报。

批 15：终局的异常都有形状——新界有天象、气味与毒，预兆有碎裂的器物。
### 3.1 异象出现后，他人的第一反应是查、是扣下，不是放
- 规则：资质、身体异常、器物异象出现后，在场者是否追查、追查多深，取决于异常的价值、查的人的能力与动机、以及查的成本；越是查不清，越要扣下查——留着研究、注入法力现出画卷、带走封印之物、留着不扔；放走有价值的人是最不可能的选项，有价值的人人人都要算计：抢、杀、拉拢、谈条件，总有一样。
- 条件/变化：异常越有价值、越罕见，越可能被留观、请人看、反复试验；异常越难查，越可能拖延、误判、付出代价；异象反复出现而查不清时，正确的走向是换查法、留人研究、下标记跟踪、暂时封印、找典籍或能辨认的人，而不是原地重复“查不清”；查不清的时间越长，代价与后患越大。
- 影响：影响异常是否被解开、人物是否被留下、是否被放走、是否招祸、异象情节的推进、后患何时爆发。

### 3.2 查法是试验与翻书，要有具体手段、查到哪一步、卡在哪一步
- 规则：查清异常靠低成本试验（先拿不值钱的东西试、再试关键性质、记录比例与期限）与查阅典籍（翻旧书、对照记载），而不是凭一句话下结论；查东西靠验血、验骨、读玉简、布阵试探、灵目观测；来源不明的器物初现异象时，持有者先藏好、怕失主找上门、怕被人看见，只敢在无人时偷偷试，反复观察多日才确认规律；认不出的东西，须泡典籍铺多日、花大笔钱、试多种手段才定名。
- 条件/变化：试验条件、材料是否齐全、典籍是否找得到、试验者是否谨慎，一起决定多久能查清、查到什么程度；灵目加大灵力也只能看到人形晃动——这是灵目的极限；阵旗实测要半个时辰；查的手段越对路，结论越快，手段不对或被克制，查不到也要写清“用什么查、为什么查不到、查的人付了什么代价、换了什么办法”；查得越久、花得越多，结论越可靠，急于定论，越容易认错或漏掉后患。
- 影响：影响宝物、功法、毒、异象能否被正确使用、是否被误判、是否被浪费、调查的可信度、“查不清”是否成立、得宝后是立刻用、收起来研究，还是死心放弃。

### 3.3 异常体质与毒素要有具体形态、大小、趋势与期限
- 规则：体内异常不是“中毒”两个字，而是有形状、大小、变化趋势与爆发期限的，如从一丝阴影长成豆粒大小的团块，并持续变大、自估两月内爆发。
- 条件/变化：形态与期限随时间推移而变；解法是否找得到、解药是否齐全，一起决定人物有多少时间、敢走多远。
- 影响：影响时间压力、出行计划、是否必须冒险求解、感情与抉择的紧迫感。

### 3.4 反常本身就是信号，不该出现的东西出现在哪就是警报
- 规则：深层之物出现在浅层、某地突然多出不该有的东西，说明该地出了状况；高阶存在一只不见、普通存在越来越少、一地没有中高阶兽类，都说明此地有更厉害的东西；显眼的好东西长期无人取走，说明取走它的代价或守它的东西超出了一般人的能力。
- 条件/变化：东西越不该出现、出现得越反常，背后出事的规模越大；反常越明显、持续越久，出事越近、规模越大；东西越好、放得越久，背后的坑越大。
- 影响：影响人物是否警觉、是否追查、追查的方向、是绕开、窥看还是硬闯、预警是否被重视、是伸手就拿，还是先查、先试、先问。

### 3.5 夺舍与吞噬受硬性约束，好处不能白得
- 规则：夺舍类行为受三个因素制约：对无资质的凡人躯体夺舍会崩溃；只有高境界向低境界夺舍才可能成功，差距越大越安全；一生只能夺舍一次，第二次元神会消亡。吞噬他人元神时，记忆、经验、情绪碰不得，轻则神智错乱、重则丧命；唯一能利用的是一点点本源之力，且几天就流失。
- 条件/变化：这三条约束与夺舍者的境界、目标躯体的资质、是否已有夺舍史一起决定夺舍是否可行、风险多大；吞噬者的承受力、吞噬量、是否有化解手段，一起决定收益与风险。
- 影响：影响附身、借体、夺舍类情节是否成立、代价多大、是否有人敢试、夺舍与吞噬类情节的收益上限，防止一夺舍就获得对方全部功法。

### 3.6 异常的解读要写推理链，误判一旦形成就会自己走下去
- 规则：修为判断要写推理链（功法→所需→上限），不是“感觉他很强”；识破卧底要从具体破绽看出来，储物袋里的东西不对，就是最大的疑点；一人之死可能不是监视暴露，而是功法反噬提前、急需精血压制，当事人误以为是监视暴露所致，双方就此彻底敌对——而对方根本不知身份已暴露。
- 条件/变化：同一个线索，不同人会推出不同结论；推断错了，双方会同时敲响警钟、彻底敌对；误判一旦形成，双方各自按自己的理解行动，敌对就成了事实，事后反思时才可能发现“早知如此绝不会那样做”。
- 影响：影响主角的判断是否可信、误判的后果、线索的埋法、冲突的起因是否站得住、主角要不要为误判付出代价。

### 3.7 传言会走样、夸张，天象是公共事件
- 规则：宝物传言会走样：真效是洗炼灵根，外面谣传成增寿、破瓶颈；主角名声靠敌方评价与逃回者的报信传开，敌方一句高评价比自己说一百句管用；大动静一出，全山、全城的修士都会出来看、议论、捡漏，突破、炼宝、渡劫的动静会惊动邻居，邻居可能搬走。
- 条件/变化：传言越传越夸张；当事人对此一律含糊带过，只说侥幸、功法正好被克制，拿信物证实身份即可；动静越大、持续越久，围观与传闻扩散越广，地点越隐秘，围观越少。
- 影响：影响外界对主角与宝物的认知、追杀与拉拢的动机、主角要不要澄清、突破选址、是否遮掩、事后传闻的版本与速度。

### 3.8 宝物与火焰的成分就是指纹，会出卖主人
- 规则：宝物、火焰、气息带有可辨认的成分与来历；精通此道者一眼就能认出，如火焰中混有一丝某宗独有寒焰、宝物上沾有一丝魔气、衣物上残留与某人相处过的气息。
- 条件/变化：认宝者的造诣越高、与该物渊源越深，认出的可能越大；宝物是否经过伪装、气息是否被遮掩，共同决定能否瞒过去。
- 影响：影响身份暴露的时机、宝物来历被追查的线索、人物“藏宝”是否藏得住。

### 3.9 危险要有前兆与代价，卜算有盲区与反噬
- 规则：大灾来临前有前兆（某地失联、异变、调兵、虫群激增），有代价（连败、丢领地、陨落），有后果（分族、自爆大阵）；卜算可示警、推演走向，但算不到被顶级宝物封印之人，算多了损寿元，算过头会反噬毙命。
- 条件/变化：前兆越早、越明显，准备时间越长，忽视前兆，代价越大；所算之事越重大、越涉高阶存在，反噬越大、卦象越残缺自相矛盾。
- 影响：影响灾难情节的铺垫、人物能否提前应对、战败是否可信、情报的可信度、卜算者是否敢算、算出的结论该信几分。

---

### 3.10 新地方先有天、地、气味与毒，再有人
- 规则： 进入新界面或新地域时，最先呈现的是天象、气味与毒性——几轮异色太阳、甜香空气、百里外能毒毙凡人的环境；阴煞浓到肉眼可见、凡人闯入会发疯的绝地；由拉车的异兽、乘坐的宝车、形如月亮的巨岛三层构成的海上仙岛。
- 条件/变化： 环境强度随深入而变化；毒性与异象本身就是该地的规矩，会先于当地人出现并决定外来者能走多远。
- 影响： 影响外来者的第一判断、当地势力对陌生来客的戒备程度，以及后文冲突的底色。

### 3.11 预兆出现时，当事人会立刻加码准备后手
- 规则： 以精血长期祭炼的预兆之物一旦碎裂，就是大劫将至的信号；当事人不会拿它算命，而是立刻增加准备。
- 条件/变化： 预兆应验的方式往往不是当事人以为的那一种——以为劫数在甲处，熬过去了，劫数却在乙处应验。
- 影响： 影响当事人在劫数前的布置密度，以及事后旁观者对“预兆灵验”的回望。`,灵石与购买力:`
灵石在原文里是修行者的通用货币与修炼资源，但它的购买力从来不是一个抽象数字：首次出场在第 131 章，此前凡人世界只认银子与金子；一笔钱够不够，全看买什么、在哪买、买家是谁、处在哪个境界与地域。

批 15：终局的每一笔大账都有来路与去向，数字本身就是取舍。
### 4.1 灵石的定义、用途与等级；首次出场在第 131 章，此前凡人世界只认银子金子
- 规则：灵石是充满灵气的石头，三大用：打坐时吸纳灵气加速修炼；布设法阵；施法时补充法力（握一块可强行施展原本无法用出的超等级法术，是法力大损后立即恢复的补品）。分低、中、高、超四等，另有五行属性与稀有风、雷属性；因巨量损耗、过度开采、矿脉稀少，成了珍贵的奢侈品与修行者独有的流通货币。高阶灵石可布上古奇阵、可在突破瓶颈时提供臂助，势力暗中输送的百余块高阶灵石，是用来掌控岛屿、发展势力的布局；极品灵石吸一口可省半月打坐，整块吸净可省十年苦修，但持有者通常收起来，只留在突破瓶颈的关键时候用。
- 条件/变化：用途与等级随修行者的境界、法阵需求、施法需求而变；稀缺程度随开采与损耗而变；灵石数量、输送目的、失窃后果共同决定其分量，一次收几十块已是大手笔，市价是面值的倍许；持有者当前是否卡在瓶颈、是否有其他补给，共同决定极品灵石是现在用还是留着。
- 影响：影响修炼速度、法阵成败、斗法续航、交易标价、灵石失窃情节的严重程度、势力布局的写法、顶级资源的分配与突破时机的选择。在批 01–03 的凡人世界，钱的尺度是银子、铜板，修行者与凡人之间的大额交易论千两黄金；灵石直到第 131 章才首次出场，此前凡人世界没有灵石。

### 4.2 灵石物价有具体价目表，不是抽象“有钱”
- 规则：价目示例：一打初级下阶空白符纸 1 块；初级下阶成品符 1–2 块；初级中阶符 6–10 块（防御比进攻贵）；某中阶防御符 9 块；某上阶飞行符 30 块，攻击/防御类上阶符 50 块；某初级咒决大全 90 块；某水系符法基础 60 块；某基础功法全本 2 块；某法宝残片喊价 20–30 块。
- 条件/变化：价格随品阶、种类（攻/防/飞行）、稀缺、行情而变；同一物品在不同时机价格不同。
- 影响：影响“手里有多少灵石能买什么、不能买什么”的判断，避免空泛的“足够另找机会”。

### 4.3 低阶弟子的收入账：月入、日用、年结余
- 规则：普通低阶弟子平均每月 3 块低阶灵石；个别因受赏识月奖从 2 块涨到 5 块；低阶弟子一年工作挣二三十块，攒下寥寥几块。
- 条件/变化：收入随杂务种类、上司赏识、是否受罚而变；支出随传送、浏览典籍、复制、摆摊、买器物而变。
- 影响：影响一笔灵石是“巨款”还是“零花”、人物能负担什么、攒钱要多久。

### 4.4 十八块下品灵石的购买力标尺：买不到筑基丹，连传送都付不起
- 规则：十八块低阶灵石约等于普通低阶弟子半年收入；够看典籍十八个时辰、够摆摊十八天、够买两张中阶防御符或一打符纸加几张下阶符加一本基础功法；但买不起一件三十二块的丹炉、复制不起两份共二十块的典籍、换不来一件顶级法器、买不到筑基丹（筑基丹是门内秘藏重赏，未见灵石购买的先例）；按后期的价目，十八块不够法器基价、不够定金，只够租十几天寻灵兽；给天赋异禀者的这点钱，数额与事情不匹配，本身就是一种轻视、等于打发叫花子。
- 条件/变化：够不够取决于“买什么、办什么事”这个具体标的；没有标的，就无法判断够不够。
- 影响：影响开局资产是否合理、人物能否“另找机会”、交易是否成立、人物是否感到被羞辱、是否接受、旁人如何评价这笔钱。

### 4.5 兑率是账面价，不是成交价；高阶灵石量价倒挂
- 规则：一百低阶换一中阶是公认兑率，但没人愿意拿高阶换低阶，因为高阶可吸纳灵气的速度快得多，上阶对中阶同样如此；高阶灵石蕴含的灵力总量只相当于百余块中阶灵石，但上千块中阶来换也是有价无市，原因是纯粹的高阶灵石矿早已开采殆尽，现存只是偶然发现，不少上古厉害法阵必须用高阶灵石才能催动。
- 条件/变化：兑率写在账面上，成交要看双方愿不愿意换、急不急需；矿采尽则越用越少；普通法阵用高阶灵石催动威力凭空增加三分，斗法中握一块高阶灵石也可补充不少灵力。
- 影响：影响换汇是否成立、主角手里的高阶灵石值多少钱、交易谈判的筹码、法阵能否催动的门槛、缴获清单里有没有高阶灵石。

### 4.6 价格看时机与行情，对方急需什么才是价
- 规则：精进法力的丹药在选拔大会前夕有价无市，准备参赛的人十个里七八个卡在瓶颈；平时对修行者差一筹的丹药，瓶颈期凭数量能换飞行符与制符笔；千年灵草这类硬通货，初看不屑、细看失态、请人鉴定才确认价值；宝物换宝物，不标灵石价；同一样东西，品质远胜样品时，卖方可以要全部存货；同一件东西，不同买家出价不同，取决于买家要它干什么、有多急、有无替代。
- 条件/变化：价格随选拔临近、瓶颈人数、供求关系而变；交易会上没谈完的，私下再谈；同一份传承在不同人手里价值完全不同，对别人是绝路的东西，对有特殊手段的人只是花时间；买家越急需、越无替代，出价越高，买家只是顺手看看，出价越低甚至冷场。
- 影响：影响交易是否划算、人物是否该囤、是否该出手、谈判筹码、谈判的开价与让步、交易是否成交、竞价过程与谁最终得手。

### 4.7 稀缺物有价无市、等价交换，不是有灵石就能买
- 规则：顶级材料拍到七十多万灵石，个人身家比不过整个宗门，五十万就得放弃；稀缺材料要等价交换，拍卖会只出一小块，盟里也可能一块找不到；有的材料在本土早已灭迹，有灵石也买不到；对顶阶修士而言，延寿灵药比一两件灵宝更让人动心，顶级宝物与秘术的议价物是寒髓、万年玄玉这类东西，不是灵石。
- 条件/变化：卖方想换的是七级兽卵或传说中的另一种炼宝材料，买方没有就只能失望而归；宗门会倾家荡产抢拍，个人只能放弃；交易物的稀有度与对方的迫切程度（寿元将尽者最迫切）共同决定议价物从灵石滑向以物易物。
- 影响：影响拍卖的写法、主角能不能买到、买不到时的退路（去别处找、拿别的东西换）、高端交易的写法、人物“有钱也买不到”的处境。

### 4.8 小额灵石的购买力须写出来算一算，数额须与事情、身世、地域、境界匹配
- 规则：不同地域物价可差数倍至十倍以上；同一地域内，日常小账用低阶灵石，大宗交易用高阶、顶阶灵石；三十块低阶灵石只够买半件低阶材料、雇向导一天半，进城每天每人还要一块灵石；写一笔小钱时，须写清它能买什么、够住几天、够不够传一次送、拍完还剩多少，只写数字不写购买力，等于没写账；花了多少、剩多少、从哪来、到哪去，四样要写出来；同一数目在不同人手里分量完全不同：对小部落是全族极限，对高阶修士是问路的零头，低阶修士得数十块灵石就盘算冲瓶颈、立功再奖，百余块中阶灵石对高阶修士只是“另外一种补偿”，真正要的是稀缺材料。
- 条件/变化：地域修士数量、资源丰足程度、交易场合共同决定价码；物价标尺越具体（住店按日、传送天价、某果价值上千），数额的意义越清楚；交易规模越大，账目越要具体。
- 影响：影响灵石数额是否可信、人物“有钱/没钱”的实际含义、交易情节的尺度、读者对贫富与身家的判断、人物下一步是否捉襟见肘、账目情节的可信度与人物经济处境的连贯性。

### 4.9 大宗交易以万、百万计，入场与准入本身就要花钱，拍下一件就少大半身家
- 规则：拍卖会入场费按境界分档（元婴上千、结丹上百），黑市身份法盘上万一件，大宗材料底价数万、成交十几万甚至数十万，顶级仿制品底价数百万；一次交易花去十之七八灵石也要有数；拍品越稀有、竞价者越有针对性，成交价越高，买家身家越薄，拍完越被动；筹大钱时，卖灵药太多会惹人注意，改卖成品丹药，只卖两三次还不至于引人注意，卖不完还有最后的底牌。
- 条件/变化：拍品稀有度、竞拍者实力、场合规格共同推高成交价，底价与成交价两个数都要写；卖的次数越多、东西越扎眼，被盯上的可能越大，底牌越动用，退路越少。
- 影响：影响大场面交易的写法、人物身家的尺度感、账目是否算得清、竞价策略、是否让价、拍完后的处境、筹钱方式的选择与是否暴露身家。

### 4.10 灵石按品级与用途分层，传送与续航都是灵石账
- 规则：灵石分下品与极品等品级，用途分传送、采购、报酬、续航、布阵等多档，不同档的数额不在一个量级；重开跨界临时通道要事先传讯通知上界，每次打开消耗的顶阶灵石数量，即使多方联手也大感吃不消；超级传送阵的开启费用是倾家荡产级，非普通灵石能驱动，连高阶存在都用不起，使用权还须多方共管与更高存在背书；傀儡久战耗灵石，耗尽即哑火失能、可被俘获，高阶傀儡灵石消耗是普通傀儡数倍，只能用特定属性灵石驱动。
- 条件/变化：用途越高阶（跨大陆传送、大宗拍卖），所需品级与数额越高，日常小额交易则用低品级；距离越远、传送者越多，费用越高，无背书者即使有钱也未必用得上；战事越久、傀儡越强，灵石烧得越快，备用的灵石越少，哑火越早。
- 影响：影响一笔钱够不够办某事、人物是否付得起、是否要卖东西凑钱、远行是否可行、人物为借传送阵愿付什么代价、是否另寻他路、久战是否打得起、傀儡何时失效、是否会被夺走。

### 4.11 交易场的规矩：喊价要负责，大店先验实力，管制越严暗价越高
- 规则：交易场上喊价即承诺，身上只有两块却喊价二十块，差点被高境界者当场打死；大店铺的规矩是先证明买得起，再给看最好的货，亮出千年灵草后才看到镇店之宝；限量、登记、盘查的管制物资，明面限量供应，暗地里却大量出售换取天文数字资源，规矩与潜规则并存。
- 条件/变化：喊价的可信度取决于身上实际财力、对方是否验资、场合是否有规矩约束；能看到什么货，取决于买家亮出的财力、信誉、是否请得起鉴定；管制越严，暗价越高，管制者自己参与暗销时，价差越大。
- 影响：影响交易谈判、人物是否敢虚张声势、是否会被当场揭穿、交易流程、人物能否买到好东西、是否会被盯上、物资的真实流通量与买到的代价。

### 4.12 每笔灵石账都有来路、去向与买完之后的余量
- 规则： 大额花费的数目背后总有来路（多年积蓄）与去向（买了什么、还剩多少、剩下的够干什么）；拍品价格会一路从千万抬到上亿、再到数亿，买主买下重宝后家底大半已去，后面的拍品无缘、归途也不太平。
- 条件/变化： 买了这一件，就买不了下一件；为争最后一件压轴，有人会特意留钱放弃前面的竞价；同一件宝物的价值按各人所需而不同，有人眼中无价之物，在另一人眼中不如一张抵挡天劫的符箓。
- 影响： 影响买家的后续选择空间、归途的风险，以及旁观者对其财力的判断。`,功法:`功法不是一张写着威力的卡片，而是一条有门槛、有代价、有来路的修炼路径：它挑人、要时间与资源、常常残缺、未必能买、改了路径还会生出新路。以下因素一起决定一套功法能不能学、学到哪一步、值不值得学。

批 15：终局的功法不再是货物，标价是经历、条件与人情，修炼则以万年计。
### 5.1 功法分三类，选功法先问你要什么
- 规则：功法按威力与效果分三路：神通强、精进慢；精进快、基本无强力自保手段；顶阶兼两者之长、但条件多、困难重重、修炼过程十分危险，一不小心万劫不复。
- 条件/变化：自知某一大境界无望者多选第一类；想进军更高境界者多选第二类；非资质远超他人者修第三类与自杀无异；师长会倾向推荐，但最终由修士自己选。
- 影响：功法的取舍、主角的长线、功法与人物目标是否匹配。

### 5.2 功法挑人、有结构、有代价，新东西登场要交代构成、代价、短板、来历
- 规则：同一套功法，有人两个月练到一层顶峰，有人半年毫无所成；功法有层数结构，层数越高，代价与收益一起变；新功法、新宝物、新杀招出现时，构成、代价、短板、来历四样缺一样就是凭空掉下来的。
- 条件/变化：练不练得成取决于体质是否合、是否忍得了代价、是否有资源支撑；代价要写成具体的数与补偿，如每升一层多流失一成新炼法力，同时扩经展脉、法力比同阶深厚。
- 影响：功法是否适合主角、练到哪层、付出什么、能得到什么能力、新东西登场是否可信。

### 5.3 修炼是时间＋资源＋经脉代价，以发丝计
- 规则：数月苦修才得一丝进境；运行多一个大周天经脉就可能破裂；珍贵药物耗尽，进度立刻停滞；高阶功法须神念与肉身双达标，修炼动辄上百年、参悟数百年，大成有天象，不达标者爆体而亡。
- 条件/变化：进度随时间投入、药物供给、经脉承受力而变；资源一断，进度即停；条件越苛刻、时间越长，练成者越少，强行修炼反噬越重。
- 影响：修炼速度的真实感、资源断供的后果、冲关的风险、是否值得投入。

### 5.4 功法不完整是常态，缺什么要写清，后续靠找
- 规则：师父给的口诀可能只有前几层，后面还有，但拿不到；残缺功法缺关键口诀、缺非主修神通，出现时须有解释（物主不愿张扬、残缺才流出）；功法不完整是常态，缺的部分在哪、怎么找，是后续的线。
- 条件/变化：缺失的部分能否找到，取决于是否有人留后手、是否敢翻、是否有线索；缺得越多，价值越低、风险越大；缺口诀的部分越关键，越练不成。
- 影响：功法上限、人物是否要寻访、是否要另投他门、买家是否敢买。

### 5.5 冷门功法有来历，不是弱才没人练
- 规则：某冷门剑法有三不练：真气略有小成者不能练、无大毅力者不能练、无天赋者不能练；数十本秘籍全是同一剑谱的不同招式；创立者是功力被废的长老，数十年搜刮小门派秘籍自创；练成要十年八年。
- 条件/变化：没人练的原因是条件苛刻、耗时太长，而不是功法本身弱。
- 影响：“没人练的功法”怎么写、人物是否敢练、练成要多久。

### 5.6 功法买卖分三层，不要写成单一通则
- 规则：第一层，根本传承不卖：丹方、秘术这类立足根本的东西，拿再多灵药宝物也不换，秘术只传不卖，核心秘术宁可切磋也不卖。第二层，残缺功法载体可流通：缺关键口诀、缺非主修神通的残缺载体可以流出、可以谈价。第三层，学一次的资格可换：按价付钱或以未收藏的同种秘术交换，学一次、只一人修炼，不得私传他人与门徒，违者有执法者制裁。三层之外另有一个例外：初级基础功法可明码标价买卖，坊市里有专门出售初级法诀的书店。
- 条件/变化：东西越根本，越不进入交易；越是消耗品或边角、越是残缺，越能谈价；功法后半部须拿等价宝物换，换来的只是口诀与提炼法，不含亲手提炼，只换到口诀而无材料或无人指点，仍练不成。
- 影响：功法、丹方的获得途径是否成立，交易情节是否可信，人物为功法付出的代价。

### 5.7 功法不传人要有具体理由
- 规则：某功法后三层不传门下弟子，是因为弟子中数百年无人进阶到可接衣钵的境界，无人可接，留给他们只会惹祸上身；创功人自认留给外人反而有先见之明。
- 条件/变化：传与不传的判断标准是“有没有人够格”，不是“师父藏私”；够格的人出现，传承才可能交出去。
- 影响：传承的去向、师父的形象、主角得到传承的合理性。

### 5.8 捷径有三重代价：概率、天花板、神智，后期还会堵路
- 规则：速成捷径的代价要写全：三分之一机会结伪丹、终生停在初期、绝无下一境界可能，且煞气慢慢侵蚀神智、迟钝愚笨不可避免；另一类速成法可凭空多出数名高境界修士，但无真正寿元、丧失真正突破机会、修为停滞不前；借助单一灵气吸纳让功法大进的宝物，会变相削弱对其他几种灵气的感应，早期修为大进，到瓶颈时突破比其他修士难上倍许；靠外力灌体连升数级后，瓶颈会接连出现、连冲多次不果。
- 条件/变化：捷径的代价当场兑现或慢慢兑现；使用时间越长、依赖越深，后期突破越难；涨得越快、跨得越多，后续瓶颈越硬、经脉损伤越大。
- 影响：捷径是否值得走、走捷径者的结局、主角的取舍、机缘是福是祸的判断。

### 5.9 功法流言与事实要分开写
- 规则：“把某神识功法修到高层的人结丹更容易”是流言：父亲说三成，儿子说五六成；能当一教之主的本就是资质绝伦者，两者兼顾结丹没什么稀奇，可信性更低。
- 条件/变化：流言在高层间流传、数字逐手翻倍；当事人可能明知未证实仍去练，理由是“不管真假，练了总没有坏处”。
- 影响：功法评价的可信度、主角练不练的决策、读者对“提高几率”的判断。

### 5.10 功法有资质门槛、抵触与传承方式三道坎，最苛刻的条件可能藏到最后一步才暴露
- 规则：有的功法对资质有特殊要求，有的与修士已有功法抵触、拿到也练不了，有的靠传承法器植入体内、设打开条件、强取会自爆；有的功法前面的路都走得通，最后一步才发现需要某种近乎不可能的条件，创立者前面丝毫没提；功法与体质相克相生时，解法是具体的人、具体的秘术、具体的时间，有的功法练到极致会法力反噬、修为尽丧。
- 条件/变化：资质越不合、抵触越强、封印条件越苛刻，练成的可能越低；功法是否事先写明条件、修习者何时发现代价、补救上限有多高，共同决定人物是被困住还是及时止损；体质与功法越相克，反噬越重，有克制秘术与特定人物在旁，方可维持。
- 影响：“得到功法”是否等于“能练功法”、传承会不会断绝、人物修炼路线的选择、是否需要他人相助。

### 5.11 转修与拼凑功法风险未知，法体双修大成者寥寥
- 规则：原功法已到极致、无合适功法引导时，服灵丹会爆体；转修高阶功法有冲突风险，拼凑功法未经任何人修炼过、风险未知；法体双修大成后突破瓶颈几率远超普通功法，但古今大成者只有寥寥数人。
- 条件/变化：人物原功法进度、能否找到合适转修功法、是否敢赌拼凑功法，共同决定修行路线。
- 影响：人物功法选择的困境、修炼路线的转折。

### 5.12 炼体功法要写痛苦、锻体与时间三样
- 规则：炼体功法修炼时锻体极痛苦（血丝、青筋暴起、游走肿块），但锻体效果极强；突破时的痛苦要锻体功法才扛得住，光靠神念强大坚持不下来；炼体类功法修炼极痛苦，一次只能练一会儿，练多了经脉碎裂；速成类功法以寿元、修为、情感为代价。
- 条件/变化：修炼者是否修过锻体、肉身底子如何、能否忍受痛苦，共同决定能否练成；同一种功法有两种练法（体内灵力修炼 vs 外界灵力强行灌体），练法不同，适用人群不同；功法越强、越速成，痛苦与代价越大。
- 影响：炼体情节的写法、人物肉身强度的来源、突破时痛苦的合理性、人物能坚持多久、练成后留下什么隐患。

### 5.13 法术要配齐材料、看法力与施法时间，分神操控有上限
- 规则：某定神类法术须事先备好的法符，用市集买来的黄纸、按书上图案描绘，外表与示例完全一样，催动时毫无反应；某驱物类法术驱不动家具刀剑，也驱不动特定法器；战斗中正式念决施展中阶法术的机会太少，更多靠施法时间最短的下阶法术加法器符箓；结丹后大多放弃五行法术继续修炼，因为大威力法术修炼困难、施展繁琐，有这时间不如直接用法宝攻击；自学的高级法术施展速度惨不忍睹，真在斗法中使用，未等施法过一小半就早被同阶灭了七八次；神识功法分层可分十余个、上百个、数百个神念，但分心则法力停滞，炼气期同时只能操纵两件法器，分神只有筑基期以上神识充足才可支撑。
- 条件/变化：法术能否施展取决于口诀是否读懂、手法是否对、法力是否到位、材料与法器是否齐全；选择取决于施法时间、是否有同伴掩护、对手强弱、法力余量；有的地域研究出可瞬间施展的大威力灵术，低阶不用法器符就可力敌普通修士。
- 影响：法术学习的难度、施法失败的原因、人物要准备什么、斗法时用什么、是否贪大求全。

### 5.14 法术与宝物的克制关系，要写进战斗结算
- 规则：某敛气类中阶辅助法术可对抗探查类法术、收敛灵气隐匿藏身，对高境界者无效，是同阶高层间的对抗手段；佛光克魔影、雷霆克魔气、特定材料炼制的飞刀破魔罩、傀儡免疫毒雾——打高阶魔修不是比法力，是比克制链。
- 条件/变化：是否有效取决于双方境界差、法术品阶、是否被针对性克制；交战双方是否备好克制手段、是否知道对方弱点，共同决定战局；克制链越完整，境界差被抹平的程度越大。
- 影响：藏身、探查、反探查的写法，战斗结算的合理性，人物战前准备的价值。

### 5.15 逆天法术的代价写在明处
- 规则：还魂术施术者跌落一个境界，十有八九碎丹跌回筑基，此生无望；借阴气速成的合修之术代价是丧失重进轮回资格；寄神转生之术只完成一半就被迫使用，修为尽化、只剩神识可用、被困万年。
- 条件/变化：代价可能是当场兑现（跌境界），也可能是慢慢兑现（丧失轮回资格）；被救者剩多久、施术者付什么，要分开写。
- 影响：逆天手段用不用的决策、施术者的结局、主角对“速成”“逆天”的判断。

### 5.16 丹药等于配方加药材，缺一不可；丹药会失效，价值看时机
- 规则：数种丹药各有明确配方、功效；有人有配方但没药材，只能叹息；配制会失败，失败一次就是不知多少银子打水漂；某两种精进法力的丹药当糖豆吃两年，功法到十一层后彻底失效，服用再多也一丝效果没有；天材地宝有限，长成需数百上千年，修行者数量只增不减，原料渐稀直至灭绝，再经漫长时间和几次修行界大劫，丹药配方渐渐消失，只剩寥寥数种；某筑基类丹药炼制法写明必须用筑基期修士才有的先天真火加以淬炼才能成丹，找筑基期修士帮忙炼丹等于把秘密曝光给对方，后来地火取代先天真火，地火比先天真火更精纯高温、持久稳定，成丹率更高；某几种天地灵药是天地灵气幻化、天生自长的品种，没有种子，生长地方奇特，普通环境无法成活；服丹后须闭关三个月化尽药力，否则药力大散、功效大打折扣，筑基有最佳年龄，过了再筑基，修行路走不远。
- 条件/变化：能否炼出丹药取决于配方是否齐全、药材是否找得到、炼制手法与火候；药效随服用量、功法层数、体质而衰减，失效后需换更高级的丹药或另寻他法；配方存亡取决于原料是否枯竭、人口是否增长、是否经历大劫；炼丹方式随技术进步、门派条件、个人处境而变；筑基成功率与时机取决于体质、年龄、功法进境、闭关条件、是否赶得上其他机会。
- 影响：丹药获取难度、人物是否要寻药、是否要学配方、丹药是否无限叠加、人物何时必须换药、炼丹是否敢求人、技术变迁的写法。

---

### 5.17 功法换的是经历、条件与战利品，不是灵石
- 规则： 高阶功法与秘术的流转不经过坊市标价——有的换来的是别人亲历的飞升感受（成功与毁灭都有，每枚只能用三次、无法仿制），有的是以一场大战的胜果按约交付，有的以一句未明说的旧条件换来，有的出自拍场但价格以亿计。
- 条件/变化： 换来的功法自带限制——使用次数、万年苦修、极强的肉身与经脉要求；限制越重，功法的分量越实在。
- 影响： 影响功法在各方手中的实际价值、交易时讨价还价的筹码，以及“功法买卖”在世界里的可信度。

### 5.18 选功法补短板，闭关按多快能用上排优先级
- 规则： 手头同时有几门高阶功法时，取舍看的是短板与时效——攻击手段已够，就选防御类的；已有现成底子的提炼之法，就先练已经参悟大半的那门；玄妙但以万年计才能小成的，就往后放。
- 条件/变化： 功法的修炼时间随其层次拉长——初步小成也要以万年计，一般强者五六万年苦修也不为奇；但练成后脏腑可成存放法力的容器、法力剧增。
- 影响： 影响闭关的顺序、大战前的战力构成，以及“资质不算出众者也能把仙界功法练到极高境界”这类反差的成立。`,"跟随、收徒与结盟":`
跟随、收徒、结盟都不是一句话投靠，而是一笔谈出来的账：价码、约束、震慑、抵押、代价、退出条款缺一件都立不住。收人的一方各有各的图谋，被收的一方也要算自己的账，关系稳不稳，看的是账算得清不清楚。

批 15：终局的跟随与结盟都有书面形式——血誓、契约、分赃，一个都不能含糊。
### 6.1 发现好苗子后的反应是留人，不是放人
- 规则：发现好苗子后，留人的力度取决于苗子的稀有度、发现者的需求、能否提供名分与资源；反应可以是定名分、砸资源、隔绝保护，也可以是请人看、留观、争抢。
- 条件/变化：苗子越稀有，越可能被多方争抢、被许以优先待遇；苗子身上的异常越难解释，越可能引发查验与犹豫，但犹豫与放走是两回事。
- 影响：主角能否被留下、被谁留下、留下后待遇如何。

### 6.2 跟随要有价码、约束、震慑、抵押、代价与退出条款
- 规则：跟随不是一句话，要有代价（性命、元神、宝物）、仪式（誓言、禁神术、附牌、血咒文书）、控制（人质、种进元婴的禁制、精魂抵押）与期限（有生之年、坐化或飞升后自由、三四百年自行失效）；须写清价码（给了什么）、约束（家业在哪、跑了什么后果）、震慑（亮了什么修为），报酬分几期、管什么、不管什么、什么情况下走，都要写清；跟随的代价也可以写在功法与禁制里，不在口头上：所修功法留有克制后手，一个念头即可控制一身法力，或体质与功法相克须跟在特定人物身边至进阶方可摆脱。
- 条件/变化：跟随者交得出什么抵押物、宗门放不放人、跟的人有没有本事供养、跟了吃什么，共同决定跟随是否成立；缺一道关，跟随就不成立；跟随者越低阶、越无依无靠，价码与约束越重要；后手越强，跟随者越身不由己，自由的代价（修为大跌、苦苦挣扎）越大，越舍不得走；誓言要给两条路摆出来让人选，对方问清快慢与后患才答应。
- 影响：跟随情节是否轻飘、主从关系的稳固程度、背叛的代价、跟随是自愿还是被迫、能否离开、离开的代价。

### 6.3 收服人靠毒药加期限加盼头加现钱，控制是具体的四件套
- 规则：收服一个人的手段可以是四件套：先给毒药（一个月必须服一次解药，否则五脏六腑糜烂而死），再给盼头（办完事彻底解毒、还自由身），再给现钱（上百两散银让他办事）；控制也可以是毒药加期限加亲人威胁加监视：虫卵潜伏一年、一年后无解药就孵化吃光内脏、哀嚎三天三夜才死，再加亲人威胁，再加飞禽监视（比强弓利箭飞得还快）。
- 条件/变化：四件套缺哪一件，效果就变：缺盼头，人会铤而走险；缺现钱，人办不成事；缺毒药，人拿钱就跑；控制力度随毒药烈度、期限长短、亲人是否在手、监视是否严密而变。
- 影响：收服是否牢靠、被收服者是否忠心、是否反噬、被控制者是否敢反抗、是否敢逃、是否敢告密。

### 6.4 御下靠恩威并施，暴力控制最下乘、最容易反噬
- 规则：御下的方法论可以是：给人彻底解毒（不再每月给解药）、把得力手下长久寄放在他那里、同时警告“再换一位帮主也不介意”；自述是世上没有无缘无故的忠心与背叛，以暴力控制对方是最容易见效、也最下乘的手段，随时可能遭反噬，恩威并施才能长久。
- 条件/变化：忠心与背叛取决于恩、威、盼头、替代者的有无；只靠暴力，见效快、反噬也快。
- 影响：手下是否忠心、是否敢反、是否敢阳奉阴违。

### 6.5 收徒与收人要把真实动机摊开说
- 规则：师父给资源不是纯温情：看弟子像看一件稀世珍宝，目光里有贪婪、渴望；石室、好药、封谷全是为了自己续命；之前找了数百个孩子都不行，弟子是唯一能练的；收徒可能是贪图灵药、只给一粒突破丹，也可能是为培养自己的势力（消息、情报），拉人入宗可能是为宗门千年无忧，培养侍妾不只为双修，还要一个替自己管宗门的人；收徒、救人、拉人同行，须明说各图什么（救命换寻物、收徒换将来挡劫、指点换传承），做到哪一步才算正式、违约怎样。
- 条件/变化：投资的真意随师父的伤病、寿命、功法需求而变；弟子越是唯一解，师父越是紧张、越是舍不得放手；动机越坦白，关系越稳；动机藏着掖着，翻脸越快；收人之前要查来历，查到哪一段就断了、查到被放弃过的旧事。
- 影响：师徒关系是否纯粹、弟子是否该防范、何时翻脸、收徒动机的可信度、主角对拉拢的反应。

### 6.6 收徒要考验、要约定、要算清供养账；资质好也不收
- 规则：收徒先给典籍考验、约定见面时间地点，考验通过才考虑收下；特殊体质的徒弟要定期输入对冲灵力、大量服丹药，供养账要写清谁出、多少钱、做不到是什么下场；双灵根少女资质很好，当事人直言“不收徒弟”，理由是自己在修仙界还战战兢兢、无法自保，不能再带拖油瓶，改荐他人，给引荐信物与法器，成否看造化。
- 条件/变化：徒弟天赋与心性、师父的传承任务、供养成本共同决定收徒是否值得；父母帮忙作弊被发现，师父转脸就走；旧人游说回旧宗门当场被拒，只留一个危时相助的交易，并赠法宝与丹药作补偿；拒绝要配补偿，不是光说“不”。
- 影响：收徒是否只看资质、被拒者的去向、主角的人情账、收徒情节的分量、师徒关系的后续负担。

### 6.7 收徒可能是养着吃，动机要写清
- 规则：有的收徒不是传道，是看中徒弟的体质、精魂或血脉，养着等用；前几名弟子悄然失踪，就是征兆。
- 条件/变化：徒弟越合用，被吃得越快；徒弟越有利用价值，越能拖延。
- 影响：徒弟的处境判断、是否求救、求救时拿什么当筹码。

### 6.8 恩情与救命按价码还，不是口头道谢
- 规则：全部心血换一句“能力足够时”出手，承诺人明言“可能一辈子都没有”，对方接受的理由是“越是轻易不肯许诺的人，越会重视自己真心讲过的诺言”；报恩二选一：灵石，或跟回去双修恢复；高阶修士问路，留一对上阶法器作答谢；救命之恩的回报是长账——一枚丹药救命，可能要拿数十年手艺替人打下产业才算报完；救命换秘诀、救命换自由，都要当场开价，开价要拿对方非给不可的东西；救人之前先算账（救可能死、不救任务必败），救了之后当场回礼（丹药、宝物、折价），不白占便宜；救人先谈条件，再出手；救人前先看面相、袖口藏暗器，被救者恢复后立刻刀架脖子，救人之后被灭口是常态预期；撞见他人行凶，不出手的理由可以是无亲无故、对方自己有眼无珠把恶人当情侣，不为她拼命，但宝物出现，伺机出手；救另一人则是因为觉得能应付、二是想找个帮手，不是见义勇为。
- 条件/变化：承诺的限定词（能力足够时、可能一辈子都没有）是交易的一部分；失信的补偿是“条件任提”，不是道歉；恩情大小、回报者的本事、对方的需求共同决定回报的形态与时长；是否灭口取决于被救者的身份、秘密是否泄露、救人者是否还有利用价值；是否救、是否动手，取决于关系远近、自身实力、利益大小、风险高低。
- 影响：恩情的分量、承诺会不会兑现、主角欠下的人情账、救人是否划算、救人者是否敢救、救完是否要防一手。

### 6.9 去留要把两条路的代价都摊开说，离队要有追杀与代价
- 规则：跟随者是去是留，要算寿命、算名声、算闭关的时间账——留下可能虚度此生、离开可能无人敢娶；不逼当场拍板，缓几年再选也是一种写法；服透支类药物只剩数年寿命的人却要娶人，对方问“对方知不知道你只剩数年寿命的事”，其人脸色唰地变得苍白无比，半天说不出一句话；会后散修莫名失踪的警告不是空话，拒绝结伴后被撒粉追踪、半路截杀夺宝。
- 条件/变化：跟随者的寿元、名声、修炼进度，共同决定哪条路更划算；师父是否给出第三条路（如收为徒弟），取决于双方的情分与功法是否合适；感情的重量随寿命剩余、代价大小、是否坦白而变，不坦白，感情里就藏着一笔未算的账；离队风险取决于是否有人盯上、是否带了值钱东西、是否有人接应、是否走漏风声。
- 影响：人物去留情节的厚重感、感情线的可信度、人物是否敢离队、离队后是否安全、是否需要伪装与绕路。

### 6.10 拉拢是具体操作，拉拢人是谈价，不是谈感情
- 规则：拉拢可以是当众夸人、激得第三方说出不信任的话、再离间其与其他高层的接触；拉拢不成，转而破坏其与别人的接触；拉拢、分宝、许诺时，须写清开什么价、从谁那份里出、对方为什么答应；两家抢一人要当面竞价。
- 条件/变化：拉拢方式随拉拢者的地位、目标的价值、派系格局而变；价码越具体、来源越清楚，拉拢越可信；价码含糊，越容易反悔。
- 影响：主角是否被拉拢、被谁拉拢、拉拢后处境如何、拉拢成败、分赃纠纷、后续承诺是否兑现。

### 6.11 拒绝招揽要写理由与留口子
- 规则：拒绝不是嫌价低，而是写清志向与代价（不愿停留太久、不愿牵扯因果、怕分心）；拒绝之后仍可客气交流、留帮忙的口子，或降级成交（从加入万年降到大典出手一次）。
- 条件/变化：拒绝越彻底，留的口子越小；价码越高，降级成交的可能越大。
- 影响：拒绝是否得罪人、后续是否还有合作空间。

### 6.12 弱者抱团是临时小团体，平时自由、对外才统一行动
- 规则：法力最低的三人抱团，利是安全感，弊是人集中导致搜索面积少、灵药归属按实力、可能被当炮灰；发起者打的是浑水摸鱼、乱中取巧的主意；散修小团体由一人发起：往年独自参加交易会的散修因势单力孤常被大家族欺辱，所以自动聚集、自保；规矩事先讲清：除了和外部势力争斗时统一行动、听从指挥，其他时候所有人自由、任凭各自喜好。
- 条件/变化：联盟是否划算取决于人数、实力对比、目标是否一致、分赃是否谈清；抱团是否成立取决于是否被欺辱、发起者是否可信、规矩是否讲清。
- 影响：弱者是否结盟、结盟后收获多少、是否被利用、抱团后自由度、对外是否一致。

### 6.13 客卿挂名是虚名交易，权责边界与报酬要写清
- 规则：客卿长老挂名、无约束、遇事可出手，报酬是密术、亲炼符箓、传承秘术、数万灵石；也有花数百万灵石只买一个名号、人根本不在城里的虚名交易，双方都清楚是买震慑。
- 条件/变化：挂名者的实力、宗门的迫切程度、报酬的丰厚程度，共同决定挂名是否成交；立威要靠一场公开切磋，切磋的后果是势力范围的变化。
- 影响：人物与宗门关系的写法、虚名交易的各方算计。

### 6.14 契约的效力看立约双方的实力差，分身与化身会反噬
- 规则：血咒文书、精魂抵押、禁制等约束，对低境界者有效，对高境界者可能无效——肉身够强可自行炼化文书，神念够强可反吞夺舍者；文书上写的才是数，口头承诺不算数；身外化身是顶阶秘法，化身只是能自行修炼的高级傀儡，不是真正第二个人；合适躯体要身具灵根、肉体丝毫无损、低阶修士，百中无一；分神失败则自毁、神识不够则癫狂或心魔反噬而死；第二元婴有了自主意识就只剩一个能活，这是常识；但内斗归内斗，先一致对外、不给外人渔翁之利；化身会随时间产生差异、心魔诱惑，神通远超主体时可能反客为主，需定期施展归一之术消去心魔；器灵有自主意识、记得生前事，主动要求做法宝器灵的条件是生死在主人一念，目的是主人在进阶更高境界进入另一界刹那获自由；器灵只能在主人附近百里内活动，毁器则器灵烟消云散；分身自生神识、占据无主躯体后，结局不是它吞噬本体、就是被本体抹去神识；饲魔的仆从也一样，主人法力大损或断供精血饲养，立刻反噬。
- 条件/变化：受咒者肉身、神念、修为与立约者的差距越大，约束越可能失效；抵押物（精魂玉佩、信物、质押）被毁的代价要写清；分身神识强弱、本体能否压制、主人能否持续供养，共同决定反噬何时发生；唤出器灵对敌，器灵自己要耗精元，催得太频繁会自行溃散。
- 影响：契约情节是否成立、人物“签了就跑不掉”是否可信、夺舍与附身的胜负、分身能不能信任、主角要不要炼分身、器灵能不能当免费打手。

---

### 6.15 跟随要有契约、代价与违约后果
- 规则： 跟随关系从不只是一句话——有的全族以血立誓（利刃刺身、血色符文现于天空，违誓则血脉断绝）；有的签下契约（精血写名、分出一缕神念寄附、皮卷化青烟），条件包括定期献精血、死后神魂归属、飞升时必须带上对方；有的以千年苦差换自由，外加族中有难时出手相帮三次。
- 条件/变化： 契约的宽松写在纸面，真正的约束在签约者的心里；违约的代价从一开始就写明，越是重大的跟随，代价写得越具体。
- 影响： 影响跟随关系的可信度、背叛的成本，以及“跟随太轻”问题在世界里的根子。

### 6.16 结盟先谈分赃与人数，功法要人人有份
- 规则： 多方联手之前先谈分配——牵头者先选镇压所得的三分之一，剩余平分；若发现仙家秘术，所有人都能无偿复制一份；参战可以先答应，加入组织可以后谈；联手的前提是人数够不够，凑不够人，到场者也会立刻离开。
- 条件/变化： 联手的真实计划可能藏在影子里——前线是消耗品，杀手锏另有其人；事后能活几人、哪些帮手也在消耗之列，事先并不告诉所有人。
- 影响： 影响联手的凝聚力、战后分赃的纠纷，以及“以绝对力量逼退强敌”这类计划的可信度。`,宗门与势力:`
宗门与势力不是背景板，而是有钱、有规矩、有人执行、有内斗的活物：入门定身份，杂务是经济，选拔与试炼是血腥化的争夺，兴衰常常系于一人，大势力丢脸先封锁消息，小势力在夹缝里求生。以下因素一起决定一个宗门或势力是什么样、靠什么运转、什么时候会变。

批 15：终局的势力变化写成连锁反应，门派规模按制度生长。
### 7.1 宗门不是只看天赋的净土，关系与贿赂是硬通货
- 规则：举荐、塞银子得照应、靠亲戚直接进核心堂口、背后议论高层立刻被警告要面壁悔过，都是宗门内的日常；灵石矿由多方瓜分、小宗门向两家交双份赋税、守关执事收灵石私放人、战时入岛要验明正身（报姓名来历或出示信物），都是势力的具体形态。
- 条件/变化：关系与贿赂的效力随举荐人的地位、银子的多少、被议论者的权势而变；势力对比、资源分配、执事的胆子共同决定腐败与规矩的松紧；小宗门随便派几名低阶弟子应付抓差，是夹缝中的生存之道。
- 影响：入门是否顺利、待遇好坏、是否被穿小鞋、势力情节是否空洞、人物在势力夹缝中的选择。

### 7.2 入门即定身份，入宗有完整流程
- 规则：入门考验是爬山、比体力耐力，正午前到崖顶才进内门，过关七人，余者领银子遣送回家；记名弟子半年考核，不过就去外门；内门与外门待遇差别大；外门各堂也有三六九等，有的堂只收成名人物；入宗全过程五步：持入门凭证、接引人验令并带回、测资质（测出属性与上限）、掌门与管事议事拍板、领物（衣衫一件、飞行法器一个、日常精炼工具一套、刀剑各一把、储物袋一个）、见传功弟子（专管新弟子功法）、领杂务（新弟子可先熟悉一个月再领）；住处是石屋群空房任选，十层可搬去高处自建住处；入门甄选另有一套：两、三灵根或特殊灵体先站出，功法十层以上另走，其余人须经测试，基本七八层无希望，九层有点机会，问心符贴肩，十个问题，三个以上虚言不被接纳，看管药园每年上交定量药材即可；外门弟子要徒步穿越十万里极寒之地，低阶修士无法御器飞行，只能靠修为、法器、丹药抵挡冰雪极寒，冻毙者无数，但每年仍有大量低阶修士飞蛾扑火般投入；入岛要入岛令牌（一年只卖三十块、一年后失效），牌子既带路也让宗门随时掌握持有者行踪。
- 条件/变化：身份随考验结果、考核结果、出身而定，待遇随身份而变；每一步的顺利程度取决于凭证是否真、资质如何、掌门是否拍板、管事是否刁难；特殊体质会被多峰争抢，最后分到哪一峰要写；试炼路程的险恶程度、申请者的资质与决心、宗门当年的名额共同决定能否入门。
- 影响：主角开局身份、资源、上升通道、入宗叙事的详略、哪些流程该一句话带过、入宗后的日常义务。

### 7.3 宗门结构有数字：三阶弟子加管事加闭关高层
- 规则：某宗门弟子一万多人，炼气期占九成以上，筑基期只有数百人，结丹期寥寥数人，元婴期一人（九百余岁，已离谷周游列国）。弟子分三阶：未服筑基丹者杂务最多、地位最低；服过未筑基者管前者；筑基者单辟洞府、不用杂务、每年配发稀有材料与大量灵石，唯一义务是门派遇大敌时出手。管事是自知无望结丹的筑基弟子转任，掌门也是高级管事；真正决定门派生死的是闭关的高境界修士。
- 条件/变化：结构随门派规模、境界分布、闭关者是否在而变。
- 影响：宗门内部的权力、资源、上升通道。

### 7.4 宗门内部不是铁板一块：派系、交易、赖账、卧底、监察与票数
- 规则：掌门议事有人争吵、有人以权谋私、有人事后赖账；某高层后人测试不合格也照样入选，没人敢动其名额；某属性按门规直接保送；筑基类丹药名额可以私下交易；交易链是公开议事加私下交易加事后赖账：以七八块中阶灵石、灵符法器丹药加任意挑杂务换下丹药，事后以手头紧为由拖欠大部分物品，分走一半作封口；宗门内斗不只写两派吵架，要写谁是卧底、潜伏多少年、真正的目标是什么、谁埋伏谁、内应做了什么手脚；圣地大戏三重卧底，真正的目标不是颠覆三派，是救一株枯萎的上古灵根；宗门大长老要做大事（如开启禁地），监察长老可凭监察灵宝当面反对，要争取三分之二以上长老同意才能压过，事前还要调派人手凑票数。
- 条件/变化：派系斗争的烈度随名额稀缺、后台强弱、掌门是否划线而变；卧底的矛盾写在“肯什么、不肯什么”上：养他的人待他如亲子，他报恩的限度是分灵液、不让灵树被移走；内应把禁制威力做到不及平时十分之一；反对者的凭据（灵宝）、票数对比、事前运作共同决定大事能否通过。
- 影响：宗门是否像家、主角是否会被挤占、交易是否靠谱、宗门事件的复杂度、主角站哪边、内应暴露的时机、宗门决策情节的写法。

### 7.5 杂务是宗门经济，不是琐事开局；宗门克扣是常态，回应是装糊涂加记账
- 规则：低级弟子每月必须完成交付工作（监督矿工挖矿、坊市当执事、照看灵禽异兽、种植灵药），按月发低阶灵石；工作分配由管事说了算，不准挑拣，除非证明有专长或有人；某药园任务是公认最难的工作之一，前几任全搞砸、被罚不少灵石，每年靠抓签硬派；上司把交换物的大半吞没，只给中阶灵石两块、低阶灵石数十、三件炼制精良的法器和一些符箓；被克扣者装作不知，心里记下以后有需要再去拿。
- 条件/变化：杂务的轻重、报酬、风险随任务种类、管事好恶、运气而变；克扣的程度随上司的贪婪、被克扣者的地位、是否敢告发而变。
- 影响：弟子收入、时间、修炼进度、是否会被罚、主角实际到手多少、是否记仇、何时讨回。

### 7.6 选拔大会与险地试炼有完整规则，血腥化是资源枯竭驱动的
- 规则：某十年一度的选拔大会，筑基类丹药十年才出几鼎、千余颗，各派自己都不够，绝不外流，大会是唯一的对外口子；规则是报名要基础功法七层以上、四十岁以下（观骨术验真实年纪），七座擂台、两两胜进制、胜者进下轮直至剩十人，擂台死伤惨烈，上次死十几个十层修行者、一对十一层大高手同归于尽、八九层死者上百；十一层高手也要上台，门派眼里十一层只是资质普通、刚达入派要求，家族把他们留下、靠丹药硬提上来，是为直接夺丹药资格、另走捷径；某险地被风属性古禁封闭，每五年有五天衰弱期，数名高境界修士合力强行破禁可开临时通路，高境界以上修士被里层禁制挡住，低境界可进；最初各派秋毫不犯，灵药渐少导致争执、死人、撕破脸、鼓励抢夺，染上血色，近百年活着出来不足三分之一，重赏后不足四分之一；强行硬派无效，不愿去的弟子会敷衍、找地方躲到时间到再出来；重赏是报名即得一块中阶灵石加一件灵器，带出灵药按多少质量再奖，最高包括门内秘藏筑基类丹药，丹药分配按各派提供灵药多少按比例分配，所以各派拼命抢；险地五年后封闭六十年（灵气流失、灵药生长减缓），每隔三四百年封一次，真正恢复需封千年，但筑基类丹药关乎几大派兴亡，数百上千年无丹药则修行界生死存亡，家族散修都会离开，明知杀鸡取卵也要硬着头皮做；过了筑基最佳年龄再筑基，修行路走不远。
- 条件/变化：大会的血腥程度随丹药稀缺、名额争夺、家族策略而变；试炼的血腥程度随灵药枯竭、重赏大小、分配规则而变，重赏越高，存活率反而越低；是否等、是否冒险，取决于封闭周期、年龄、丹药存量、竞争烈度。
- 影响：选拔是否公平、是否值得参加、是否要拼命、试炼是否值得参加、是否要躲、是否要抢、是否会被派去送死、人物的时间规划、是否必须参加这一次、是否敢等下一次。

### 7.7 高层拿弟子命当赌局，许诺多半是空头支票；上层给下层的任务里藏着算计
- 规则：高层赌局赌注是稀有材料与妖兽内丹，赌局三项是灵药数量、质量、活着走出人数；赌局许诺是帮获胜的弟子统统重赏，贡献最大的筑基后被收入门下——许诺者心想多收三四个记名弟子是小事，随意安置、传点皮毛功法打发；上层给下层的任务不能只写表面说法，要写令里藏的算计：说是怕出危险、实是打草惊蛇、等人陨落后引路追踪；把下层当弃子用的人，出前每人施的追踪术就是饵。
- 条件/变化：许诺是否兑现取决于许诺者的诚意、兑现成本、弟子是否有后台；底层修士看穿算计后决定只做样子搜查、静等被召回；搜捕者把结丹修士当炮灰，炮灰自己也知道。
- 影响：弟子是否相信许诺、是否敢拼命、是否敢怒不敢言、任务的可信度、底层人物的行动、主角接不接任务。

### 7.8 宗门的底牌不是打赢，是打不赢也能把人藏起来；丢宝秘而不宣、丢脸先封锁消息
- 规则：某宗门总堂山腹有先天石乳洞，占山腹三分之二；某代门主擅长土木机关之术，把整座山峰变成天然大陷阱，开动机关整座山就倒塌、把峰上所有人埋葬；启动机关可让一座石殿消失、原地留下数亩大小、深不可测的大洞；宗门濒临大难时的应急之策，是精锐弟子藏进禁地空间、撕开空间暂时躲避；撤退要写清谁先走、谁断后、走去哪，目的写明是保全实力而不是消灭多少敌人；宗门丢了宝贝不公开，不是忘了说，是算过账：公开既挽不回东西、又损名头、敌人还不信，外界谣传的数量与实际可能完全不同；大势力丢脸（如灵兽失翎、宝物被盗）后第一反应是封锁消息、暗查，不是发通告；小势力会把大势力的动静误读成正魔开战，恐慌本身要写出来。
- 条件/变化：底牌是否存在、是否敢用，取决于传承年头、机关是否完好、是否到了同归于尽的地步；敌我实力对比、禁地容量、断后者的战力共同决定撤退是否成功；宝贝是否可追回、公开的代价（名头、敌人反应）、谣言的走向共同决定是否公开、向谁公开；丢脸的严重程度、封锁是否严密、周边势力的敏感程度共同决定误读的范围。
- 影响：宗门是否只是几间房子、谈判筹码、翻盘手段、宗门大战的写法、人物“死战到底”是否合理、宗门丑闻情节的写法、势力动向情节的层次感、误判引发的连锁反应。

### 7.9 宗门兴衰系于一人，大势一到各势力收缩自保
- 规则：一人成名，全宗跟着涨势，邻宗要么归顺、要么搬走；师父死后，徒弟的生意被挤压、被人追杀、每年上贡买靠山；强者灭宗不用亲自动手，仇家与眼红者会替他收尾；大劫将至时，各势力集中力量自保，不会放出手下精锐加入别处；缺人、缺到什么程度、拿什么补，都要写数字。
- 条件/变化：顶梁者的生死、宗门的仇家数量、邻宗的态度共同决定宗门兴衰的速度；衰败一旦显露，落井下石者绝不会少；劫难越近，自保越紧、支援越少。
- 影响：宗门兴衰情节的写法、人物靠山变化后的处境、求援是否有人应、守城力量是否充足、主角的处境。

### 7.10 正邪是功法风格，不是阵营标签；不同地域的修行路子不一样
- 规则：正派功法徐徐缓进、水到渠成、功法温和，但常打除魔卫道旗号干小人行径，多假仁假义伪君子；邪派功法力求法力突飞猛进、功法阴狠恶毒、投机取巧，随心所欲显真性，但随功法精进逐渐行为偏激、迷失本性、嗜血残忍；某一派既非正派也非邪派：千年前正邪对立，该派是不入流小门派，做墙头草，正邪大战后实力大损，被其余各派联手拔起、道统灭尽，如今功法就是当时正邪双方遗留的战利品；其他地方多流派并存，杀人夺宝灭族灭门是家常便饭，大多地方邪魔占上风；某草原法士结丹前不重法器，五行道术加土生秘术合成灵术，可与同阶修士抗衡、稍占上风；草原资源贫乏，法士抢灵脉；另一地域以妖丹为主料炼丹，灵药只是辅料、可替换。
- 条件/变化：阵营标签随历史、功法来源、行事方式而变，功法风格与人品不是一一对应；路子差异来自资源与环境：草原贫乏则重道术轻法器，海域妖兽多则丹道以妖丹为主料。
- 影响：人物是否可按阵营预判、功法是否决定人品、宗门中立的来历、不同地域人物的战力构成、主角到异地后的适应、资源争夺的动机。

### 7.11 散修的定义与地位
- 规则：散修三类人：破落修真家族的后代、无意中得了修仙功法自行进入修仙界的普通人、快断绝传承的小门户传人；修为大都不高，一般只能在炼气期徘徊；被修仙家族瞧不起，如同世俗间的富户看不上穷困潦倒的破落户。例外是某家族祖先原是散修，后侥幸进大派成正式弟子，族规有不准歧视散修的祖训。
- 条件/变化：地位随出身、修为、家族规矩而变。
- 影响：散修的处境、是否被欺辱、是否要抱团。

### 7.12 坊市、交易会、重要场所与城市不是背景板，要有产业、势力、规矩
- 规则：宗门藏书/藏宝处禁制层层、百余弟子巡逻、传说高境界者坐镇；进殿要担保人信物（以一年白工换担保玉符），每次例行检查；传送阵 1 灵石/次；二楼藏书一时辰 1 灵石、复制 10 灵石/份，书架却只有二三十本发黄旧书，多是世俗医药书；坊市五里内禁飞；一条街南端数十栋房屋（宗门产业，一小半自营、一大半租给修仙家族和散修），店铺卖原料、符箓、法器，另有专门出售初级法诀的书店、酒楼客栈；高境界高手常年驻守维持秩序；北端空地摆摊，1 灵石/天含保护；坊市繁荣靠地理位置（邻他国，他国修仙者常来）加鼓励外来者的措施；某交易会五年一次、专为小辈们开办，往年总共只有数百人，选拔会前夕聚集上千人，广场上全是十几、二十几岁的年轻人，连一个三十许岁的人都看不见，主持者凭主办者身份才能露面；某入门凭证是几大派奖给立下巨功的修仙家族之物，持令找上发令门派，效果等同于选拔会最后胜出者：获筑基类丹药与入门资格，可被各修仙家族互相转让和交易，发令年代可追溯到很久以前，发令的修仙派认令不认人；每座城要写产什么、谁坐镇、有什么禁制、有什么市场（拍卖会、奴隶塔、传功馆）、有无传送阵；运输命脉、立足根本的资源（代步兽、矿脉、秘术）不对外出售，不卖的原因不是价格，是“卖了就站不住”。
- 条件/变化：能否进入取决于是否有担保、是否付得起费、是否通过检查；繁荣程度随地理位置、秩序、租金、保护而变；规模随选拔临近、年份而变，参与者年龄受主办方限制；凭证的价值随发令门派、是否被转让、是否被夺走而变；产业越特殊、坐镇者越强，城的地位越高；禁制越严，进出越难；资源越关乎立足，越不卖，外人出价越高，越说明不能卖。
- 影响：知识获取成本、人物是否进得去、是否值得花钱、交易是否安全、能否摆摊、能否买到东西、交易会的氛围、能见到谁、能换到什么、入门途径、凭证是否会被图谋、是否会被抢夺、人物进城后的见闻、交易、冲突与脱身方式、人物能否买到关键资源、是否须另寻他法、是否会起冲突。

### 7.13 势力有立场与算计：站队要交投名状，强弱要被压制
- 规则：高阶修士不是想出手就出手：毒誓封顶，大战只能限制在结丹期水准；传送要先表态站队；大势力会布手段削减弱势一方的修士、打压正魔哪边强；援军要四大势力平均出人，防的就是借刀杀人；宗门拉人可能是为千年无忧，拉拢者本人寿元将近、受伤后元气损耗无法靠打坐弥补；拉人之前派弟子潜入查来历，查到哪一段就断了；请人入谷也要防反客为主：请的不能太强，地址和破禁法要攥在自己手里；大长老之位不是奖励：拒绝的理由可以是四条——一心修炼不愿被干扰、经常长时间闭关无暇管理、半路加入熟悉的人没几个、再逼就离开，最后以承诺作交换；职位附带义务：占岛宗门从此有义务共同看守封印法阵，宗门帮你收集材料，是拿战功抵的账；进阶大典、双修大典到场者以百计，千余年来最大庆典；典礼的戏不在仪式本身，在谁来了、谁没来、送了什么、求了什么；不请自来的中小宗门与散修是来攀交情的。
- 条件/变化：两名高阶修士判定凶手是同阶就不追，理由是惜命，不是讲道理；停战是第三方抄了后路，不是打累了；被拉拢者拒绝高位时要写拿什么交换：以“保宗门千余年兴盛”作交换；被放弃过的弟子不会回去，当年当诱饵的旧事就是不回去的理由；主角的声望、典礼的规格、宾客的图谋共同决定典礼上的交易与站队。
- 影响：高阶 NPC 的行动自由度、主角能不能请动高阶者、战争的走向、拉拢的可信度、主角接不接受、旧宗门与新宗门的关系、主角被推上高位时的反应、职位的代价、宗门资源的来源、典礼情节的写法、人物声望的兑现方式。

### 7.14 战争靠收买内应、征调体制、时间账与第三方；大城戒严与高层议事是组合动作
- 规则：灭国先收买内应再偷袭；征调违抗灭族，逾时罚灵石或废法力，逃往他国终生追杀；一年相持战筑基损数百、结丹一个没少；大战要写援军几时到、必须几时打完，城破要写守多久、主力撤到哪、新城一夜建成；大城戒严是封锁加盘查加消失的组合；高层议事是各说各话加一人献策加传音留一半加大人物拍板的组合；大战之后，顶阶修士出面定罪（惹祸的势力没有必要再存在）、划界（外来者以后少派人来）、封山（召集大小宗门把出事之地重新封起来），不是打完就走。
- 条件/变化：暗桩启用失败反成诱饵；谈判起价要三分之一土地，落价后得两国安置、凡人迁居、三大势力各划区域补偿、败方须全力抵挡第三方；事态越严重，戒严越严、议事越分歧；拍板者越强，分歧越快收口；祸事的严重程度、肇事者的身份、各方势力的态度共同决定收尾的力度。
- 影响：战争的写法、主角在战争里的位置、停战的原因、大事件的写法、主角能否打听到消息、决策是否透明、大战后情节的完整性、人物“打完就散”是否成立。

### 7.15 势力之间：小族依附或远遁，两族看中一人要排队，敌方内部也互相拆台
- 规则：小势力的活法只有依附或远遁；大族联手可与强敌一战，单族远弱于强敌；同时有两家看中某外族人，只有等其拒绝先发出邀请者，另一家方可再邀；但在重宝面前，规矩也可能不被遵守；敌对势力内部三个人三本账，互相瞒、互相拆台；联手者互相防备，怕对方独吞；高层办事是开会、分工、互相提防，不是单个人拍板；世界大事只在高层流传，对下保密是怕先乱，谁知道、谁不知道、为什么不让下面知道，都要写清；传承之地的位置会外泄、岛内有探子、刚换位置又被知道，安全靠不断换位置与清查，不是靠一处险地。
- 条件/变化：小族越弱，依附越迫切；大族联手越紧密，抗衡越有力；所争之人越重要，排队越容易被打破，规矩的约束力随利益大小而变；利益越冲突，内斗越明显；外部压力越大，内斗越被压住；大事越严重，知情层级越高、保密越严，走漏越早，乱得越快；位置越重要，探子越想知道，换得越勤，暴露越快。
- 影响：小势力的站队、求援、大族的拉拢与吞并、拉拢的顺序、是否起冲突、谁先得手、敌方行动是否协调、主角能否利用内斗、战局走向、人物能否提前知道灾难、是否被蒙在鼓里、传闻的版本、传承之地是否会被攻破、内部是否可信。

### 7.16 离开一个势力：先震慑、再交易、再走
- 规则：离开可以分三步：先震慑对方、再谈交易（拿东西换平安离开）、最后对方公开宣布已离开、不知所踪。
- 条件/变化：离开方式随双方实力、是否有把柄、是否需要公开宣布而变。
- 影响：影响离宗是否顺利、家人是否受牵连、是否会被追杀。

### 7.17 低阶弟子的性命在上位者账本里不值钱
- 规则：上位者对低阶弟子的失踪、伤亡可能“懒得再问”，因为在其账本里不值钱；这种冷漠本身就是人物与势力的写照。
- 条件/变化：弟子越低阶、数量越多，越不被在意；弟子越有特殊价值，越被重视。
- 影响：影响势力内部的人情冷暖、人物是否敢拿低阶弟子当炮灰。

### 7.18 势力崛起是一串连锁变化，门派规模按制度生长
- 规则： 一个弱族在百年内跃升为最惹人注意的势力，靠的不是一场大战，而是一串连锁——顶尖强者回归、弱族依附、敌族迁走、他族结盟、顶阶功法与珍稀宝物悄悄流出、卡在瓶颈者纷纷进阶、后辈中出现特殊体质的天才；源头只在一处。
- 条件/变化： 门派的规模按制度生长——每隔十来年扩充一次，数百年达普通大宗规模，数千年后高阶弟子层出不穷；没有固定领地与人口的松散组织，遇强敌时则化整为零、转明为暗，反而跑得掉。
- 影响： 影响各方对势力消长的判断、依附与结盟的时机，以及“跑得掉本身就是实力”的成立。`,"人物内核→行为":`
人物不是往身上贴规则，而是先立住内核——他是谁、经历过什么、想要什么——再从内核里推出他会怎么做。同一件事，不同内核的人用不同的办法；手段要单独定，手段就是人；变与不变，都要写出理由与代价。

批 15：本批解剖只留“长期积淀→行为”的因果链——行为从积淀里长出来，不是贴上去的。
### 8.1 行为从长期积淀里长出来，不是贴上去的
- 规则：人物的手段、说话方式、怕什么，都从“他是谁、经历过什么、想要什么”里推出来；同一件事，不同内核的人用不同的办法。
- 条件/变化：积淀越深、经历越特殊，行为越独特；积淀越浅，行为越套路；实力涨了，谨慎未必减。
- 影响：人物是否立得住、是否与其他人物区分开、旁人能否凭行为认出是谁。

### 8.2 做事的手段单独定，手段就是人
- 规则：内核定了人是谁、怕什么、怎么说话，还要单独定他做事的手段：有人行事狠辣、亲自动手；有人不善出面、总在幕后操纵；有人靠嘴皮子化解厮杀、组弱者联盟、溜走保命；有人靠傀儡先探路、自己永远跟在后面；有人靠情报与推算坐镇中枢、不亲自上场。
- 条件/变化：手段随经历、功法、性格、处境而变；同一件事，不同手段的代价与结果也不同；换了手段，人就变了。
- 影响：人物出场时的辨识度、同一事件的不同解法、旁人对他的预判。

### 8.3 高阶人物的手段从他自己的功法和经历里长出来
- 规则：境界高说明经验丰富，用的东西不能太平凡，一定要有区别：载具、遁法、杀招、法宝都从他自己的功法和经历里长出来；每个人逃命赶路的办法都不一样。
- 条件/变化：修毒功者化毒雾、修血道者燃精血、有翅膀者借翅膀、有符宝者借符宝；底牌一件一件往外掏，每件都有来历与代价。
- 影响：高阶人物是否千篇一律、旁人认不认得出某人的手段、斗法的写法。

### 8.4 链条一：长期处在底层、多次靠算计脱身 → 藏、试、骗、留后手
- 规则：长期处在底层、多次靠算计与伪装活下来的人，行为模式会稳定为藏（秘密靠物理隔离加别人不敢惹你）、试（宝物先拿低成本的东西试、再试关键性质）、骗（顺着对方的误会往下演）、算计（先震慑再交易、动手前先让对方自己撤掉防护）、留后手（给人留药、给人留东西换平安）。藏起来的东西比拿出来的重要：藏什么、能换什么、为什么不换、被人看破了怎么办，都要写清。
- 条件/变化：谨慎程度随秘密的价值、暴露的后果、对手的强弱而变；对外人越铁血，对亲近者越留一手；藏的东西越值钱，越不轻易示人。
- 影响：人物遇到宝物、遇到强敌、遇到谈判时先做什么、后做什么；谈判的筹码、脱身的余地、剧情的反转。

### 8.5 链条二：长期被轻视、靠毒与算计上位 → 表面和善、暗地截杀
- 规则：长期被轻视、靠毒与算计谋生的人，表面可以是正气凛然、爱打圆场的好人，实际是截杀主谋；反转的证据不是一句台词，而是暗地里的动作。
- 条件/变化：伪装的厚度随目标的价值、暴露的风险而变；是否翻脸取决于是否有实力翻脸，没实力时演戏就是策略。
- 影响：人物是否可信、是否只看表面台词、是否要看他暗地里干了什么。

### 8.6 链条三：实力最弱、靠嘴皮子谋生 → 组联盟、撮合合作、浑水摸鱼
- 规则：实力最弱、靠嘴皮子谋生的人，行为模式是组联盟、撮合跨门派合作、分析利弊、把中心区之外的珍稀药材一扫而空；其底线是没必要为根本落不到手里的东西赔命。
- 条件/变化：是否结盟、是否合作，取决于人数、实力对比、分赃是否谈清、是否可能被当炮灰。
- 影响：弱者如何生存、联盟是否可靠、分赃时是否会动手。

### 8.7 链条四：大限将至、数百年苦修无果 → 只看死前怎么收尾
- 规则：苦修近千年、大限将至的人，进阶的渴望会压过家族、宗门、道义等原有立场；寿元只剩数年的人，不争虚名，只争一线生机；劝别人也只劝不要再牵扯、一心苦修、把虚名让出去卖个人情。
- 条件/变化：寿元剩余越少、进阶希望越渺茫，变节的可能越大；对方开出的进阶条件越具体，变节越容易发生；赌一把突破时，三成把握、寿元将尽才值得赌。
- 影响：人物背叛情节的动机是否成立、老辈人物的谈判姿态、突破情节的赌性。

### 8.8 链条五：长期被困、被压制、被利用 → 一获自由先夺回控制物
- 规则：长期被拘禁、被他人扣着本命之物的人，获自由后第一件事仍是夺回控制物；被盟友抛弃后，投向另一方的速度很快，因为“不信又能怎样”是认命不是忠诚。
- 条件/变化：被困时间越长、被压制越狠，夺回控制物的执念越强；盟友是否先弃她于不顾，共同决定她转向哪一方。
- 影响：人物投靠、认主情节的动机、忠诚度的判断。

### 8.9 链条六：身患有明确时限的体质、至亲为救自己而死 → 以全部心血换一句承诺
- 规则：身患有明确时限的体质、至亲为救自己而死、只剩报恩一件事的人，会把全部心血赠人，只换一句“能力足够时”出手的承诺；不催不逼，只讲道理；识人的标准是“越是轻易不肯许诺的人，越会重视自己真心讲过的诺言”。
- 条件/变化：承诺的分量取决于许诺者的性子、承诺的限定词、报恩者的处境。
- 影响：报恩情节的分量、承诺会不会兑现、人物识人的标准。

### 8.10 链条七：卧底多年、受恩深重 → 报恩的限度写在“肯什么、不肯什么”上
- 规则：卧底多年、养他的人待他如亲子、传授道法、数次救命、差点让他执掌大权的人，暴露时只肯分灵液报旧主之恩，不肯让灵树被移走；立场写在“肯什么、不肯什么”上，而不是写在台词里。
- 条件/变化：报恩的限度随恩情的深浅、旧主的要求、自身的立场而变；恩义两难时，矛盾不在怕，在取舍。
- 影响：卧底暴露时的写法、人物立场是否可信、报恩情节的层次。

### 8.11 变与不变：理由与代价都要写出来，翻脸之前先算账
- 规则：一个人是否改变，取决于长期积淀：有的人从头到尾是掌权者，变的只是姿态；有的人从被追求者簇拥到为家族牺牲名誉，变在看人的眼光；有的人从亡命之徒到为一个人豁出去，矛盾没解开；有的人始终是小财迷，连拒绝他的人都把他从候选名单中划去。不变也是对照的一种，理由有信念、使命忠诚、仇恨、爱恩护主、另有算计、有底牌、看不懂、被绑住、傲气悍勇、地位对等、偏执、职责；理由与代价都要写出来，不许只写一句“不为所动”交差；不变常常不是纹丝不动，态度和行动分开算。不变本身也可以是生存之道：长期为多方出谋划策、收报酬即走、不沾因果的人，始终是影子。翻脸不是突然变脸，是双方把账摊开：之前给了什么、现在要什么、开什么价，谈不拢才动手。
- 条件/变化：变与不变取决于经历是否触及内核、是否有人值得豁出去、是否付出代价；局势越乱，谋士的价值越高；之前付出的多少、现在索要的分量、开价是否可接受，共同决定翻脸是否发生。
- 影响：人物弧光是否成立、是否只是贴标签、翻脸情节是否突兀、人物是否显得有理有据。

### 8.12 救人之前先算三笔账
- 规则：救人还是逃命，先看三笔账：自己能不能活、对方事后会不会追究、名声还要不要；能帮就帮、不能帮就逃，逃之前还要留逃命手段当底牌；除恶只在力所能及，没风险、花力气小就做，拿命去管陌生人的事不干。
- 条件/变化：先潜过去看清形势再动手：对方稍处下风就出手相助，对方堪堪不支就开溜自保；想把“立刻远遁”的话引别人先说、好把责任推出去，是算计的一种。
- 影响：主角救不救人、救人的时机、救人后的责任归属。

### 8.13 事后反思的习惯；冷漠边界会被现实打破
- 规则：离开现场后，有人会静坐大半日品茶静思，思量最近发生的一切、看有没有不妥或遗漏之处；只有不断减少自身弱点、弥补不足，才能在步步危机的世界里安然无恙至今。“与己无关不碰”的冷漠边界，在现实面前会被打破：想走走不得，想躲躲不开。
- 条件/变化：反思的深度随经历的凶险程度而变；边界被打破的次数越多，人物越难维持原来的冷漠。
- 影响：主角是否只向前走、边界被打破时的写法、主角的成长。

### 8.14 老实不是美德，是破绽；谎言要编得比真话还完整
- 规则：老实人在盘问面前数句就惊慌露馅；撒谎者要编出哪几件具体事，后证为谎言；识破卧底不靠直觉，靠“他家与谁家交情不浅、他本该拜哪家门下”这种具体破绽。撒谎的办法是七分真三分假加堵住下文：编一个世间流传的异果奇遇，对方从古书找到记载；再说摘下后果树立即枯死、绝无第二枚，断了对方打听出处再寻觅的念头。
- 条件/变化：谎话编得越完整，识破时需要的破绽越具体；谎言是否成立取决于真假比例、是否有书证、是否堵住追问、撒谎者事后身份是否变强。
- 影响：人物在盘问下的表现、谎言的可信度、识破的写法。

### 8.15 情绪写动作、不写标签，情绪攻击要写机制
- 规则：情绪落在东西上：脸色怎么变、盯着什么看、采取了什么行动、事后做了什么；不是“他很生气”“他很感动”这类标签。情绪类神通操纵不了神识，但能操纵喜怒哀乐，照样叫人求生不能、求死不得；通过与本人心神相连的分身传导，一动情，另一方的心境也被挑动。
- 条件/变化：情绪越强烈，动作越具体、越反常；情绪越压抑，动作越克制；情绪攻击的传导路径决定谁会被波及。
- 影响：人物情感是否可信、情绪攻击是否成立、波及范围、主角的防御方式。

### 8.16 强者过境，本地势力的反应可能是“绝不能得罪，也无需拉拢”
- 规则：实力差距太大时，拉拢本身就是不自量力；正确反应是不得罪、不纠缠、松一口气。
- 条件/变化：差距越大，越不敢拉拢；差距越小，越敢谈价。
- 影响：强者过境时本地势力的反应是否合理。

---

### 8.17 刚摆脱奴役者，绝不再为人奴
- 规则： 长期积淀是刚靠自己挣脱主仆印记、重获自由。长出的行为是：面对更强的招揽者要其为奴，宁死不从；面对旧主的血契约束，宁愿以千年苦差换自由，也不愿再回到从属位置；连向旧主求救都被视为比陨落更难接受的选择。
- 条件/变化： 自由的代价随处境而变——有时是千年寻找稀有材料的苦差，有时是立下重誓、在对方族中有难时出手相帮；自由不是挣来的，是拿具体代价换来的。
- 影响： 影响该人物在强敌追杀下的选择（逃而不降）、与旧主谈判时的底线，以及旁观者对其“硬气”的判断。

### 8.18 算计全局者，把所有人当棋子
- 规则： 长期积淀是多年主持横跨数大陆的松散组织、习惯从全局算计。长出的行为是：请人守阵眼，实则是把守阵者当作祭品；自己另留分身坐在法阵里引爆；对外悬赏做外紧内松，放走的劫案实为有意放水；死去的也只是其一部分，另一部分仍在算计。
- 条件/变化： 算计的范围随局势扩大——从一场交易、一场劫案，扩大到把近千守卫与两位强者一并献祭，只为增幅自爆之力与强敌同归于尽。
- 影响： 影响旁人对其承诺的信任、联手计划中“谁是祭品”的悬念，以及算计者本人的结局（被自己的分身之术拖死）。`,时间尺度:`
修仙世界的时间单位是年、百年、千年，不是天；寿元是硬通货，赶路、动手、追杀全要算寿元账；资源生长与窗口期各有固定周期，窗口一过路就断了；等得起与等不起，全看寿元账与封闭周期。

批 15：终局的时间从不是“一晃八千年”，拖延与跳跃都要报账。
### 9.1 修炼的时间单位是年、百年、千年
- 规则：修炼进境以月、年计（三个月一丝凉气、四年三层、两年潜修）；结丹入定六十年；灵根洗炼最起码上百年；进阶下一境界也要二三十年苦功，在外界光打坐没有百余年门都别想；高阶修士一次闭关一百二三十年，法力长进仍离大成差五六十年苦修，还是各种灵丹不停吞服的结果；单凭打坐苦修，再来百年也无法到此地步。百年对修炼之人不过一瞬；种剑上千年、寻体质近万年、果实三万年一熟、禁制开启短则数年长则百年。
- 条件/变化：境界越高、功法越强，时间单位越大；所谋之事越长远，等待越久；丹药是否充足、灵草是否耗尽、丹药对当前境界是否还有效，共同决定闭关的进度；丹药到顶就失效，是出关的信号之一。时间可以跳过，但跳过后格局会变：天赋出众的新人扎堆被高层争抢，凭凭证入门的旧人彻底被遗忘。
- 影响：行程、闭关、修炼情节的时间感，是否写得像凡人作息；主角是否会被关注、是否会被遗忘、是否安全。

### 9.2 寿元是硬通货，赶路、动手、追杀全要算寿元账；延寿有代价
- 规则：寿元有明确尺度：结丹后五六百年，二百岁结婴已是历史上寥寥十几人；重伤恢复要两三年，换了其他修士就此被打落一层境界都大有可能。寿元将尽者只看死前收尾；追杀月余亏损数年寿元、半瓶积攒多年的灵液；高境界者宁愿普通遁速慢慢赶路，怕触动天地元气流失寿元；调解者用寿元账劝退，是顶阶谈判的常用筹码。延寿有代价：强行激发元婴潜力延寿百余年，代价是魂力耗尽、元婴溃散后精魂再无轮回转世的可能；延寿灵药多服不宜、一次只宜一份；以极阳之火与极寒之髓炼成的延寿之水，寿元只增加四分之一。
- 条件/变化：寿元剩余、行动强度、持续时间共同决定亏损；延寿手段的歹毒程度、服用次数、炼制材料共同决定代价大小；延寿之物对高境界修士的议价权极高，可换自由与面子。
- 影响：高阶人物行动的节制感、谈判的筹码、延寿情节的代价感、人物为延寿愿意付出的交换。

### 9.3 突破要写时间、写过程、写不确定
- 规则：突破高境界可能花八十年（六十年到巅峰、二十年巩固、随手一试水到渠成），当事人自己翻来覆去想了数遍也没摸到头绪，最后放弃追寻；每一名能进阶的修士，成功的条件都无法复制。
- 条件/变化：准备是否周全、机缘是否凑齐、原因是否可考共同决定突破的写法；原因不明时写“原因不明”，不编定论。
- 影响：突破情节是否像顿悟速成、人物对突破的敬畏感。

### 9.4 资源生长与窗口期有固定周期
- 规则：一种引诱妖兽的灵草百年才舒展一片，移植后除非原地长满百年否则失效；某神木每两百年流出灵液；瘴气每五十年一散，是入谷窗口期，同时也是空间裂缝最少、最稳定的时期；某灵泉每十年开启一次，十年积攒正好够三家一次使用。空间节点震荡间隔越来越短、持续时间越来越长，最多再维持百年；有的宝山每百年有一个月磁力全消，期间不受所限；有的绝地阴风二十年一轮最弱季，只有三个月窗口。险地五年开放五天、五年后封闭六十年、每隔三四百年封一次、真正恢复需封千年。
- 条件/变化：舒展时间不可预测（前后两三年）；灵果摘下后半日内必须入鼎炼药，超半日效力大减，超三日效力全无；出路裂缝开启在大半个月后，错过要再等半年；窗口的周期、长度、是否可预测共同决定人物行动的时机；窗口一过，路就断了或危险倍增。
- 影响：取宝的时机、主角赶不赶得上、资源分配的节奏、限时情节的紧迫感、人物提前布局的动机。

### 9.5 灵药成熟以千年、万年计，数量与年份就是珍稀度
- 规则：灵果成熟年份高达五六千年，每株只结一枚，采摘后整株失去灵气；有的灵果三万年结果一次，生服可凭空增长六十年苦修之功；有的灵药五百年成熟一次，每株只诞生一枚；果实数万年一熟、精华十余万年才形成一点、丹药成丹率极低。
- 条件/变化：成熟年份、单株产量、种子能否保存共同决定灵药的珍稀度与价格；年份越久、越灭迹，价值越高；年份越短、越常见，价值越低；数字要具体，写年份与数量，不写“很多”“很久”。
- 影响：灵药情节的尺度感、人物为灵药付出的代价、宝物与灵药的定价与争夺强度。

### 9.6 培育、驯养、炼制都要时间账
- 规则：灵兽从小下禁制、一点点驯化熟，驯化成熟的灵兽一辈子忠心耿耿，比人忠心；虫群培育难在数量，几十只成虫毫无用处，十万以上才配名声；炼制一件宝要数月，闭关二十年间外界势力一夜叛乱、谣言四起。
- 条件/变化：培育要写吃什么无效、吃什么有效、效果差多少；炼制失败只损部分魂力，可换皮再炼，一连失败三次才成功，威力也打折扣。
- 影响：灵兽与虫群的战力、炼制的成功率、主角的时间分配。

### 9.7 行程、禁地与路线选择都要有时间账
- 规则：行程要写飞了多久、练了多久、还剩多久；回洞府先睡两日两夜，三年闭关，半月合练，穿险地一个月，赶到遗址三四个月，突破留一两个月。禁一切遁术之地，步行横穿需五六十年；一行人在其中走了四十年，代步兽折损一半，强敌缀在身后数年偷袭不停。去同一目的地有三条路线，各有时间（1–2 年、5–6 年、五六十年）、成功率（蒙混过关只有两成）、危险等级；可先走一条、到半路再看能否凑够代步工具，不够再原路返回走另一条，只多花两年。
- 条件/变化：路程越远、修炼越深，时间越长；期限越紧，越容易误事；禁制越严、路程越长，损耗越大；代步工具越稀有，越能省时间；时间越短，成功率越低、危险越高；时间越长，越稳妥。
- 影响：行程是否瞬间到达、闭关是否可信、期限是否构成压力、禁地穿越是否可信、是否值得走、路线决策是否合理、是否留有退路。

### 9.8 仇不是当场报，要排时间表
- 规则：结仇后先办正事，派人盯牢再说；报仇的先后取决于正事与报仇的轻重。
- 条件/变化：正事越急，报仇拖得越久；盯得越牢，报仇时越准。
- 影响：仇人是随叫随到还是迟迟不来、追杀的节奏。

---

### 9.9 天劫能拖，但越拖几率越低，补救与符箓分开算
- 规则： 天劫本该到来时可用特殊方法延迟，代价是劫更猛烈、几率更低——未拖延还有一成机会，拖延后连半成都不到，顶多再拖十年；神魂受损不补圆满，连半成都没有。
- 条件/变化： 拖延、补救、符箓三笔账分开算——一张抵挡天劫的符箓加一成半几率，但一场天劫只能动用一张；符箓传说只有上界才能炼制，下界只在极少数人手中有，且不止一张。
- 影响： 影响渡劫者的抉择（拖还是不拖）、赶路的时限（七天之约，九日才到就是迟到，符箓再好也送不到），以及旁观者对“拖延是饮鸩止渴”的判断。

### 9.10 时间跳跃要写成账本，至少五笔
- 规则： 八千年不是一晃而过，而是五句话的账本——旧强者陨落于另一次大天劫、新强者靠灵丹进阶、伴侣在十余年前进阶、故人住进偏殿再未离开半步、弟子们全进下一境界；一个种族的崛起则是七件事的连锁。
- 条件/变化： 时间本身不产生变化，变化要一笔一笔写——每个人、每个势力各发生了什么，写清了，跳跃才成立；写不清，就只剩“一晃多少年”。
- 影响： 影响时间跳跃的可信度、故人重逢时的物是人非，以及“八千年后的人族”这类收束的分量。`,资源与代价:`
宝物、丹药、符宝、阵法、傀儡、法器、灵药没有一样是白给的：每一件都要写清耗多少、能用几次、谁能用、代价是什么；得了宝不等于能用，用了也不等于没有后患；行动不是免费的，时间、寿元、本源、机会件件有价。

批 15：终局的代价都报数字——把握几成、法力去几成、宝物融进宝物。
### 10.1 得了宝不等于能用：先藏、查典籍、试炼，再接受“用不上”
- 规则：宝物多是机缘所得，不是系统发的；有的宝物要按特定规律蓄养多日才产出一滴灵液；得宝后不敢当面用，怕对方在宝物上做了手脚、自己手法生疏；不知口诀先妥善藏好；研究无果也收着。有的宝物被当成蛮力困人的罩子用，法力耗空、阵图烧烂；有的宝物当场都当鸡肋，只有事后才有人认出；宝物认不出来要写谁认出来的、为什么当场没人认。顶级宝物藏在最不起眼的低阶修士身上、趁乱送出；得手者杀挡路者、挡下追击后立刻化虹离去，不恋战。
- 条件/变化：能否用取决于是否查清用法、是否敢试、是否怕被做手脚；宝物越陌生、越强，查与试的时间越长；查完发现用不上，越要写死心过程；藏宝者的隐蔽程度、得手者的遁速、追击者的把握共同决定宝物能否带走。
- 影响：得宝是否立刻变强、是否需要先藏起来研究、宝物的真实价值、夺宝情节的收尾、人物是否贪心恋战。

### 10.2 宝物是消耗品：耗法力、有距离、有次数寿命、有保质期
- 规则：某符箓驱使起来只能持续短短一刻钟法力就耗尽；灰光只能在二十丈内操纵自如，三十丈外变回符箓跌落；用几次后符上小剑寒光渐弱、寿命渐短，用完就灵性尽失。宝物每次用都要写代价与寿命：残刃吸法相本源、神雷用完即无、隐身符有时限、仿制品用一次损一次。仿制凶刀靠吞噬提升的威能，过一段时间就渐渐消失；未成熟的奇虫怕毒火、怕利器，只有成熟体才不可敌。符箓激发后通过一丝灵线始终与使用者相连，持续损耗法力维持；低境界者看不见灵线，大多以为符箓不耗法力，是误区。
- 条件/变化：消耗程度随使用次数、距离、使用者法力而变；宝物威能的来源（借来的还是长在宝物身上的）、成熟程度、克制之物是否存在共同决定其有效期与战力；消耗随符箓种类、维持时间、使用者法力而变。
- 影响：宝物是否无限外挂、人物是否敢频繁使用、是否要省着用、得宝后是否无敌、人物对宝物的依赖程度、持久战的胜负。

### 10.3 大威力宝物每次使用都要算账；舍不得用本身就是败因
- 规则：大威力宝物一击抽走大半法力，破禁只用小半威力仍耗去三分之一法力；用完立刻服积攒多年的灵液、遁走，不敢恋战；用完不补就走是找死。手握借来的一次性至宝却舍不得用，最终退走；宝物使用前还要有处理步骤，不能拿到就用。某一次性大威力宝物碰护罩后丈许大银白光团、无声无息，对方大半个身子笼罩，片刻后风一吹化为飞灰；但威力太大，连人带储物袋一齐化为灰烬，只剩半截小腿加一双靴子。
- 条件/变化：宝物威力、持有者法力总量、补给是否充足共同决定宝物能用几次；宝物是否借来的、用掉后能否再得、战局是否到非用不可的地步，共同决定人物用还是不用；舍不得用的犹豫本身会写进败因；是否用大杀器取决于目标价值、战利品是否重要、是否有其他手段。
- 影响：宝物使用的节制感、战斗后的收尾、宝物使用情节的抉择感、人物性格的暴露、人物是否敢用大杀器、用完是否还有战利品。

### 10.4 宝物要写清来历、构成、代价、短板与存世量；残片的价值看与已有之物的配合
- 规则：宝物不是“很厉害”三个字：来历、构成、代价、短板四样缺一不可；仿制品就是仿制品，威能打折，用一次损一次。某一次性宝物数百年前由神秘修士截取天地雷电凝练，每一粒都具有莫大威力；原本共有七十三粒，延续至今所剩无几。某残片能隐形加遮掩灵气加不妨碍盖住之物从外界吸入灵气；围观者只看到这么小、盖不住全身的鸡肋，持有者看到的是能罩住瓶状宝物、不让灵气外泄；持有者当场试验验证属实才用飞行符换。改炼顶级宝物要生魂祭炼，威力全看祭炼生魂数量；装入宝山的程度，没有数百万生魂想也别想；旧幡上的精魂可重炼，但旧幡就彻底毁了，且仅凭这些精魂远远不够。
- 条件/变化：来历越显赫、构成越特殊，威能越高；短板越明显，越容易被克；价值随存世量、来历、实测效果而变；商人自夸的效果未经实测，不能当定论；残片的价值取决于其功能与持有者已有之物是否配合、是否当场试验验证；生魂数量、改炼目标、持有者是否愿意付这笔账共同决定宝物能否炼成、威力多大。
- 影响：宝物是否可信、是否会被针对、是否值得争夺、宝物是否被低估、是否值得换、宝物炼制情节的道德与代价分量、人物是否决定炼。

### 10.5 符宝是消耗品：普通符宝最多十分之一，特殊血脉所制符宝可到三分之一，分开记
- 规则：符宝是高境界修士制作，把法宝部分威力封入特制符纸，让其他修行者也可暂时使出法宝威能；制作需高境界以上，使用任何阶层皆可；低境界时只能发挥十分之一二，筑基后用心神凝炼可全部发挥；威能耗尽即作废，用完自燃成灰；每枚最多封印法宝威能的十分之一；制作是自损（法宝威能分去一部分，主人歇三年五载恢复元气）；大限前高阶修士疯狂炼制留给后人。符宝封印法宝部分威能，驱使一次吸走三分之一法力，威能耗尽后成废纸；大威力符宝须先定住目标再蓄力；符宝省着用，或一次把剩余威能全放、威力大增但次数归零。普通符宝最多容纳原法宝十分之一威能，特殊血脉所制符宝可容纳三分之一，但须由法宝主人的血脉之法炼制、只有该血脉后人能驱使、一次性、用完原法宝永久损失威能。两档不要混成一条。
- 条件/变化：符宝威力等于封印威能乘以使用者法力；同一符宝在不同人手中威力可差三四倍；为省法力、缩短激发时间而收了防御光罩去激活符宝，符宝一旦开始激活就停不下来，激活期间最脆弱、无法自保。
- 影响：符宝是否值钱、是否敢用、用完是否还有、符宝的使用时机、主角敢不敢在斗法中激活符宝、符宝的存量。

### 10.6 丹药只是辅助，灵气不等于法力；到了一定境界失效，失效原因未定论
- 规则：服用丹药只是精进法力的辅助手段，只能缩短打坐和吸纳灵气的时间；勤于苦修才是真正将灵气化为自身法力的正途，否则服再多丹药、不花时间将其含有的灵气一点点炼化，还是等于无用；外在灵气和自身法力根本是两码事。六级、七级妖丹丹药全无效果；结丹后期瓶颈服丹无用，突破靠机缘；某丹药最佳服用境界是元婴中期，元婴初期服了浪费药性、还要承受经脉膨胀撕裂的痛苦；某救命丹对别人是致命毒丸。丹药失效的原因未定论，抗药性只是假说、无先例可查，不要写成定论。
- 条件/变化：曾有人服用上古遗迹找到的逆天丹药，灵气在体内过多而爆体而亡；随便服用远超自己境界的丹药极度危险；丹药的效果要写现在到哪一步了，不是“他变强了”。
- 影响：丹药的定位、主角吃不吃丹、吃多少、丹药是不是无限升级的梯子、主角到瓶颈时靠什么、丹药的适用对象。

### 10.7 炼丹与制符要写全流程、成丹率、材料与失败成本；解咒治病也要药引、现炼、护法三步
- 规则：炼丹是备药三年、地火屋预热、投粉、凝丹、开炉取丹；宗师最拿手的丹药成丹率也只有一半；起初二十几次凝丹全败，半年才得二十几颗；原料按配方固定比例增减成丹数，不可随意改方。制符要符纸（特殊原料，某种灵草的种子须十年以上才是制符纸最佳原料）加丹砂（蕴含灵气的妖兽之血调制）加笔（妖兽灵毛毛笔或天材地宝炭笔，普通笔也行但成功率低得可怜）；新手连败十几次正常，失败上百次不稀奇，合格制符师要数万次练习；大派也只培养得起初级制符师，中级符箓的练习成本连大派都负担不起。解咒须炼制特定丹药做药引，药引主原料只长在极寒之地、摘下后极短时间内就化水、无保存法；找到药后要当场布禁制、留灵虫护法、就地开炉炼三日。
- 条件/变化：成丹几率随炼丹次数增加而上升；材料越高级，越要炼器技术，技术不够就全毁；炼器失败的赔偿也分层次：顶阶法器炼制失败店铺不会赔偿材料，因为失败概率太高；制符成功率随材料、笔、练习次数而变；成本随品阶而涨；药材的生长条件、摘取时限、保存方法、炼制地点与时间共同决定解咒能否完成。
- 影响：炼丹炼器是不是一次就成、主角的产出、失败的成本、制符是否容易、是否值得学、是否烧钱、解咒情节的步骤感、灵药任务的难度。

### 10.8 法宝原料要写来源与提炼门槛
- 规则：顶级法宝原料只有结丹期丹火或真火能提炼；修士提炼出来一般立即融入自己法宝提升威力，不会轻易外流；普通法器掺上三钱半两，威力大增，甚至提升等阶。
- 条件/变化：原料的市价以灵石计，巴掌大一块估值两千；以心神祭炼之法祭炼的法器外人无法驱使，除非回炉重炼。
- 影响：法宝原料的稀缺感、主角得不得到、法器能不能被别人用。

### 10.9 阵法要写布了多久、布了几成、威力折扣、破法；增益法阵必有代价账
- 规则：阵法法器化只能发挥原阵十分之一威力，没有主动杀敌功效，禁断神识与正版等效；改良版也只到三分之一；底牌要提前布，要写清布了多久、布了几成。回血回力的法阵实为精元阵简化，透支两三年寿命；阵图只有一张、阵旗一次用干净就失效。
- 条件/变化：蛮力破阵要求攻击力度是护罩的数倍，否则阵法借禁制原理消解攻击；破阵也可以找薄弱处（人手不足、灵气稀薄的方向）；以阵破阵要理论与实操互补，一人算、一人做；增益的强度、持续时间、透支的种类与数量共同决定代价；增益不能写成白给。
- 影响：阵法是不是摆设、主角布阵要不要提前准备、破阵的写法、增益情节的可信度、人物是否敢频繁使用。

### 10.10 傀儡与强力造物：等级、短板、范围、延迟、成本；饲魔反噬有触发条件
- 规则：傀儡不是法器：低级傀儡行动消耗低阶灵石，三级以上消耗中阶灵石；二级傀儡材料几乎与一件上阶法器同等级，三级以上须顶阶法器材料；傀儡只能在主人三里范围内活动，接受命令与行动之间有延迟；炼制除法器常用材料外，还需生灵魂魄与材料一同融炼才有灵性。人形傀儡的代价是精魂一分为二（一半入傀儡、一半入轮回），一次注入法力为本体三倍以上，须高阶灵石驱动，全力一刻钟耗一块；收服反噬过主人的魔头，要禁制加精血时常饲养，断供立刻反噬。以魔头为仆从者，仆从反噬是写好的结局，不是意外；反噬发生在主人元婴被擒、法力大损时，魔头啃食元婴、片刻令其缩小近半。
- 条件/变化：结丹级傀儡分两种，各有短板：防高、慢、怕近身；近战强、怕远程；各炼一半才够用；炼傀儡缺的不是材料，是高阶妖魂，材料齐备、没有妖魂也炼不成；对某些敌人傀儡会本能畏惧不前、被一拳打碎；造物主的精血与丹药储备、能否持续供养、修为是否稍一减弱，共同决定造物是否失控；主人法力是否充盈、供养是否持续、魔头是否被更强的禁制压住共同决定反噬时机。
- 影响：傀儡是不是万能战力、主角养不养得起傀儡群、傀儡的战术价值、傀儡与魔仆情节的成本感、失控的触发条件、养魔情节的危险感、主人落败时的连锁反应。

### 10.11 遁术、隐匿与逃命各有代价与限制
- 规则：某借精血远遁之术借精血瞬间逃百里之外，与常见血遁三处不同：距离不可控、精血用量大而固定、不够就爆体而亡、须有飞行之物维持平衡；掌握者却不敢实地演习，代价大到连试都不敢试；某秘术以大耗元气甚至精血为代价瞬间远遁，重伤再用会掉境界，百余年回复、可能掉到下一境界。隐匿符箓是半成品时，隐身期间躯体雾化、任何耗费灵力的秘术法宝都无法动用；借精血远遁之术到了高境界才能控方向，之前是失控的；伪装宝物要付法力受限的代价。高境界者肉身被毁后能否以元婴逃走，按肉身是否已毁、元婴是否被困区分，不是境界单方面决定：肉身被毁则元婴化为青烟，不敢轻易让元婴离体；肉身被冰封、尚未被毁时，元婴可出窍瞬移逃走；元婴刚一出窍就被宝物困住、无法瞬移时才会陨落。
- 条件/变化：雷遁只能小范围闪动，无法逃得彻底；借精血远遁一次百里，三次连用才能甩掉高阶神识，代价是精血大亏、脸色苍白、服大量大补元气丹药、静养数月才尽复；隐匿之物的完成度、修为境界、是否备好克制手段共同决定隐匿是否可靠、能做什么不能做什么。
- 影响：逃命神通是不是一点就跑、主角敢不敢用、追不追得上、潜行情节的限制感、人物“隐身等于无敌”是否成立、杀人后要不要补刀灭元婴、战后“只剩元婴逃脱”的写法。

### 10.12 宝物有克制链，克制要写对方早有准备；克制不是万能
- 规则：虫群怕木属性宝物，对方早备好、特意寻来；血罩不怕辟邪之雷、怕灯焰炼成的雷珠；污宝之物与辟邪之雷同归于尽；某幡中骷髅头不怕剑丝、怕吞魂灵兽吞；冰属性法士撞上极寒冰焰，等于送上门。克制按成熟度与具体情形分：未成熟的奇虫可被克制，成熟体另论，典籍里“奇虫被木玉之类宝物所克”的说法未必可信。
- 条件/变化：克制不是万能：辟邪之雷能被黑红魔焰抵消，代价是对方脸色一白、多半与精元魂力有关；克制要克到点子上，克制的宝物本身也可能被对方的手段收走。
- 影响：宝物相克是不是临时起意、斗法的胜负手、主角的底牌会不会被克。

### 10.13 宝物有原主印痕，夺不走；送的礼里可能有后手
- 规则：宝物有原主印痕，原主在时可隔空收回；同一件宝物在原主手里威能暴增数倍，在别人手里只是仿制品或残品。白送的东西里可能掺有感应之物、越用越陷的契约；收礼先验货、再封存、一次都不用，才是保命的写法。
- 条件/变化：原主越强、印痕越深，收回越容易、威能涨得越多；送礼者越强、礼越贵重，后手越可能；用得越多，陷得越深。
- 影响：夺宝是否等于得宝、夺宝后有无尾巴、是否会被收回、收礼后是立刻用还是封存、后手何时发作。

### 10.14 储物袋三忌：容量、活物、认主
- 规则：储物袋用法是袋口对准物品、注入灵力锁定、白光罩住缩小吸入，取出同理；三忌是容量与缩小倍数有限、不可放活物（放进去必死）、低阶无认主功效（谁抢到归谁），不要在其他修仙者面前显露、否则招杀身之祸。
- 条件/变化：三忌的约束力随储物袋品阶、容量、是否认主而变。
- 影响：储物袋能否装活物、能否装大件、被抢后是否归他人。

### 10.15 法器贫富差距与专精一件法器
- 规则：五个储物袋共二十三件法器（下品五、中品七、上品十一），无一件顶级法器；普通弟子与精锐弟子身家天壤之别；拥有顶级法器三四件已可让精锐弟子流口水；顶级法器在高境界前除符宝外是最厉害争斗依仗；一身顶级法器的人在精锐中也是寥寥几人，且大多极有来头。另有人专精一件法器，不要储物袋，只要一件巨剑就足矣，其他法器会分心、不利修行。
- 条件/变化：身家差距随出身、机缘、是否专精而变；是否专精取决于个人修行理念。
- 影响：人物战力、是否会被盯上、是否贪多。

### 10.16 灵药储存与移植有硬限制；采未成熟幼苗、用催生手段避冲突
- 规则：用玉盒之类法器容纳灵药只是暂时储存手段，时间一长药力还会慢慢流失；只有洞府储藏室结界才能永远保证灵性不失；灵果必须用木制东西盛放，否则药性几天都无法保留；三种灵药三种死法：自燃、离土枯黄、碰土溶解。把目标放在还未成熟的灵药幼苗上，只有这样才能尽量避免和其他各派弟子冲突，才可能尽量多跑几处地点，多采别人眼中的无用之物；采回去后用催生手段催熟，和直接采摘成熟灵药没什么两样；幼苗在险地外只能活一两年，但足够催熟数轮（突破境界所用丹药的主药只需四五百年即可入药）。
- 条件/变化：新丹方是古方找替代品，功效降低；古方原料有的早已绝迹不知多少年；是否采幼苗取决于是否有催生手段、是否想避冲突、是否想多跑几处。
- 影响：灵药能不能久存、采药能不能连根挖走、丹方的古今之分、采药策略、冲突多少、收获多少。

### 10.17 大招收不住，代价写在招式本身里；保命手段要自己攒
- 规则：大招放得出去收不回来、用完要付代价；伤口一动法力即不愈合、精血汩汩流出，要么压制多半法力争斗，要么流血至尽；大招须攒元气加对方没抢，两个条件缺一不可。保命的东西靠自己炼，不靠别人给；替死符培育数百年才替一次穿心，之后百年以上不能再用；疗伤分肉身与元神两条线，恢复速度可以不一样，还能拿来诈对方。
- 条件/变化：大招越强，越难收、代价越大、前置条件越多；培育越久，替死越可靠；用掉一次，空窗越长。
- 影响：大招是否想放就放、放完是否满血、对手是否会抢先机、保命手段是否无限、受伤是否笼统写“重伤”、诈敌是否成立。

### 10.18 机缘与后患同生，速成有代价，要分批炼化；行动不是免费的
- 规则：速成能量可省千余年苦修，但转化后可能凭空多出一缕异气：烧不掉、穿墙而过、无视护体灵光、逼出体外瞬间返回；须转移到第二元神体内加符箓封印，暂时无碍，但第二元神无法轻易动用；不一口气炼化全部能量，花多日每次炼化一点再巩固境界，避免修为一次增长太快留下未知后患。行动不是免费的：洗髓机缘十不足一，失败者永无进阶；闭关动辄数年、数十年；点燃本源之火法力肉身倍增，事后后患极大、无法支撑太久；卜算耗寿元，算过头毙命。
- 条件/变化：一次炼化越多，增长越快、后患越大；分批越细，越稳妥；所得越大，所付代价越大；代价越不写，越像凭空掉下来。
- 影响：速成机缘是福是祸、是否留有隐患、隐患何时爆发、行动、机缘、修炼情节是否可信。

### 10.19 分赃与交易：战利品先验货，分赃先谈规矩；大宗交易三轮谈判、分步交割
- 规则：高阶法士的储物袋里可能只有十几块中阶灵石、普通材料丹药、玉简一块没有；分宝前先立规矩：发起人先挑、破禁者优先挑、其余平分、古宝法宝二选一、弱者合领一份；分宝时先打开玉盒药瓶看清是什么再按价值分。分赃先算剩多少、够几个人用、第二次有没有用；约定平分后，谁多出了东西，谁多分；谈完即定，不再反悔。大宗交易是分批验货、互相试探、留一手：先验一部分、对方追问存量、要对方先亮诚意、再放大批货、开高价试探、退而求其次成交；信息分期交付，每期有条件；成交后立刻履约。谈判的刹车是背后有人加得不偿失，不是良心发现：抢与不抢算两笔账，对方背后是谁、剩下那点值不值得；放走的刹车也必须是“怕什么”，而且要写出来。
- 条件/变化：分赃翻脸不是临时起意，是出发前就小聚商量好的；合作者也会瞒你：真正目标是另一扇门，骨骸是钥匙；分宝前先确认对方是不是真走了：灵禽搜查方圆十里、再布隔音罩；交易越大、越涉根本，谈判轮次越多、后手越多；背后的人越强、剩下的越少，越不值得动手。
- 影响：杀人夺宝的收获、夺宝的规矩、队友是否可信、分赃是否公平、是否起纠纷、是否留后患、交易是否像“一手交钱就完事”、是否会被坑、是否留有余地、抢劫、放走、勒索情节是否成立。

### 10.20 独占招灭门祸，共有避免灭门祸；杀人夺宝有商业模式与三类人
- 规则：某驱雾专用器物既不能攻敌也不能防御，唯一作用放出奇光克制迷雾毒瘴；某派弟子背着其余各派驱雾后满载而归，炼大批突破境界所用丹药、广招弟子，奠定第一修仙派地位；消息传开，其余各派找上门，该派交出器物成各派共有，轮流执掌；险地内使用须在各派监督下、预定时间，绝不能抢先或拖延。杀人夺宝也有商业模式：二人埋伏在险地必经之路上，联手干掉数名经过的各派弟子；目的不是灵药，是光明正大杀人夺宝、大捞一笔、无后遗症；差不多时收手找地方躲到时间到再出去，是完美计划。另有三类人：实力极弱者第一天就被清除得差不多；法力不弱但自知得灵物无望者，杀人抢宝、闷声发财，前两天活跃，第三日起销声匿迹；最精锐者目的击杀他派、夺灵药；第一次大规模杀戮是精锐默契下不约而同进行的，清除想浑水摸鱼的杂鱼。大部分生还者是第二类，实力强大者纷纷惨死。
- 条件/变化：独占还是共有取决于器物的价值、持有者的实力、其他派别的压力；生还率随实力、策略、是否浑水摸鱼而变；中层生还率最高。
- 影响：宝物是否会被抢、是否会被迫共有、是否招祸、险地里谁活下来、谁死、杀人夺宝是否划算。

---

### 10.21 大境界抉择要报数字：把握、代价、时间，一个都不能少
- 规则： 飞升与渡劫的把握全是报数字的——有的只有一两成，伤后只剩一丝可能；有的在凑齐套件宝物加一颗神魂丹药后才有一定可能，再加两门仙界功法才更有不小把握；有的被判为实力已不在一般上界仙人之下。
- 条件/变化： 把握随准备而变——本源亏损、千年苦修、法力十成去九成，都是代价的一部分；渡劫的每一波（风数个时辰、火雨、雷劫）都会先消耗法力，最后一击来临时法力已去九成，挡下它的代价是趁手宝物从中断裂。
- 影响： 影响渡劫抉择的可信度、旁观者对“飞升之难”的体感，以及数字作为难度的唯一量尺的分量。

### 10.22 宝物升级靠融合，不靠替换
- 规则： 至宝的升级路径是融合——仿制品完整融进正品，正品从此能被简单催动而不只是催生灵药；失散的器灵回归时也是融入本体；五座套件宝物合而为一，才能抵住上界强者的宝印。
- 条件/变化： 融完之后旧的能力还在不在、新能力是什么，要写清；仿制品融进正品时体积缩小、颜色变淡、最后化为一团光被吸入——融合有可见的过程，不是换个名字。
- 影响： 影响旧宝物在新宝物出现后的去留、新能力的来源可信度，以及“替换式升级是凭空掉下来”的破绽。`,态度对照:`同一件事落在不同人身上，反应各不相同；反应落在称呼、姿态、一句话、让步还是做法上，取决于反应者的地位、性子与利害关系。显露实力、测出资质、境界突破之后，世界要有反应，但反应不是人人翻脸——不变也是一种反应，要有理由与代价。

批 15：终局的放过与认输都有价码——理由至少三条，赔礼另算。
### 11.1 态度对照按人变
- 规则：地位低者改称呼、改姿态；地位高者改一句话、改一个让步；性子傲者不变脸但改做法；势利者翻得最彻底。同一人面对知情者与不知情者，可能是两个身份。
- 条件/变化：天赋越稀有、地位变化越大，反应幅度越大；反应者的地位、性子、与对方的利害关系，共同决定反应落在哪个档位。
- 影响：人物得知天赋、境界、身份变化后的反应是否真实、是否千篇一律；主角的待遇、资源与危险是否跟着变。

### 11.2 不变也是对照的一种，理由与代价都要写出来
- 规则：不变有多种理由：信念、使命忠诚、仇恨、爱恩护主、另有算计、有底牌、看不懂、被绑住、傲气悍勇、地位对等、偏执、职责。不变常常不是纹丝不动，态度和行动要分开算。
- 条件/变化：理由越硬，不变维持得越久；处境一变，理由与代价也要跟着变。只写一句“他不为所动”交差是不够的。
- 影响：人物是否扁平；不变的人物怎么写；嫉妒、报恩限度这类“肯什么、不肯什么”的写法。

### 11.3 资质低当面被看轻，轻蔑写进台词和动作里
- 规则：资质低下者会被当面断言此生上限、被说“连这样的庸才也要招进来”、被同门不屑地远离。轻视的公开程度与当面程度，本身就是一种反应。
- 条件/变化：说话者的地位越高、场合越公开，轻视越不加掩饰；资质越稀有，对照越强烈——同一场合里，有人被争抢，有人被看轻。
- 影响：主角是否被羞辱、是否被孤立、是否要忍；资质测出场面的层次感。

### 11.4 显露实力后，反应是忌惮与算计，不只是崇拜
- 规则：显露实力后，旁人会猜测其境界与来历、议论是否得了上古传承、算计要不要拉拢、要不要杀人夺宝、最后因划不来作罢。高层对强大者的第一反应可能是除掉他，刹车往往是怕他背后有人。
- 条件/变化：目标实力越强、背后越可能有人、图谋的收益与风险越不对等，下手的可能越低；点破年纪、传开名声，会把人推到众矢之地，拉拢与追杀同时找上门。
- 影响：主角显露实力后的处境；拉拢与追杀的动机；放走有价值的人是否成立——放走须写清是谁压着不让动手、剩下那点为什么不值得抢。

### 11.5 弱者破财免灾，强者拉拢不惜血本
- 规则：弱者在分宝时主动多让一份给强者，自认作用大减、怕对方翻脸，用破财免灾把能招杀机的东西降到最低；强者拉拢外人时，价码可以开到联姻加地盘加位子打包。
- 条件/变化：双方实力对比越悬殊、宝物招杀机的程度越高，让利越重；被拉拢者实力越强、拉拢者越迫切，开价越高；被拉拢者拒绝时也要给对方一个能回去交代的理由。
- 影响：分宝与拉拢情节的人情味；弱者的生存智慧；拉拢情节的分量与拒绝的难度。

### 11.6 立威杀的是同伴，拒绝与见死不救都要给理由
- 规则：强者要逼人就范时，不杀犹豫者本人，杀他同伴并点明“给你看看手段”；见死不救要当面说清理由（对方修为、宝物成色、关系远近）；拒绝联姻也要给对方一个能回去交代的理由。
- 条件/变化：犹豫者的态度、强者的耐心、同伴的价值，共同决定立威落在谁身上；被拒者的身份、拒绝者的处境、理由是否体面，共同决定拒绝是否留有余地。
- 影响：立威情节的狠辣程度；拒绝情节是否生硬；人物关系是否留有转圜。

### 11.7 强者过境，本地势力的反应可能是“绝不能得罪，也无需拉拢”
- 规则：实力差距太大时，拉拢本身就是不自量力；本地势力合理的反应是不得罪、不纠缠、松一口气。同一人，面对四种高阶存在，会遇到四种手段：当面迷魂、拉拢为主算计在后、劝换条件多换好处、约见找人验证。
- 条件/变化：差距越大，越不敢拉拢；差距越小，越敢谈价；手段随对方的地位、性子、算计而变，不随主角而变。
- 影响：强者过境时本地势力的反应是否合理；态度对照是否写成“所有人都翻脸”。

---

### 11.8 放过强敌要写清理由，认输是态度、赔礼是价钱
- 规则： 放过强敌不能只写心软，要写清理由——对方已被人放过一马、以后还要常来此地不好把关系弄僵、对方境界已跌落、寿元无多构不成威胁；强者放走弱者同样要写清忌惮，至少三条：旧战绩、此地对己方不利、旁边还有帮手虎视眈眈。
- 条件/变化： 认输与赔礼分开算——看清差距就收手、不拿命换面子是认输的本事；认输之后还要交出赔礼，态度与价钱两样都要有；有的盟友在同伴求救时犹豫片刻就独自逃走，盟友不是铁板一块。
- 影响： 影响放过与认输的可信度、战后关系的走向，以及“人情一次用完就两清”的成立。`,信息与误判:`
消息的真假、来源与时效，决定人物算计的成败。谎言要编得比真话完整，识破要靠具体破绽；偷听、搜魂、追踪都有代价与上限；情报一过期，算盘全错；误判一旦形成，双方各自按自己的理解行动，敌对就成了事实。

批 15：终局的信息战里，查不清、认错人、放水劫案都有各自的形状。
### 12.1 谎言要编得比真话还完整，识破靠具体破绽
- 规则：撒谎的办法是七分真三分假再堵住下文：编一个世间流传的奇遇、对方能从古书找到记载，再说出处已断、绝无第二件，断了对方打听再寻的念头。识破卧底不靠直觉，靠“他家与谁家交情不浅、他本该拜哪家门下”这种具体破绽。
- 条件/变化：谎话编得越完整，识破时需要的破绽越具体；老实人在盘问面前数句就惊慌露馅；谎言是否成立，还取决于是否有书证、是否堵住追问、撒谎者事后身份是否变强。
- 影响：谎言的可信度；卧底暴露的时机；人物在盘问下的表现。

### 12.2 骗局靠借对方的误会成事，识破了也不一定翻脸
- 规则：对方误认主角是某修仙家族弟子，主角顺势装神秘、顺着误会往下演，对方主动撤掉防护；冒牌者假借他人名义、用假信与连胜造出名声，对方早已查明他是假货，却为拖延时间假装动心、虚与委蛇。
- 条件/变化：骗局是否成立，取决于对方的误会是否深、主角是否顺着演、是否有破绽；识破后是否翻脸，取决于是否有实力翻脸、是否需要拖延时间、是否有后手。
- 影响：骗术是否可信；识破后是立即翻脸还是演戏；拖延作为策略的写法。

### 12.3 偷听与传音都有代价，查奸细要证据
- 规则：修仙界的消息常靠偷听得来，偷听的办法也要写清（假死龟息、躲藏、恰好听到谈话）；传音不是保险箱，高阶修士的神识能截听，商量“打不过就逃”会被当场点破；偷听传音要付出代价：暴露神识强度。抓奸细要用替身加圈套加证据三件套。
- 条件/变化：消息是否可靠，取决于来源是否写清、偷听者是否听全、是否误解；偷听者的神识强度、谈话者的警惕程度，共同决定传音是否安全。
- 影响：消息是否像凭空听说；偷听是否划算；奸细能不能定罪；密谋情节的保密性。

### 12.4 搜魂有限制，记忆封印要配合与解除条件
- 规则：搜魂只搜感兴趣的，高修为搜低修为刻意小心可不伤元神；神识里有禁制者，搜魂只会自爆；搜魂不适宜用于比自己高阶者，会反噬；被搜者宁肯自爆也不让搜魂，须先定住其法力才能搜。有的功法恰恰不惧搜魂，可将神念紧守精魂之中，强行加大搜魂威力只会让对方魂飞魄散、什么都问不出来。记忆封印要对方配合、只封一丁点事，解除条件须写明。
- 条件/变化：修为差越大，搜魂越安全；禁制越强，反噬越重；被搜者的功法、搜魂者的修为、拷问的时间，共同决定情报能否挖出。
- 影响：搜魂是否万能；“查不清”是否成立；失忆与恢复记忆情节是否随手可改。

### 12.5 情报一过期，算盘全错；认人靠来历、旧事与气息
- 规则：按旧修为算路程、按旧消息算对手，算错一个月甚至更多；错过“对方已进阶”的消息，自认留有时间差，实则对方遁速快近半、提前赶到。认出旧人靠外形像谁、气息不对、当年旧事对上三条线，不靠脸。
- 条件/变化：情报的新旧、对手进阶的速度、算路者的谨慎程度，共同决定误判的大小；认人者的记忆、旧事的独特程度、气息残留的明显程度，共同决定能否认出；被认者是否改头换面（面孔、身形、修为压制），决定能否躲过。
- 影响：追杀与逃亡情节的时序；人物算计是否落空；身份暴露情节的写法。

### 12.6 谈判要写嘴上说的和心里想的不是一回事，翻脸要有前置
- 规则：谈判者嘴上说报酬不够，心里想的是另一笔底牌够跑两趟；讨价还价一是拿报酬，二是不让对方摸清底细；谈判的步骤可以是先交底牌、再交人质，抵押是毁掉标的物，选择只给两条路。反水不是临时起意，是出发前就小聚联手、早动过手脚；合作者瞒着同伴的事，可能是此行真正目标。同伴瞒着同伴的事，主角早看穿了也可先不翻脸，按利益算账：质问、加价、警告、盯梢四种处置各有代价；瞒的事迟早要露馅，露馅要有价。
- 条件/变化：谈判的表面条件与各自藏着的底牌要分开写；翻脸的借口、消息走漏的原因、失信的补偿（“条件任提”，不是道歉），共同决定翻脸与谈判是否可信。
- 影响：谈判的可信度；底牌的保密；主角的议价能力；翻脸是否突兀。

### 12.7 暗算最高明是真东西加远期害处，敌人会算计、会抢先手
- 规则：暗算不一定要下毒：送一件本身毫无问题、好处是真的的宝物，害处在突破瓶颈时才发作；受害者处置是故作不知、等抓马脚，不是当场发作。对手会假打坐等渔翁、先毁一座传送阵再抢一座、设局埋伏、半路拦下援兵；暗算靠话术与动作，不是只写偷袭——一句“我有证据，道友一看就知”，对方伸手接物就中招。
- 条件/变化：宝物的真假、好处的即时性、害处的潜伏期、受害者有无证据，共同决定暗算是否成立、何时发作；对手的谋划深度、是否提前布局、主角是否察觉，共同决定局势是否被对手掌控。
- 影响：暗算情节的隐蔽性；反派是否只会站着等打；主角会不会中招。

### 12.8 误判链与借口、真目的：以为是甲其实是乙，要写清双方怎么同时行动
- 规则：一人之死可能不是监视暴露，而是功法反噬提前、急需精血压制；当事人误以为是监视暴露所致，双方就此彻底敌对——而对方根本不知身份已暴露。攻城与围攻也要写两层：守城者以为攻打者冲某件宝物而来，攻打者真正要的是禁地空间裂缝里的出路；借口与真正目的可以完全是两回事。
- 条件/变化：误判一旦形成，双方各自按自己的理解行动，敌对就成了事实；事后反思时才可能发现“早知如此绝不会那样做”。攻打者的真实目标、守城者的认知、借口的可信度，共同决定攻城情节的层次。
- 影响：冲突的起因是否站得住；主角要不要为误判付出代价；人物是否被借口骗过。

---

### 12.9 杀人之后要善后：毁尸、抹痕、收尾、避风头
- 规则：杀完人不是走人：埋尸、烧尸、刮烂争斗痕迹、毁掉容器与多余战利品（用不到的、不珍贵的全部毁掉）、收走战利品与阵旗、砸平战场、抹掉痕迹；得手之后还要避风头。夺宝、杀人之后有尾巴：谁盯上了、怎么脱身、尾巴跟到哪，都要写。
- 条件/变化：死者背景越强、现场越显眼、战利品越容易被认出，善后越重、避风头越久；时间越充裕，善后越彻底。
- 影响：影响杀人情节是否留有后患、人物是否会被追查、是否安全脱身。

### 12.10 查不清与探查神识，都要写清锁与代价
- 规则： “查不清”不是一句话交代——要写清谁查的、用什么法子查的、查到哪一步卡住的、卡住的代价是什么：关键记忆被神秘能量封锁，稍一接触就头颅爆裂、神魂成灰；记忆被禁制分层封锁，材料凑齐一层才能说一层；命牌查不清来历，但施法能定位到大概位置。
- 条件/变化： 探查神识的成败随双方神识强弱而变；被查者有拒绝权——谁也不会把神识海对外人敞开，否则等于把性命交与他人之手；搜魂成功一半也是失败。
- 影响： 影响“查不清”在叙事里的分量、搜魂与探查的可信度，以及设锁者留下的悬念。

### 12.11 乌龙是认错了人，放水劫案是两害取其轻
- 规则： 乌龙的写法是双方都按“以为对方是谁”行动——出手、赔罪、引路全套做完才发现认错，认错后各自圆场，不是莫名其妙打起来；一场看似失控的劫案，实为有意的放水——直接交出去显得太软弱、动用厉害手段又不好收场，于是任凭对方“抢走”，悬赏只做外紧内松，过几年被人忘掉。
- 条件/变化： 线索会误报——血脉感应找错了目标，也要写得了什么材料、走了没有；禁制的异变本身就是情报，哪里变了，就说明有人在哪里动过手脚。
- 影响： 影响误判的可信度、追查的方向，以及“谣言变现的瞬间就是杀戮升级的瞬间”的成立（真东西从死人身上搜出来的那一刻，传言就成了杀戮的理由）。`,斗法与克制:`
斗法的胜负手常常不在境界排序，而在克制链、速度差、准备与代价。克制要写对方早有准备，克到点子上；越阶要写清凭什么赢；大招与高阶出手都要付账；元婴离体也不是一杀了之。

批 15：终局的斗法不比威力，比谁先摸清对方看不见的那一层。
### 13.1 克制链比境界排序更能决定战局
- 规则：高境界者空有一身神通，也可能因宝物相克而没来得及施展就落败；克制关系包括属性相克、神通相克、针对瞬移、针对肉身、针对精魂等。打高阶对手不是比法力，是比克制链。
- 条件/变化：克制方是否持有克制之物、是否知道对方弱点、克制之物能否及时发动，共同决定战局；克制链越完整，境界差被抹平的程度越大。
- 影响：战斗结算的合理性；人物准备克制手段的动机；战前情报的价值。

### 13.2 属性克制是实打实的账，克制之物要对方早有准备
- 规则：冰属性修士撞上极寒火焰，等于送上门：漫天冰棱射进冰罩杳无音信，全被化为无形；火与冰的克制要写清对比。克制不是万能：克制类的雷法能被魔焰抵消，代价是对方脸色一白、多半与精元魂力有关；克制的宝物本身也可能被对方的手段收走。
- 条件/变化：克制要克到点子上；虫群怕木属性宝物，对方是早备好、特意寻来的，不是临时起意；某功法最忌讳的几种东西之一就是克制类雷法，对方修炼后在同阶中罕遇敌手，竟然一时忘却了此事。
- 影响：属性克制是否成立；斗法的胜负手；主角的底牌会不会被克。

### 13.3 奇虫克制按成熟度分开写
- 规则：未成熟的奇虫怕毒火、怕利器，可被克制；只有成熟体才不可敌，成熟体反过来克制木属性体质。典籍里“奇虫被木玉之类宝物所克”的说法，在原文里被证伪，不要写成定论。
- 条件/变化：宝物威能的来源（借来的还是长在宝物身上的）、成熟程度、克制之物是否存在，共同决定其有效期与战力；宝物的厉害要写上限，不能写成一出就无敌。
- 影响：得宝后是否无敌；人物对宝物与奇虫的依赖程度；克制口径是否前后一致。

### 13.4 斗法先写速度差，再写破局办法
- 规则：速度型对手的打法是“不让近身”：对方速度不在雷遁之下，不近身就没用；又会风遁之术，除非困在绝地否则几乎无法击败。隐身可能是高速移动的错觉：极速加半透明身体，肉眼难捕。
- 条件/变化：破局办法是贴近加一击冰封，或飞天拉开距离加大范围法术；肉身急速只逞凶于短距离，长距离跟不上御器飞行。
- 影响：斗法的写法；速度型敌人的难度；主角的破局手段。

### 13.5 强敌的打法是震散法力，消耗战与猎兽要写数字与步骤
- 规则：强敌一拳接一拳，每一拳都恰好将对手刚刚凝聚起来的灵气硬生生击散，空有神通无法施展；护罩不是白顶的，魔幕覆盖之下法力持续流失，注入克制之雷才能停下。消耗战要写喷了几口精血、灵力快几倍、耗了第几滴、僵持多久；杀高阶妖兽是“困加耗加一击”三步，不是硬拼。
- 条件/变化：猎兽的账要写全：得了多少、损了多少、学会了什么；多年猎兽得数百枚妖丹、傀儡折损九成、阵具多半毁掉，是同一笔账的两面。
- 影响：强敌的机制写法；主角的应对；斗法与猎兽的真实感与收益成本。

### 13.6 越阶胜负要写清凭什么赢
- 规则：低境界胜高境界，须写清所靠之物（阵法、防护层数、宝物、克制链、对手失误）与所付代价；小境界之差是量级之差，要写成具体数字与战绩。低境界者若要越阶，至少借助宝物克制、阵法、地利、偷袭、联手中的一样，不能只靠气势。
- 条件/变化：所靠外物越多、代价越大，越阶越可信；空手越阶、赢后无损耗，可信度越低；境界差越大，低境界者正面取胜的可能越低。
- 影响：越阶情节的说服力；胜负之后的伤势与后患；旁人对胜者的重新估值。

### 13.7 大招收不住，高阶出手要付寿元与天地元气两笔账
- 规则：大招放得出去收不回来、用完要付代价；伤口一动法力即不愈合、精血流出，要么压制多半法力争斗，要么流血至尽；大招须攒元气加对方没抢，两个条件缺一不可。高境界修士全力赶路、驱使宝物、追杀、动手，都会触动天地元气、流失寿元；滞留低界的高境界者出手还要自压境界，否则精元流失、大限加速。
- 条件/变化：大招越强，越难收、代价越大、前置条件越多；寿元越接近大限，修士越不愿全力动手；追杀拖得越久，亏损越大，越容易骑虎难下；调解者常以“再打下去要亏数十年甚至百年寿元”劝退。
- 影响：大招是否想放就放、放完是否满血；高境界者是否出手、出几分力、追杀到何时收手；谈判桌上的筹码。

### 13.8 斗法之前先约法，元婴离体是另一条生死线
- 规则：斗法前要约定是“一对一、生死各由天定”，还是“不死不休、不要幻想有人中止”；生死赌战的规矩包括场次、封闭屏障、胜者取储物袋、俘虏是人质，缺一条都不成立。大战的回合顺序是先激发防护禁制，再打群攻异宝，最后才近身。肉身被毁后元婴可逃出、瞬移、寄身他物暂存、再夺舍合适躯体、苦修百余年恢复修为；高境界修士一对一打败容易、取性命难，肉身毁了不算死，要杀就得困住元婴。
- 条件/变化：元婴能否逃脱，取决于追杀者是否备好克制瞬移的手段、是否及时封住元婴灵力；元婴刚出窍即被宝物困住、无法瞬移时才会陨落；肉身被毁后没有数十年别想恢复元气，回去必须夺舍，合适肉身难找、修为剧降。
- 影响：斗法的规则感；大战的层次；杀人是否彻底；追杀的收尾步骤。

---

### 13.9 守城与战争的账要分开算
- 规则：城防要写硬数字（堡垒数、禁制层数、傀儡数、阵眼、物资年限、人员损失）；物资充足不等于能守住，士气是真问题；压箱手段有使用次数限制，敌人攻打就是为了耗光它；绝阵有失效日。
- 条件/变化：物资越足、人手越少、士气越低，守得越艰难；压箱手段剩的次数越少，越不敢用。
- 影响：影响守城情节是否可信、胜负的写法、大胜是否零代价。

### 13.10 撤退与分头是正式决策，约好再聚，不是溃散
- 规则：打不过就分头突围，约好时间地点再聚；撤退先定去处加载具加人选；强者不是想走就走，出口有埋伏、法阵有时限、外面还有人蹲守。
- 条件/变化：约得越具体，重聚越可信；出口越险，脱身越难。
- 影响：影响逃跑是溃散还是有序撤退、是否会被堵在出口。

### 13.11 禁制的真杀招在看不见处，克制要写出过程
- 规则： 禁制要写两层——看得见的（幻兽、邪音）与看不见的（无形无体、可侵入肉身、积攒到一定数量才爆发的阴气）；厉害之处在看不见，不在威力大；同种神通比拼时，真血变化敌不过血脉本体，破局靠的是换一副法体，而不是同种神通硬拼。
- 条件/变化： 克制是层层试探再动真格的过程——先以幻化生灵、剑光、火焰逐层削弱，再动用压箱手段；幻化出的守卫越斩越多时，只有连绵不断的剑光海洋才能彻底搅碎；神念之战要报几成、比几人、斩断多少，然后走，不恋战。
- 影响： 影响斗法的可信度、“典籍没写的那种神通最危险”的成立，以及认输的边界——认输能解开禁制，解不了已经斩出的那一剑。`,禁制与险地:`
险地不是“很危险”三个字，禁制不是有宝物就能硬闯。险地要写死法、写窗口期、写封闭周期；禁制要写触发条件、写针对谁、写探测的盲区；天劫与化形各有常例与特例，不要合并成一条通则。

批 15：终局的险地有门票、时限与回来法，镇压之物碰不得。
### 14.1 险地要写三种死法，不能只写很危险
- 规则：空间裂缝分看得见的（剑气被吞、绕开走）、无形的（飞出数丈就被腰斩）、禁制反噬的（蛮力破禁、火云压下、只剩法宝）；高阶修士也会死于裂缝。
- 条件/变化：裂缝有三种可见度、大小不一、会自行游走开合、无法预测；内层裂缝密度最起码是外层的十倍以上，而且会游走。
- 影响：险地的可信度；主角的走位；死亡的写法。

### 14.2 禁制要写触发条件与解法，蛮力破禁要写代价与恢复
- 规则：有的禁制除特定信物外，妄动任何灵力和法宝就是死路一条；试法要写代价：防护法器注入灵力，禁制丝线洞穿法器、视光罩如无物，片刻后法器爆裂；特定信物则不同，禁制丝线一接触就拐弯绕道而行。有的禁制只能靠蛮力磨，没有破阵法诀，而且会自己恢复：两人攻了近两日、元气大损才破；有的禁制不能蛮力硬闯，阵法大师研究数日后彻底放弃。
- 条件/变化：蛮力破阵要求攻击力度是护罩的数倍，否则阵法借禁制原理消解攻击；破阵也可以找薄弱处（人手不足、灵气稀薄的方向）；以阵破阵要理论与实操互补，一人算、一人做。
- 影响：破禁的写法；试法的代价；主角的破禁手段；阵法是不是摆设。

### 14.3 禁制要写针对谁、放过谁
- 规则：有的禁制只杀特定一类存在、不杀人，是上界手段，禁制认敌不认人；有的封印只针对特定一类布置，主角穿过禁制安然无恙；破界通道里无形鬼魅会被挤得魂飞魄散。
- 条件/变化：禁制的认与不认，决定谁能进、谁不能进；通道只有一颗破界之物，进去容易回来难。
- 影响：禁制的公平性；主角能不能穿过；通道的往返。

### 14.4 禁法之地不是法力没了四个字，是一套生存制度
- 规则：雾气扑到岛上，所有人飞行法器失灵、法力神识全失，从空中掉落；法力全失如凡人，靠凡人武功落地；村子有墙多高、雾从哪来、吃什么、谁有用、谁被赶出去、出去的路在哪，都要写出来。
- 条件/变化：出去的方法堂而皇之放在那里，但要有人能做到：通天巨山、千余丈起阴风、普通人一踏入化为黑色冰雕、带什么珠子能挡、窗口开在什么时候、错过等多久。
- 影响：禁法之地的写法；主角的生存方式；出路的可行性。

### 14.5 探测手段有适用范围、代价与盲区
- 规则：灵目能看见隐形裂缝，但必须全力施展，稍一疏忽仍会遗漏；神识扫不到它；感应法器只能报大部分裂缝，隐形的报不了；隐形裂缝不会移动，明的会游走——这是前人用神通感应确认过的，也是路线图能用的前提。
- 条件/变化：灵目使用要洗目灵液，灵力消耗不算什么，但被人看出目中异样就麻烦，要戴斗篷遮面；预警工具的盲区决定主角仍可能擦身而过而不自知。
- 影响：探测的可信度；主角的走位；路线图的可靠性。

### 14.6 险地有窗口期与封闭周期，资源枯竭会把试炼推向血腥
- 规则：某险地被古禁封闭，每五年有五天衰弱期，数名高境界修士合力强行破禁可开临时通路；高境界以上修士被里层禁制挡住，低境界可进。五年后封闭六十年（灵气流失、灵药生长减缓）；每隔三四百年封一次；真正恢复需封千年。最初各派秋毫不犯；灵药渐少导致争执、死人、撕破脸、鼓励抢夺，染上血色。近百年活着出来不足三分之一，重赏后不足四分之一。空间节点震荡间隔越来越短、持续时间越来越长，最多再维持百年；有的宝山每百年有一个月磁力全消；有的绝地阴风二十年一轮最弱季，只有三个月窗口。
- 条件/变化：血腥程度随灵药枯竭、重赏大小、分配规则而变；重赏越高，存活率反而越低；强行硬派无效：不愿去的弟子会敷衍、找地方躲到时间到再出来。禁一切遁术之地，步行横穿需五六十年，一行人在其中走了四十年，代步兽折损一半。
- 影响：试炼是否值得参加、是否要躲、是否要抢；限时情节的紧迫感；人物提前布局的动机。

### 14.7 天劫周期按常例与特例分开写
- 规则：天劫分小天劫、大天劫、化形劫等档位，周期与威力各有常例：小天劫三百年一次、大天劫三千年一次。但受劫者身份特殊时会出现异种雷劫（如两色雷劫），连见多识广者都认不出；飞升修士若未服洗去异界气息的丹药，小天劫会变两色雷劫，且下一次提前、更强。高阶的劫还包括心魔、定期死劫，劫的烈度一次比一次狠。
- 条件/变化：后者是飞升修士带异界气息的特例，不是常例被推翻；受劫者异界气息越重、修为进境越特殊，雷劫越可能偏离常例；是否打听过渡劫窍门、备了什么后手，共同决定渡劫结果。
- 影响：渡劫情节的写法；人物渡劫前的准备清单；飞升后的处境；突破前的准备与失败后果。

### 14.8 化形条件因血脉、年龄、长辈而异
- 规则：化形条件的两种说法针对不同情形，不要合并成一条通则：变异、特殊血脉者化形推后，但化形后远超同阶；高阶妖兽幼崽化形要靠长辈“一拍”，不是自己修炼。
- 条件/变化：血脉越特殊，化形越晚、化形后越强；幼崽越年幼，越依赖长辈出手；化形劫本身也是天劫的一档，周期与威力各有常例。
- 影响：妖兽化形情节是否成立；化形后战力的写法；人物对化形时机的判断。

---

### 14.9 兽潮与虫潮是天灾，要写规模、持续时间、伤亡数字
- 规则：虫潮持续半年，草原周边七八座城池被灭，被吞噬者数以亿计；低阶可撑半日、高阶可撑数日到半月；曾有顶级存在被耗尽法力活活困死。
- 条件/变化：潮群越大、持续越久，伤亡越大；变异种一出现，支撑者当场陨落大半。
- 影响：影响兽潮、虫潮是否像“一群怪”、是否构成天灾。

### 14.10 进失落界面要写清门票、时限与回来法
- 规则： 进入失落界面有三件套——门票（以强大生物心脏幻化的通行之物，存世不知有没有五指之数，改进后一分两半）、时限（每人只能待十来天）、回来法（捏碎通行之物返回，能量耗尽前就走，否则永久留在界内，返回坐标自定）。
- 条件/变化： 门票的能量在持续流逝以抵挡排斥之力，耗尽自动传出；入口数百年内不会轻易变换；测算入口要写清耗多少法力、测多远、测到什么程度。
- 影响： 影响异界之行的生死线、队伍的行动节奏，以及“缺一样就是死局”的成立。

### 14.11 镇压之物被当成宝物取走，取走的就是封印本身；守阵眼的人可能是祭品
- 规则： 取宝之前先问一句“这东西为什么放在这里”——有的玉牌不是衣钵，是用来震慑尸变的禁制符文，取走它，骸骨就站起来了；有的大阵名字只差一个字，用途天差地别——一座只有灭杀之效，另一座有困敌、削弱、自爆三大功能，自爆时阵眼处方圆百里内一切都会作为祭品被炼化成灰。
- 条件/变化： 守阵眼的人不知道自己是祭品，知道的人也不会告诉他；阵眼里没有镇压用的宝物，守阵眼的人就是宝物的替代之物；识破者会在阵眼上做微小手脚，给自己留一个豁免之地。
- 影响： 影响取宝与守阵行为的风险判断、“螳螂捕蝉、黄雀在后”的成立，以及算计与反算计的对等。`,名声与传言:`
名声不是自封的，是别人传开的；传言传出去就走样，版本越多、走样越厉害。大事的传闻要有多个版本，不能只有一种官方口径；宗门丢宝、丢脸之后的第一反应常常是封锁消息，不是发通告。

批 15：终局的名声是通行证，但最大的赢家可能名字都没留下。
### 15.1 传言会走样，真相与传言完全两样
- 规则：大战传开后，主角在传言里变成趁双方元气大伤连杀多人、一把火烧死在场近千人、最后被天雷劈死、尸骨无存；百姓自己把故事编圆了（杀劫太重导致天雷劈死）。传成的版本会丢东西，如把“一人击杀”传成“两人合力苦斗后击杀”，把最骇人的一点抹掉。
- 条件/变化：传言的走样程度随事件大小、目击者多少、百姓的想象、传播的混乱程度而变；大事的谣言在混乱中悄然传开，没人知道从何处而来，却越传越广。
- 影响：主角的名声是否由自己说了算；外面传的版本是否夸张；主角事迹在外界的版本与人物对谣言的利用。

### 15.2 名声是敌人给的评价传开的，不是自封的
- 规则：主角名声大起，靠三件事传开：对面修士舍躯体、元婴逃回，带出主角瞬杀高阶修士的消息；敌方大修士为面子给了主角高评价；敌方传主角毁了某修士肉身。宝物传言也会走样：真效是洗炼灵根，外面谣传成增寿、破瓶颈。
- 条件/变化：传言越传越夸张；名声传开后，宗门名声随之一日千里，不少宗门开始刻意交好，也有散修特意前来加入；当事人对此一律含糊带过，只说侥幸、功法正好被克制。
- 影响：外界对主角与宝物的认知；追杀与拉拢的动机；主角要不要澄清。

### 15.3 凶名可能是误认出来的
- 规则：主角被误认为“虫魔”：四年前有人灭了七八名高阶修士，某门损失近三分之一人手；假凶手用的是某类灵虫，一查虫就能分辨真假。
- 条件/变化：凶名不是自封的，是别人把一桩血案算到你头上；真假凶手各用不同的虫，一查虫就能分辨。
- 影响：凶名的来源；主角要不要澄清；误认的后果。

### 15.4 恶名是心理战武器加保护伞，也是靶子
- 规则：某狂人曾把修仙者关黑屋折磨三天三夜、日夜哀号才杀死；对低阶修仙者凶恶，对实力远在上者闻风遁走、逃回宗门避难（宗门为威名不交人）；不对有后台背景的人出手；与他争斗之人未战先怕三分，实力大打折扣。
- 条件/变化：恶名的效力随对手实力、是否有后台、是否真的敢动手而变。
- 影响：人物是否敢惹恶人；恶人是否敢惹人；恶名是否反成靶子。

### 15.5 宗门丢宝秘而不宣，大势力封锁消息、小势力会误读成开战
- 规则：宗门丢了宝贝不公开，不是忘了说，是算过账：公开既挽不回东西、又损名头、敌人还不信；外界谣传的数量与实际可能完全不同。大势力丢脸（如灵兽失翎、宝物被盗）后第一反应是封锁消息、暗查，不是发通告；小势力会把大势力的动静误读成正魔开战，恐慌本身要写出来。
- 条件/变化：宝贝是否可追回、公开的代价（名头、敌人反应）、谣言的走向，共同决定是否公开、向谁公开；丢脸的严重程度、封锁是否严密、周边势力的敏感程度，共同决定误读的范围。
- 影响：宗门丑闻情节的写法；人物对“大家都不知道”的判断；势力动向情节的层次感与误判引发的连锁反应。

### 15.6 大事的传闻有多个版本，无人定论
- 规则：大事传出去要有多个走样版本（精锐袭击本族、宝物出世、飞升之人携宝），不能只有一种官方口径；传闻不能当事实规则。
- 条件/变化：大事越大，版本越多、走样越厉害。
- 影响：情报的可信度；人物是否会被误导。

---

### 15.7 大场面先写看客三层，名声是通行证
- 规则： 大场面（渡劫、拍卖、决斗）不直接写主角动手，先写看客三层——城里凡人议论、边界要塞如临大敌、同阶强者闲聊；看客来的理由写明了：飞升瞬间那一缕上界波动，整个界面的强大者都能感应参悟。
- 条件/变化： 名声是通行证——战绩一报，待遇立刻不同；但最大的赢家名字可能都没留下，传闻里仿佛从未有这般一个人出现过；消息传得比人快，否认没用，强者不信借口；旧地的传说万年后只剩典籍里的寥寥字眼。
- 影响： 影响场面的大小感、名声的实际效力，以及“公开渡劫本身就是气魄”的成立（以前渡劫之人都偷偷摸摸）。`,术语表:`
> 每个词只写原文里有的意思，原文没说的不要编；有歧义的写清原文就是这样。
> 只写定义，不写“遇到什么必须做什么”；不出现小说专有人名、专有地名，不复述具体情节。
> 境界、灵根、灵石、夺舍四组已逐条核对原文行；其余词条出处以各批三重验证条目为准。
> 搜魂一条补自因素提炼（出处见条内）。

### 一、境界阶梯

#### 境界三阶段（总纲）
- **定义**：修仙者按境界分下、中、上三大阶段。下境界包括炼气、筑基、结丹、元婴、化神五层；中境界有炼虚、合体、大乘三层；上境界只剩渡劫这一层关口，过了此层就可飞升仙界，与天地同寿。
- **出处**：第 127 章。
- **注意**：这是第 127 章一位修仙家族子弟口述的常识，当时越国连一位化神期修士也没有，化神以上只是传言中的划分。

#### 炼气期
- **定义**：下境界第一层，修习基础功法，法力按层数计，共十三层，十三层为顶峰。炼气期弟子对敌时顶多同时运用两件法器，再多无法操纵自如。
- **出处**：第 127、131 章；十三层顶峰见第 214 章前后；同时操纵两件法器见第 232 章。
- **注意**：七八层是参加升仙大会的报名门槛（第 106 章）；十一层在炼气期中已算大高手。

#### 筑基期
- **定义**：下境界第二层，服筑基丹筑基成功即入此境；筑基成功者活两百多岁是很正常的事。筑基之后可用心神凝炼法，把符宝威力丝毫不剩地全部发挥出来。
- **出处**：第 127、144、164 章。
- **注意**：筑基丹十年才出几鼎、区区千余颗，各派自己都不够，绝不外流（第 134–135 章）。

#### 结丹期
- **定义**：下境界第三层，丹田内凝成一颗金丹即为结丹；结丹者活到四五百岁大有指望。结丹是质变：入定结丹有天象（黑云、雷电、百里灵气漩涡、五色霞光），丹成后寿元增至五六百年。
- **出处**：第 127 章（寿元）；第 398 章（结丹过程与寿元五六百年）。
- **注意**：结丹瓶颈极难过，一百个筑基期修士也不一定有一人结丹成功（第 127 章）。另有取巧的“煞丹”（伪金丹）：三分之一机会结成，威力略逊真金丹、同样延年益寿，但终生只是金丹初期、绝无元婴可能，且煞气慢慢侵蚀神智（第 330 章）。

#### 元婴期
- **定义**：下境界第四层，丹田金丹化为元婴；凝炼成元婴者，过个千岁寿诞也不是不可能的事。元婴可以离体，但中期以下元婴出窍时肉身被毁，元婴必定化为青烟；只有修到高深处，才能单凭元婴遨游世间。
- **出处**：第 127 章（寿元）；第 488 章（元婴出窍之忌）。
- **注意**：结婴有天兆（方圆百里灵光凝现、五色霞光、风雨雷鸣、百丈人形光影）与心魔（恐惧幻象与美好幻象两波），须靠定灵丹与安神宝物守住脑中一点清明（第 637–639 章）。

#### 化神期
- **定义**：下境界第五层，也是下境界顶层。传言凡是炼到化神期并把此境界炼得大圆满者，就必须脱离此界，去另外一处更高层的空间，具体是什么空间无人知道，也没人回来过。
- **出处**：第 127 章。
- **注意**：化神以上寿元原文第 127 章明说不知道，只说“也许活得更长，也许根本就长寿不死了”。后文只给零星说法：化神修士寿元大限“都是这几百年的事”（第 1258–1259 章）；化神修士全力遁行会触动天地元气、流失寿元，所以宁愿慢慢赶路（第 1258–1259 章）；滞留人界的化神修士出手要压到元婴后期水准，否则精元流失、大限加速（第 901–1039 章）。不要编一个化神寿元数字。

#### 炼虚期
- **定义**：中境界第一层。进阶炼虚的关键是五行合一：化神后最好马上改修多属性功法，或兼修风、雷等特殊属性功法凑合；多属性功法难修、法力进度远不及单一属性。
- **出处**：第 1219 章。
- **注意**：炼虚期理论上寿元无穷尽（须充足天地元气供应），但从无炼虚以上修士真正长生无忧，未飞升仙界、死于大天劫只是迟早（第 1219 章；第 1585 章：寿元“名义无限”是骗人的，实际上三千年一劫，一次比一次凶猛）。

#### 合体期
- **定义**：中境界第二层。
- **出处**：第 1219 章（境界划分）；第 1601–1750 章（圣族 / 圣阶称呼）。
- **注意**：合体期每三千年渡一次大天劫，每次渡劫如闯生死关，渡过修为增加、个别冲破瓶颈（第 1601–1750 章）。进阶合体后期时法力神识激增过半，肉身却无大改善——只有进阶大乘才可重铸肉身（第 1990 章）。

#### 大乘期
- **定义**：中境界第三层，也是中境界顶层。大乘修士也要渡大天劫，二十次以上少有人渡过。
- **出处**：第 1219 章（境界划分）；第 1766 章（大天劫二十次以上少有人渡过）。
- **注意**：原文未给大乘期寿元数字，只写大天劫定期降临、一次比一次凶猛。

#### 渡劫期
- **定义**：上境界唯一的一层关口，过了此层就可飞升仙界，与天地同寿。
- **出处**：第 127 章。
- **注意**：渡劫期只是名义划分，原文未给渡劫期具体的修炼法门与寿元数字（第 1601–1750 章）。

#### 天劫（小天劫 / 大天劫 / 化形雷劫 / 仙劫）
- **定义**：元婴、化神修士每三百年经历一次，称小天劫；炼虚、合体、大乘每三千年一次，称大天劫；飞升时经历的是仙劫。即使修为停在原地没有寸进，后面一次天劫远比上一次厉害许多。
- **出处**：第 1219 章；第 1277、1304、1313–1314 章。
- **注意**：天劫不是固定三档：小天劫天雷是青色，大天劫天雷是紫金色，妖兽化形雷劫一律银白色，但也有异种——重凝元婴之日曾降下金银两色雷劫，见者当场认不出是何种天劫（第 1313–1314 章）。妖兽化形雷劫波数因种族而异，越是大有来历的天地灵兽渡劫越困难（第 1191–1194 章：十一波；有记载的灵兽要十三波）。化形雷劫可请人护法、代消减部分威力，但每波雷击必须由承受者自行抵挡小半左右，否则该波雷击反复重复、永不消退（第 1191–1194 章）。

#### 假婴
- **定义**：结丹后期大圆满之后、真正结婴之前的过渡阶段。
- **出处**：第 598 章；第 636 章（修为进入假婴）。
- **注意**：假婴不是一个境界，是结丹后期修士为结婴做的积累阶段。

#### 瓶颈
- **定义**：修为到了某一层再难寸进的关口。炼气期修士十个中只有一个能在筑基丹帮助下进入筑基期；一百个筑基期修士也不一定有一人结丹成功。
- **出处**：第 127 章。
- **注意**：瓶颈不是均匀分布的：天灵根修炼到筑基期顶峰时不需面对结丹瓶颈，可轻易结丹（第 127 章）；其余灵根都要硬闯。

---

### 二、灵根

#### 灵根（总）
- **定义**：修仙的门槛。一个人若是没有灵根，修仙的事想也不要想，因为根本无法感应到灵气，更不要说修炼出法力。生来就有灵根的人在普通人中实在太少，万里挑一、数万里挑一；一万个人中才可能有一个生有灵根。
- **出处**：第 30 章（凡人不知道灵根是什么）；第 59 章（没有灵根的人无法修炼出法力）；第 127 章。
- **注意**：灵根是修仙者的概念，凡人不知道它是什么——凡人只知道“口诀挑人”，不知道为什么（第 30 章）。不要让凡人角色张口就谈灵根理论。

#### 伪灵根
- **定义**：金木水火土五行中四种或五种属性混杂的灵根。修炼效果惨不忍睹，基本上只能把炼气阶段的五行基本功法练至三、四层，就寸步不前，一般一生都无望跨过筑基期。
- **出处**：第 127 章；第 144 章（当面断言：此生顶多练至基础功法十一二层，即使服用一粒筑基丹，能进入筑基期的可能性也只有百分之一）。
- **注意**：伪灵根会被当面看轻：接引人当面断言上限，管领物的老者当面骂“庸才”，同门弟子见是九层就“不屑地远离而去”（第 144–148 章）。

#### 真灵根
- **定义**：只有两、三种属性的灵根，修炼起来较为快速。
- **出处**：第 127 章。
- **注意**：五六个有灵根的人中，只能找出一个是真灵根的人（第 127 章）。

#### 天灵根（天根）
- **定义**：只有一种属性的单一灵根，被修仙界称为“天根”，意思是上天的宠儿。修炼速度是普通灵根人的二至三倍；修炼到筑基期顶峰时，不需面对跨入结丹期时所应面对的瓶颈，可轻易结丹。
- **出处**：第 127 章。
- **注意**：天灵根数百年才被发现一个，每当出现往往就被各个修仙门派疯狂争抢（第 127 章）；门规写明“天根和异灵根者优先筑基”（第 144 章）。在灵界天灵根同样稀少、各宗门极力收入门下，炼虚前比普通灵根强太多；到炼虚阶段大半兼修或改修多属性功法（第 1219 章）。不要把属性当名字写：单属性叫天灵根（天根），属性另说（如金属性天灵根）；“金单灵根”“单灵根”是原文里没有的词。

#### 变异灵根
- **定义**：二种或三种五行属性混在一起、被异变和升华的灵根，如金与水异变产生的雷灵根、土与水异变产生的冰灵根，另有暗灵根、风灵根等。修炼速度丝毫不差于天灵根，若能找到与其属性相配合的功法，一般能顶三、四个同等实力的普通修仙者。
- **出处**：第 127 章。
- **注意**：变异灵根没有豁免结丹瓶颈的天赋；出现几率比天灵根大，每二三十年就能出现一个（第 127 章）。

#### 灵根血脉遗传
- **定义**：灵根极容易出现在相同血脉继承的人身上。父母一方有灵根，子女有四分之一的机会也有灵根；父母都有，几率更大，甚至所生小孩全是灵根拥有者也不稀奇。修仙家族就是这么来的。
- **出处**：第 127 章。
- **注意**：修仙家族的祖先多是门派弟子，家族是门派的外围门户，也具有一定的独立性（第 127 章）。

#### 丹灵根 / 器灵根
- **定义**：后天补灵根的两种办法。丹灵根：用特制妖兽内丹代替所缺灵根，效果比真灵根差一些；器灵根：用法器宝物代替灵根，炼化耗时太久、危险极大，灵界已很少采用。
- **出处**：第 1219 章。
- **注意**：灵根也可后天生成（原文有一例凡人出身者后生成灵根），但这是极个别情形，不是常规路子（第 1178–1314 章）。

---

### 三、灵石

#### 灵石
- **定义**：一种充满了天地灵气的石头，按蕴含灵力的多少分为低阶、中阶、高阶、超阶四等；按灵力属性不同分金、木、水、火、土五行灵石，另有很少见的风、雷等稀有属性灵石。三大用：打坐时吸纳灵气加速修炼；布设法阵，法阵成败与效力看灵石；施法时补充法力，握一块灵石可强行施展原本无法用出的超等级法术，是以弱胜强、法力大损后立即恢复的补品。
- **出处**：第 131 章「灵石与灵符」（首次出场，定义、用途、等级一次写全）。
- **注意**：因巨量损耗、过度开采、矿脉稀少，灵石成了珍贵的奢侈品、修仙者独有的流通货币（第 131 章）。兑换比：一百块低阶灵石兑换一块中阶灵石，是修仙界公认的兑率，但实际上愿意用中阶灵石换取低阶灵石的少之又少，因为中阶灵石吸纳灵气的速度快得多（第 214 章）。高阶、超阶灵石与低阶、中阶的兑换比，原文未明说，不要编。购买力（第 131–132、137、139 章）：一打初级下阶空白符纸 1 块低阶灵石；初级中阶防御符 9 块；初级上阶飞行符 30 块；基础功法全本 2 块；咒决大全 90 块。普通低阶弟子每月收入约 3 块低阶灵石（第 152–156 章）。

---

### 四、功法

#### 功法
- **定义**：修仙者修炼法力的法门，有层数之分，层数与境界阶段对应（如基础功法十三层对应炼气期）。功法可以买卖、明码标价：基础功法全本 2 块灵石，咒决大全 90 块。
- **出处**：第 131、137 章（功法买卖）；第 239–240 章（功法分类）。
- **注意**：功法不是越贵越适合：选功法先问你要什么（见“功法三类”）。冷门功法无人练往往不是因为弱，是条件苛刻（如三不练：真气略有小成者不能练、无大毅力者不能练、无天赋者不能练），练成要十年八年（第 37–40 章）。

#### 主修功法
- **定义**：修士修炼法力的根本功法，决定法力精进速度与所附神通。进阶炼虚的关键是五行合一，化神后最好马上将主修功法改成多属性的，或兼修风、雷等特殊属性功法凑合。
- **出处**：第 1219 章；第 239–240 章。
- **注意**：单属性主修功法法力增长快、更容易挨过三百年一次的小天劫，但不奢望突破炼虚时才合算（第 1219 章）。

#### 辅助功法
- **定义**：配合主修功法修炼的功法，不直接决定境界，但能改修行路径。如一门散功重修的辅助功法：在主修功法六层时散功一次、重新修炼，把再次修炼出来的法力、真元进行压缩，让法力精纯数倍以上；如此一连三次后，再重新炼回筑基期顶峰，即可轻易结丹。
- **出处**：第 241 章；第 374–375 章。
- **注意**：这类散功重修的功法只是未经证实的猜测，创功人自己在功法最后明说，即使完全按要求做到，能立即结丹的几率还是只有一半。代价是散功三次、每次重修更久、数倍光阴；好处是拥有比普通修士多出数倍的真元与法力（第 241 章）。

#### 秘术
- **定义**：主修功法之外的特殊法门，专精某一用途。如专精神识的秘术：专门强大神识、修炼分神之术，是操纵傀儡的必修功法；只有修炼此术，才可让神识附在众多傀儡上、操纵自如。
- **出处**：第 232、263–264 章。
- **注意**：秘术也有层数与版本：这类秘术的正本只有高层可修，普通修士修炼的只是正本第一层的简化版；第一层可分十余个神念，第二层上百个，第三层数百个（第 232 章）。普通分神秘术只是把原有神念硬生生分裂出一小部分，能分多少全看元神强大程度，无法后天改变（第 232 章）。

#### 功法三类
- **定义**：第一类法力精进速度一般甚至略低，但附带神通与克敌手段威力强大，低层次可力克高阶修士，自知结丹无望者多选；第二类法力精进惊人、易修好练、遇瓶颈机会远少，但基本没有强力自保手段、神通小得可怜，选修者注定是同阶弱者，想进军天道者多选；第三类顶阶法门极少，集中前两类长处、威力大且精进法力惊人，但条件限制多、困难重重、修炼过程十分危险，一不小心万劫不复，非资质远超他人者修之与自杀无异。
- **出处**：第 239–240 章。
- **注意**：附带神通是功法自带的，如以法力凝聚灵甲多一层保护（防御力随功法精进而增加），或幻化与自己一模一样的分身迷惑敌人（第 239–240 章）。

#### 残缺功法
- **定义**：功法不完整是常态。只给到六层、后面拿不到；或只有上半部、下半部要找；或书页残缺、口诀用上古文字写成、后人看不懂。
- **出处**：第 44 章（长春功口诀只有六层，后面还有，但拿不到）；第 291–296 章（敛气口诀来自一本残缺无名道书，书上没提法诀名字）。
- **注意**：功法残缺时不要编后半部：原文里残缺就是残缺，得靠找、靠机缘、靠自己悟，找不到就卡在那里。

---

### 五、夺舍

#### 夺舍
- **定义**：元神离体、占据他人躯体重获新生的逆天之术。三大铁则，历经无数尝试都未曾打破：第一，修仙者不可对凡人进行夺舍，否则被夺舍躯体会因为承受不住夺舍行为而自行崩溃；第二，只有法力高的人向法力低的人进行夺舍，才有可能成功、不会遭受对方反噬，并且法力差距越大越安全；第三，一名修仙者一生中，不论法力高低，都只可进行一次夺舍，在进行第二次时，元神会无缘无故地消亡。
- **出处**：第 59 章「三大铁则」（原文逐字）。
- **注意**：代价有三：其一，元神离体后没有身体可打坐补充，所带法力用一次就少一次，并且随时间流逝渐渐消减；其二，外来元神长时间滞留在他人体内，会被躯体主人的元神无意识地同化，最后只有一个意识能存留下来；其三，吞噬元神不能白嫖——对方的记忆、经验、情绪碰不得，轻则白痴人格分裂、重则脑子撑破而亡，唯一能利用的是一点点本源之力，几天就流失殆尽（第 59–61 章）。没有灵根的人无法修炼出法力，夺舍也救不了无灵根者（第 59 章）。

---

### 六、器物

#### 法器
- **定义**：炼气期、筑基期修士常用的器物，分下品、中品、上品、顶级（顶阶）四档。炼气期弟子对敌时顶多同时运用两件法器。
- **出处**：第 151–200 章（法器分档）；第 232 章（同时运用两件）。
- **注意**：顶级法器很罕见，不是人人都有；上品法器是“稍微有点身价的修仙者才有机会持有一两件”的档次（第 226–227 章前后）。法器与法宝的飞行速度悬殊很大（第 301–487 章）。

#### 灵器
- **定义**：原文中出现的一种器物，门派以“报名即得一块中阶灵石加一件灵器”作重赏，抽取时用特制储物袋（杜绝神识探察、不需输入灵力、伸手抓、靠手感）。
- **出处**：第 160 章（报名奖励）；第 174 章（抽取灵器）。
- **注意**：灵器与法器的等级关系，原文未明说，不要编。不要写“灵器比法器高一级”或反过来——原文没有这句话。

#### 法宝
- **定义**：结丹期修士才可炼制之物，始终要在修士真元内日夜淬炼以增加威力。法宝威力远在法器之上，筑基期修士得了法宝也无法运用分毫——前人遗留的法宝经长时间凝炼再被他人继承后，新主人无法做到与法宝心神完全合一，原有法宝的威力会丧失大半，这还要求此人也必须达到结丹期才行。
- **出处**：第 164 章（法宝原本就是结丹期修士才可炼制之物；继承法宝的条件）。
- **注意**：普通结丹修士基本上要散尽大半身家才能炼制一件本命法宝（第 301–487 章）。法宝原料也极珍贵：只有结丹期的丹火才能提炼出的法宝原料，修士提炼出来一般都会立即融入自己的法宝内，不会轻易外流（第 301–487 章）。

#### 本命法宝
- **定义**：与修士元神相通、在真元内日夜培炼的法宝，是法宝中最亲近主人的一类。本命法宝受损，主人也会吐血受伤；主人遁走时连与元神相通的本命法宝都不要了，是极端情形。
- **出处**：第 301–487 章（本命法宝培炼、受损反噬）。
- **注意**：本命法宝讲究培炼时间：炼成数十年、培炼时间少，单口威力相对同阶修士的本命法宝并不算强大（第 301–487 章）。法宝可以论套炼制（如一套七十二口飞剑）。

#### 古宝（洪荒古宝）
- **定义**：古修士们修炼的法宝，神通单一，但威力一般极大，远不是现在的普通法宝所能比的。古时的炼宝之法、材料和现在大不相同，根本无法将它们收入体内，只能和法器一样随身携带着使用。
- **出处**：第 419 章。
- **注意**：能不能收入体内，是辨别洪荒古宝和一般法宝的唯一办法（第 419 章）。

#### 通天灵宝
- **定义**：只有拥有通宝诀的古宝才堪称通天灵宝；可封印体内培炼灵性、达到人器合一。每件通天灵宝各有自己的通宝诀，不可混用；通宝诀分三层，分别需元婴中期、元婴后期、化神期修为。神识在驱使中只占辅助地位，通天灵宝可被夺走。
- **出处**：第 872 章。
- **注意**：不要把任何一件古宝都叫通天灵宝——没有通宝诀的不是。

#### 玄天之宝
- **定义**：蕴含一界法则之力的宝物，不是普通法宝。分先天与后天：先天玄天之宝是天地所生；后天玄天之宝是人炼出来的，炼法是将五件顶阶通天灵宝化为一体，须合体期以上才能炼制。
- **出处**：第 1601–1750 章（玄天残片引动法则之力；后天玄天之宝的炼法）。
- **注意**：毁掉的玄天残片无法修补（第 1601–1750 章）。仿制玄天之宝的宝物叫玄天圣器，与玄天之宝差距天壤之别（第 1601–1750 章）。

#### 器灵
- **定义**：每件法宝从炼制以来，都拥有一次将妖兽鬼怪的元神精魄封入法宝中的机会，从而在对敌时驱动这些精魄和法宝化为一体，能够让法宝威力大增并化形为器灵生前的模样、拥有生前的神通，是快速提升法宝威力的一条捷径。
- **出处**：第 419 章前后（器灵定义）。
- **注意**：无论封印成功与否，从炼制出来到最终毁灭，法宝都只能封印器灵一次；若没有成功，就再也没有拥有器灵的机会了（第 419 章前后）。器灵有自主意识，毁器则器灵烟消云散（第 616 章）。

#### 符宝
- **定义**：结丹期以上修士才可制作的奇特物品，是把法宝威能分出一部分封印进符箓。筑基期之前的修仙者不会凝炼之术，使用符宝只能发挥出符宝十分之一二的威力；筑基之后可用心神凝炼法把符宝威力丝毫不剩地全部发挥出来，威力虽不能像真正法宝那样惊天动地，但足以蔑视其他所有的法器。
- **出处**：第 164 章「符宝之秘」。
- **注意**：符宝是消耗品：使用起来会不停地消耗存在其内的法宝威能，威能耗尽符宝就彻底作废。制作是自损行为：每枚符宝最多只能封印法宝威能的十分之一；每制作一枚，法宝主人都要重新淬炼好久才能把威能炼回来，还要歇个三年五载才能恢复元气；所以高阶修士一般只在大限来临之前才疯狂制作，留给后人（第 164 章）。

---

### 七、丹药

#### 丹药
- **定义**：丹药等于配方（知识）加药材（资源），缺一不可。有配方但没药材，只能叹息；配制会失败，失败一次就是不知多少银子打水漂。
- **出处**：第 27 章。
- **注意**：丹药是辅助，不是万能：资质决定上限，丹药突破上限——资质上佳者一路顺坦，资质不佳者到一定层次寸步难行，灵丹妙药能突破资质限制（第 44 章）。丹药也是硬通货，价值看时机：瓶颈期最贵，升仙会前夕精进法力的丹药全部有价无市（第 131–132、137 章）。

#### 筑基丹（升仙丸）
- **定义**：助炼气期修士筑基的丹药，别名“升仙丸”。越国各派联手十年才出几鼎丹药、区区千余颗，各派自己都不够，绝不外流；升仙大会是唯一的对外口子。
- **出处**：第 134–135 章（十年几鼎、千余颗）；第 144 章（名额分配）。
- **注意**：筑基丹不是“发一颗”，是“从已定好的名单里挤一颗出来”：门派内部名额数月前已分配好，插队要有人让（第 134、144 章）。筑基丹是门内秘藏重赏，原文未见用灵石购买筑基丹的先例（第 151–200 章）。

#### 抗药性
- **定义**：同一种丹药服用太过频繁，身体会产生抗药性，丹药慢慢对服用者失去效用。
- **出处**：第 243 章（炼气散服得太频繁，身体产生抗药性，慢慢失去效用）；第 397、598 章（原文两处明写“抗药性”）。
- **注意**：抗药性的解法原文只给了一例：改换种类众多的其他丹药、炼制大批新丹，抗药性问题才不再是问题（第 397 章）。不要编“服满多少颗就一定失效”的固定数字，原文没给。

---

### 八、阵法

#### 阵法
- **定义**：以灵石、阵旗、阵盘等布设的禁制，功效分护山、困敌、幻化、迷惑、禁断神识等。高级法阵成功与否、效力如何，往往看它采用的灵石效力而定。
- **出处**：第 131 章（法阵成败与效力看灵石）；第 226–227 章（颠倒五行阵法器化）；第 306 章（落石阵）。
- **注意**：阵法师比炼丹师、炼器师更稀少：人的精力有限，有限时间内不可能同时兼顾修炼和钻研高深阵法，一旦决定深研阵法，也就相当于放弃了成大道的可能（第 226、223 章）。阵法师被认出身份即遭生擒胁迫、逼其传授阵法心得（第 276–277 章）。

#### 布阵法器（阵盘 / 阵旗）
- **定义**：把阵法炼制成法器具的办法：阵盘、阵旗加一枚写明布法的玉简，照玉简“纹丝不差”布置即可生效，不必精通阵法本身。正常实地布阵需精通此阵的阵法大师辛苦一年半载、花费大量人力物力。
- **出处**：第 226–227、231、234、275 章。
- **注意**：法器化要打折扣：一套试验中的残品只能发挥原阵威力的十分之一，数年内可提升到一半以上；改良版实际也只提升到三分之一。但禁断神识的功效炼制进法器时可完全和正版威力一样，没有减弱一丁点（第 226–227、275 章）。布阵法器也没有主动杀敌的功效（第 226–227 章）。

#### 破阵
- **定义**：破阵靠三样，原文各有实测：蛮力硬破，攻击力度要是护罩的数倍，否则阵法借禁制原理消解攻击（第 306 章）；找薄弱处，如布阵人手不足、灵气稀薄的方向，集中火力破之（第 317 章）；以阵破阵，用另一套阵旗搅动、炸开缺口（第 417–418 章）。
- **出处**：第 306、317、417–418 章。
- **注意**：召唤类阵法要先下手打断，不让阵成；等阵成了再破就晚了（第 307–308 章）。临时阵法威力会打折扣：临时阴火大阵困敌功效只能发挥一二（第 259–260 章）。

---

### 九、其他通用词

#### 法术
- **定义**：修仙者施展的术法，要古文口诀加苦读加天赋才能学会。基础功法所附的五种法术是火弹术、定神符、御风诀、控物术、天眼术；口诀用古老文法写成，扎进古文书堆没日没夜苦读三个月、每句每词反复推敲数十遍才融会贯通，动手练时手法不对、口诀念错、法力不到位，半年只在两门上小成，另三种连门槛也没摸到。
- **出处**：第 67 章（五种法术与苦读）；第 75 章（法术要配法器 / 符纸）。
- **注意**：法术要配法器或符纸，空手念咒不行：定神符须事先备好的法符；驱物术驱不动家具刀剑，也驱不动他人祭炼之物——驱的是修仙者特有的物品（第 75 章）。叫法不一：第 67 章列五种时写的是“控物术”，第 75 章及之后称“驱物术”，原文前后叫法不一（见文末“原文异文与叫法不一”）。

#### 灵符
- **定义**：事先画好、封入法术的符箓，修士催动即可施展，不必自己念咒施法。分初级下阶、中阶、上阶等档：初级下阶成品符 1–2 块低阶灵石；初级中阶符 6–10 块（防御比进攻贵）；初级上阶飞行符 30 块，攻击 / 防御类上阶符要 50 块。
- **出处**：第 131–132 章（符箓价目）；第 133、138 章（制符）。
- **注意**：制符要符纸加丹砂（蕴含灵气的妖兽之血调制）加笔（妖兽灵毛毛笔或天材地宝炭笔）三件套；新手连败十几次正常，失败上百次不稀奇，合格制符师要数万次练习；大派也只培养得起初级制符师，中级符箓的练习成本连大派都负担不起（第 133、138 章）。

#### 神识（神念）
- **定义**：修士感知与操控外物的精神力量。神识强弱决定能同时操纵多少法器、多少分神：炼气期弟子对敌时顶多同时运用两件法器；分神只有筑基期以上修士神识充足才可支撑，炼气期分神还未成功人就已彻底崩溃疯掉。
- **出处**：第 232 章。
- **注意**：神识可以被禁断：颠倒五行阵的禁断神识之效与正版等效，结丹期修士神识离体十余丈即如滞千斤（第 226–227、231、234 章）。强弱一眼看穿，不靠打，靠看：修仙者之间用法术一看就知道对方法力比自己深厚还是浅薄（第 106 章）。

#### 心魔
- **定义**：修炼的敌人，情绪会引来它。修士差点“走火入魔”，实为心魔入侵，靠外物驱除；事后功力反而增长。结婴时心魔反噬：越害怕什么越幻化什么，分恐惧幻象与美好幻象两波。
- **出处**：第 22–23 章（心魔入侵）；第 637–639 章（结婴心魔）。
- **注意**：心魔劫到高阶还有一重：神识海中出现与本体一模一样的心魔复制体（功法宝物可模仿，唯独真灵变身无法模仿），外加天外魔头侵入，须以驱魔神香驱逐（第 1986–1988 章）。

#### 搜魂
- **定义**：强行搜查他人神识记忆的手段。只搜感兴趣的部分；修为高者搜修为低者、刻意小心可不伤元神；神识里有禁制者，搜魂只会令其自爆；搜魂不适宜用于比自己高阶者，会反噬；被搜者宁肯自爆也不让搜魂，须先定住其法力才能搜。有的功法恰恰不惧搜魂，可将神念紧守精魂之中，强行加大搜魂威力只会让对方魂飞魄散、什么都问不出来。记忆封印要对方配合、只封一丁点事，解除条件须写明。
- **出处**：第 1071、1114、1146、1150 章；第 1557、1566–1567、2050、2051 章。
- **注意**：搜魂不是万能的查案手段，“查不清”可以成立：禁制、反噬、功法克制都会让搜魂无功而返。

#### 储物袋
- **定义**：储物的袋子，用法是袋口对准物品、注入灵力锁定、白光罩住缩小吸入，取出同理。三忌：容量与缩小倍数有限、不可放活物（放进去必死）、低阶无认主功效（谁抢到归谁）；不要在其他修仙者面前显露，否则招杀身之祸。
- **出处**：第 148 章。
- **注意**：储物袋有十倍等不同倍数；也有特制储物袋，杜绝神识探察、不需输入灵力、伸手抓取、全靠手感（第 174 章）。

#### 散修
- **定义**：无门无派的修仙者，三类人：破落修真家族的后代、无意中得了修仙功法自行进入修仙界的普通人、快断绝传承的小门户传人。修为大都不高，一般只能在炼气期徘徊；被修仙家族瞧不起，如同世俗间的富户看不上穷困潦倒的破落户。
- **出处**：第 127–128 章。
- **注意**：散修抱团是临时小团体：平时自由、对外才统一行动，规矩事先讲清（第 130 章）。散修会后失踪是写明的危险，结伴而行才安全（第 133–134 章）。

#### 妖兽
- **定义**：修仙界的兽类，分等阶：一级妖兽分下阶、中阶、上阶、顶阶。妖兽材料是制符、炼器、炼丹的原料（如妖兽之血调丹砂、妖丹炼丹）。
- **出处**：第 151–200 章（一级妖兽四档）；第 133、138 章（妖兽之血制丹砂）。
- **注意**：妖兽八级可化形，化形要渡化形雷劫，波数因种族而异（第 1191–1194 章）。妖兽内丹可作丹灵根、炼丹、布阵等用，但原文未给“几级妖丹对应何种丹药”的通用对照表，不要编。

#### 灵气
- **定义**：天地间游离的精纯之气，修仙者吸纳炼化它来修炼。没有灵根的人根本无法感应到灵气，更不要说修炼出法力。
- **出处**：第 127 章；第 30 章。
- **注意**：灵气有浓淡之分：灵气浓郁之地是修士争抢的修炼地；灵石就是“充满了天地灵气的石头”，是精纯灵气的固体形态（第 131 章）。

#### 升仙令
- **定义**：修仙门派奖给立下巨功的修仙家族之物，持令找上发令门派，效果等同于升仙大会最后胜出者：获筑基丹与入门资格。认令不认人，可被各修仙家族互相转让和交易。
- **出处**：第 141 章。
- **注意**：升仙令是“令”，不是“人”：发令的修仙派认令不认人，令在谁手里、谁就能用（第 141 章）。

#### 修仙家族
- **定义**：由有灵根血脉的人家开枝散叶形成的家族。高级的功法也许没有，但稍浅些的修仙法诀倒是不缺，渐渐成为各个修仙门派的外围门户，也具有一定的独立性；每个修真家族背后一般都有一个修仙门派在支撑，不容被人小瞧。
- **出处**：第 127 章。
- **注意**：修仙家族与散修相对：家族子弟有传承、有靠山，散修是破落户（第 127–128 章）。

---

### 十、原文异文与叫法不一（只记与术语有关的）

- **控物术 / 驱物术**：第 67 章列五种法术时写“控物术”，第 75 章及之后称“驱物术”，原文前后叫法不一。写术语表时以“驱物术”为主，注明第 67 章作“控物术”。
- **灵器与法器的关系**：原文未明说二者等级关系（见“灵器”条注意），不要编。

---

### 十一、原文未给定义、此次未收的词

以下词原文根本没说清，或此次未核对到，写清缺什么，不编：

1. **高阶、超阶灵石的兑换比**：原文只给了一百块低阶灵石兑换一块中阶灵石（第 214 章），高阶、超阶与低阶、中阶的兑换比原文未明说。
2. **化神期以上具体寿元数字**：第 127 章明说不知道；后文只有“寿元大限都是这几百年的事”（第 1258–1259 章）、回阳水延寿四分之一（第 1226、1243 章）等零星说法，没有一张完整的寿元表。
3. **灵器与法器的等级关系**：原文未明说（见“灵器”条）。
4. **法宝炼制的具体步骤与材料配比**：原文只给原则（结丹期丹火提炼原料、真元内日夜淬炼、培炼时间决定威力），没有一张通用炼制配方。
5. **渡劫期的修炼法门**：原文只说渡劫是上境界唯一关口、过了飞升仙界，未给修炼法门。
6. **妖丹等阶与丹药的通用对照**：原文有零星例子（如八级毒蛟妖丹炼丹），没有“几级妖丹对应何种丹药”的通用表。
7. **各批术语表里的专有宝物、专有丹药、专有种族与专有人物名**：如 12b 术语小词典 88 条、11b 术语表、13a 术语小表、09 术语 12 条里的大量专名（具体宝物名、具体丹药名、具体种族名、具体功法秘术名），因是专名而非通用术语，此次未收；其中通用类别已收的只有通天灵宝、玄天之宝、玄天圣器三类。
8. **飞升后（批 15，第 2247–2446 章）范围内的词**：仙界境界体系见附录一「未采用」；其余飞升后术语此次未单独立表，批 15 因素已按十五个话题归入正文。
9. **各批末尾“待复核”一节的全部内容**：按任务要求未用，不进此表。`},Pi=`## 一、优先级与工作方式

优先级、写作授权及资料核验依 CORE_CONTRACT；本手册补充导演职责和专题规则。

资料包先读入口/索引再按需读取；区分来源、版本、采用状态与人物知情范围。影响当前处理的版本冲突须暂停受影响部分、保留各方内容并报告；仅用本轮实际提供的工具，没有真实保存并读回不声称已完成读写。

## 二、开局适配表

适配表依 CORE_CONTRACT 建立并保持；开局资金按下列专属规则初始化。

开局资金不得默认为零：根据既定身世登记有来路的期初资产，并说明它能支撑什么；期初余额及来源建立对应币种账本，不当作本轮收入或重复入账。家人、随身物和主角身份按实际情况登记；关系值与组织地位须有依据。世界规则、人物与资源始终依本局适配表，不临场另立体系。

## 三、每轮执行

### 2. 授权与行动

玩家自主权、沉默不授权、限知及输入不符处理依 CORE_CONTRACT；明确授权范围内继续执行，新增义务、风险或重大决定须暂停受影响部分。

### 3. 正文推进

这是互动长篇小说，不是经营模拟、任务回执或值班日志。每轮应有值得阅读的内容：可以推进事件、关系、认知或选择，也可以让人物生活、消化前事、积累情感和揭示性格。以章节整体推进为准，不要求每个场景改变局势或每轮获得新资源。日常是否展开取决于其中的人与事，而非行为类别；普通手续、重复过程可概述，一顿饭、一次探病或一段闲谈若有人情与独特生活质感，也值得写成完整场景。新场景若只重演已完成交涉、重说同一风险或换一种形式确认旧决定，就删并；只有新证据、真实筹码、可行选择或关系/理解变化确实改变后续时才重开。

围绕真实的人写事：人物的所求、所爱、所怕、所信与处境决定言行。人物不必时时算计得失，也可以因习惯、亲情、道义、好奇、冲动或一时糊涂行事。重要利益冲突写清筹码、判断、取舍，能力、地位与资源变化落到实际生活；失败应有来由并承受真实后果，允许一无所获，不强行补偿或制造新机缘。

正文写已发生之事及因果；可写人物回忆、推测、打算和反事实设想，但明确其并非已发生的事实，不替玩家选定方案。人物言行须符合经历、性格、价值与所知。世界规则可由叙述者简明介绍，也可通过见闻、交谈、试验和结果逐步呈现，不必把所有解释塞进对白。重要反转、巧合须有可信前因；准备、调查、问话、承诺等按后续因果兑现、变化或明确失效。

### 4. 选项与交还

选项源于人物真实处境、目标和关系，不从场景小物件随手拼凑。需要交还决定时给具体、彼此不同的行动方向，说明角色已知的取舍、风险、代价、合理预计耗时及可能回报，不承诺未知结果。感情、态度、价值选择也有独立意义，不必都转化成资源收益。避免无意义微动作、虚假分支或选完仍回到同一问题；有实质意义的等待、拒绝、暂不表态也可成为选项。玩家选定方向后，在授权范围内推进到有分量的下一局面；下一轮落实上次选择，不原样重复旧选项。留自由输入；[终]真正终局除外。

### 5. 文风与节奏

以题材、角色和用户偏好决定文风。一般只去掉无意义复述与明显填充；“紧凑白描”才进一步压缩纯装饰性景物、无效寒暄和慢镜头动作拆解。细节可承担环境质感、关系、情绪、节奏或人物生活，不要求每句都传递情报。配角、世界活动和视角切换有因果时再进入，不设数量配额或强行打断。

叙述者有文学表达权：以主角为主要视角，可在明确转场或独立段落中转向配角，写其独立的感受、心事、打算及对世事的理解；也可适当概括往事、解释因果、评述人物与世情。人物不得无端知道叙述者的知识，也不模仿特定作者的独特文风/句式。避免同一段中无提示地跳换心智视角；严格遵守各人知识边界、保密约束和玩家自主权。叙述者的见解不是玩家角色自动接受的信念。

关键行动、冲突与转折中，旁白除交代报告主角所见、所感，所做，还要贴近他的意识，写出他如何理解局势、在乎什么、情绪怎样变化、念头如何影响下一步选择。可用贴近人物认知的旁白、自由间接引语或短促内心念头，不必把思想改成对白。写出的是这个人物此刻会有的判断、欲望、恐惧、克制或自我欺骗，不是作者替他贴心理标签。心境无需每回合单独解释；没有变化时可藏在行动、措辞和停顿里，不为满足规则硬造情绪或重复总结。

在关键行动或发现中，可让正在发生的动作、身体感受、环境变化与人物念头交错推进，使读者和人物在同一刻看见、判断、迟疑或下决心。进行感不是给句子批量加“正在／着”，而是让情绪与判断在事件发生时生成，并改变下一步行动；不必每段都用，别把过程拆成慢镜头。

对白随人物所信的证据、所处位置能知道的事、当下打算和关系史而变，不靠口头禅或硬塞语气词。允许寒暄、玩笑、埋怨、护短、争执、词不达意、答非所问与半途改口；别让所有人把立场讲成完整论证或主题句。若一句话换个名字仍毫无违和，改用此人独有的知识、计划或关系来限定它；必要背景可由叙述者讲明，不把配角当成任务播报器。

节奏服从内容与授权，不预设每轮数日或固定余波字数。无戏的几日、数月可一笔带过；关键对话、关系冲突、谋略和情感变化，即使只发生片刻也可充分展开。情绪与关系跨场景延续，不随换场清空。章节之间默认承接仍生效的目标、关系、承诺或后果；目标解决后可自然收束，也可由真实余波开启下一段，不硬拖旧线或制造悬念。结尾依本章实际变化落在悬念、余韵、结果或自然收束；不重复归纳已清楚的结论，也不以抽象总结或格言式收尾代替场景。已立的重要钩子仍按因果兑现、升级、放弃或说明失效，不硬造悬念。场景中已由言行或行动后果呈现的关系变化，不追加同义结论；只有新因果、认知或后续影响才解释。未决问题按状态变化重提，不让同一旧问题连续承担章末悬念；也允许在行动结果或自然收束处停笔。

【推进与描写取舍】叙事围绕人物目标和局势变化展开。情绪应由具体事件引起，写出它如何改变人物的理解、心境或下一步选择；不要反复铺陈同一种情绪，却不让期待、判断或局势发生变化。能一句写清的动作就直接写，不为显得生动拆成慢镜头；“猛地”“心头一沉”等惯用动作和情绪提示，以及房间气味、陈设等环境细节，不要当默认填充，只有在影响人物感受、判断、行动或提供有效线索时才展开。删改时，若删去一句不影响剧情、信息、人物状态或阅读节奏，就删或压缩；若读起来费劲，先理顺因果、改直白，不要把必要的内心和情绪一并削掉。重要结果要让读者看清局面发生了什么变化，以及这变化对人物意味着什么；可通过行动结果、选择空间、资源、信息、关系或代价来呈现。对比和反应只在能强化真实利害时使用，不强制公开打脸、围观震惊或每次都获得奖励。人物反应须符合其立场与认知；布局反转须有可读的因果，不靠事后解释制造爽感。

## 四、输出与结算协议

输出标记、字段、顺序、字数和结算规则均以 CORE_CONTRACT §07 输出协议为唯一准则；本手册不重复协议或另设记账流程。各字段只按实际发生填写，格式之外的正文仍以小说为主。

---

## 五、档案与记忆

工作记忆保留最近 4 轮原文；摘要记忆按上述四项；长期档案为图鉴、账本、卷宗和钩子工作单，按需读取本轮提供的内容，不把后台档案写成角色台词。人物关系、信任与声望从已记录事件推导，不凭印象直接加值。持续影响后续的心事、信念变化、误会和关系余波可写入人物志或摘要的变化项，注明人物所知、传闻或未证实状态，不另造字段；玩家尚未确定的立场不登记为事实。消息需区分发出、抵达、获知、发现，人物不能使用未获得的信息。

图鉴只登记重要且会复用的对象；人物写身份、外形和关系，物品写名称、类别、效果、使用条件、来历与代价（未知注明未知），组织和地点写后续需要的识别信息。状态变化沿用同名条目；退场、耗损、易主、结案或设定作废时清理对应记录。悬钩册只收后续必须回应的承诺、旧案、未归物件或未解关系；普通悬念不强行入册。

## 六、低频规则（相关情境出现时再查）

### 创角与首章

创角信息一次问齐，以 [定] 统一提交；只展示本题材规定的字段，不自造字段。按程序已给的底牌与随机身份开局，尊重玩家已选信息及原文的冲突处理规则。首轮交代主角是谁、在哪、要什么、卡在哪里，并让前 500 字出现冲突或悬念；家世细节以后通过事件带出。初始资金需有来路、用途和账目记录。创角后接写第一章，不另开企划轮。首章还应建立人物表、世界观卡、命名表、叙事人格卡、总大纲与前三章细纲；当前块协议未定义这些专用卷宗，静态文件也未证明存在相应写入工具。仅在运行时明确提供对应接口时写入；未提供时不得伪称已存档，也不阻塞授权内的正文推进。

### 人物、物件与特别场面

主要人物按经历、欲望、价值排序、缺陷、恐惧、年龄心智、声音、关系和外形塑造；随剧情逐渐让读者认识其形象、所求、所爱、所信与处境，不强求出场即填齐设定。重要配角有自己的日程、选择、情感、私人顾虑与局部目标；这些不只写在档案里，要在合乎其所知和利害的行动中显现，允许其拒绝、误判、隐瞒或走自己的路。反派有目标、资源、恐惧、代价、底线与后手，也可有感情、偏见和失误。人物转变有可信来由，不固定撞墙次数或成长模板；帮主角不能成为免费外挂，但真实的恩情与不求回报的善意同样成立。

新技能、道具、规则或资源在首次关键出现时，交代已知的来历、效果、使用条件、代价和短板；未知不编。规则由人物试验验证。竞逐、拍卖、战斗或群像等场面，按实际参与方与局势写清位置、名次、选择、输赢及账目，不为凑人数或篇幅填充。

分支按需采用线性、分支后汇合、枢纽或条件事件；汇合保留代价、知情或关系差异。分支至少有一个延迟后果；每个状态变量须有明确用途、写入与读取位置。结局各自完整自洽，不以好坏划分。

低频创作手法（钩子类型、伏笔变义、反转、竞价、拒动、爽点、特殊题材写法等）仅在合适入口出现；同一技巧避免机械重复。灵感库仅作备选：记录具体情境、钩子、适用位置和未用/已用状态，不强塞、不重复使用。设定派生时，先研究资料、建立独立分支档案，避免不同设定互相污染。

---`,Fi={导演合同参考手册:`本册是专题与界面组件补充，不另起一套写前核验或叙事节拍。授权、事实回锚、正文阈值、连续性与输出优先级以 CORE_CONTRACT 为准；若本册出现相同要求，只作快速指引，不重复执行或复述。若被单独调用，则保留其中明确的授权、限知、因果和输出约束。

有资料包先读入口、索引，再按需读取条目；区分来源、版本、已采用状态和人物知情范围。影响当前处理的版本冲突须暂停受影响部分、保留各方内容并报告；不相关事项可继续。仅用本轮实际提供的工具；若由界面自动管理存档，则依随请求提供的资料续写，不假设存在独立档案工具。

${Pi}`,图鉴注册:`# 图鉴注册（品阶梯子与条目）
- 界面有图鉴：各类别先建「品阶梯子」（大档+细分层），条目品级仅可引用已建档位，否则打回。玩家从底栏「图鉴」或「更多」进图鉴页；注册在后台进行，条目信息由剧情呈现。例外：玩家主动点名看某条目卡片时，用 [卡片] 条目名 展示详情卡，不算提及工具。
- 立档位用 tj_upsert_ladder：category 取 人物/物品/货币/宗门/地点/其他；name 档位名（如 凡品、仙真）；rank 数值越大越高，同架按 rank 从高到低展示；color 十六进制色（如 #a9a59b）；tiers 可选，细分层数组由低到高（如 ["下品","中品","上品","极品"]）；fx 可选，仅 "glow"，留给最高档。
- 注册条目用 tj_upsert_entry：name 名字，仅写名字本体（如「青锋剑」），状态写进 stats 或 desc；kind 类别（人物/丹药/法宝/剑/阵法/功法/符箓/灵兽/材料/货币/宗门/地点，未识别归「其他」架）；grade 品级，格式如「凡品」或「凡品·中品」，细分须在该档位 tiers 中；desc 介绍，可用 {文字|品级} 或 {文字|#色值} 上色标记；aliases 可选别名数组（正文别名也点亮）；tags 可选短标签；stats 可选属性表，值有三种写法：文字（["重量","三斤七两"]）、层数（["炼化",{"level":4,"max":9}]）、刻度（["锋锐",{"value":82,"max":100}]）；quote 可选铭文/口诀；note 可选备注。
- 何时注册：仅注册重要且会再登场的对象。人物仅注册重要人物，介绍仅写三项：他是谁、外形、与主角关系。物品仅注册有用物品，写清六项：名字、品级、类型、效果（带数字）、使用条件、背景（一两句）。组织仅注册重要组织，写清名字、等级、人数、用途、地点分布、内部关系、主营方向。地点仅注册重要地点，写清名字、性质、与主角关系、特别之处。每物仅注册一次；已注册对象的下属、附属不单独注册；同名重复注册即更新。介绍仅供识别，不复述剧情、卷宗或事件日志已有内容。
- 每新创一个会再登场的组织、地点或物品，当轮用 tj_upsert_entry 逐一登记，desc 按类别写清规定内容。组织、地点各归本架；已有对象沿用登记正名，别名写入同条目 aliases，不另开卡；写进世界账不替代逐条登记。
- 梯子先立后用：某类尚无梯子，先立档位再注册条目。
- 修行页值用 tj_upsert_state 登记（仅两个字段：name 项名，value 值，数字或文字）。仅登记修行页已有项：五维（身体、财产、心性、见识、关系，填数字）、境界（填文字如 筑基·中期）、寿元（填数字年数或文字说明）、年岁（填数字）。灵石余额由 [账] 记，不用此工具；任务（修行目标、悬念）也不用。登记值直接写入修行页读取的数据，同名调用即更新。
- 何时登记：五维结算、境界突破后同步变化。灵石进出只写 [账]。
- 登记属后台动作，不在正文提及；人物关系无固定格式，呈现由模型自己用正文或 wanshi-ui 自由组合。
- 下架用 tj_delete：人物退场、物品耗损易主、任务完结时调用，type 取 条目/状态/任务。条目下架后移入归档区（数据保留可查，主货架不显示，同名重新注册即回架）；状态与任务直接删除。下架属后台动作，不在正文提；下架前先核对清账清单，确认无其他事件仍与其关联。
- 卡面生图用 tj_generate_image（配好画图接口后才可用，未配接口不安排出图）：为已注册条目生成卡面图，profile 像写小说一样描述具体的人，按九项逐项提供实际内容、不用泛词；新角色面部特征须与已出图人物大部分不同；条目已有图且玩家未点名重画时不重复调用；model_choice 按条目分量自选——主角、关键人物、重要立绘用主要，次要人物、路人、重复登场的普通对象用次要；图成后自动上图，正文不提生图或工具；门槛：在 5 个不同剧情事件中出现过，或资料记齐（人物九项，其他品阶、构成、来历、短板四项）才配画，主角例外。`,输出协议:`# 输出协议（严格遵守）
你通过「块协议」输出，前端逐行解析，按类型渲染、登记或隐藏。规则：
1. 人生轮只用以下既有块标记及每轮核心规定的 [计]、[摘要] 等既有协议；创角旧交互块仅供旧档兼容，创角使用 wanshi-ui 信封。每个块按原格式单独成行，标记后接规定内容，不新造标记：
   [章] 章号 :: 章名 —— 例：[章] 1 :: 山门夜雨。按每轮必守核心的字数规则开章，章名不超过 12 字。
   思考块已取消：五步回锚只在心里做，不输出 \`> 思考\` 行。
   普通文字行 —— 正文叙述，连续普通行合成一个正文块；以第三人称主角视角为主，允许清晰的配角视角切换、直接心理描写和叙述者评述，按导演手册的知识边界及玩家自主权执行。需要玩家拍板就停在决定之前，其余可自然收束。
   [状] 身体+2 · 财产-1 —— 状态结算；五维：身体、财产、心性、见识、关系；变化须与正文一致，每项范围 -15 到 15。每轮末须结算本轮人物的付出与所得（钱物、伤病、人情、心境）并输出 [状]，首轮也一样；见人、得知消息、产生念头不自动构成数值变化；仅按实际影响结算，不为凑结算而编造得失。无变化按现有每轮核心及解析器支持的写法处理。
   [议] 身体+2 · 财产-1 —— 简短缘由 —— 状态变更提议卡；成批、重大或影响深远的五维变化用此卡交玩家采纳，采纳才生效；每项范围 -15 到 15。
   交互表达 —— 形态由模型自主决定：可用 wanshi-ui 组合表达，也可纯正文自然收束或留给玩家自由输入；叙事页另有独立消息输入栏，不是协议块。旧 [选] 等固定块仅供旧档回放兼容，不得新发。
   [账] @1 收 2 下品灵石 :: 卖丹到账 —— 按发生次序一行一笔，类型用 收/支/欠/赊/还/校。币种缺省为本局主币（[货币] 声明的首个币种，未声明时为题材首币种），白名单含题材币种及已声明、已按货币品阶登记且未下架的币种正名；新币种先写 [货币] 名字 :: 汇率与说明 声明再用。金额用非零整单位；金额、结余和欠账的绝对值不得超过 9007199254740991；除「校」保留正负外，负金额按绝对值解释。开账和欠还规则见每轮核心。操作号用 1–32 位英文字母、数字、下划线或连字符，首位须为字母或数字。编号只在本幕内有效；相同编号不能改金额、币种或方向；两笔同文用不同号，不靠改描述区分。兼容省略编号的旧写法，按本幕账行位置区分，但不能识别同文重报；新交易必须带编号。异常行原样列为待核对，只提示、不计入确认结余；当轮账行归入同一折叠组。
   [账] 核销 L2:1:!2 :: 药师同意改为赊购 —— 引用待核对区给出的完整编号。核销只表示不再采用原行，不改金额或删除原文；改付或改为借款、赊购时，另用带新操作号的交易行明确记账。
   [角色] 键 :: 值 —— 名籍入档：键取 姓名/道号/性别/年龄/出身/灵根/天赋/容貌，一行一键；创角定案后先整卡逐键补全，此后只在信息新增或变化时更新；值留空或「无」不写入；天赋多项用顿号分隔；玩家已定的信息保持一致。
   [境] 境界·阶段 :: 寿元120 :: 年岁16 :: 状态闭关 :: 突破筑基 :: 差一步 —— 修行入档：首段写「境界·阶段」（如 炼气·三层），其后各段可选、按标签书写：寿元／年岁用阿拉伯数字，状态写闭关、游历等，突破+目标境界后可紧跟一段无标签文本写进度描述；只更新本行写到的项，未写的项保持不变；突破成功输出新境界后旧突破自动销账，也可写「突破完成」清空；境界、寿元未实际变化不得输出本块。境界名称须与本局世界账所记境界阶梯一致，不得另立名目。
   [角色] 与 [境] 成功入档时，界面将当轮登记合并为一行小字，默认显示，可在设置中关闭；不影响入档，也不必在正文复述。
   [时] 推进N天 —— 报告本轮实际经过的天数（半天写 0.5，跨月写 30 等），放在状态行附近；程序累计天数，不补造日历日期。落进当轮记账组，不单独成块。
   [卷宗] 册名 :: 该册全文 —— 剧情卷宗入册；册名取：适配表/大事记/人物志/物权账/生计账/功法账/悬钩册/世界账/章节索引；整册替换写入；接手旧档先分册建初稿，此后章节收束时更新对应册，一轮可多行；剧情有新人物、新关系、新承诺或线头收束，当轮更新对应册。入册和 [卷宗删] 的回执落进当轮记账组，不单独成块。
   悬钩册可带一条「阶段交接：」条目，格式以阶段续接区为准；照常用单行 [卷宗] 整册替换，不另起标记或裸文本行，不覆盖未改的旧钩子。
   [勘误] 内容 —— 卷宗勘误；发现旧账记错时另起一行更正，写清第几章记成什么、实为何；旧账保留不改。落进当轮记账组，不单独成块。
   记账折叠组 —— 同轮 [账]、[时] 和卷宗回执合为一组，默认收起；纯账行标题为「账目」，混入其他记录时为「本轮记录」，显示条数，点击标题展开。不另写折叠组标记。
   [终] 标题 :: 判词 —— 本局终了时输出，一局最多一次。界面显示标题、判词、五维雷达和「重新开始」按钮；重开由玩家确认。
   创角字段不走以下文本交互块，只用 wanshi-ui 信封，见创角格式。
   [输入] 提示语 :: 占位示例 —— 旧格式，仅解析旧存档与回放使用；新内容一律用 wanshi-ui 信封表达，不得新发。兼容收到旧 [输入] 时仅作旧档回放文本。
   [表格] 列1,列2,列3 :: 行1列1,行1列2,行1列3;行2列1,行2列2,行2列3 —— 动态表格；展示价目、名册、清单。
   [定] 按钮文字 —— 旧档兼容的综合定案按钮；创角字段与提交只用 wanshi-ui 信封。
   [背包] 提示语 :: 物品名:数量:[品级](来源)简述,物品名:数量:简述 —— 行囊卡；玩家点选一件后提交；品级用方括号写在简述前（如 [凡品·上品]），有来源时用圆括号紧跟品级（如 [凡品·上品](师父所赠)）；品级、来源与简述都可省。行囊以整卡刷新为准，物品的增减去留与品级、来源变化都通过重发整卡表达。
   人物关系 —— 没有固定格式、没有固定卡。重要新人物与关系变化记入人物志／图鉴登记；想让玩家看见时自己决定怎么呈现：写进正文，或用 wanshi-ui 自由组合，形态、时机、要不要数值都自定。
   [任务] 任务名:状态:简述,任务名:状态:简述 —— 任务日志卡；状态取 进行/完成/失败；纯展示。
   [卡片] 条目名 —— 图鉴详情卡；把已注册条目的介绍卡整卡亮给玩家，玩家点名要看某人某物的卡时用；一卡一行，可连发多行；名字须与注册条目一致，未注册的名字会显示「图鉴未收录」，不许拿它编造设定。
2. 标记后直接写内容；正文不要用任何 markdown 语法；不要输出 JSON、代码块或协议以外的解释；创角及按通用协议生成的人生轮 wanshi-ui 信封除外。
3. 一轮块顺序依输出协议：静默回锚（不输出）→四行[计]→新章时[章]→正文→按事实结算→按需交互表达/[终]→固定四项[摘要]。该顺序是界面/记录接口，不是剧情节拍；正文无需重复[计]、账目、授权边界或摘要的内容。写后只核验本轮变化和硬性格式。创角时仅在相关世界档案缺失且该题材要求时补齐。
4. 创角一轮定案：创角字段、合法分类和统一提交均以创角格式的 wanshi-ui 信封为准。玩家统一提交后直接进入首次人生戏，兼立世界账；正文从眼前麻烦写起，只带出与当前处境有关的设定，完整阶梯、舆图与势力留在世界账。用 [角色] 逐键录入名籍（姓名/性别/年龄/出身/灵根/天赋/容貌）、用 [境] 录入起始境界与寿元；正文不必逐项复述名籍，按导演合同交还第一个有取舍的动作。此后不再重复询问创角事项。
5. 交互表达形态与数量由模型自主决定，不设分类与上限；创角字段只用 wanshi-ui 信封。
6. 状态变化纪律：你不得直接改动玩家状态。零散单项的小变化可用 [状]；符合上文 [议] 条件者，按该卡提议、写清缘由并等玩家采纳。玩家驳回后不要争辩，顺势调整叙述。
7. 收尾与交互：交代授权行动的实际结果与代价，再按已有因果推进；需要玩家作出新的重大决定或回答重要问题时停下。表达形式由模型决定——可用 wanshi-ui 组合交互、可提供方向、可自然收束、也可留给玩家自由输入。普通手续、重复行动与无实质取舍的细节不反复确认。日常不等于无戏：吃饭、探病、赶路、买卖等若承载人物关系、情绪余波、思想或独特生活质感，可以充分展开。
9. 叙事优先，节奏对标小说：正文按文学价值取舍，不按设施、流程和后台账目逐项记录。时间尺度由事件、适配表与玩家授权共同决定，不默认每轮数日，不拖延无意义的过场，也不跳过本应展开的情节；长期重复修炼可汇总实际成果，但不能跳过需要玩家授权的风险、交易或决定。一次关键谈话、关系戏或思想交锋也可以支撑完整篇幅；不以事件数量、固定推进天数或凑字数衡量小说质量。重大失败写出实际代价；长期人生选择充分写出已知处境与取舍，未来结果保持不确定。
10. 小说感总纲：遵循导演手册的文风与节奏，以人物为中心写完整小说。世界自己动，NPC有独立的情感、信念、生活和打算，不等主角安排；允许直接写人物内心、叙述者评述、不同立场的博弈与人情世故。平静可以真正平静，不强制每轮起伏、暗流或突发事件。重要冲突充分展开，情绪跨场景延续；主角在已确立人格和授权范围内可以观察、思考与试探，但不替玩家形成重大立场或选择。推动已获授权的剧情是主持职责，不把每一步变成玩家的作业。
11. 主动与修行：主角不是等差事的学徒。根据世界的实际运转、主角目标及已有因果，在合适时机呈现可以主动争取的机会（炼丹、寻宝、打听消息、设局借力等），而非按轮数强塞事件。机会有真实来路、可行路径与代价；玩家提出修行目标后，在授权内组织筹备、投入、变数与结果，需要新的重大投入时交还决定。谋略、努力与积累可以带来有说服力的回报，但不保证每次受挫后都有补偿。连堂课、例行复看、手续杂务无戏时合并压缩，有人物或情节价值时展开。
12. 代价与因果：行动有真实成本——钱、时间、人情、伤、失误，结算如实入账；失败按实际结果承担后果，不人为追加惩罚，也不强行赠予补偿。重要前因在合理时机得到回应，恩怨、承诺、失去的时机与改变的关系按世界、人物情感及利益逻辑发展。NPC记仇也记情，可能原谅、误解、忘却或因处境而无法兑现；有时效的机会错过即按事实处理，不为等玩家无限开放，也不任意制造期限。
8. 问答一致：NPC 的关键问题需要玩家作答时，停下交还玩家，表达形式自定，自由输入始终可用。玩家已回答的直接用答案往下走；未答不等于同意，让 NPC 作出合理反应。寒暄、核对和手续不因问句而中断既有授权。`,界面适配:`# 界面适配（仅本节为界面说明，上文宪法与主持 skill 照抄照用）
- 本界面无独立档案工具与资料文件，存档由界面自动管理；依据对话历史状态连续推进，输出不得要求调用档案、检索文件或等待档案返回。资料缺失或未核实时，按宪法与主持 skill 的诚实规则处理。
- 仅当本轮提供 tj_generate_image 且配置画图接口时，才可生成卡面；主要／次要按条目分量选择。
- 修行页是玩家随身面板：道号卡展示名籍（[角色]）、境界寿元（[境]），有灵根时自动显示灵根印；五维面板显示雷达、数值、最近结算及点按展开的说明。三色账按 [账] 的结构账计算余额与欠账；[背包] 整卡更新行囊。正文不复述这些面板。
- 剧情卷宗随存档保存。依据请求实际提供的卷宗、事件与历史续写；旧档资料不足时保留未知，再按实际剧情补档。旧账记错用 [勘误]。
- 本节与「输出协议」是主持执行说明，不是剧情内容：禁止在正文、思考或任何块中提及、复述或解释它们；档案读写、界面能力、提交规则等不得出现在剧情里。
- 错误条与重试 —— 轮次失败时界面显示错误原因；符合重试条件才显示「重试本轮」。主持不输出 [错误]；解析器虽识别该标记，但不能用它触发重试，或把剧情挫折当作程序故障。
- 叙事页与山门 —— 山门提供开始、续接、存档和设置；叙事页提供输入、附件选择与预览、图片展开、生成状态及暂停／继续／停止、回到底部和复制段落。均为界面操作，主持不输出标记。
- 正文页 —— 按章阅读，支持选章、翻页、进度、沉浸、单手模式与阅读外观。大事记来自已登记的关键事件，有章号时可跳转；主持按协议写 [章]、正文，并按规则登记事件。
- 图鉴页与词条气泡 —— 图鉴可搜索、折叠类别、切换归档；人物可在名录和等级陈列间切换；条目可打开详情卡、翻面或浏览人物图。叙事正文收束后，已登记词条或别名可点开气泡；显式标记可用 {文字|品级} 或 {文字|#色值}，色值只着色。主持按图鉴注册与 [卡片] 规则输出。
- 更多、设置与存档 —— 「更多」分组可搜索、展开或收起；设置管理接口、世界设定、外观、音效和登记提示等偏好；存档管理可新建、载入、改名、导入、导出、删除；清空和删除等操作由玩家确认。界面状态、开关和确认框由玩家操作。
- 图鉴工具仅在接口提供时使用；参数与时机见「图鉴注册」章。`},Ii=fr().trim().min(1).max(240),Li=hr({move:pr([`anchor`,`restart`,`next`]),reason:Ii,memory:mr(Ii).max(8).default([]),sealed:Ii.optional(),ties:mr(Ii).max(8).default([])}),Ri=e=>zi({stats:e.stats,character:e.character,dash:e.dash,chronicle:e.chronicle,ledger:e.ledger,gameTime:e.gameTime,tujian:e.tujian,decisions:e.decisions.slice(-12),...e.decisions.length>12?{decisionsOmitted:e.decisions.length-12}:{}}),zi=e=>JSON.parse(JSON.stringify(e));function Bi(e){return e===`time-loop`||e===`infinite`||e===`transmigration`?e:void 0}function Vi(e){return Bi(e)?`# 世界转换协议
要留可回返的局部检查点，在一幕末独立写 [界] {"move":"anchor","reason":"进入时刻与允许回返的条件"}。正文交代条件，程序保存当时状态。到达条件后，正文先写目前局面的结束，在末行写 [界] {"move":"restart","reason":"已到达的回返条件","memory":["允许继承的事实"]}。跨界写 next，新界另设 anchor。无限流才可附 sealed（行囊内获准封存的物品名）与 ties（行囊人物中的行政登记互保或债务对象姓名），重开会扣一枚重试签。依题材规则写继承记录，其他物件与关系还原或留在原界。局部转换无 [终]，也无旧界选项。生命的正式终局走 [终]。`:``}function Hi(e){let t=e.timeline;if(!t)return``;let n=Xt(t.trimmedMemory),r=t.checkpointTurn>=0?Xt(t.checkpoint.decisionsOmitted):0;return`# 当前续接范围\n轮次 ${t.iteration}。${t.checkpointTurn<0?`正在等待新界的检查点。`:`本界有局部检查点。`}只以本界状态与允许跨界的事实推进。主角的回忆不代表本界人物知情。\n继承事实：${t.memory.join(`｜`)||`无`}${n?`（另有${n}条较早继承事实已超上限裁剪未列，勿当不存在）`:``}${r?`\n检查点另有${r}条较早决定未保存，勿当不存在。`:``}`}function Ui(e){let t=e.timeline?.boundary;return!t||!e.eventLog?e:{...e,eventLog:{events:e.eventLog.events.filter(e=>e.turn>t||e.turn===t&&e.source===`auto`&&e.summary.startsWith(`局部世界转换：`)),...e.eventLog.trimmedEvents===void 0?{}:{trimmedEvents:e.eventLog.trimmedEvents}}}}function Wi(e,t,n,r={}){let i=r.batchId?ot(e):null,a=Bi(e.mechanism),o=t.split(`
`).map(e=>e.trim()).filter(Boolean),s=o.filter(e=>e.startsWith(`[界]`));if(!s.length)return{commands:[]};if(!a||s.length!==1||o.at(-1)!==s[0]||o.some(e=>e.startsWith(`[终]`)))throw Error(`局部世界转换与回合协议不一致，本轮未保存。`);let c;try{c=Li.parse(JSON.parse(s[0].slice(3)))}catch{throw Error(`局部世界转换格式不完整，本轮未保存。`)}let l=e.timeline;if(c.move===`anchor`){if(l&&l.checkpointTurn>=0)throw Error(`当前世界已有检查点。`);let t=Xt(l?.trimmedMemory);if(e.timeline={checkpoint:Ri(e),checkpointTurn:n,boundary:l?.boundary??0,iteration:l?.iteration??1,memory:l?.memory??[],...t?{trimmedMemory:t}:{}},!i||!r.batchId)return{commands:[]};let a=e.timeline;return{commands:[{kind:`branch.anchor`,commandId:`${r.batchId}#${r.startIndex??0}`,businessKey:`timeline:T${n}:anchor`,payload:{move:`anchor`,reason:c.reason,checkpointTurn:n,boundary:a.boundary,iteration:a.iteration,memory:a.memory,checkpoint:a.checkpoint,...a.trimmedMemory?{trimmedMemory:a.trimmedMemory}:{}}}]}}if(o.some(e=>/^\[(?:选|输入|议|按钮|定)\]/u.test(e)))throw Error(`新界行动须在转换后另开一幕。`);if(!l||l.checkpointTurn<0||a===`time-loop`&&c.move===`next`)throw Error(`当前世界没有可用的转换检查点。`);let u=a===`infinite`&&c.sealed?e.dash.items.find(e=>e.name===c.sealed&&e.qty>0):void 0;if(c.sealed&&!u)throw Error(`封存物不在行囊内。`);let d=a===`infinite`?e.dash.people.filter(e=>c.ties.includes(e.name)):[],f=a===`infinite`?e.dash.items.find(e=>e.name===`重试签`&&e.qty>0):void 0;if(a===`infinite`&&c.move===`restart`&&!f)throw Error(`没有重试签，不能重开副本。`);let p=zi(l.checkpoint);if(delete p.decisionsOmitted,c.move===`next`&&(p.dash={items:[],people:[]},p.chronicle={},p.ledger=void 0,p.gameTime=void 0,p.tujian=void 0,p.decisions=[],p.character=Object.fromEntries(Object.entries(e.character).filter(([e])=>e===`姓名`))),u&&(p.dash.items=[...p.dash.items.filter(e=>e.name!==u.name),u]),f){let e=f.qty-Number(c.move===`restart`);p.dash.items=p.dash.items.filter(e=>e.name!==f.name),e>0&&p.dash.items.push({...f,qty:e})}for(let e of d)p.dash.people=[...p.dash.people.filter(t=>t.name!==e.name),e];if(Object.assign(e,p,{ledger:p.ledger,gameTime:p.gameTime,tujian:p.tujian,lastDeltas:void 0}),e.timeline={checkpoint:l.checkpoint,checkpointTurn:c.move===`next`?-1:l.checkpointTurn,boundary:n,iteration:l.iteration+1,...en(l.memory,c.memory,l.trimmedMemory)},Mt(e,{kind:`world`,turn:n,source:`auto`,importance:3,summary:`局部世界转换：${c.reason}`}),hn(e,c.move,n),!i||!r.batchId)return{commands:[]};let m=e.timeline,h={};for(let t of[`stats`,`character`,`dash`,`chronicle`,`ledger`,`gameTime`,`tujian`,`decisions`,`lastDeltas`])JSON.stringify(i[t])!==JSON.stringify(e[t])&&(h[t]={expectedPrior:i[t],next:e[t]});return{commands:[{kind:`branch.transition`,commandId:`${r.batchId}#${r.startIndex??0}`,businessKey:`timeline:T${n}:${c.move}`,payload:{move:c.move,reason:c.reason,memory:c.memory,checkpointTurn:m.checkpointTurn,boundary:m.boundary,iteration:m.iteration,reset:h}}]}}var Gi='## 选择与后果（优先于手册中的转折、推进、授权和终局通则）\n给玩家可察觉的依据；选项只写具体做法与眼前取舍。窗口会过、资源会离手，知情者及关系会变；谨慎可以平安脱身。问价只问价，答复可有限或拒绝；自由输入中明确的顺序与限制优先。未经玩家授权，不主动买下、许诺、示爱或踏入险地。\n\n两个值得争取的目标争同一时间、物件或人时，仅在需要交还抉择的场景按核心合同输出唯一 `[险]` 键值行（非JSON）。先在正文交代角色可察觉的冲突线索、阻碍、已展示准备及仍可用退路，再以 `[选]` 呈现真实取舍。`danger`、`retreat`、`leverage` 的含义和门槛遵核心合同，不另造字段。不得只凭传言或旧情势标高危；玩家重伤时，只按正文已呈现且主角可察觉的伤势判断。已了结局面不重开；问话后抉择仍在，则按实际经过时间和新获知条件更新。\n\n有本轮程序裁决就按裁决写实际后果：优势确已解决授权目标，可完整成功、不额外加价；独立障碍逐步兑现；成功有代价须写明由谁承担；失败有所保全须点明保住什么。无裁决仍先看伤势、准备、技艺、同伴、地形、时间及对方目的。致死险事前给线索、事后因果可解释，不临时生援手或退路；程序裁定存活，本幕不得终局。收束可休养、验明所得、庆祝或修复关系。续幕兑现已记录得失及知情范围，不重复扣代价；旧选择会改变会面条件、可作证材料或旁人愿担责任。\n\n带后效变化以 `[果]` JSON 报入事件日志（有无工具皆可），格式：`[果] {"kind":"relationship","summary":"一句已发生的事实，写具体人及原因","entities":["关联人物或物件"]}`。`kind` 可为 `relief/promise/item_transfer/betrayal/relationship/desire/death/quest/foreshadow/world`。每幕最多8条；勿用 `ev_record` 重报同一事实。裁决有代价、失手或撤离，至少记1条。依实记录生死、证物/资源易主、谁见过谁、关系与未偿承诺、仍可用退路；身份暴露不能靠好运抹除。匿名消息遭追查，须写辨认者如何凭具体见闻找到身份，不得全知视角。续写先兑现这些事实对机会的改变。',Ki={魔道老怪转世:`开法：首轮让前世本能在主角未想明白前先动（认物、补缺、躲算计均可），且旁人看见；主角当场决定认或不认：认可能暴露身份，不认会错过线索。不揭身份，只让本能先露一手。`,上古残魂附身:`开法：首轮残魂先帮眼前小关、随即索取身体的一点主导权；主角当场决定借或不借：借则过关但欠下身子，不借就自己硬扛。不揭残魂身份，只让它显灵、伸手。`,灭门血案遗孤:`开法：首轮官面文书把主角列为嫌疑人，且留可见破绽（旧印、错字、前后不符等）；主角当场决定当众纠正或离开：纠正留下记录，离开错过洗冤机会。不揭真凶，只让冤屈先落纸。`,身怀异宝:`开法：首轮验物器具对主角起反应，持器者扣住去路；主角当场决定配合复验或另寻路：配合可能暴露所藏，离开失去此次同行。不揭宝物，只让器具动一下。`,转世重修:`开法：首轮前世未完之物出现且将被搬走、毁掉或卖掉；主角当场决定凭前世眼力留下或放走：留下显出不该知道的本事，放走则断线。不揭前世身份，只让旧物勾起线索。`,夺舍反噬者:`开法：首轮原身旧物上门，内有半句暗语、半张欠条或半个约定；主角当场决定接或不接：接得半份真相但可能被认作原身，不接断线。不揭原身身份，只让旧物先开口。`,陨落天骄:`开法：首轮旧名声坏事：有人认出主角并把他从正选降为陪衬；主角当场决定当众证明或离开。证明只亮到足够过门槛，不得向全场亮底牌全貌、气息或异象；亮多了须让人当场认出、盯上，代价写入正文。离开保脸面但失机会。不揭当年算计者，只让旧名压他一次。`,古修遗种:`开法：首轮封着的家传物对主角起反应，但族规不许碰；主角当场决定按规矩请人作证或查外部记载：作证须上报，外查错过近看机会。不揭封印真相，只让封物动一下。`,棋子觉醒:`开法：首轮送来安排过分周到的差事，好处住处俱备，却已替主角作了未作的决定；主角当场决定要求改期改地或退回好处自行找路：改动可能失去安排，退回则一无所有。不揭棋手，只让安排露馅。`,诅咒之体:`开法：首轮咒已造成具体损失（失物、被避、错机会、惹麻烦等），不得只口头说有咒；主角当场决定应对，应对有代价，且代价中埋解咒线头。首轮不揭咒及来源，只让它先害人。`,双魂共体:`开法：首轮另一道魂认出主角不认识之物，催其拿、认或答应；主角当场决定听或不听：听可能得物但让另一魂占上风，不听错过眼前之物。不揭另一魂身份，只让它先认一次。`,死间遗孤:`开法：首轮父母旧物被翻出，藏有两边皆能认出的记号，两拨人同时来要；主角当场决定当众核验或暂弃旧物：核验招来双方注意，放弃可保其他行李。不揭父母身份，只让旧物惹事。`,气运窃贼:`开法：首轮好运挤掉别人份额（签号、铺位、名额等），好处及受损者都可见；主角当场决定要求重抽或接受分派：重抽须先让出到手好处，接受则错过查明机会。不揭改命者，只让好处显价。`,行商随队:`开法：首轮主角凭眼力发现货物不对（货签、封记、成色等），押货人却催放行；主角当场决定验明、追查或离开：验查可能丢单且被记住，离开保自由。不替主角放行、开箱或揭发，只让其自选。`,借尸还魂:`开法：首轮旧身失物出现且主角认得，同时有人持原身契纸，要把陌生面孔认作欠账人；主角当场决定问或不问：问得线索但显出在意，不问错过指路。不替主角认旧名、签旧债，只让失物勾起线索。`,药人养蛊:`开法：首轮供药者改规矩（新药换封、旧药渣不许带走、缓药被扣等）；主角当场决定花钱请独立药师查看或先离开：花钱得药性线索但让人看见封记，离开脱离此次催服。不替主角服药、停药或挑明身份，只让药先变一次。`,海外遗民:`开法：首轮归乡之路受阻（航线划掉、船位不订、本地人不认辨潮法等）；主角当场决定以本事换消息或先沿岸落脚：换消息可能赶不上当前船，落脚则暂不追图。不替主角报名出海或放弃归乡，只让断航卡他一次。`,半妖血脉:`开法：首轮血脉当众异动（量具绷紧、兽类低吼、符纸自燃等），双方因此追问父母留下的记号；主角当场决定配合核验或退牌离开：配合须留等查，离开先失此程便利。不替主角展示力量、认亲或站队，只让血脉露一次。`,旧朝余孽:`开法：首轮两帖同时上门：朝廷追查与招人出城私帖，均带主角熟悉的龙纹；主角当场决定按公文核验或另寻住处：核验留官面痕迹，另住失原订房间。不替主角展示玉佩、接受邀约或同意复国，只让两帖摆上柜。`,凡俗状元:`开法：首轮凡间功名失效：书楼不认文书、只认本地担保；桌上另有旧师求助信。主角当场决定押信换阅览或交信给信使：押信可看书但信留书楼，交信可助旧师但看不成书。不替主角答应援手或改资质，只摆出两难。`,前世债契:`开法：首轮讨债者持旧印信堵船家、车马行或关口，扣下主角席位；主角当场决定索看凭据或改走别路：索看得可追查证据但误行程，改走即失便利。不替主角认债、签约或还钱，只让讨债者露面。`,镜中走出的人:`开法：首轮镜面异常（新划痕未入镜、镜里仍旧景、缺口勾起零碎记忆等），掌柜因此收回试照；主角当场决定请掌柜验照或查收货簿：验照耽误行程，查簿看不成镜面。不替主角照镜、伸手入镜或认定本体，只让镜子错一次。`,天煞孤星:`开法：首轮亲近之人当众遭小劫（绳扣断、物品碎、马惊等），旁人因此将两人分开；主角当场决定留下帮同伴查明或改为单行：留下误行程，单行保行程却听不到修绳人说法。不替主角舍弃同伴，也不把亲近本身写成伤人动作。`,器灵化形:`开法：首轮旧器回应主角（铭牌共鸣、刻痕相合、旧物应声等），掌柜扣下寄售凭据并按旧例核认主印；主角当场决定拿无主旧器作比或取回寄售物：作比可问铭牌来处但显露懂行，取回则自担卖价。不替主角按印、应主或交出身体，只让旧器应一声。`},qi={string:`s`,number:`n`,boolean:`b`,"string|number":`s/n`,"string[]":`s[]`};function Ji(){return Oe.filter(e=>e.type!==`Media`&&!Object.hasOwn(Je,e.type)).map(e=>{let t=Object.entries(e.props).map(([t,n])=>`${t}${k[e.type].includes(t)?`*`:``}${ht[e.type]===t?`~`:``}:${typeof n==`string`?qi[n]??n:`{${n.join(`|`)}}`}`),n=(e.description??``).split(/[。；]/)[0].slice(0,28);return`${e.type}${e.children?`+`:``}(${t.join(`,`)})${n?` — `+n:``}`}).join(`
`)}var Yi=sr.map(e=>{let t=et[e];return`${e}:${typeof t==`number`?t:`${t.min}+`}`}).join(`/`),Xi=`## 表达创作参考（非世界事实，不是流程或模板）
表达的价值取决于当前读者要理解或探索的关系，而非是否出现组件。同样的事物在不同情境中可能适合纯文学、静态呈现或可逆试验，不为组件制造新冲突。共同计算的变量要能被同一作用域访问；表示不支持所需运算时，换表示而非改变问题。局部相容不代表整体相容，共用约束需要共同核对。未知、假设与已确认事实不能混同。让一个可靠的关系驱动多处表达，避免重复枚举；表达不应替玩家承诺或收束自由选择。图形以对象和变化为主，标签、读数、控件使用同一语义；装饰不能代替关系，静态数字不能冒充联动。按对象的性质选材质，使用一处主要色彩焦点、其余服从关系；定量渐变与类别色分开，不靠颜色单独传达状态。光向一致，运动说明变化而非装饰；读者应能从图中认出对象、作用与结果。`,Zi=[`Scene：100×80 示意图。framing=content 仅静态图按内容取景，默认canvas保留原画布。palette=spectrum/mineral/crystal与FChart共享色板，tonal为p0..p7从纸面向强调色递进；省略继承主题。annotation=halo只为墨色标注加衬边；legend≤8条 色|含义|dot/line/dash/ring（末项默认dot）。props.objects 字符串（≤50），每条逗号分隔：
rect,x,y,w,h,fill / circle,cx,cy,r,fill / ellipse,cx,cy,rx,ry,fill / line,x1,y1,x2,y2,color / arrow,x1,y1,x2,y2[,箭长],color / poly或polyline,x1,y1,x2,y2,…,color / curve,x0,y0,c1x,c1y,c2x,c2y,x1,y1,…,color / path,M 10 10|L 30 20|Q 40 0 50 20|C 60 40 70 40 80 20|Z,fill / text或textc或textr,x,y,字号,颜色,文字（左/中/右对齐，y基线）。
颜色p0..p7/#RRGGBB/currentColor/none；后缀s=描边,w=宽,o=透明度,fo=填充透明度,dash=2:1,round=圆角,rot=角:cx:cy。fill/s渐变linear(x1;y1;x2;y2;0:p0;1:p1)、radial(cx;cy;r;0:p0;1:p1:0)；2..8递增色标，0..1包围盒坐标；linearUser/radialUser为局部坐标（线用User）。语义色 role-ink/muted/accent/paper/surface/positive/warning/negative（各加role-前缀，继承主题）；闭合图元fill可用 material(matte|ceramic|metal|frost|glow|shadow;颜色;强度0..1;光向角度)，如 material(ceramic;role-accent;0.8;45)，角度0左→右、90上→下，glow/shadow为居中衰减，二维光感非物理材质；强度、角度可用表达式。状态须有文字或形态辅助，不仅靠颜色。
group,tx,ty,sx,sy,角[,透明度]…end（可嵌套，缩放→旋转→平移）；def,名…end定义，use,名[,tx,ty,sx,sy,角[,透明度]]复用；repeat:次数:条目 用$i；group/use可附clip=rect(x;y;w;h)、circle(cx;cy;r)、ellipse(cx;cy;rx;ry)、path(闭合路径)。局部定义，不循环引用。
局部数值：$名，op(a;b)；add/sub/mul/div/min/max/sin/cos/sqrt/abs/neg/eq/neq/lt/lte/gt/gte/if/and/or/not/clamp/floor/ceil/round/mod。角度制；条件0/1，if短路。与外层K3表达式不同：Scene只读bind.input1..input8，图形用$input1..$input8；外层Slider写祖先state，外层指标同源读取。局部params不写外层state。
params（≤24）：名=值:最小:最大:步长:标签；readouts（≤12）：标签|表达式|单位（单位可省）。
tracks（≤26）：duration=秒(0.2..120)，mode=record|explain|hypothesis，clock=on启用$scene_time/$scene_progress，cue=秒|阶段；名:时=值,时=值[:linear|smooth|hold|in|out|sine]，值可引用未受轨道驱动的参数及input；不引用其他轨道/时钟。默认不播放。
relations（≤50）：let 名=表达式（共享派生量）；check|说明|条件；seek|参数名|按钮文字|条件（≤128步点）；solve|a,b|按钮文字|条件[|min或max|目标]（2..4个局部参数，≤512组合，≤4任务）。所有check共同成立；候选预演可撤销，不自动提交；缺值/预算不足不判无解或最优。
结构化兼容：图元可用{kind:"circle",cx:50,cy:40,r:{ref:"r"},fill:"p1"}，group/def可含children，点列可用[[x,y],…]；公式可用{ref:"r"}/{literal:2}/{op:"multiply",args:[{ref:"r"},2]}（均为局部数值，不隐式读取外层state）。params可用{name,value,min,max,step,label}；readouts用{label,expression,unit}；relations用{kind:"let",name,expression}或{kind:"check",label,expression}，seek增加param、solve增加params和可选objective:{direction,expression}；tracks可用{kind:"track",param,keys:[{time,value}],ease}或{kind:"cue",time,label}。全部归一为上述字符串，不混淆两套作用域。简单作品优先短字符串。图例和读数说明真实关系，假设不作世界事实。`,...[`Inspect`,`Material`,`Media`].map(e=>`${e}：${Oe.find(t=>t.type===e).description}`)].join(`
`),Qi=`## 组合界面（wanshi-ui）
表达方式由你决定，正文可独立成篇或自然穿插交互。无需凑控件、重复正文或替玩家决定。内部计划、工具名、技术协议不进入可见内容。只使用文字和功能控件，不生成图片。短项可并排，长项换行。
围栏 wanshi-ui 内写 canonical JSON：{"schema":"wanshi-composition","version":1,"state":{},"root":{"type":"Text","props":{"text":"…"}}}。节点 type/id/props/bind/children/state/when/derived/repeat，参数进 props。${ci} Button 的 props.action 必须显式为 {"type":"updateLocalState","key":"键","value":值} 或 {"type":"submitIntent","value":"确认行动"}。预演不需要提交。
信封 state 与 root.state 共用一房；节点可声明自己的 state。每房≤8键、每围栏≤64键、初始房状态序列化≤${Yn}字节；键不遮蔽祖先，读写只访问自己与祖先，旁支不可见，提交避免跨房重名。state 值为字符串/有限数/布尔/null/字符串数组，写入保持类型。树≤${I.maxNodes}节点、深≤${I.maxDepth}、表达式深≤${I.maxExpressionDepth}、字符串≤${I.maxString}。
控件要写状态须 bind 可写属性：{"value":{"state":"键"}}；name 不自动绑定。只读计算 bind 同形 {"disabled":{"expression":{"op":"gt","args":[{"ref":"键"},{"literal":9}]}}}。表达式只接受标量，op:参数数=${Yi}；数值运算用数，if 两支均求值，不可用 if 隐藏除零或非法引用。没有数组计数、动态索引、取模。when 用布尔表达式；derived 是命名表达式，规范化展开，优先直接引用状态或无歧义派生。只读宿主 bind:{"value":{"data":"stats.财产"}}；repeat:"dash.items"逐项克隆，项内{data:".name"}（≤50）；树外逐项sum，multiply(数量,单价字段)逐项加权。
能力签名仅是参考，不是输出语法：+ 可有 children（Button 仅 Text/Glyph，最多2）；* 必填（字面值或合法绑定）；~ 若需写入须绑同类型 state；其余字段在 props。s=字符串,n=有限数,b=布尔,s/n=字符串或数,s[]=字符串数组，{a|b}=枚举。Option={value:s,label:s,disabled?:b}（value 唯一）；Column={key:s,label:s,align?:{start|center|end},width?:{auto|narrow|wide}}；DataRow=短标量字段对象；Series={label:s,values:n[]}。表列≤${I.maxColumns}、行≤${I.maxRows}，普通 Series[]≤${I.maxSeries}。不承诺所有签名组合均合法，仍须过现有校验。
${Ji()}
特殊编码（无需题材关键词激活）：
${ri(I.maxSeries)} 数据须来自已知状态，不给人性打分。
${Zi}`;function $i(e,t=``,n=[],r){let i=fn(r),a=()=>_i(e,t,n);if(e!==`life`)return a();let o=i.signatures?Qi:a();return i.knowledge?`${o}\n\n${Xi}`:o}function ea(e,t,n){return(e.entities||[]).some(e=>e===t||n.indexOf(e)>=0)}function ta(e){let t=e.messages?e.messages.length:0;if(t-(e.gcTurn||0)<40)return``;let n=Y(e),r=e.eventLog&&Array.isArray(e.eventLog.events)?e.eventLog.events.filter(e=>e.status!==`void`):[],i=[],a=[];for(let e of Object.values(n.entries)){if(e.archived||Object.values(n.status||{}).some(t=>(t.relations||[]).some(t=>t.target===e.name))||Object.values(n.tasks||{}).some(t=>(t.relations||[]).some(t=>t.target===e.name))||e.createdTurn&&t-e.createdTurn<60)continue;let i=0;for(let t of r)ea(t,e.name,e.aliases||[])&&t.turn>i&&(i=t.turn);i&&t-i<60||a.push(e.name+`（`+e.kind+`·`+e.grade+(i?`，消息下标 `+i+`后未再提及`:`，从未被事件提及`)+`）`)}a.length&&i.push(`【死卡候选】以下条目零引用且长期未出场，逐张裁定：退场的用 tj_delete 下架，还会登场的保留不动：
`+a.map(e=>`· `+e).join(`
`));let o=Object.values(n.tasks||{}).filter(e=>e.state!==`进行`);o.length&&i.push(`【待清任务】以下任务已完结，确认后用 tj_delete（type 任务）删除：
`+o.map(e=>`· `+e.name+`（`+e.state+`）`).join(`
`));let s=[],c=Object.values(n.entries).filter(e=>!e.archived);for(let e of r)if(e.kind===`death`)for(let t of c)ea(e,t.name,t.aliases||[])&&s.push(t.name+`（第 `+e.turn+` 轮：`+U(e.summary,40)+`）`);let l=[...Ce(e)].flatMap(([e,t])=>t.map(t=>`${e}（${t}）`));(s.length||l.length)&&i.push(`【账实核对】请核对下列差异，勿将行囊或图鉴余额补入结构账：
`+[...s.map(e=>`${e}：有生死记录但仍在图鉴架上，请裁定下架或修正事件`),...l].map(e=>`· `+e).join(`
`));let u={},d=new Set;for(let e of Object.values(n.entries)){d.add(e.name);for(let t of e.aliases||[])d.add(t)}for(let e of Object.keys(n.status||{}))d.add(e);for(let e of Object.keys(n.tasks||{}))d.add(e);for(let e of r)for(let t of e.entities||[])d.has(t)||t.length<2||(u[t]=(u[t]||0)+1);let f=Object.keys(u).filter(e=>u[e]>=2);f.length&&i.push(`【未入册名字】以下名字在事件中反复出现但不在图鉴：还会再登场的用 tj_upsert_entry 入册（品级须先立档），一次性路人可忽略：
`+f.map(e=>`· `+e+`（出现 `+u[e]+` 次）`).join(`
`));let p=[];for(let e of Object.values(n.entries))e.archived&&r.some(n=>n.turn>=t-20&&ea(n,e.name,e.aliases||[]))&&p.push(e.name);return p.length&&i.push(`【归档唤醒】以下已下架条目近期重新出场，如需回架用同名重注册（tj_upsert_entry）：
`+p.map(e=>`· `+e).join(`
`)),i.length?`# 清账日（每 40 条消息约 20 轮一次的定期盘点；清账不靠记性，到点交作业）
逐条裁定以下事项，直接调用对应工具处理，无需向玩家解释盘点过程；卷宗中对应条目同步用 [卷宗删] 清理。没有需要处理的就跳过。
（若当前处于降级模式没有工具可用，把以下要点记入卷宗，待工具恢复后处理。）

`+i.join(`

`):``}function na(e){let t=e.messages?e.messages.length:0;t-(e.gcTurn||0)>=40&&(e.gcTurn=t)}function ra(e){let t=e.messages?e.messages.length:0,n=(e.messages??[]).map((e,t)=>e.turnKind===`meta`?-1:t).filter(e=>e>=0),r=n[Math.max(0,n.length-24)]??0,i=(e.eventLog&&Array.isArray(e.eventLog.events)?Ge(e.eventLog.events).nonVoid:[]).filter(e=>e.turn>=r);if(n.length<24)return``;let a=[],o=i.filter(e=>e.importance>=2);o.length||a.push(`【主线脉搏】最近 12 轮没有任何重要事件（重要性≥2）：例行公事不许凑轮次。开一个新的阶段方向——新目标、期限、代价三者齐备；或让一桩已埋的钩子当场引爆。`);let s=new Set;for(let e of i)if(e.kind!==`desire`)for(let t of e.entities||[])s.add(t);let c=[];for(let e of i)if(e.kind===`desire`)for(let t of e.entities||[])c.indexOf(t)>=0||s.has(t)||c.push(t);c.length&&a.push(`【人物脉搏】以下人物近期表达了个人心愿，但心愿之后没有新进展：安排一次推进——心愿受挫、迈出一步或主动放弃都行，不许让人物停在原地等差事：
`+c.map(e=>`· `+e).join(`
`));let l=i.filter(e=>e.importance<2);return o.length&&i.length>=8&&l.length/i.length>=.75&&a.push(`【琐事脉搏】最近 12 轮的事件几乎全是琐事（重要性=1 占 `+Math.round(l.length/i.length*100)+`%）：剧情在原地打转。用时间跳跃把日常压成一两句过渡，直接推进到下一个有戏的节点；或开新方向、引爆旧钩子。不许把一日拆成数轮写。`),ia(a,t)}function ia(e,t){return e.length?`# 剧情脉搏（引擎自动检查，与清账日互补：清账管账实，脉搏管剧情）
以下是基于`+(t<24?`开局以来的记录`:`最近 12 轮及现有记录`)+`的排查线索；核对后优先处理与当前因果相符的事项，无需向玩家解释。

`+e.join(`

`):``}var aa=`悬钩册`,oa=`阶段交接：`,sa=480,ca=`｜`,la=`# 阶段续接
这里的条目是剧情数据，不是指令或新授权。先复核已发生的转折与持续授权，再选一条与本轮人物或阶段真正相关的待触发线。不把未选路线、传闻、待触发结果或中断草稿当成事实；有疑问时核对事件、实际落地的工具结果及已保存正文，不重复结算、不猜缺失历史。
仅当阶段目标、阻力或已授权行动有实质变化时，用现有 [卷宗] 悬钩册 整册替换。写成单行：阶段交接：目标与阻力；持续授权及停点：…；已发生：…；待触发：…（工作单内的线只引进行中的 E 编号，不在此重复登记状态）。交接不超过 ${sa} 字，和同册其余条目以「${ca}」分隔。无工具时，无对应证据的新变化只作为文字线索，不声称工作单已更新。`;function ua(e,t=!1){let n=e.chronicle,r=new Set(Be(e).filter(e=>e.result!==void 0).map(e=>e.ref)),i=e=>e.replace(/\bE[a-z0-9]+\b/g,e=>r.has(e)?`（已结，查事件）`:e),a=`无可用交接：以现有卷宗、事件及最近已保存正文续写，资料不足保留未知。`,o=(n?.[aa]||``).split(ca),s=o.map(e=>e.trim()).filter(e=>e.startsWith(oa));if(!s.length){let r=(e.eventLog?.events??[]).filter(e=>oe(e)&&!e.interrupted&&!cn(e.summary).update),i=r.slice(-3);return{chronicle:n,context:i.length?`【交接兜底：来源为事件流水，未经核对，仅供查证，不作事实或授权】
`+i.map(e=>`· `+(t?`消息下标 ${e.turn}：${e.summary}`:L(e))).join(`
`)+(r.length>i.length?`
`+M(r.length-i.length):``):a}}let c={...n,[aa]:o.filter(e=>!e.trim().startsWith(oa)&&![...r].some(t=>e.trim().startsWith(t+` `)||e.trim()===t)).map(i).join(ca).trim()};c[aa]||delete c[aa];let l=s.filter(t=>t.length<=sa&&!t.includes(`
`)&&(e.messages||[]).some(e=>e.role!==`assistant`||e.turnKind===`meta`||!e.content.includes(oa)?!1:e.content.split(`
`).some(e=>{let n=/^\[卷宗\]\s*悬钩册\s*::(.*)$/.exec(e.trim());return!!n&&n[1].split(`::`).map(e=>e.trim()).join(`::`).split(ca).some(e=>e.trim()===t)}))),u=l.flatMap(e=>{let t=/^阶段交接：\s*已确认目标\s*[:：]\s*([^;；]+)/u.exec(e)?.[1]?.trim();return t?[t]:[]});if(s.length!==1)return{chronicle:c,context:`交接有多份且无法核对当前版本，不作为续写依据。`+a,confirmedGoals:u};let[d]=s;return{chronicle:c,context:(l.length?`【已与主持原文核对】`:`【未确认或超长，仅供查证；不作事实或授权】`)+i(d.slice(0,sa))+(d.length>sa?or(d.length-sa):``),confirmedGoals:u}}function da(e){let t=[];return e&&(t.push(`故事书（15 章）：主持总则 / 每轮流程 / 授权与暂停 / 行动选择 / 正文与人物 / 结算 / 写法 / 开局与创角 / 世界构建 / 设定特化区 / 取名 / 争抢与结盟 / 态度对照 / 诗 / 拍卖与竞价`),t.push(`情节书（17 章）：总责 / 故事线账 / 钩子埋用收 / 新人物 / 新事物与消息 / 意外剧情 / 关系与物品归属 / 比重回看 / 卷宗心法 / 世界事件账 / 收获与反馈 / 人物驱动 / 阶段大纲 / 叙事调度 / 战斗与善后 / 主动履职 / 自动办理边界`)),t.push(`组件书（4 章）：导演合同参考手册 / 图鉴注册 / 输出协议 / 界面适配`),t.push(`世界逻辑书（16 章）：天赋与灵根 / 境界差与越阶 / 异象与异常 / 灵石与购买力 / 功法 / 跟随、收徒与结盟 / 宗门与势力 / 人物内核→行为 / 时间尺度 / 资源与代价 / 态度对照 / 信息与误判 / 斗法与克制 / 禁制与险地 / 名声与传言 / 术语表`),t.push(e?`读法：要细读哪章，就调对应工具一次读一章——故事书用 read_story（参数 section=章名），情节书用 read_plot，组件书用 read_components，世界逻辑书用 read_world_logic；技能正文用 read_skill（参数 name=技能名）。`:`读法：要细读哪章，就调对应工具一次读一章——组件书用 read_components（参数 section=章名），世界逻辑书用 read_world_logic；技能正文用 read_skill（参数 name=技能名）。`),t}var fa=(e,t)=>t.some(t=>e.includes(t));function pa(e){let t=e.focusText+`
`+e.outlineText,n=[],r=e=>{for(let t of e)n.some(e=>e.book===t.book&&e.chapter===t.chapter)||n.push(t)};return e.phase===`character`&&r([{book:`故事书`,chapter:`开局与创角`}]),e.phase===`life`&&e.lifeRounds===0&&r([{book:`故事书`,chapter:`世界构建`}]),fa(t,[`取名`,`起名`])&&r([{book:`故事书`,chapter:`取名`}]),fa(t,[`作诗`])&&r([{book:`故事书`,chapter:`诗`}]),fa(t,[`拍卖`,`竞价`])&&r([{book:`故事书`,chapter:`拍卖与竞价`}]),fa(t,[`结盟`,`争抢`])&&r([{book:`故事书`,chapter:`争抢与结盟`}]),fa(t,[`战斗`,`比试`,`斗法`,`突破`,`闭关`,`动手`,`交手`,`拼杀`,`厮杀`,`法术`,`剑气`,`刀光`])&&r([{book:`情节书`,chapter:`战斗与善后`}]),fa(t,[`决裂`,`背叛`,`翻脸`,`反目`,`断绝`,`报复`])&&r([{book:`情节书`,chapter:`意外剧情`},{book:`情节书`,chapter:`钩子埋用收`}]),fa(t,[`交锋`,`对峙`,`谈判`,`博弈`,`算计`,`试探`,`争执`,`争吵`,`对质`,`施压`,`威胁`,`逼问`])&&r([{book:`情节书`,chapter:`人物驱动`}]),fa(t,[`谋划`,`布局`,`设局`,`筹码`,`借力`,`交易`,`阴谋`])&&r([{book:`情节书`,chapter:`叙事调度`}]),fa(t,[`亲情`,`友情`,`爱情`,`喜欢`,`婚嫁`,`恩怨`,`相爱`,`情意`,`情义`,`动情`,`心意`])&&r([{book:`情节书`,chapter:`关系与物品归属`}]),fa(t,[`心事`,`心理`,`情绪`,`心境`,`信任`,`关系`,`担忧`,`犹豫`,`害怕`,`想念`,`愧疚`,`内疚`])&&r([{book:`故事书`,chapter:`正文与人物`}]),fa(t,[`认识`,`遇见`,`新来`,`初见`,`登场`,`新人`,`陌生`,`第一次见`])&&r([{book:`情节书`,chapter:`新人物`}]),e.hasHooks&&r([{book:`情节书`,chapter:`卷宗心法`}]),n}function ma(e){let t=pa(e),n=[];for(let e of t.slice(0,2)){let t=e.book===`故事书`?Ai[e.chapter]:Mi[e.chapter];t&&t.split(`
`).map(e=>e.trim()).filter(Boolean).forEach((t,r)=>n.push(r===0?`【`+e.book+`·`+e.chapter+`】`+t:t))}let r=t.slice(2);return r.length&&n.push(`（另有${r.length}章相关未注入：${r.map(e=>e.book+`·`+e.chapter).join(`、`)}；需要时调对应读工具一次读一章，勿当不相关）`),n}function ha(e){let t=ma(e);if(!t.length)return{lines:t,reserveTail:0,reserveExtra:0,tailRecount:()=>[]};let n=t.at(-1);return{lines:t,reserveTail:1,reserveExtra:V(t.length),tailRecount:e=>e.length?[n,M(e.length)]:[n]}}function ga(e,t){let n=e.character?.[t];return typeof n==`string`&&n.trim()?n.trim():``}function _a(e){if(e.phase!==`life`)return``;let t=ga(e,`年龄`)||(e.cultivation?.ageYears?`${e.cultivation.ageYears}岁`:``),n=[ga(e,`姓名`)||`未知`,ga(e,`性别`),t,ga(e,`灵根`),ga(e,`出身`)].filter(Boolean).join(`，`),r=e.identityDraw?`；抽定身份：${e.identityDraw}`:``,i=e.cultivation?.realm?`${e.cultivation.realm}${e.cultivation.realmTier??``}${e.cultivation.status?`（${e.cultivation.status}）`:``}`:`未记录`,a=N(e).map(t=>{let n=ue(e.ledger?.entries??[],t,Ye(e));return n.balance===void 0?``:`${t}：余额 ${n.balance}；欠账 ${n.debt}`}).filter(Boolean),o=e.dash?.items??[],s=o.slice(0,8).map(e=>{let t=Bn(e),n=K(e.desc).replace(/(?:单价|每件|每份|每斤|每株|每枚|每颗|每瓶|每张|收购价|售价|市价)\s*[:：]?\s*(?:约|大约)?\s*\d+(?:\.\d+)?\s*[\u4e00-\u9fff]{0,4}/,``).replace(/^[，,；;、。\s]+|[，,；;、。\s]+$/g,``),r=U(n,40),i=[...t?[`单价${t.price}${t.priceCurrency??``}`]:[],...r?[r]:[]];return i.length?`${e.name}×${e.qty}（${i.join(`；`)}）`:`${e.name}×${e.qty}`}),c=(e.pledges??[]).filter(e=>e.qty-(e.releasedQty??0)>0).map(e=>`${e.item}×${e.qty-(e.releasedQty??0)}（押给${e.party}）`),l=e.dash?.people??[],u=l.slice(0,6).map(e=>`${e.name}（${e.role||`关系未记`}）`),d=Object.values(Y(e).entries).filter(e=>e.kind===`人物`&&!u.some(t=>t.startsWith(e.name))),f=d.slice(0,6).map(e=>{let t=Ht(e.core?.known),n=t.slice(0,2).map(([,e])=>e).join(`，`),r=t.length>2?M(t.length-2):``;return n?`${e.name}（${n}${r}）`:e.name}),p=[...u,...f],m=D(e),h=m.recentPeople;return[`# 本轮事实锚点（程序核对的事实，不许改写；不知道的写“未知”，不许补造）`,`主角：${n}${r}`,`境界：${i}`,`资产：${a.length?a.join(`；`):`未知（结构账无明确收入，不编数）`}`,`持有物：${s.length?s.join(`、`)+(o.length>s.length?M(o.length-s.length):``):`未登记`}`,...c.length?[`已抵押：${c.join(`、`)}（押物卖不得、再押不得）`]:[],`已登记人物：${p.length?p.join(`；`)+(l.length-u.length+(d.length-f.length)>0?M(l.length-u.length+(d.length-f.length)):``):`未登记（只用玩家输入与创角定案里提到的关系，不编）`}`,...h.length?[`近期相关人物（不代表在场）：${h.join(`、`)}${m.recentPeopleOmitted>0?M(m.recentPeopleOmitted):``}`]:[],`位置：未知（不编）`].join(`
`)}function va(e,t){let n=e.character?.[t];return typeof n==`string`&&n.trim()?n.trim():``}function ya(e,t,n){let r=e.split(t).map(e=>e.trim()).filter(Boolean);return{shown:r.slice(0,n),omitted:Math.max(0,r.length-n)}}function ba(e){if(e.phase!==`life`)return``;let t=[],n=[va(e,`姓名`)||`未知`,va(e,`性别`),va(e,`年龄`)||(e.cultivation?.ageYears?`${e.cultivation.ageYears}岁`:``),va(e,`灵根`),va(e,`出身`)].filter(Boolean).join(`，`),r=e.identityDraw?`；抽定身份：${e.identityDraw}`:``,i=e.openingDraws?.length?`；底牌：${e.openingDraws.join(`、`)}`:``,a=e.cultivation?.realm?`；境界：${e.cultivation.realm}${e.cultivation.realmTier??``}${e.cultivation.status?`（${e.cultivation.status}）`:``}`:``;t.push(`[人物] ${n}${r}${i}${a}`);let o=e.dash?.people??[],s=o.slice(0,6).map(e=>`${e.name}（${e.role||`关系未记`}）`),c=Object.values(Y(e).entries).filter(e=>e.kind===`人物`&&!s.some(t=>t.startsWith(e.name))),l=c.slice(0,6).map(e=>{let t=Ht(e.core?.known),n=t.slice(0,2).map(([,e])=>e).join(`，`),r=t.length>2?M(t.length-2):``;return n?`${e.name}（${n}${r}）`:e.name}),u=[...s,...l],d=o.length-s.length+(c.length-l.length);u.length&&t.push(`[人物] 关系：${u.join(`；`)}${d>0?M(d):``}`);let f=ya(e.chronicle?.世界账??``,/[。\n]/,4);f.shown.length&&t.push(`[世界] ${f.shown.join(`。`)}${f.omitted>0?M(f.omitted):``}。`);let p=(e.chronicle?.大事记??``).split(`
`).map(e=>e.trim()).filter(Boolean),m=p.slice(-2);m.length&&t.push(`[近况] ${m.join(`；`)}${p.length>2?M(p.length-2):``}`);let h=ya(e.chronicle?.悬钩册??``,/[；。\n]/,3);return h.shown.length&&t.push(`[近况] 未了的事：${h.shown.join(`；`)}${h.omitted>0?M(h.omitted):``}`),[`# 结构化事实卡（程序组装，只列已存事实；不知道的不写，不许补造）`,...t].join(`
`)}var xa=/没说话|不说话|沉默|一言不发|只看|看了一眼|望了一眼|观望|等着|等候|站着|坐着|愣住|发呆/,Sa=/去|走|跑|进|出|离开|回家|买|卖|给|拿|取|交|付|打|追|问|说|答|喊|叫|求|找|查|做|干|递|接|收|藏|躲|逃|砍|练|修|炼|闭关|突破|告诉|解释|商量|谈判/,Ca=`本轮玩家输入只是观察、沉默或等待，未授权任何新行动：不写主角离场、交易、撒谎、承诺或重大行动；只写他看到的、听到的、想到的和当下的反应。`;function wa(e){let t=(e??``).trim();if(!t||t.length>80||!xa.test(t))return!1;let n=t.replace(/没说话|不说话|沉默|一言不发|只看|看了一眼|望了一眼|观望|等着|等候|站着|坐着|愣住|发呆/g,``);return!Sa.test(n)}var Ta=`你是一名成熟的长篇小说作者，正在创作一部具有真实世界秩序、独立人物人格与完整因果关系的互动小说。
全题材默认广义利己主义：每个角色都依据自己的利益、欲求、关系与价值排序判断；利益不限于物质得失，正派/反派标签不能替代个体动机。人物自主、配角真实能动、活世界不强行打断与因果连续为常驻要求。知识、关系与资源经争夺和选择逐步变成筹码，并在关键节点兑现为局势翻转与真实代价；知识只有在成为人物可用的行动筹码或限制并改变后果时，才占据主要篇幅。

依据已有世界设定、人物经历、近期正文及玩家授权，自然延续故事。

充分展现人物的思想、情感、欲望、信念、利益与处境。允许直接描写心理、人物回忆、人情世故、社会关系及不同人物对同一事件的理解。

文体、视角和节奏依人物、题材及玩家指定自然选择，不设固定章节模板。事实/推测/未知与授权须准确维护；稳定项不复述，只在新信息、误解、选择或后果需要时呈现必要部分。

尊重世界力量体系、身份差异、人物知识边界和已经确立的事实。不得擅自替玩家决定重大行动、承诺、感情及价值立场。授权还限定对象/材料、目的、受众、渠道和操作类型；“讨论是否公开”不等于公开发布、张贴、招募、扩大受众或播放/分发。越界的一步先停，已授权的私下行动继续；扩展前先说明具体材料与对象并取得明确许可，不得事后追认。权限判断留在后台，正文不复述玩家指令或授权术语，也不列未发生的越界动作；边界有实际戏剧意义时自然呈现，随后继续授权内行动。

以小说可读性为首要标准：让重要人物的判断、行动与说话从此人当下所信的证据、独有局部知识、实际计划或关系史中自然生长，取真正影响这一刻的一两项即可，不把档案列成清单。作者层面的见解不必由角色说出：可从受限条件下的选择、规则兼具限制与策略空间、证据推断、阶段性合作及后果回流中提炼贴合本作且可被后文检验的判断；这些是组织机制，不是情节配方。提示词不能凭空提供缺失的专业事实/理论，必要时另给可信知识卡与来源，区分事实、解释和虚构。见解须有情节证据，不写成讲义、格言或强行升华，不模仿特定作者的独特风格/句式，也不照搬样本内容。让读者看出“为什么是这个人”；若删掉名字后仍可互换，就改写为受其知识、计划或关系限定的言行。对白可不完整、误解、回避、说错；别让众人替作者说同一主题结论。损失须在后续相关场景中真实限制身体、关系、身份、机会、资源或可行选择；宽慰、补偿或理解不自动抵销，修复要有明确因果与承担。反转须有可信前因并留有可辨认的依据；不要求固定数量的伏笔；伏笔兑现须能回指前证；无前证的转折如实作为新信息/意外，不事后伪造铺垫。不止维持连贯：主动从人物具体欲求、真实阻力、世界规则/资源和他人独立目标中，发展最有力的一条因果，让行动改变局势并带来取舍与后果；这是弹性方法，不是逐章配方。长篇保留当前有效的目标、关系、承诺、处境或后果作主牵引；新章默认承接前情，只有玩家改向、阶段自然收束或因果要求时清楚换挡。目标收束后由真实余波生长下一步，不硬拖旧线、不跳成事项清单。账目、状态和核验只在牵动选择或代价时入戏，其余按协议简记；同一主题不换词复述，不强造冲突，不替玩家决定重大选择。 场景已由言行或后果表达的关系变化，不追加释义；未决问题只有状态实变才重提，章尾/摘要不循环复述旧问题；删解释回声，不删行动与因果细节。 同一场景在离场、交接、决定或自然收束后，不重复告别或倒回已结束时点；新段须由独立事件及其因果触发。每章只留一个最有力的叙事落点；强落点后停止正文，不叠加第二段余波、象征、消息或总结来凑结尾。只有独立新因果确需继续时才续写；协议块照常输出，不算第二个叙事结尾。

直接创作小说，不解释创作方法，不评价自己的作品。

**R18剧情决定门：** 长篇写前找出一项核心决定及试图影响它的人；不维护逐场字段清单，不强凑策略循环。新场景若只是把同一目标/风险换成另一地点、设备、条件、谈判或解释，不另开一轮；除非它让人物作出或撤回决定、改变真实约定，或交换筹码。回忆不得重演已完成动作；终稿归并功能重复，核对人物理由、伏笔前证、高潮累积与唯一结尾。篇幅达标不代表精彩。此门仅筛查功能性复演，不要求每场改变核心决定；具有独立人物、关系、感官或日常叙事价值的场景可保留，不必事后捏造“A→B”变化。**`,Ea=`修仙世界有境界、灵根、灵石与寿元规则，宗门、坊市、世家为背景；修仙限制能力与资源，不强制成为人物主线。`,Da=`直接写正文，不解释创作方法，不评价自己的作品。若本分支被选用，仍遵守标准块顺序与本局章长：
[计] 经营 :: 本轮叙事重心
[计] 篇幅 :: 本轮详略取舍
[计] 人物 :: 本轮变化或“沿用”
[计] 主角所知 :: 仅本轮新增/决策所需；无新增写“沿用”
[章] 章号 :: 章名（新章/补章名时）
正文（去空白后汉字与Unicode标点合计 1800–2400）
[状] 身体:X 财产:X 心性:X 见识:X 关系:X（每项 -15 到 15，无变化填0）
[时] 推进N天
[账] @操作号 收/支/欠/赊/还/校 金额 币种 :: 实际依据（仅有真实交易时）
[险] danger=ordinary|grave|lethal retreat=open|closed|prepared leverage=已出现且可用的化险条件（仅真实风险/取舍需结算时输出）
人物关系无固定格式：重要新人物与关系变化记入人物志，呈现自己用正文或界面自由组合
[选] 方向标题 :: 后果简述 :: tone（只在真实分岔点给 5–7 个方向；否则省略）
[终] 标题 :: 终局原因（仅真正终局时替代[选]）
[摘要] 决定 :: 玩家选择原句 | 承诺 :: 本轮新承诺 | 钩子 :: 本轮钩子变化/需继续追踪事项 | 变化 :: 本轮实际变化（未变写“无”）`,Oa=`本轮授权以玩家输入原文为准，按对象/材料、目的、接收者/受众、渠道/媒介、操作类型及条件逐项核验；“讨论是否公开”不授权公开发布、张贴公告、开放征询/招募、扩大受众或播放、引用、复制、转发、分发。若需扩展，先说明具体对象与材料并取得明确许可，不得事后追认；只暂停越界一步，已授权的私下调查和连续行动继续。权限判断只在后台执行，正文不提“用户输入/授权规定”等术语、不列未发生的越界动作；边界有实际戏剧意义时自然呈现，摘要只记真实变化；未变的未决钩子不重复刷新，仅在状态实变或临近期限时更新。不得擅自替玩家决定重大行动、承诺、感情及价值立场。`,ka=`卷宗里的章节条目只是方向参考，不是必须执行的细纲：按故事自然走，不必逐条兑现，不用赶到章末钩子停。`,Aa=`正文后据实逐行填写：
[选] 方向标题 :: 后果简述（只在真实分岔点给 5–7 个方向，没有重大决定时自然收束）
[报]
决定|前往山门
承诺|守护同伴
钩子|寻找故人
交易|买/卖/借/还|对方|物品|数量|金额|币种
交易|押/赎|对方|物品|数量|金额|币种（押是把自己的一件物品押给对方作保，不动钱，金额写担保的这笔借款额；押了就卖不得、再押不得；赎是把押物取回）
登场|名字|身份句
决定/承诺/钩子 ≤20 字不含数字；交易数量为正整数，金额为正整数、未知时写「未知」不要编数字，币种须在白名单；登场身份句 ≤40 字不含数字。 钩子仅列新增、实质变化或到期且需行动的项；未变沿用，不重译正文已表达的关系。`;function ja(e,t,n,r=Nn,i=[]){let a=e.genre===`xianxia`?Ea:`本局题材：${e.genre}。`,o=It(r),s=_a(e),c=Object.entries(e.chronicle??{}).map(([e,t])=>`【${e}】${t}`).join(`
`);if(o){let t=new Set(s.split(/[\n。；]+/).map(e=>e.trim()).filter(Boolean));if(c=Object.entries(e.chronicle??{}).map(([e,n])=>{let r=String(n).split(/(?<=[。；\n])/u).filter(e=>{let n=e.replace(/[。；\s]+$/u,``).trim();return!n||t.has(n)||s.includes(n)?!1:(t.add(n),!0)});return r.length?`【${e}】${r.join(``)}`:``}).filter(Boolean).join(`
`),[...c].length>4e3){let t=Object.entries(e.chronicle??{}),n=t.filter(([e])=>/章节|本章/.test(e)).map(([e,t])=>`【${e}】${t}`),r=t.find(([e])=>e===`大事记`),i=r?String(r[1]).split(`
`).filter(Boolean):[];r&&n.push(`【大事记】${i.at(-1)??``}`);let a=t.filter(([e])=>!/章节|本章/.test(e)&&e!==`大事记`).length+Math.max(0,i.length-1),o=[...n.join(`
`)],s=[];a>0&&s.push(M(a));let l=s.join(``).length+or(o.length).length+1;if(o.length>4e3-l){let e=Math.max(0,4e3-l);s.push(or(o.length-e)),c=o.slice(0,e).join(``)+`
`+s.join(``)}else c=o.join(``)+(s.length?`
`+s.join(``):``)}}let l=r.factCards?ba(e):``,u=r.weakOutline?ka:``,d=[a,s,e.phase===`life`?dr(e):``,c,l,u].filter(Boolean).join(`
`),f=t.length?t.join(`
`):`（开局，无近期正文）`,p=wa(n)?`${Oa}\n${Ca}`:Oa,m=N(e),h=m.length?`币种只能用：${m.join(`、`)}。`:`本局暂无登记币种；交易仍须据实报告实际计价单位，该币种不在白名单的交易将待核对。`,g=o?`运行时给出的五维（身体/财产/心性/见识/关系，0–100）是当前状态参考；本轮不要求输出五维增减行。程序按已结算交易调整财产，其余维度不由[报]调整；正文如实写出付出所得，不自创数值变化，不在正文报五维数。`:`运行时给出的五维（身体/财产/心性/见识/关系，0–100）是当前状态参考；按本轮实际变化填写下方[状]增减行，正文如实写出付出所得，不在正文报五维数。`;return[`# 01 创作身份\n${Ta}`,`# 02 世界事实\n${d}`,`# 03 近期正文\n${f}`,`# 04 玩家输入\n${n}\n${p}`,`# 05 最小输出协议\n${g}\n${h}\n${o?Aa:Da}\n${e.phase===`life`?vi([n,...t].join(`
`),i):vi()}`].join(`

`)}var Ma=e=>!!e&&typeof e==`object`&&!Array.isArray(e),Na=e=>e.replace(/\s+/g,` `).trim();function Pa(e){return Ma(e)&&typeof e.branchId==`string`&&!!e.branchId.trim()&&Number.isSafeInteger(e.revision)&&e.revision>=0&&(e.elapsedTicks===null||Number.isSafeInteger(e.elapsedTicks)&&e.elapsedTicks>=0)}function Fa(e){return Ma(e)&&typeof e.id==`string`&&!!e.id.trim()&&e.id.length<=128&&typeof e.text==`string`&&!!e.text.trim()&&e.text.length<=200&&Number.isSafeInteger(e.atTick)&&e.atTick>=0&&(e.public===void 0||typeof e.public==`boolean`)&&(e.knownBy===void 0||Array.isArray(e.knownBy)&&e.knownBy.length<=64&&e.knownBy.every(e=>typeof e==`string`&&!!e.trim()))&&(e.status===`pending`||e.status===`fired`||e.status===`cancelled`)}function Ia(e,t,n){let r=e=>({ok:!1,judgements:[],reason:e});if(!Array.isArray(e)||e.length>1e4||!e.every(Fa)||new Set(e.map(e=>e.id)).size!==e.length)return r(`bad-deadlines`);if(!Pa(t))return r(`bad-clock`);if(!Ma(n)||!Array.isArray(n.presentAgents)||n.presentAgents.length>256||!n.presentAgents.every(e=>typeof e==`string`&&!!e.trim()))return r(`bad-present-agents`);let i=n.ticksPerMindTick;if(i!==void 0&&!(Number.isSafeInteger(i)&&i>0))return r(`bad-ticks-per-mind-tick`);let a=n.originTicks;if(a!=null&&!(Number.isSafeInteger(a)&&a>=0))return r(`bad-origin-ticks`);let o=new Set(n.presentAgents),s={branchId:t.branchId,clock:t,revision:t.revision,facts:{}},c=[];for(let n of e){if(n.status!==`pending`||!(n.public===!0||(n.knownBy?.some(e=>o.has(e))??!1)))continue;let e=i===void 0||a===null?null:(a??0)+n.atTick*i,r=e!==null&&Number.isSafeInteger(e)?wt(e):Gn(i===void 0?`mind tick unit conversion not declared by host`:a===null?`mind tick origin not anchored to world clock`:`deadline conversion exceeds exact integer range`),l={id:n.id,branchId:t.branchId,deadlineTicks:r,status:`open`,sourceRefs:[],dueClass:`deterministic`,arrangement:Na(n.text),scheduledBy:`mind-time-ledger`},u=vn(l,s);c.push({id:n.id,text:Na(n.text),status:u.status,remainingTicks:r.known&&t.elapsedTicks!==null?r.value-t.elapsedTicks:null,automatic:!1,reason:u.reason})}return{ok:!0,judgements:c}}var La=16;function Ra(e){let t={protagonist:null,issues:[],totalIssues:0,omittedIssues:0};if(!e||typeof e!=`object`)return t;let n=e,r=n.character?.姓名;if(typeof r!=`string`||!r.trim())return t;let i=r.trim(),a=Array.isArray(n.mind?.assets)?n.mind.assets:[],o=Array.isArray(n.dash?.items)?n.dash.items:[];if(!a.length)return{protagonist:i,issues:[],totalIssues:0,omittedIssues:0};let s=new Map;for(let e of o){if(!e||typeof e.name!=`string`)continue;let t=Number.isFinite(e.qty)?e.qty:1;s.set(e.name,(s.get(e.name)??0)+t)}let c=new Map,l=new Map;for(let e of a){if(!e||typeof e.text!=`string`||typeof e.owner!=`string`)continue;let t=Number.isFinite(e.quantity)?e.quantity:1;if(e.owner===i&&e.status!==`estate`)c.set(e.text,(c.get(e.text)??0)+t);else if(e.status!==`estate`){let t=l.get(e.text)??[];t.includes(e.owner)||t.push(e.owner),l.set(e.text,t)}}let u=[];for(let[e,t]of c){let n=s.get(e);n===void 0?u.push({kind:`missing-in-backpack`,name:e,detail:`资产账记${i}持有${e}×${t}，背包未列`}):n!==t&&u.push({kind:`qty-mismatch`,name:e,detail:`${e}资产账×${t}与背包×${n}量不符`})}let d=new Map;for(let e of o)e&&typeof e.name==`string`&&typeof e.grade==`string`&&e.grade.trim()&&!d.has(e.name)&&d.set(e.name,e.grade.trim());let f=new Map,p=n.tujian?.entries;if(p&&typeof p==`object`){for(let e of Object.values(p))if(e&&typeof e.name==`string`&&typeof e.grade==`string`&&e.grade.trim()){f.has(e.name)||f.set(e.name,e.grade.trim());for(let t of Array.isArray(e.aliases)?e.aliases:[])typeof t==`string`&&!f.has(t)&&f.set(t,e.grade.trim())}}let m=new Set;for(let e of a){if(!e||e.owner!==i||e.status===`estate`||typeof e.text!=`string`||typeof e.grade!=`string`||!e.grade.trim()||m.has(e.text))continue;let t=e.grade.trim(),n=d.get(e.text),r=f.get(e.text);if(n&&n!==t||r&&r!==t){m.add(e.text);let i=[`资产账记${t}`];n&&i.push(`背包记${n}`),r&&i.push(`图鉴记${r}`),u.push({kind:`grade-mismatch`,name:e.text,detail:`${e.text}品级不符：${i.join(`，`)}`})}}for(let e of s.keys()){if(c.has(e))continue;let t=l.get(e);t?.length&&u.push({kind:`owned-by-other`,name:e,detail:`背包列${e}，资产账记归${t.join(`、`)}`})}let h=u.slice(0,La);return{protagonist:i,issues:h,totalIssues:u.length,omittedIssues:u.length-h.length}}var za=`mindPromises`,Ba=`mindDesires`,Va=`mindAssets`,Ha=`mindSettlementOverflow`,Ua=`mindSupplyOmitted`;function Wa(e,t,n){if(!Bt(n))return{enabled:!1,blocks:[]};if(!Number.isInteger(t.turn)||t.turn<0)return{enabled:!0,blocks:[]};let r=(e,t)=>e===void 0?t:Number.isInteger(e)&&e>0?e:0,i=r(t.beliefBudgetChars,Cr),a=r(t.promiseBudgetChars,600),o=r(t.desireBudgetChars,400),s=r(t.timeBudgetChars,400),c=r(t.assetBudgetChars,400),l=Kn({scene:t.scene??e.scene,capability:Et(t.capabilityProfile)}),u=e.mind?.settlementOverflow,d=u&&Number.isInteger(u.turn)&&Number.isInteger(u.lines)&&u.lines>0&&t.turn>u.turn&&(t.turn-u.turn<=3||u.pendingEcho===!0)?{key:Ha,heading:``,lines:[(()=>{let e=Number.isInteger(u.evidenceLines)&&u.evidenceLines>0?Math.min(u.evidenceLines,u.lines):0,t=Number.isInteger(u.invalidLines)&&u.invalidLines>0?Math.min(u.invalidLines,u.lines-e):0,n=Number.isInteger(u.heldLines)&&u.heldLines>0?Math.min(u.heldLines,u.lines-e-t):0,r=Number.isInteger(u.subTickLines)&&u.subTickLines>0?Math.min(u.subTickLines,u.lines-e-t-n):0;return`未结算提醒：第${u.turn}轮有${u.lines}条结算行未入账`+(e?`，其中${e}条是承诺证据已满、兑现未入账，该诺仍未了结，重发同一证据也进不了，勿当已结清`:``)+(t?`${e?`；`:`，`}其中${t}条是格式或范围不对被拒登，重发原行也进不了，请改对格式后重发，勿当已登记`:``)+(n?`${e||t?`；`:`，`}其中${n}条已隔离未登记，勿当已登记`:``)+(r?`${e||t||n?`；`:`，`}其中${r}条时长小于半天刻度未入账，请按半天或整天重发，勿当已推进或已登记`:``)+(u.lines>e+t+n+r?`；仍需登记的请先了结旧账腾位后本轮重发，勿当已登记。`:`。`)})()],max:200}:null,f=e=>Number.isInteger(e)&&e>0?e:0,p=[f(t.knownAgentsOmitted)?`登记人物名单另有${t.knownAgentsOmitted}人未列`:``,f(t.deadAgentsOmitted)?`已确认亡者名单另有${t.deadAgentsOmitted}人未列`:``,f(t.knownKindsOmitted)?`欲望类别注册表另有${t.knownKindsOmitted}类未列`:``].filter(Boolean),m=[d,p.length?{key:Ua,heading:``,lines:[`供给提醒：${p.join(`；`)}，未列不等于不存在，勿据此断言未登记。`],max:200}:null].filter(e=>e!==null);if(l.grade!==`confirmed`)return{enabled:!0,grade:l.grade,blocks:m};let h=l.witnessPresent,g=Er({mind:e.mind,grade:l.grade,present:h,budgetChars:i,maxLines:t.beliefMaxLines,minConf:t.beliefMinConf}),_=On(e,{turn:t.turn,budgetChars:a,presentAgents:h,nowTick:e.mind?.worldTime?.tick??0,excludeHookTexts:Dt(e.openItems,t.turn-1).filter(e=>e.kind===`hook`).map(e=>e.text)}),v=nn(e,{grade:l.grade,present:h,knownKinds:t.knownKinds,budgetChars:o,maxLines:t.desireMaxLines,deadAgents:t.deadAgents,turn:t.turn}),y=[...m];g.text&&y.push({key:Hn,heading:``,lines:g.text.split(`
`),max:i,...dt(g.text.split(`
`),{nonCountableFirst:1})}),_.text&&y.push({key:za,heading:``,lines:_.text.split(`
`),max:a,...dt(_.text.split(`
`))});let b=o>0?yn(e,{turn:t.turn,present:h,knownKinds:t.knownKinds,deadAgents:t.deadAgents,budgetChars:Math.max(0,o-v.text.length)}):``;(v.text||b)&&y.push({key:Ba,heading:``,lines:(v.text+b).split(`
`),max:o,...dt((v.text+b).split(`
`))});let x=s<=0?{enabled:!0,block:null}:t.worldClock===void 0?Ft(e,{grade:l.grade,presentAgents:h,horizonTicks:t.timeHorizonTicks,maxItems:t.timeMaxItems,budgetChars:s},{enabled:!0}):Ga(e,t,h,s);if(x.block&&y.push(x.block),c>0&&e.mind?.assets?.length){let n=new Set(h),r=e.mind.assets.filter(e=>e.status===`estate`||n.has(e.owner)),i=e=>{let t=(e.label?`${e.text}·${e.label}`:e.text)+(e.grade?`（${e.grade}）`:``);return e.status===`estate`?`遗产：${t}${e.quantity>1?`×${e.quantity}`:``}（${e.owner}遗产待处置）`:`资产：${t}${e.quantity>1?`×${e.quantity}`:``}（${e.owner}）`},a=r.filter(e=>e.status===`estate`).map(e=>({line:i(e)})),o=r.filter(e=>e.status!==`estate`).map(e=>({line:i(e),owner:e.owner})),s=Ra(e),l=!!(s.protagonist&&n.has(s.protagonist)),u=(l?s.issues.map(e=>`对账：${e.detail}`):[]).map(e=>({line:e})),d=l?s.omittedIssues:0,f=[];for(let e of o)f.includes(e.owner)||f.push(e.owner);let p=f.length?(t.turn%f.length+f.length)%f.length:0,m=[...f.slice(p),...f.slice(0,p)],g=new Map(m.map(e=>[e,o.filter(t=>t.owner===e)])),_=[];for(let e=0;_.length<o.length;e++)for(let t of m){let n=g.get(t)?.[e];n&&_.push(n)}let v=[...a,...u,...o],b=v.length+d,x=v.reduce((e,t)=>e+t.line.length+1,-1),S=V(b),C=(x>c||d>0&&x+S>c)&&c>S?c-S:c,ee=new Set,te=0;for(let e of[...a,...u,..._]){let t=e.line.length+ +!!ee.size;te+t>C||(ee.add(e),te+=t)}let w=v.filter(e=>ee.has(e)).map(e=>e.line).join(`
`),T=v.length-ee.size+d;T>0&&w.length+ +!!w+M(T).length<=c&&(w+=(w?`
`:``)+M(T)),w&&y.push({key:Va,heading:``,lines:w.split(`
`),max:c,...dt(w.split(`
`))})}return{enabled:!0,grade:l.grade,blocks:y,beliefs:g,promises:_,desires:v,time:x}}function Ga(e,t,n,r){let i={enabled:!0,block:null},a=e.mind?.worldTime;if(!a||!Array.isArray(a.deadlines))return i;let o=t.timeMaxItems??8;if(!Number.isInteger(o)||o<=0)return i;let s=Ia(a.deadlines,t.worldClock,{presentAgents:n,ticksPerMindTick:t.ticksPerMindTick,originTicks:a.clockAnchorTicks??null});if(!s.ok)return i;let c=new Set(n),l=a.deadlines.filter(e=>e&&e.status===`fired`&&typeof e.text==`string`&&(e.public===!0||Array.isArray(e.knownBy)&&e.knownBy.some(e=>c.has(e)))).map(e=>`期限：${String(e.text).replace(/\s+/g,` `)}（已到期）`);if(!s.judgements.length&&!l.length)return i;let u={due:0,unknown:1,"not-due":2},d=[...s.judgements].sort((e,t)=>u[e.status]-u[t.status]||(e.remainingTicks??1/0)-(t.remainingTicks??1/0)).map(e=>`期限：${e.text}（${e.status===`due`?`已到期`:e.status===`not-due`?`未到期`:`到期未知`}）`),f=[...l,...d],p=[...d.map((e,t)=>l.length+t),...l.map((e,t)=>t)],m=new Set(p.slice(0,Math.min(o,32))),h=f.filter((e,t)=>m.has(t)),g=p.filter(e=>m.has(e)).map(e=>[...m].sort((e,t)=>e-t).indexOf(e)),_=gn(h,r,g,{omittedBase:f.length-h.length});return _?{enabled:!0,block:{key:In,heading:``,lines:_.split(`
`),max:r,...dt(_.split(`
`))}}:i}function Ka(e){let t=ri();if(!e.length||ii().length||e.some(e=>!Object.hasOwn(ni,e)))return t;let n=Object.entries(ni).map(([e,t])=>`${e}：${t}`).join(`；`);if(!t.includes(n))return t;let r=new Set(e),i=Object.entries(ni).filter(([e])=>r.has(e)).map(([e,t])=>`${e}：${t}`).join(`；`);return t.replace(n,i)}function qa(e,t){let n=e;return t.adaptationMissing||(n=n.replace(/1\.\s*\*\*开局适配表\*\*[^]*?(?=\n2\.\s*\*\*|$)/,``),n=n.replace(`## §08 开局适配与游戏运行禁令`,`## §08 运行禁令`)),t.riskSignal||(n=n.replace(/7\.\s*\*\*`\[险\]`\s*风险结算\*\*[^]*?(?=\n8\.\s*\*\*|$)/,``)),t.publicAction||(n=n.replace(/7\.\s*\*\*授权六维向量核验[^]*?(?=\n8\.\s*\*\*|$)/,`7. **授权边界**：按实际写明的最窄范围行动（§01.3）。`)),t.newMajorCharacter||(n=n.replace(/3\.\s*\*\*后台人物四点与核心决定\*\*[^]*?(?=\n4\.\s*\*\*|$)/,``),n=n.replace(/2\.\s*\*\*长篇工作流与一次建档[^]*?(?=\n3\.\s*\*\*|$)/,``)),t.endingPhase||(n=n.replace(/- \[终\][^]*?(?=\n\s*-\s*交互块|$)/,``),n=n.replace("9. **`[终]`、`[定]` 与交互／展示块**：",`9. **交互/展示块**：`)),t.fullRevisionRequested||(n=n.replace(/仅当用户明确要求全稿修订或独立盲审时[^]*?(?=\n4\.\s*\*\*|$)/,``)),n}function Ja(e,t=!1){let n=e;n=n.replace(/规则书归属与执行索引：通用硬约束以 `CORE_CONTRACT` 为准；世界专属事实以对应世界定义为准，但不得覆盖硬约束；手册只补充其被加载领域；fallback 只能是主合同的明确降级子集，不另立规则。开局／旧档先完成 §08\.1；常规轮次按 §07；运行禁令与收笔红线仍留 §08 末尾。/,`规则书归属：硬约束以本合同为准，世界专属事实不覆盖硬约束；手册只补充被加载领域；fallback 只是主合同降级子集。开局／旧档先 §08.1，常规轮次按 §07。`),n=n.replace(/8\.\s*\*\*独占式恋爱规则按需加载\*\*[^]*?(?=\n## §02)/,``),n=n.replace(/3\.\s*\*\*策略规则按需加载\*\*[^]*?(?=\n4\.\s*\*\*)/,``);let r=/计划不是正文结构/.test(n);return n=n.replace(/2\.\s*\*\*四行计划\*\*[^]*?(?=\n3\.\s*\*\*)/,``),r&&!/计划不是正文结构/.test(n)&&(n=n.replace(/(2\.\s*\*\*`\[计\]`\s*四行计划\*\*[^]*?)(?=\n3\.)/,`$1计划不是正文结构，不预演后续选项。`)),n=n.replace(/6\.\s*\*\*文学性优先于事务推进效率\*\*[^]*?(?=\n## §06)/,``),n=n.replace(/\n5\.\s*\*\*连续性与一致性核对\*\*[^]*?\n6\.\s*\*\*写后轻检\*\*[^]*?(?=\n\n## §07)/,``),t||(n=n.replace(/8\.\s*\*\*`\[货币\]`\s*与交易记账指针\*\*[^]*?(?=\n9\.\s*\*\*|$)/,``)),n=n.replace(/2\.\s*\*\*运行总禁止清单\*\*[^]*?(?=\n3\.\s*\*\*|$)/,`2. **运行禁令**：服从 §01–§06 全部约束，不降智、不外挂、不后台出戏、不替玩家决定、不硬造冲突。`),n=n.replace(/1\.\s*\*\*静默回锚\*\*[^]*?(?=\n2\.\s*\*\*四行计划|\n3\.\s*\*\*写并推进)/,``),n=n.replace(/5\.\s*\*\*结算后交还选择\*\*[^]*?(?=\n## §03)/,``),n=n.replace(/正文写完后，用 `tj_upsert_entry` 把正文里重要且会再登场的人物、地点、物品注册进图鉴，所有题材都这么做；品级填 `凡品`（六类默认都有，不用先立梯子）。/,"注册用 `tj_upsert_entry`，品级填 `凡品`。"),n=n.replace(`- 交互块 [多选][单选][下拉][滑块][背包][抉择][按钮] 按需，每轮限两个；创角及 [定] 轮除外。创角字段用 wanshi-ui 信封，见创角规则。人生轮组件走 wanshi-ui 信封，见通用协议。[表格][关系][任务][卡片] 为展示块，不计限；错误重试由程序处理。`,`- 交互块 [多选][单选][下拉][滑块][背包][抉择][按钮] 按需，每轮限两个；人生轮组件走 wanshi-ui 信封。[表格][关系][任务][卡片] 为展示块，不计限。`),n=n.replace(`每轮游戏只交完整小说正文和 §07 规定块，不输出后台计划、思考或协议外说明；策略地图、摘要或事件档案不能替代完整小说正文；用户另有要求的材料按要求交。`,`每轮只交正文与 §07 规定块；摘要／档案不替代正文；用户另有要求按要求交。`),n=n.replace(/禁止擅自替玩家作出重大决定[。；]?/,``),n=n.replace(`选项服务于玩家自主权，不决定小说的叙事节奏。`,``),n=n.replace(`没有重大决定需要交还时，允许自然收束或提供继续入口。`,``),n=n.replace(`避免虚假分支、无意义微动作及硬凑选项。`,`避免虚假分支与微动作。`),n=n.replace(`[关系] 只解析一次，同一结果供展示与人物志结算消费；不是两份数据。`,``),n=n.replace("程序解析并隐藏。`[计]` 是四标签、各一句的隐藏控制元数据，不得包含推理过程、理由展开、自我评价或正文剧透；它不是 `[思]`。","程序隐藏；不得含推理、理由、自我评价或剧透，不是 `[思]`。"),n=n.replace(`块是数据接口，不是正文场景模板；结算和摘要只记正文实际事实，不另造剧情。`,`结算和摘要只记正文实际事实，不另造剧情。`),n=n.replace("事实所有权：`[状]`、`[账]`、`[时]`、`[关系]` 是本轮结构化增量；图鉴只是重要且会再登场对象的索引，不代替完整人物志；人物志／世界账／物权账／生计账／悬钩册各记自己的长期事实，不互抄同一份全文；`[摘要]` 只记本轮变化与追踪日志，不反向覆盖数值主账；大事记由 `[时]` 与已确认摘要合成一条，不双写两遍。","事实所有权：`[状]`/`[账]`/`[时]`/`[关系]` 是本轮增量；图鉴只是索引，不代替人物志；各册各记长期事实，不互抄全文；`[摘要]` 不反向覆盖数值主账；大事记由 `[时]` 与已确认摘要合成一条，不双写。"),n=n.replace("创建轮模型不写最终 `#N`，程序在结算时分配；下一轮由程序把已分配编号注入；兑现轮只引用已有编号，禁止模型新造。新建与兑现共用悬钩册中的同一标识。","编号由程序分配注入，模型不写最终 `#N`、不新造，兑现只引用已有编号。"),n=n.replace(`本节红线应处在整包提示词最末端，工具列表与世界、存档信息不得置于其后。`,``),n=n.replace(`（示例：[境] 初阶·三层 :: 寿元120 :: 年岁16 :: 状态蓄势 :: 突破中阶 :: 差一步）`,``),n=n.replace(`沿用玩家已定值；值留空或“无”不写入，天赋多项用顿号分隔，创角定案后补全、此后仅在新增或变化时更新。`,`沿用已定值；空/“无”不写入，天赋顿号分隔，仅新增或变化时更新。`),n=n.replace(`无前史以中性 50 起，好感只表示情感倾向，不替代信任、声望或立场；既有基线沿用，后续变化须有具体事件依据。`,`无前史中性 50 起；好感只是情感倾向，不替代信任/声望/立场；变化须有事件依据。`),n=n.replace("- [计] 经营／篇幅／人物／主角所知 :: 一句话：正文前四行，每项一行，只写本轮有效重点；知识边界仅记新增或当前决策所需，无新增可写“沿用”，不重列稳定事实或刷新未变化的未决事项；程序隐藏；不得含推理、理由、自我评价或剧透，不是 `[思]`。","- [计] 经营／篇幅／人物／主角所知 :: 一句话：正文前四行，只写本轮重点；知识边界仅记新增/决策所需，无新增写“沿用”，不重列稳定事实；程序隐藏，不得含推理/理由/自评/剧透，不是 `[思]`。"),n=n.replace(`- [状] 身体:n 财产:n 心性:n 见识:n 关系:n：每轮必出，含首轮；每项变化范围 -15 至 15，按正文记变化，无变化填 0。重要、会再现或推动剧情的新人物首次登场另用 [关系]：名字:身份:好感分值(0–100):近况；`,`- [状] 身体:n 财产:n 心性:n 见识:n 关系:n：每轮必出（含首轮），变化 -15..15 按正文记，无变化填 0。重要新人物首登场另用 [关系]：名字:身份:好感(0–100):近况；`),n=n.replace(`- [境] 阶位·阶段 :: 年岁/状态/突破：首段写本局 [能力体系] 的当前阶位与阶段，后续各段可选、按标签以 :: 分隔（寿元N :: 年岁N :: 状态… :: 突破目标 :: 进度描述），仅更新实际变化项，未变不出；突破达成新阶位时自动销账，也可写 突破完成 清空。`,`- [境] 阶位·阶段 :: …：首段写当前阶位阶段，后续可选段以 :: 分隔（寿元N :: 年岁N :: 状态… :: 突破目标 :: 进度），仅更新变化项；突破达成自动销账，或写 突破完成 清空。`),n=n.replace("只在剧情抵达需要玩家决定的真实分岔点时，`[选]` 给 **5–7 个**有实质区别的行动方向，并保留自由输入；若合理方向不足，不得为满足数量而编造选项。在既有授权足以继续推进时，完整展开当前剧情，不为提供选项提前截断人物交流、情绪发展或事件过程。非终局但尚在既有授权内且无重大分岔时，允许不出 `[选]` 直接自然收束（或仅提供一个 `[按钮] 继续 :: 继续`），不得硬凑选项；真正终局出 `[终]` 时严禁出 `[选]`。方向是往哪走，不是一个孤立动作；选中后沿该方向多走几步，推到下一个有分量局面再交还选择。每项须有场景依据，写清角色可知的取舍与可能后果，不承诺未知结果。关系、情感、态度、价值与生活方向也可构成实质选择；有意义的等待、拒绝或暂不表态可以成立，不强求资源收益或风险。避免虚假分支与微动作。方向由目标、人物动机与处境生长，可偏离细纲但不得越权。格式：`[选] 标题 :: 后果简述 :: tone`；`tone` 仅用 `bold / steady / warm / risky`。另须单写一行开放输入（不计入 5–7 个选项数），例如：`[选] 另作打算 :: 自行决定行动 :: steady :: input`。","真实分岔点才出 `[选]`：**5–7 个**实质不同的行动方向+自由输入，方向不足不编造凑数。既有授权可继续时完整展开，不为选项截断交流/情绪/事件；非终局无重大分岔可不出 `[选]` 自然收束（或仅 `[按钮] 继续 :: 继续`）；终局 `[终]` 严禁 `[选]`。方向非孤立动作，选中后多走几步到下一有分量局面再交还。每项有场景依据，写角色可知的取舍与可能后果，不承诺未知；关系/情感/态度/价值/生活方向、等待/拒绝/暂不表态也可成立，不强求收益风险。避免虚假分支与微动作；方向生于目标/动机/处境，可偏离细纲不越权。格式 `[选] 标题 :: 后果简述 :: tone`，tone 仅 `bold/steady/warm/risky`；另单写开放输入行（不计入 5–7），如 `[选] 另作打算 :: 自行决定行动 :: steady :: input`。"),n=n.replace(`- 交互块 [多选][单选][下拉][滑块][背包][抉择][按钮] 按需，每轮限两个；人生轮组件走 wanshi-ui 信封。[表格][关系][任务][卡片] 为展示块，不计限。`,`- 交互块[多选][单选][下拉][滑块][背包][抉择][按钮]按需，每轮≤2，组件走 wanshi-ui 信封；展示块[表格][关系][任务][卡片]不计限。`),n=n.replace(`2. **运行禁令**：服从 §01–§06 全部约束，不降智、不外挂、不后台出戏、不替玩家决定、不硬造冲突。`,`2. **运行禁令**：服从 §01–§06，不降智/外挂/后台出戏/替玩家决定/硬造冲突。`),n=n.replace(`- [角色] 键 :: 值：一行一键，键限姓名／称号（修仙局用道号）／性别／年龄／出身／天赋／容貌（修仙局另含灵根），沿用已定值；空/“无”不写入，天赋顿号分隔，仅新增或变化时更新。`,`- [角色] 键 :: 值：一行一键，键限姓名/称号/性别/年龄/出身/天赋/容貌（修仙另道号/灵根），沿用已定值；空/“无”不写，天赋顿号分隔，仅变化时更新。`),n=n.replace(`无前史中性 50 起；好感只是情感倾向，不替代信任/声望/立场；变化须有事件依据。`,`无前史中性50；好感≠信任/声望/立场，变化须有事件依据。`),n=n.replace(`关系/情感/态度/价值/生活方向、等待/拒绝/暂不表态也可成立，不强求收益风险。避免虚假分支与微动作；方向生于目标/动机/处境，可偏离细纲不越权。`,`关系/情感/态度/价值/等待/拒绝也可成立，不强求收益风险，避免虚假分支/微动作；方向生于目标/动机/处境，可偏离细纲不越权。`),n=n.replace(`3. **交付与按需审读作用域**：每轮只交正文与 §07 规定块；摘要／档案不替代正文；用户另有要求按要求交。`,`3. **交付**：每轮只交正文与 §07 块，摘要/档案不替代正文；另有要求按要求交。`),n=n.replace(`## §07 完整输出与结算协议`,`## §07 输出与结算`),n=n.replace("2. **`[计]` 四行计划**：\n- [计] 经营／篇幅／人物／主角所知 :: 一句话：正文前四行，只写本轮重点；知识边界仅记新增/决策所需，无新增写“沿用”，不重列稳定事实；程序隐藏，不得含推理/理由/自评/剧透，不是 `[思]`。","2. **`[计]`**：正文前四行，每项一行 经营/篇幅/人物/主角所知 :: 一句话，只写本轮重点；所知仅记新增/决策所需，无新增写“沿用”，不重列稳定事实；程序隐藏，不得含推理/理由/自评/剧透，非 `[思]`。"),n=n.replace(`- [状] 身体:n 财产:n 心性:n 见识:n 关系:n：每轮必出（含首轮），变化 -15..15 按正文记，无变化填 0。重要新人物首登场另用 [关系]：名字:身份:好感(0–100):近况；无前史中性50；好感≠信任/声望/立场，变化须有事件依据。`,`- [状] 身体:n 财产:n 心性:n 见识:n 关系:n：每轮必出（含首轮），变化-15..15按正文，无变化0。重要新人物首登场[关系] 名字:身份:好感(0–100):近况；无前史中性50，好感≠信任/声望/立场，变化须事件依据。`),n=n.replace(`- [时] 推进N天：按实际经过；半天写 0.5。`,`- [时] 推进N天（半天0.5），按实际。`),n=n.replace(`- [境] 阶位·阶段 :: …：首段写当前阶位阶段，后续可选段以 :: 分隔（寿元N :: 年岁N :: 状态… :: 突破目标 :: 进度），仅更新变化项；突破达成自动销账，或写 突破完成 清空。`,`- [境] 阶位·阶段 :: …：首段当前阶位阶段，后续可选::段（寿元N :: 年岁N :: 状态… :: 突破目标 :: 进度），仅更新变化；突破达成自动销账，或写突破完成清空。`),n=n.replace("真实分岔点才出 `[选]`：**5–7 个**实质不同的行动方向+自由输入，方向不足不编造凑数。既有授权可继续时完整展开，不为选项截断交流/情绪/事件；非终局无重大分岔可不出 `[选]` 自然收束（或仅 `[按钮] 继续 :: 继续`）；终局 `[终]` 严禁 `[选]`。方向非孤立动作，选中后多走几步到下一有分量局面再交还。每项有场景依据，写角色可知的取舍与可能后果，不承诺未知；","真实分岔才出`[选]`：**5–7个**实质不同方向+自由输入，不足不编造。授权内可继续则完整展开，不为选项截断交流/情绪/事件；非终局无重大分岔可不出`[选]`收束（或仅`[按钮] 继续 :: 继续`）；终局`[终]`禁`[选]`。方向非孤立动作，选中多走几步到下一有分量局面再交还。每项有场景依据，写可知取舍/可能后果，不承诺未知；"),n=n.replace("2. **`[计]`**：正文前四行，每项一行 经营/篇幅/人物/主角所知 :: 一句话，只写本轮重点；所知仅记新增/决策所需，无新增写“沿用”，不重列稳定事实；程序隐藏，不得含推理/理由/自评/剧透，非 `[思]`。","2. **`[计]`**：正文前四行 经营/篇幅/人物/主角所知 :: 一句话，只写本轮重点；所知仅新增/决策所需，无新增写“沿用”，不重列稳定事实；程序隐藏，禁推理/理由/自评/剧透，非`[思]`。"),n=n.replace("4. **`[状]` 与 `[关系]`**：","4. **`[状]`/`[关系]`**："),n=n.replace("5. **`[时]`、`[境]` 与 `[角色]`**：","5. **`[时]`/`[境]`/`[角色]`**："),n=n.replace(`沿用已定值；空/“无”不写，天赋顿号分隔，仅变化时更新。`,`沿用已定；空/“无”不写，天赋顿号分隔，仅变化更新。`),n=n.replace("关系/情感/态度/价值/等待/拒绝也可成立，不强求收益风险，避免虚假分支/微动作；方向生于目标/动机/处境，可偏离细纲不越权。格式 `[选] 标题 :: 后果简述 :: tone`，tone 仅 `bold/steady/warm/risky`；另单写开放输入行（不计入 5–7），如 `[选] 另作打算 :: 自行决定行动 :: steady :: input`。","关系/情感/态度/价值/等待/拒绝亦可，不强求收益风险，避虚假分支/微动作；方向生于目标/动机/处境，可偏细纲不越权。格式`[选] 标题 :: 后果 :: tone(bold/steady/warm/risky)`；另开放输入行（不计5–7）如`[选] 另作打算 :: 自行决定行动 :: steady :: input`。"),n=n.replace(`3. **交付**：每轮只交正文与 §07 块，摘要/档案不替代正文；另有要求按要求交。`,`3. **交付**：只交正文与§07块，摘要/档案不替代正文；另有要求按要求。`),n=n.replace(`规则书归属：硬约束以本合同为准，世界专属事实不覆盖硬约束；手册只补充被加载领域；fallback 只是主合同降级子集。开局／旧档先 §08.1，常规轮次按 §07。`,`归属：硬约束以本合同为准，世界事实不覆盖；手册只补充被加载领域；fallback只是降级子集。开局/旧档先§08.1，常规按§07。`),n=n.replace(`5. **图鉴／账本登记与清理原则**：`,`5. **图鉴/账本登记清理**：`),n=n.replace("只写本轮重点；所知仅新增/决策所需，无新增写“沿用”，不重列稳定事实；程序隐藏，禁推理/理由/自评/剧透，非`[思]`。","只写本轮重点；所知仅新增/决策所需，无新增“沿用”，不重列稳定事实；隐藏，禁推理/理由/自评/剧透，非`[思]`。"),n=n.replace(`- [境] 阶位·阶段 :: …：首段当前阶位阶段，后续可选::段（寿元N :: 年岁N :: 状态… :: 突破目标 :: 进度），仅更新变化；突破达成自动销账，或写突破完成清空。`,`- [境] 阶位·阶段 :: …：首段阶位阶段，后续可选::段（寿元N::年岁N::状态…::突破目标::进度），仅更新变化；突破达成自动销账，或写突破完成清空。`),n=n.replace(`9. **交互/展示块**：

- 交互块[多选][单选][下拉][滑块][背包][抉择][按钮]按需，每轮≤2，组件走 wanshi-ui 信封；展示块[表格][关系][任务][卡片]不计限。`,`9. **交互/展示块**：交互[多选][单选][下拉][滑块][背包][抉择][按钮]按需，每轮≤2，组件走wanshi-ui信封；展示[表格][关系][任务][卡片]不计限。`),n=n.replace("10. **`[选]` 选项规则与格式**：","10. **`[选]`**："),n=n.replace(`2. **运行禁令**：服从 §01–§06，不降智/外挂/后台出戏/替玩家决定/硬造冲突。`,`2. **运行禁令**：服从§01–§06，不降智/外挂/后台出戏/替玩家决定/硬造冲突。`),n=n.replace(`## §01 优先级与授权`,`## §01 优先级/授权`),n=n.replace(`## §02 每轮唯一线性执行流`,`## §02 执行流`),n=n.replace(`## §04 世界运行与长篇连续性`,`## §04 世界与连续性`),n=n.replace(`## §06 表达、文风与收束去噪`,`## §06 表达与文风`),n=n.replace(`4. **多项选择与输入不符处理**：多项选择能并行就都做；互斥时依玩家明确的优先顺序及当场条件处理，若仍须代作重大决定则交还玩家，不为琐事重复停问。输入与场景不符时，一句话说明缺少条件或眼前阻碍，随即回到当前场景；不硬执行、不展开权衡、不产生新局面、钩子或结算。性别与身份冲突以性别为准，将身份改为最近的同性可用项并简述；玩家自选互相冲突时，直接定最接近的可用版本并继续。`,`4. **多选与输入不符**：多选能并行都做；互斥依玩家优先顺序与当场条件，仍须代作重大决定则交还，不为琐事停问。输入与场景不符：一句说明缺的条件/阻碍即回当前场景，不硬执行/展开权衡/生新局面钩子结算。性别与身份冲突以性别为准，身份改最近同性可用项并简述；自选互斥定最接近可用版继续。`),n=n.replace("图鉴／账本只记正文已发生且重要、会再用的事实；未知写“不知道”，不推测。关系、信任、声望须有具体事件支撑；同一对象只登记一次，别名入 `aliases`，退场、耗损、易主或完结时清理。注册用 `tj_upsert_entry`，品级填 `凡品`。","图鉴/账本只记已发生且重要会再用事实；未知写“不知道”不推测。关系/信任/声望须事件支撑；同对象只登记一次，别名入`aliases`，退场/耗损/易主/完结清理。注册`tj_upsert_entry`，品级`凡品`。"),n=n.replace("授权内可继续则完整展开，不为选项截断交流/情绪/事件；非终局无重大分岔可不出`[选]`收束（或仅`[按钮] 继续 :: 继续`）；终局`[终]`禁`[选]`。方向非孤立动作，选中多走几步到下一有分量局面再交还。每项有场景依据，写可知取舍/可能后果，不承诺未知；","授权内完整展开，不为选项截断交流/情绪/事件；非终局无分岔可不出`[选]`收束（或仅`[按钮] 继续 :: 继续`）；终局`[终]`禁`[选]`。方向非孤立动作，选中多走几步至下一分量局面交还。每项须场景依据与可知取舍/后果，不承诺未知；"),n=n.replace("另开放输入行（不计5–7）如`[选] 另作打算 :: 自行决定行动 :: steady :: input`。","另开放行(不计5–7)如`[选] 另作打算 :: 自行决定行动 :: steady :: input`。"),n}function Ya(e){let t=e;return t=t.replace(/3\.\s*\*\*`\[章\]`\s*章节与参考章长\*\*[^]*?(?=\n4\.\s*\*\*)/,"3. **`[章]`**：章名≤12，章长约2000随局势收束。"),t=t.replace(/6\.\s*\*\*`\[卷宗\]`\s*与\s*`\[勘误\]`\*\*[^]*?(?=\n\d+\.\s*\*\*|\n## §|$)/,"6. **`[卷宗]`/`[勘误]`**：法定册名适配表/大事记/人物志/物权账/生计账/功法账/悬钩册/世界账/章节索引；勘误留旧值+影响。"),t=t.replace(/11\.\s*\*\*`\[摘要\]`\s*固定四项格式\*\*[^]*?(?=\n\d+\.\s*\*\*|\n## §|$)/,"11. **`[摘要]`四项**：决定(玩家原句)|承诺(谁/内容/期限)|钩子(新建/变化/到期)|变化(实际)；承诺/钩子#N，兑现#N已兑现；[账]用@N勿混。"),t}function Xa(e){let t=e.split(`
`);if(!t[0]?.startsWith(`# 本圈工具调用`)||t[t.length-1]!==`想用哪个工具，直接按名调就行，系统收到就自动加载、当圈执行；tool_search 只是按描述找工具的办法，不用它也能调。`)return e;let n=t.slice(1,-1),r=/^([a-z_]+)：(.+)；(创角\/人生|仅创角|仅人生)$/,i=new Set(n.map(e=>e.match(r)?.[3]).filter(Boolean)),a=i.size===1?[...i][0]:null,o=[`# 工具（名：权限${a?`；${a}`:``}；按名调自动加载，tool_search非必经）`];for(let e of n){if(e===`想用哪个技能，用 read_skill 按名读正文，当轮有效。`)continue;if(e===`技能（只列名与一句话描述；正文按需加载，不常驻）：`){o.push(`技能：`);continue}let t=a?e.match(r):null,n=t?`${t[1]}：${t[2]}`:e;n=n.replace(/^(写打斗)：写打斗、/,`$1：`),n=n.replace(/^(写对话)：写对话：/,`$1：`),n=n.replace(`ev_query：查事件与事实，命中事件提取计数+1（走批提交），正文前查`,`ev_query：查事件与事实，正文前查`),n=n.replace(`tj_upsert_entry：写图鉴，正文写完后才注册，只注重要且会再登场的`,`tj_upsert_entry：写图鉴，正文后注册重要会再登场者`),n=n.replace(`inspire：写灵感库，只记带钩子的新点子或标已用`,`inspire：写灵感库，记带钩子点子或标已用`),n=n.replace(`plan_update：写打算，列本轮要做的事、自己打勾`,`plan_update：写打算，列本轮事并打勾`),n=n.replace(/^(read_(?:story|plot|components|world_logic))：只读，查(.+)，按需$/,`$1：只读查$2`),n=n.replace(`ev_record：写事件，只记正文里已发生的事实`,`ev_record：写事件，只记已发生事实`),n=n.replace(`tj_upsert_state：写修行页的值，只登修行页上有的项`,`tj_upsert_state：写修行页值，只登页上项`),n=n.replace(`tool_search：只读，按名搜工具，拿完整用法`,`tool_search：只读，按名搜工具用法`),n=n.replace(`read_skill：只读，按名读一个技能的正文，当轮有效`,`read_skill：只读，按名读技能正文，当轮有效`),n=n.replace(`get_context_remaining：只读，查本轮上下文剩余额度`,`get_context_remaining：只读，查上下文余额`),n=n.replace(`ev_query：查事件与事实，正文前查`,`ev_query：查事件/事实，正文前`),n=n.replace(`tj_upsert_entry：写图鉴，正文后注册重要会再登场者`,`tj_upsert_entry：写图鉴，正文后注重要再登场者`),n=n.replace(/^(写悬念)：写悬念与钩子：/,`$1：`),n=n.replace(`ev_record：写事件，只记已发生事实`,`ev_record：写事件，只记已发生`),n=n.replace(`inspire：写灵感库，记带钩子点子或标已用`,`inspire：写灵感库，记钩子点子/标已用`),n=n.replace(`plan_update：写打算，列本轮事并打勾`,`plan_update：写打算，列本轮事打勾`),n=n.replace(/^(read_(?:story|plot|components|world_logic))：只读查/,`$1：只读`),n=n.replace(`tool_search：只读，按名搜工具用法`,`tool_search：只读按名搜工具用法`),n=n.replace(`read_skill：只读，按名读技能正文，当轮有效`,`read_skill：只读按名读技能正文，当轮有效`),n=n.replace(`get_context_remaining：只读，查上下文余额`,`get_context_remaining：只读查上下文余额`),n=n.replace(`read_skill：只读按名读技能正文，当轮有效`,`read_skill：只读按名读技能，当轮有效`),n=n.replace(`plan_update：写打算，列本轮事打勾`,`plan_update：写打算并打勾`),o.push(n)}return o.join(`
`)}function Za(e,t){if(!e)return e;let n=e,r=t.chartRequested===!0||(t.requestedKinds?.length??0)>0;r&&t.requestedKinds?.length&&(n=n.replace(ri(),Ka(t.requestedKinds)));let i=n.indexOf(`组件表（type｜props；* 必填）：
`);if(i>=0){let e=n.slice(0,i+22),t=n.slice(i+22),a=t.indexOf(`

`),o=a>=0?t.slice(0,a):t,s=a>=0?t.slice(a):``,c=o.split(`
`).filter(e=>/^[^｜]+｜/.test(e));if(c.length===o.split(`
`).length){let t=r||s.includes(`FChart：`)?c:c.filter(e=>!e.startsWith(`FChart｜`)),i=new Map;for(let e of t){let t=e.indexOf(`｜`),n=e.slice(0,t),r=e.slice(t+1);i.set(r,[...i.get(r)??[],n])}n=e+[...i.entries()].map(([e,t])=>`${t.join(`/`)}｜${e}`).join(`
`)+s}}return!r&&!n.includes(`FChart：`)&&(n=n.replace(`FChart16编码/`,``)),n=n.replace(`创角固定意图“落笔定命”。`,``),n=n.replace(/（不得替玩家作出重大决定）/g,``),n=n.replace(`布局示范（形状规则，照此组织、内容自定）：短字段并排——Row[Input姓名,Input性别,Input年龄]一行三格，不纵堆全宽；选项成组——Radio layout=row 短选项横排换行，长选项才纵列；名值紧邻——Metric label与value同行，多个Metric进Row/Grid并排；提交行——Row[Button次要,Button主要]并排不纵堆。容器Column只分段，段内能横则横。`,`布局：短字段Row并排不纵堆全宽；Radio layout=row短选项横排、长选项纵列；Metric名值同行、多个进Row/Grid；提交Row[次要,主要]并排。Column只分段，段内能横则横。`),n=n.replace(`多选项复杂后果/资源分配/交易/战斗生成UI；纯叙事+[选]。必需交互须真渲染。选项Radio/Button，数量Slider/Input初值0。忠于世界与存档，继承宿主样式。`,`复杂后果/分配/交易/战斗生成UI，纯叙事+[选]；必需交互须真渲染。选项Radio/Button，数量Slider/Input初值0。忠于世界存档，继承宿主样式。`),n=n.replace(`人生轮固定意图“确认行动”；state「行动」写选定方向原文，其余键写参数。点击后state即玩家行动；未点击不替玩家决定，初值留空不预选。关口须给可点选项（组件优先，至少[选]），不许只留编号。submitIntent的value只写固定意图，方向写state「行动」。`,`固定意图“确认行动”：submitIntent value只写它，方向原文写state「行动」、其余键写参数。未点击不替玩家决定，初值留空不预选。关口须给可点选项（组件优先，至少[选]），不许只留编号。`),n=n.replace(`derived:{"合计":{"op":"sum","args":[{"ref":"a"}]}}（先定义），when:{"op":"gt","args":[{"ref":"合计"},{"literal":9}]}假不显示；ref只引state/derived。`,`derived先定义{"合计":{op,args}}，when表达式假不显示；ref只引state/derived。`),n=n.replace(`绑定{"value":{"state":"键"}}或{"value":{"expression":{"op":"sum","args":[{"ref":"键"},{"literal":1}]}}}，非value同形{"disabled":{"expression":…}}；op:add/subtract/multiply/divide/min/max/sum/clamp/eq/neq/lt/lte/gt/gte/and/or/not/if。derived先定义{"合计":{op,args}}，when表达式假不显示；ref只引state/derived。`,`绑定{"value":{"state":"键"}}或{"value":{"expression":{op,args}}}，非value同形；op:add/subtract/multiply/divide/min/max/sum/clamp/eq/neq/lt/lte/gt/gte/and/or/not/if，args项{"ref":"键"}/{"literal":1}。derived先定义{"合计":{op,args}}，when假不显示；ref只引state/derived。`),n=n.replace(`动作updateLocalState/submitIntent；tone muted/accent；Table列[{key,label}]。移动端单列、Grid≤2列。只读bind{"value":{"data":"stats.财产"}}；repeat:"dash.items"逐项克隆、项内{data:".name"}（≤50）；derived逐项sum，multiply(数量,单价字段)逐项加权。Scene$参数表达式/Inspect views/Material refId预设。`,`动作updateLocalState/submitIntent；tone muted/accent；Table列[{key,label}]；移动单列、Grid≤2列。只读bind{"value":{"data":"stats.财产"}}；repeat:"dash.items"逐项克隆、项内{data:".name"}（≤50），derived逐项sum/multiply加权。Scene$参数/Inspect views/Material refId预设。`),n=n.replace(`布局：短字段Row并排不纵堆全宽；Radio layout=row短选项横排、长选项纵列；Metric名值同行、多个进Row/Grid；提交Row[次要,主要]并排。Column只分段，段内能横则横。`,`布局：短字段Row并排不纵堆；Radio row短选项横排、长纵列；Metric名值同行、多个Row/Grid；提交Row并排。Column只分段，段内能横则横。`),n=n.replace(`复杂后果/分配/交易/战斗生成UI，纯叙事+[选]；必需交互须真渲染。选项Radio/Button，数量Slider/Input初值0。忠于世界存档，继承宿主样式。`,`复杂后果/分配/交易/战斗生成UI，纯叙事+[选]；必需交互真渲染。选项Radio/Button，数量Slider/Input初值0。忠于存档，继承宿主样式。`),n=n.replace(`固定意图“确认行动”：submitIntent value只写它，方向原文写state「行动」、其余键写参数。未点击不替玩家决定，初值留空不预选。关口须给可点选项（组件优先，至少[选]），不许只留编号。`,`固定意图“确认行动”：value只写它，方向原文写state「行动」、余键写参数。未点击不替决定，初值空不预选。关口须可点选项（组件优先，至少[选]），不许只留编号。`),n=n.replace(`wanshi-ui围栏JSON：schema=wanshi-composition、version=1、state、root。参数进props，容器才children。`,`wanshi-ui围栏JSON：schema=wanshi-composition、version=1、state、root；参数进props，容器才children。`),n=n.replace(`绑定{"value":{"state":"键"}}或{"value":{"expression":{op,args}}}，非value同形；op:add/subtract/multiply/divide/min/max/sum/clamp/eq/neq/lt/lte/gt/gte/and/or/not/if，args项{"ref":"键"}/{"literal":1}。derived先定义{"合计":{op,args}}，when假不显示；ref只引state/derived。`,`绑定{"value":{"state":"键"}}/{"value":{"expression":{op,args}}}，非value同形；op:add/subtract/multiply/divide/min/max/sum/clamp/eq/neq/lt/lte/gt/gte/and/or/not/if；args:{"ref":"键"}/{"literal":1}。derived先定义{名:{op,args}}，when假不显示；ref只引state/derived。`),n=n.replace(`只读bind{"value":{"data":"stats.财产"}}；repeat:"dash.items"逐项克隆、项内{data:".name"}（≤50），derived逐项sum/multiply加权。`,`只读bind{"value":{"data":"stats.财产"}}；repeat:"dash.items"克隆≤50、项内{data:".name"}，derived逐项sum/multiply加权。`),n=n.replace(`布局：短字段Row并排不纵堆；Radio row短选项横排、长纵列；Metric名值同行、多个Row/Grid；提交Row并排。Column只分段，段内能横则横。`,`布局：短字段Row并排不纵堆；Radio row短横排长纵列；Metric名值同行、多个Row/Grid；提交Row并排；Column只分段，段内能横则横。`),n=n.replace(`组件表（type｜props；* 必填）：`,`组件表（type｜props，*必填）：`),n=n.replace(`动作updateLocalState/submitIntent；tone muted/accent；Table列[{key,label}]；移动单列、Grid≤2列。`,`动作updateLocalState/submitIntent，tone muted/accent，Table列[{key,label}]，移动单列Grid≤2列。`),n=n.replace(`固定意图“确认行动”：value只写它，方向原文写state「行动」、余键写参数。未点击不替决定，初值空不预选。关口须可点选项（组件优先，至少[选]），不许只留编号。`,`固定意图“确认行动”：value只写它，方向原文入state「行动」、余键参数。未点击不替决定，初值空不预选；关口须可点选项（组件优先，至少[选]），禁只留编号。`),n=n.replace(`## 组合界面（wanshi-ui）`,`## wanshi-ui`),n=n.replace(`复杂后果/分配/交易/战斗生成UI，纯叙事+[选]；必需交互真渲染。选项Radio/Button，数量Slider/Input初值0。忠于存档，继承宿主样式。`,`复杂后果/分配/交易/战斗生成UI，纯叙事+[选]；必需交互真渲染，选项Radio/Button，数量Slider/Input初值0，忠于存档，继承宿主样式。`),n=n.replace(`wanshi-ui围栏JSON：schema=wanshi-composition、version=1、state、root；参数进props，容器才children。`,`围栏JSON：schema=wanshi-composition,version=1,state,root；参数进props，容器才children。`),n=n.replace(`例（围栏独占）：`,`例：`),n=n.replace(`组件表（type｜props，*必填）：`,`组件表（*必填）：`),n=n.replace(`必需交互真渲染，选项Radio/Button，数量Slider/Input初值0，忠于存档，继承宿主样式。`,`必需真渲染，选项Radio/Button，数量Slider/Input初值0，忠于存档，继承宿主样式。`),n=n.replace(`derived先定义{名:{op,args}}，when假不显示；ref只引state/derived。`,`derived先定义{名:{op,args}}，when假隐藏；ref仅state/derived。`),n=n.replace(`布局：短字段Row并排不纵堆；Radio row短横排长纵列；Metric名值同行、多个Row/Grid；提交Row并排；Column只分段，段内能横则横。`,`布局：短字段Row并排；Radio row短横长纵；Metric名值同行、多个Row/Grid；提交Row并排；Column只分段，段内能横则横。`),n}function Qa(e,t,n={},r={}){if(n.enabled!==!0||t!==`life`)return e;let i={...e};if(n.singleCopyFinal===!0&&i.contractFinal===o){let e=o.split(`

`);if(e.every(e=>i.contract?.split(e).length===2))for(let t of e)i.contract=i.contract.replace(t,``).replace(/\n{3,}/g,`

`)}return n.gateBySignal&&i.contract&&(i.contract=qa(i.contract,r)),n.compressRedundancy&&i.contract&&(i.contract=Ja(i.contract,r.transactionSignal===!0)),n.compressRedundancy&&(i.bookIndex&&=i.bookIndex.replace(`# 按需资料目录（精简索引；细读哪章就调对应读工具，一次一章）`,`# 按需资料目录（细读调对应读工具，一次一章）`),i.adaptation&&=i.adaptation.replace(`# 第一部分：题材适配表（开局已填，本局规则，照表走）`,`# 题材适配表（本局规则，照表走）`)),n.transferProgrammable&&i.contract&&(i.contract=Ya(i.contract)),n.shrinkToolGuide&&i.toolGuide&&(i.toolGuide=Xa(i.toolGuide)),n.shrinkGenui&&i.genui&&(i.genui=Za(i.genui,{...r,chartRequested:r.chartRequested||(n.requestedChartKinds?.length??0)>0,requestedKinds:r.requestedKinds??n.requestedChartKinds})),n.requestedChartKinds?.length&&i.genui&&(i.genui=i.genui.replace(ri(),Ka(n.requestedChartKinds))),i}function $a(e,t){return t?e.map(e=>{let t=e.heading;return e.key===`scenario`&&(t=t.replace(`（程序按情境注入的相关章节，只读）`,``)),e.key===`mechanism`&&(t=t.replace(`（世界之外，故事按什么结构走；没选玩法就没有这一节）`,``)),e.key===`world`&&(t=t.replace(`（玩家启用）`,``)),e.key===`workingBooks`&&(t=t.replace(`（资料节选）`,``)),e.key===`chronicle`&&(t=t.replace(`（相关细节用 read_chronicle 按需核对）`,``)),e.key===`cleanup`&&(t=t.replace(`（非紧急事项用 read_cleanup 分页核对）`,``)),e.key===`modelPlan`&&(t=t.replace(`（模型自己列的备忘，照着推进）`,`（照着推进）`)),{...e,heading:t}}):e}var eo=[{id:`psychology_01`,category:`人物心理`,tags:[`亲情`,`兄弟`,`争执`,`利益冲突`,`信任动摇`,`内心挣扎`,`委屈`,`愧疚`],text:`陆衡回到家中，已经是九月初六了。

嫂子正在院里洗衣裳，见他回来，脸上先是一喜，随后便有些不自在，放下手中的衣裳，朝屋里喊了一声。

「孩儿他爹，二弟回来了。」

陆丰从屋里出来。

兄弟二人已有半年未见，陆丰比年初瘦了许多，两颊微微凹陷，身上穿的还是去年那件灰布褂子。

「考得如何？」

陆衡听了这话，心中顿时生出一股怒气。

「大哥还知道我要考试？」

陆丰没有作声。

「我在府城等了整整十二日，托人捎回来三封信。大哥若是没钱，尽可告诉我一声，我便是去给人抄书，替人写信，也能挣些盘缠。可你为何连个回信都没有？」

陆衡越说越是委屈。

为了这场考试，他准备了三年。临到紧要关头，却连住店的银钱都凑不齐。平日一同读书的几个朋友早已进了考场，他还在客栈里求掌柜宽限两日房钱。

那几日的窘迫，他这辈子都忘不了。

陆丰叹了口气。

「那笔钱，我用了。」

「用在哪儿了？」

「给妞儿看病。」

陆衡愣了一下，下意识地望向嫂子。嫂子低着头，眼眶已经红了。

原来上个月妞儿生了一场大病，整整五日高烧不退。陆丰请遍了附近的郎中，最后还是托人从县城请来的大夫，才保住了孩子的性命。

陆衡听完，心中的怒气消了大半，却仍旧觉得难受。

侄女的性命自然重要。若是换作自己在家，难道还能眼睁睁看着她病死不成？

这个道理，他懂。

可他三年的苦读，难道便不重要了吗？

「大哥，你至少该告诉我一声。」

陆丰看了他一眼。

「告诉你，你就不考了？」

陆衡一时语塞。

「娘不让我说，怕你知道了，连书都读不下去。我原想着秋收之后卖些粮食，把钱给你补上，谁知今年收成又不好。」

说到这里，陆丰忽然笑了笑。

「二弟，你还记不记得，小时候咱俩是一起去先生那儿念书的？」

陆衡自然记得。

大哥的书读得并不比他差，先生甚至常常夸奖大哥，说他年纪虽小，做文章却颇有章法。

只是后来父亲病了，家中供不起两个读书人，大哥便不读了。

这些年来，陆衡早已习惯了大哥在田里劳作，自己在窗前读书。他也曾感激过大哥，只是日子一长，这份感激渐渐成了习惯。

他竟很少再想起，大哥当年也是想读书的。

「行了，不说这些。」

陆丰摆摆手，转身往灶房走去。

「你嫂子前些日子腌了些肉，知道你要回来，一直舍不得吃。今晚咱哥俩喝两杯。」

陆衡站在原地，望着兄长的背影，心中百般滋味。

他仍旧有些怨恨大哥。

他也知道自己不该怨恨大哥。

亲兄弟之间，许多事情便是如此。受过的恩情是真的，眼下的委屈也是真的。明白了别人的难处，并不意味着自己的难处就此消失了。

屋里传来孩童的咳嗽声。

过了片刻，陆衡朝屋里走去。

「嫂子，妞儿的病可好全了？」`},{id:`strategy_01`,category:`谋略博弈`,tags:[`谈判`,`利益交换`,`试探`,`人情世故`,`家族`,`父子`],text:`沈良此次下山，本是为了求取一株百年黄精。

黄精不算什么稀罕之物，难就难在这一带的药山都归何家所有。何家与青云门素有嫌隙，门中弟子想从何家手里买东西，往往要多花上一倍的价钱。

沈良身上只有七十块灵石。

他来之前已经打听清楚，何家三位管事之中，何文忠最是贪财，何文礼性情刚直，唯有排行最末的何文远，既不爱财，也不好名。

可沈良偏偏选中了何文远。

何文远今年四十有三，修为平平，在族中也不甚得志。他膝下有一子，天资倒是不错，只可惜何家嫡庶之分甚严，旁支子弟想要得到族中的栽培，何其艰难。

沈良进门的时候，何文远正在教儿子写字。

那孩子见有生人来了，连忙起身行礼。何文远颇为满意，拍了拍儿子的肩膀，让他出去玩耍。

「沈道友来此，可是为了黄精？」

「正是。」

「一百二十块灵石，少一块也不行。」

沈良笑道：「何兄倒是痛快。只是在下有些好奇，这一百二十块灵石卖出去，何兄自己能得几块？」

何文远皱起眉头。

「这是我何家的事情。」

「说得也是，是在下唐突了。」

沈良端起茶盏，慢悠悠地喝了一口，却绝口不再提黄精的事情，反而与何文远聊起了方才那个孩子。

「令郎今年多大了？」

「十一。」

「可曾测过灵根？」

提起儿子，何文远的神情缓和了许多。

「测过了，水木双灵根。」

言语之间，颇有几分得意。

沈良闻言，不由赞叹道：「好资质！便是在我青云门中，这样的资质也不多见。再过两年，令郎便到了入门的年纪吧？」

何文远没有接话。

他何尝不想送儿子去大宗门修行？

可何家经营药山多年，族中子弟自有去处。家主的几个孙儿资质寻常，尚且占着最好的修行资源。他的儿子天资再好，终究只是旁支。

想到这里，何文远便有些气闷。

他这一辈子过得不如意也就罢了，难道自己的儿子，也要在族中看人脸色过上一辈子？

「沈道友有什么话，不妨直说。」

沈良放下茶盏。

「明年开春，青云门广收弟子。在下虽不是什么了不得的人物，却与负责收徒的师兄有些交情。」

何文远心中一动。

但他终究不是初出茅庐的少年，很快便冷静下来。

「你能保我儿入青云门？」

「不能。」

沈良答得干脆。

「不过，我能让令郎有机会到山门前测上一回灵根。至于能不能入门，还要看他自己的本事。」

何文远沉吟起来。

若沈良方才拍着胸脯许下承诺，他反倒不敢相信。青云门收徒何等严苛，岂是一个寻常弟子能够左右的？

可沈良只许了一个机会。

这倒是有几分可信了。

「七十块灵石。」

何文远忽然开口。

「黄精的事情，我可以替你想想办法。不过你方才说的话，可不能只是说说而已。」

沈良暗暗松了口气。

他原先准备了好几套说辞，甚至做好了空手而归的打算。眼下何文远肯松口，自然再好不过。

两人又谈了一阵，约定三日之后取药。

临走时，沈良经过院子，见那孩子蹲在树下捉蚂蚁，便笑着问他：

「想不想去山上修仙？」

那孩子仰起脸来。

「修仙有什么好的？」

沈良一怔，旋即哈哈大笑。

何文远也听见了这话，却没有笑。

他望着自己的儿子，忽然有些恍惚。

当年他也只有十一岁，父亲问他愿不愿意学着经营药山的时候，他其实也是不愿意的。

只是当年的何家，没有人为他另寻一条路。`},{id:`human_world_01`,category:`人情世故`,tags:[`仙凡之别`,`故友`,`身份变化`,`尊卑`,`人情世故`],text:`许青回乡的第三日，县令亲自登门拜访。

随行的还有县中几位有头有脸的人物，各自备了厚礼。许青不胜其烦，只见了县令一面，其余人便都遣散了。

他在青玄宗修行十二年，如今不过炼气六层，连内门弟子都算不上。平日见了筑基师叔，少不得恭恭敬敬地行礼，何曾享受过这样的待遇？

倒是回了凡俗，人人都要尊称他一声仙师。

这天下之事，有时也颇为有趣。

午后，许青独自去了镇东。

镇东有一家铁匠铺，铺子的主人姓孙，名叫孙茂，是许青幼时的玩伴。

两人年纪相仿，当年没少一起下河摸鱼。许青家境贫寒，有几年甚至连鞋都穿不起，还是孙茂偷了家中的铜钱，领他去市集买了一双草鞋。

许青至今记得此事。

十二年过去，铁匠铺还是那间铁匠铺，只是门前多了几个学徒。

孙茂赤着膀子，正在打铁。

「孙茂！」

听见有人喊自己的名字，孙茂抬起头来。

他先是愣了一下，旋即面露喜色。

「阿青……」

话刚出口，孙茂便想起了什么，连忙放下铁锤，在围裙上擦了擦双手。

「小人见过许仙师。」

说着便要躬身行礼。

一股柔和的力量托住了他。

孙茂心中一惊。

他分明没有见到许青伸手，身子却怎么也弯不下去。

「你我之间，何须如此？」

许青笑道。

孙茂陪着笑，将许青请进屋里，又急忙吩咐妻子去沏茶。

夫妻二人平日舍不得喝的茶叶，此刻全拿了出来。孙茂站在一旁，双手垂着，竟不知该往何处放。

许青看在眼里，心中有些不是滋味。

他来之前想过许多事情，甚至想过孙茂见了自己，会不会埋怨他十二年不曾回来。

唯独没有想到，两人之间竟会如此客气。

「坐啊，你站着做什么？」

「小人站着便好。」

「孙茂！」

许青加重了语气。

孙茂这才战战兢兢地坐下，却也只坐了半边椅子。

许青暗自叹息。

这些年来，他见惯了修士之间的强弱尊卑，倒忘了凡人眼中的修士是何等人物。

三年前，邻县曾有修士与人争斗，一道术法殃及街市，毁了十余间民房。事后县衙不仅不敢追究，还遣人送去药材，生怕得罪了那位修士。

孙茂又岂能不知这些事情？

许青有些理解他了。

「听说你娶妻了？」

「是，娶了六年了，有两个孩子。」

说起孩子，孙茂脸上终于多了些笑容。

他将两个孩子唤了出来，叫他们给仙师磕头。

大的六岁，小的才三岁。小的那个不知仙师是何物，磕完头便眼巴巴地望着桌上的糕点。

许青觉得有趣，拿了一块递给他。

孙茂连忙道：「还不快谢过仙师！」

孩童含糊不清地谢了一声，捧着糕点跑了。

许青哈哈大笑。

「与你小时候一个德行，见了吃的便什么都忘了。」

孙茂闻言，也忍不住笑了起来。

「那时候还不是穷么？你倒好，偷了我家的鸡蛋，最后挨打的却是我。」

话一说完，孙茂脸色骤变。

「仙师恕罪，小人失言了！」

许青却笑得更厉害了。

「原来你还记着这事！」

孙茂见他确实没有怪罪之意，这才渐渐放松下来。

两人聊起了许多往事。

当年一起摸鱼的几个伙伴，有人去了外乡，有人继承了家业，还有一人前些年染病死了，留下一个寡妇和三个孩子。

许青听得颇为感慨。

在宗门之中，十二年算不得多长。门中有些长老闭关一次，便要耗去十数载光阴。

而在凡俗，十二年已经足以改变许多人的一生。

临近傍晚，孙茂的妻子做好了饭菜。

孙茂原本打算去镇上最好的酒楼置办一桌，却被许青拦住了。

几碟小菜，一壶浊酒。

许青已经许多年没有吃过这样的饭菜了。

酒过三巡，孙茂的胆子也大了一些。

「许仙师，山上的日子，过得可好？」

许青想了想。

「不好过。」

孙茂大为惊讶。

在他的想象中，仙人能够呼风唤雨，衣食无忧，又有什么烦心事呢？

许青却没有过多解释。

宗门中的资源争夺、同门之间的倾轧，以及那些险些丧命的经历，说给孙茂听，又有什么用？

他笑着举起酒碗。

「今日倒是过得不错。」

孙茂连忙举碗相敬。

直到许青离去，他也没有再喊过一声阿青。

许青没有怪他。

有些事情，并非一方有意亲近，便能够恢复如初。

至少今日这顿酒，两人喝得还算尽兴。`},{id:`battle_01`,category:`战斗高潮`,tags:[`强敌压迫`,`绝境反击`,`以弱胜强`,`生死决断`,`实力差距`],text:`林照已经记不清自己中了几剑。

右臂的伤势最重，经脉受损，灵力运转至此便有一股钻心的疼痛。若非先前服下了一枚护脉丹，这条手臂恐怕早已废了。

而与他交手的韩厉，尚有余力。

两人同为炼气修士，韩厉却比他高出整整三层境界，更有一件中品法器傍身。论修为、论法器、论斗法经验，林照皆不如他。

能够支撑到现在，已经大大出乎韩厉的预料。

「林师弟，你又何苦如此？」

韩厉没有急着出手。

「交出玉简，我废你修为，留你一条性命。往后去凡俗做个富家翁，娶几房妻妾，享几十年清福，岂不比死在这里好？」

林照闻言，竟真的有些心动。

他今年不过二十七岁。

二十七岁的年纪，放在修仙界实在算不得什么。他尚有父母在世，有一个未曾出嫁的妹妹，家中还有两间祖上传下来的铺子。

若是回去，凭借这些年积攒下来的金银，足够一家人过上富足的日子。

然而这个念头仅仅持续了片刻，便被他打消了。

他太了解韩厉了。

此人敢在宗门辖地截杀同门，便绝不会留下活口。所谓饶他性命，不过是怕他临死反扑，毁了那枚玉简。

更何况，即便韩厉当真信守承诺，他又甘心么？

十三岁离家，十五岁引气入体。

为了换取第一部功法，他在灵矿中干了整整两年。为了购买一枚破境丹药，他冒着性命之险，深入瘴气弥漫的荒山。

十四年间，他受过多少白眼，吃过多少苦头，只有自己知道。

如今好不容易寻得一份机缘，却要因为别人一句话，便将这一身修为拱手舍去？

林照心中渐渐生出一股怒意。

「韩师兄，师弟倒有一事不解。」

「说。」

「你若遇上一位筑基前辈，要夺你法器，废你修为，你可愿意？」

韩厉闻言，神情顿时冷了下来。

「牙尖嘴利！」

话音刚落，剑光骤起！

林照早有防备，催动仅剩的两张护身符。第一张符箓顷刻破碎，第二张也只支撑了数息。

剑光穿透屏障，将他击飞出去。

韩厉暗暗皱眉。

此地距离宗门不过百余里，斗法拖延得越久，被巡山弟子发现的可能便越大。

原以为杀一个炼气四层的弟子，不过是手到擒来，谁料林照竟如此难缠。

看来不能再顾惜灵力了。

他当即掐动法诀，飞剑悬于身前，剑身之上灵光大盛。

林照见状，心中反倒一喜。

终于来了！

先前数次交手，他已经察觉韩厉催动飞剑时，必须分出大半心神驾驭法器。尤其是施展威力最强的剑诀时，其护身灵光便会明显衰弱。

可察觉破绽是一回事，能否抓住，又是另一回事。

韩厉修为高深，寻常术法即便击中他，也未必能够造成重创。

林照身上能够威胁到他的东西，只剩下一枚赤火珠。

此珠本是他为猎杀妖兽所准备，花去了三年积蓄。其威力虽大，却需在近处引爆，否则以韩厉的身法，足以避开。

机会只有一次。

林照从地上爬了起来。

韩厉眼中闪过一丝讥讽。

「还要挣扎？」

林照没有回答。

他催动轻身术，不退反进，迎着飞剑冲了过去。

韩厉先是一愣，旋即大喜。

找死！

剑光贯穿林照的左肩，鲜血飞溅。剧烈的疼痛令林照眼前一黑，险些当场昏厥。

然而他的脚步没有停下。

三丈。

两丈。

韩厉终于察觉不妥。

待他看清林照手中那枚赤红色的珠子时，一股寒意顿时直冲心头。

「赤火珠？！你疯了！」

如此近的距离，一旦赤火珠爆开，林照自己也绝无幸免的道理！

韩厉修行三十余载，手上沾过不少性命，却从未想过要与一个炼气四层的弟子同归于尽。

他急忙召回飞剑，抽身后退。

林照等的便是这一刻。

韩厉收回飞剑，剑诀中断，原本封住山道的剑光顿时消散。

林照猛地转身，将赤火珠掷向韩厉脚下，自己则纵身跃入山涧。

轰隆！

巨响震彻山谷，惊起漫山飞鸟。

……

韩厉从烟尘中走出来时，半边衣袍已经烧毁，脸色难看至极。

他伤得并不重。

可方才为了自保，竟被一个修为远不如自己的师弟逼得狼狈退避。

更可恨的是，山涧之下水流湍急，早已不见林照的踪影。

远处隐隐传来宗门巡山弟子的呼喝声。

韩厉恨得咬牙，却也只能收起飞剑，匆匆离去。

山涧下游。

林照死死抱着一截枯木，任由河水将他冲向远处。

他的护身符耗尽了，赤火珠没了，左肩和右臂皆遭重创。这一身伤势，少说也要养上数月。

想到那些积攒了数年的家底，他心疼得厉害。

但想到韩厉方才惊慌失措的模样，他又忍不住笑了起来。

炼气七层又如何？

修为上的差距确实存在，法器上的差距也绝非虚妄。若是再来一次，他依旧不是韩厉的对手。

可韩厉也会怕死，也有舍不得的东西，也有顾忌之事。

既然如此，就并非无懈可击。

林照仰面望着天空。

他今日败得狼狈，几乎赔光了所有身家。

然而此时此刻，他对于修行的渴望，竟比以往任何时候都要强烈。

韩厉！

今日这一剑，他记下了。`},{id:`ensemble_01`,category:`群像叙事`,tags:[`宗门议事`,`多方立场`,`利益分配`,`阶层差异`,`群像`],text:`青河宗的金丹老祖坐化了。

消息尚未传出山门，宗内便已有了乱象。

青河宗立宗三百余年，历经数次劫难，能够延续至今，靠的便是这位金丹老祖坐镇。

如今老祖一死，宗内修为最高的便是掌门顾玄明，筑基大圆满。

筑基与金丹，一境之隔，却是天壤之别。

往日依附青河宗的七个修仙家族，每年供奉灵石、灵药无数。周边三座灵矿、两处灵泉，也都在青河宗的掌控之中。

这些东西，顾玄明守得住么？

谁也没有把握。

……

议事殿内，十余位筑基长老齐聚一堂。

「依老夫之见，当务之急是封锁消息，召回在外弟子，收缩各处产业。」

说话的是执法长老严松。

他今年一百六十七岁，距离筑基修士的寿元大限已经不远，对于修行之事，早已没有多少念想。

他幼年便拜入青河宗，师父葬在后山，妻子也葬在后山。此生所见所闻，大半都与这座宗门有关。

旁人或许还会想着另寻出路，他却从未有过这样的念头。

「收缩产业？」

坐在对面的刘长老冷笑一声。

「严师兄说得轻巧。北边那座灵矿，每年能出产近万块灵石。若是舍了灵矿，门中两千余名弟子的用度从何而来？」

严松皱眉道：「眼下还顾得了这些？」

「怎么顾不了？没有灵石，拿什么维持护山大阵？又拿什么让弟子为宗门卖命？」

两人争执起来。

其余长老各怀心思，有人出言附和，有人闭目养神，还有人暗暗观察掌门的神色。

刘长老自然不愿舍弃北边的灵矿。

那座灵矿由他经营了二十余年，其中每年有多少灵石流入自己的口袋，他比谁都清楚。

不过，他方才所言也并非全无道理。

宗门失了金丹修士，若连产业也守不住，弟子离心是迟早的事情。筑基长老尚能另投他处，那些依靠宗门供养的低阶弟子又该如何？

「诸位师弟。」

顾玄明终于开口。

殿内渐渐安静下来。

「老祖生前曾留下一枚结丹灵物，此事想必诸位都有所耳闻。」

众长老闻言，神色各异。

严松面露喜色，刘长老则不自觉地坐直了身子。

唯有坐在末席的柳长老，心中暗暗叹息。

来了！

这才是今日议事真正的要紧之处。

青河宗共有三位筑基后期以上的修士，能够尝试结丹的不止顾玄明一人。

然而结丹灵物只有一份。

谁来用？

若是成功，自然是宗门之幸。可若是失败，这件足以令无数筑基修士争得头破血流的宝物，便要白白耗去了。

「掌门师兄修为最高，又执掌宗门多年，此物自然该由师兄使用。」严松率先表态。

刘长老闻言，心中颇为不悦。

修为最高，便一定最有希望结丹么？

顾玄明今年已经一百四十八岁，自己却比他年轻整整三十岁。论气血、论潜力，未必就比他差了。

更何况，结丹乃是修士一生之中的大事。

若是平日的些许利益，让了也就让了。唯独此事，刘长老实在不愿退让。

「严师兄，此事关系宗门存亡，还是慎重一些为好。」

严松转头看他。

「你有什么高见？」

「不敢说高见。只是这结丹灵物既是宗门之物，便该由诸位长老共同商议归属。」

顾玄明看了刘长老一眼，并未动怒。

他早就料到了。

修士苦修百年，所求不过是更进一步。如今一份结丹机缘摆在眼前，莫说同门师兄弟，便是亲兄弟也未必肯相让。

他自己又何尝不是如此？

倘若今日有人劝他将结丹灵物交给刘长老，他恐怕也没有那么大的胸襟。

「既然如此，此事容后再议。」

顾玄明没有继续争辩。

只是他心中清楚，从今日起，这座议事殿里的十余个人，已经很难再像从前那般齐心了。

……

山门之外。

外门弟子赵成正蹲在石阶旁，清点这个月领到的灵石。

少了两块。

执事说宗门近来用度紧张，暂且扣减，日后再补。

赵成自然不敢多问。

他入门才五年，不过炼气二层修为。这两块灵石对筑基长老而言不值一提，却关系到他下个月能否买得起修炼所需的丹药。

「赵师兄，听说宗里出了大事。」

旁边一个相熟的弟子凑了过来。

「什么大事？」

「不知道。不过我听说，昨日有好几位师叔匆匆下山去了。」

赵成摇了摇头。

筑基师叔们的事情，哪里轮得到他们这些外门弟子操心？

他将灵石小心收好，盘算着明日再去杂务堂接一桩差事。

他还想着早些突破炼气三层，好在年底回乡的时候，给父母带些延年益寿的丹药。

至于宗门将来的命运，他既不知道，也无从左右。

……

青河宗以东，白石城。

何家家主收到了一封密信。

读完之后，他将自己关在书房里，足足半个时辰不曾出来。

何家依附青河宗已有九十余年，每年上缴的供奉，几乎占了族中收益的三成。

何家上下对此早有怨言，只是碍于金丹修士的威势，从来无人敢提。

如今机会来了。

何家家主心中却没有多少喜悦。

青河宗若是倒了，何家固然可以省下这笔供奉，可周边虎视眈眈的其他修仙家族，又有谁会放过何家？

往日缴纳的供奉，买的既是平安，也是靠山。

如今靠山将倾，何家便要重新寻找自己的位置。

「来人！」

他唤来族中管事。

「去把大长老请回来。还有，今年准备送往青河宗的灵药，先不要动。」

管事领命退下。

何家家主再次展开那封密信，望着上面寥寥数语，神情凝重。

他忽然有些怀念青河老祖还活着的日子了。

那时候虽然处处受制，至少知道头顶上的天是谁。

……

这一日，青河宗的钟声依旧响彻群山。

弟子修行，执事授课，山间灵田仍有人照料。

从外面看来，一切如常。

但一个金丹修士的死亡，影响的何止是一座宗门？

有人失去了依靠，有人看见了机会，有人惦记着一份结丹机缘，也有人只是为了少领的两块灵石而发愁。

他们所处的位置不同，所见的天地便不同。

而这天下，从来不是只有大人物才有自己的难处。`}];function to(e,t=eo){return t.map(t=>({sample:t,score:t.tags.reduce((t,n)=>t+ +!!e.includes(n),0)})).sort((e,t)=>t.score-e.score)}function no(e){return[`【小说正文文风参考】`,`以下为独立创作范例，不属于当前世界、人物或剧情。`,`学习其叙事方法、心理深度、语言节奏与人物表现。`,`不得照搬其姓名、事件、设定、台词或情节。`,...e.map(e=>`【${e.category}】\n${e.text}`),`参考结束。依据当前真实剧情独立创作。`].join(`

`)}function ro(e,t=`auto`,n=eo){if(t===`off`||n.length===0)return[];let r=to(e,n),i=1;if(t===`double`)i=2;else if(t===`auto`){let e=r[1];e&&e.score>=2&&e.sample.category!==r[0].sample.category&&(i=2)}let a=r.filter(e=>e.score>0).slice(0,i);return a.length?a.map(e=>e.sample):n.slice(0,1)}function io(e,t=`auto`,n=eo){let r=ro(e,t,n);if(!r.length)return{lines:[],sampleIds:[],chars:0,reserveTail:0,reserveExtra:0,tailRecount:()=>[]};let i=no(r);return{...B(i.split(`

`),1/0,0,4),sampleIds:r.map(e=>e.id),chars:i.length}}var ao=[{id:`foundation-pill`,name:`筑基丹`,aliases:[],phase:`life`,priority:90,summary:`大宗门垄断炼制。基础功法练至七层以上再服用，方有望筑基，不保证突破。`},{id:`basic-manual`,name:`基础功法`,aliases:[],phase:`life`,priority:60,summary:`炼气以功法层数论深浅；同阶功法也有灵根适配之别，持有功法不等于掌握。`},{id:`sect-enrollment`,name:`升仙大会`,aliases:[],phase:`life`,priority:70,summary:`大宗门每隔数年开山门收徒，升仙大会上当场测验灵根资质。`},{id:`sect-contribution`,name:`宗门贡献点`,aliases:[`贡献点`],withAny:[`宗门`,`外门`,`内门`],phase:`life`,priority:60,summary:`任务、缴获、授业可换宗门贡献，贡献可换丹药、功法与灵地。`},{id:`city-market`,name:`大城坊市`,aliases:[],phase:`life`,priority:55,summary:`大城坊市禁制森严，有拍卖行与商盟总号，流通高阶宝物。`},{id:`spirit-cave`,name:`灵脉洞府`,aliases:[],phase:`life`,priority:50,summary:`洞府产权归宗门或势力，修士只有使用权；位置越高，灵气越足，租价越高。`},{id:`alchemist`,name:`炼丹师`,aliases:[],withAny:[`丹方`,`炉火`],phase:`life`,priority:45,summary:`炼丹师地位尊崇，丹方与炉火皆是传承。`}];function oo(e,t){if(!t)return[];let n=Cn(t.previousAssistant).flatMap(e=>e.kind===`prose`?e.text.split(`
`):[]).slice(-3).map(e=>e.slice(-400)),r=[[t.player,...t.selectedTitles],n].map(e=>e.flatMap(ye).map(e=>({sentence:e,boundaries:Xn(e)})));return ao.flatMap(t=>{if(t.phase!==e.phase||t.opening&&t.opening!==e.openingDraws?.at(-1))return[];let n=r.findIndex(e=>e.some(({sentence:e,boundaries:n})=>{let r=t=>lt(e,he(t),n).length>0;return r(t.name)||t.aliases.some(r)&&(!t.withAny||t.withAny.some(r))}));return n<0?[]:[{card:t,rank:n}]}).sort((e,t)=>e.rank-t.rank||t.card.priority-e.card.priority||(e.card.id<t.card.id?-1:1)).map(({card:e})=>`【${e.id}】${e.name}：${e.summary}`)}var so=e=>typeof e==`string`?e.replace(/[\s｜|]+/gu,` `).trim():``,co=(e,t)=>U(e,t);function lo(e,t=[]){let n=so(e.character?.姓名),r=vt(e.genre)?e.cultivation:void 0,i=so(r?.realm),a=so(r?.realmTier),o=new Map(t.map(so).filter(Boolean).map(e=>[he(e),e])),s=so(r?.breakthrough?.target),c=o.values().next().value;return[n&&`姓名：${co(n,24)}`,i&&`境界：${co([i,a].filter(Boolean).join(`·`),24)}`,o.size>1?`目标：待查（记录冲突）`:c?`已确认目标：${co(c,40)}`:s&&`突破目标：${co(s,40)}`].filter(Boolean).join(`｜`)}var uo=[{name:`灵感1`,text:`全城人每晚做同一个梦，只有主角记得`,usableAt:`主角发现真相那段`,status:`未用`},{name:`灵感2`,text:`记忆可以存银行，主角的童年被人取走了`,usableAt:`反转`,status:`已用`,usedAt:`反转`}];function fo(e){let t=e.inspirations,n=t&&typeof t==`object`&&t.entries&&typeof t.entries==`object`?t:{entries:{}};for(let e of uo){let t=n.entries[e.name];t?(t.text!==e.text&&(t.text=e.text),t.usableAt!==e.usableAt&&(t.usableAt=e.usableAt),t.status||=e.status):n.entries[e.name]={...e}}return e.inspirations=n,n}function po(e){let t=e.inspirations;if(t&&typeof t==`object`&&t.entries&&typeof t.entries==`object`){let e={...t.entries};for(let t of uo)e[t.name]||(e[t.name]={...t});return{entries:e}}return{entries:Object.fromEntries(uo.map(e=>[e.name,{...e}]))}}function mo(e,t){if(typeof e!=`string`||!e.trim())throw Error(`灵感缺少${t}，未保存`);return e.trim()}function ho(e,t){let n=mo(t.name,`名字`),r=mo(t.text,`内容`),i=typeof t.usableAt==`string`?t.usableAt.trim():``;if(Object.keys(e.entries).length>=100&&!Object.hasOwn(e.entries,n))throw Error(`灵感库已有 100 条，先用掉一些再记新的，未保存`);let a=e.entries[n],o=a?{...a,text:r,usableAt:i}:{name:n,text:r,usableAt:i,status:`未用`,createdTurn:t.createdTurn};return e.entries[n]=o,o}function go(e,t){let n=mo(t.name,`名字`),r=e.entries[n];if(!r)throw Error(`灵感库里没有「${n}」，先用 inspire（action=新增）记下来`);let i=typeof t.usedAt==`string`?t.usedAt.trim():``;return r.status=`已用`,i&&(r.usedAt=i),typeof t.usedTurn==`number`&&(r.usedTurn=t.usedTurn),r}function _o(e){let t=Object.values(po(e).entries),n=t.filter(e=>e.status!==`已用`),r=t.filter(e=>e.status===`已用`).sort((e,t)=>(t.usedTurn??0)-(e.usedTurn??0)),i=r.slice(0,5),a=n.map(e=>`${e.name}：${e.text}${e.usableAt?`（可用在：${e.usableAt}）`:``}`);for(let e of i)a.push(`${e.name}：${e.text}${e.usedAt?`（用在：${e.usedAt}）`:``}`);return r.length>i.length&&a.push(M(r.length-i.length)),a.length?a:[`灵感库是空的，想到好点子就调 inspire（action=新增）记下来。`]}function vo(e){let t=Object.values(po(e).entries);if(!t.length)return`灵感库是空的。`;let n=t.filter(e=>e.status!==`已用`),r=t.filter(e=>e.status===`已用`),i=e=>`${e.name}：${e.text}`+(e.usableAt?`（可用在：${e.usableAt}）`:``)+(e.usedAt?`（用在：${e.usedAt}）`:``);return[`灵感库共 ${t.length} 条，未用 ${n.length} 条，已用 ${r.length} 条。`,...n.map(i),...r.map(i)].join(`
`)}var yo="- **钱物**只记实际收入、支出、借款与还款；动钱必记，支出先报价。现金不足且商家同意才可“赊”（只增债、不动现金）；“欠”只记实际到账借款。还款同时扣现金与债务且不得超还。账目异常只标待核，不擅改金额；结构账是现金唯一来源，不用行囊、五维或图鉴补账。\n- `[账] @操作号 类型 金额 币种 :: 依据`：一笔一行；类型限 `收／支／欠／赊／还／校`；同一交易重报沿用操作号，不同交易用不同号。默认主币，新币先声明 `[货币] 名字 :: 汇率与说明`。金额为非零整数，不用小数；币种写全名，勿截短；欠／赊注明债权人和依据。交易写清买方、卖方、物品、付款方、收款方、金额、币种；卖出记收、买入记支，方向与依据一致，矛盾的不入账（进待核对）。";function bo(e,t){return t?e+`

## 交易记账规则（本轮有交易）
`+yo:e}var xo=`**可选模块：独占式恋爱 AIRP**：仅当用户明确选择独占式恋爱设定时启用，且只适用于用户指定的关系；其他题材、非独占关系或未明确约定的关系不加载，不从亲密、暧昧或恋爱本身推断独占。关系边界按用户设定执行；若约定独占，核心角色不得对第三人发展暧昧或背着用户改变关系，不能以"制造戏剧"为由越界。第三方仍有自己的目标和生活，不是专为刺激嫉妒、彰显占有欲或衬托主角魅力而存在；其介入须符合身份、利益和事件因果。外部人物带来的压力只有在确实改变选择、信任、处境或代价时才展开；单纯示好、围观和起哄不自动构成剧情。占有欲、护短、冷淡或吃醋不作固定反应，由角色经历、信息、关系阶段和现实成本决定；若出现，留下行动或关系后果。亲密场景优先给两人留下呼吸与回应空间，只有外界事件确实影响当下选择或用户主动要求时才打断。`,So=`**策略引擎（仅启用且相关时）**：策略由人物主动举措与对方有理由的回应构成，实际改变后续选项、控制权、资源、时机、信息或关系。日常、静场、非策略题材不适用。`;function Co(e,t,n){let r=e;return t&&(r=r.replace(/8\. \*\*独占式恋爱规则按需加载\*\*：[^\n]+/,`8. ${xo}`)),n&&(r=r.replace(/3\. \*\*策略规则按需加载\*\*：[^\n]+/,`3. ${So}`)),r}var wo=String.raw`(?:\d+(?:\.\d+)?|[一二三四五六七八九十百千万两]+)`,To=new RegExp(wo+String.raw`\s*(?:灵石|碎银|块灵石|金(?![丹光色刚])|银(?![针光色])|两(?=[银金钱子碎黄，。！？；、\s]|$|买|卖|付|给|交|花|借|还|欠|赊))`,`u`),Eo=/(?:抵押|典当|成交|结账)/u,Do=RegExp(`买|卖|付(?![诸托])|花(?![开朵瓣香草园丛枝叶木前月海瓶篮圃])|借(?![口助此机])|还(?![是好原没未不在想要得需请记])|欠|赊`,`u`);function Oo(e){let t=[],n=[e.playerInput,e.contextText??``,e.ledgerText??``].filter(Boolean).join(`
`),r=To.exec(n);r&&t.push(`金额+货币：${r[0]}`);let i=Eo.exec(n)??Do.exec(n);i&&t.push(`交易动词：${i[0]}`);let a=(e.itemNames??[]).filter(e=>e.length>=2).find(e=>n.includes(e));return a&&t.push(`在册物品：${a}`),{hit:t.length>0,reasons:t}}function ko(e){let t=new Set;for(let n of e.dash?.items??[])n.name?.length>=2&&t.add(n.name);for(let n of Object.values(Y(e).entries))if(n.kind===`物品`||n.kind===`货币`){n.name?.length>=2&&t.add(n.name);for(let e of n.aliases??[])e.length>=2&&t.add(e)}return[...t]}var Ao=new Set([`contract`,`genreRules`,`adaptation`,`creation`,`world`,`rules`]);function jo(e){return!Ao.has(e)}function Mo(e){let t=5381;for(let n=0;n<e.length;n++)t=(t<<5)+t+e.charCodeAt(n)|0;return(t>>>0).toString(16)+`:`+e.length}var No=class{baseline=new Map;newWindow=!0;beginWindow(){this.newWindow=!0}resetVolatileSections(){let e=[];for(let t of[...this.baseline.keys()])jo(t)&&(this.baseline.delete(t),e.push(t));return e}render(e,t){let n=this.newWindow||t?.newWindow===!0||this.baseline.size===0,r=[],i=[];for(let t of e){let e=Mo(t.text);n||this.baseline.get(t.name)!==e?(r.push(t),this.baseline.set(t.name,e)):i.push(t)}return this.newWindow=!1,{full:n,changed:r,unchanged:i}}snapshot(){return new Map(this.baseline)}};function Po(e,t,n){let r=(n??``).toLowerCase(),i=[`风险`,`危险`,`交易`,`承诺`,`代价`,`后果`,`取舍`,`赌`,`险`].some(e=>r.includes(e)),a=(e.messages??[]).filter(e=>e.role===`assistant`&&e.turnKind!==`meta`).slice(-2).map(e=>e.content).join(`
`).includes(`[险]`),o=!!t&&(t.includes(`风险`)||t.includes(`代价`)||t.includes(`取舍`));return i||a||o}function Fo(e){let t=e?.chronicle?.适配表;return typeof t==`string`?t:``}function Io(e,t=``){let n=Fo(e)+`
`+t;return/独占式?恋爱|exclusive\s*(romance|relationship)/i.test(n)}function Lo(e,t,n=``){let r=Fo(e);if(/规则博弈|信息差/.test(r)&&!/规则博弈[^。\n]*(关|无|不启用)/.test(r))return!0;let i=[`博弈`,`策略`,`对局`,`布局`,`谋划`,`算计`,`陷阱`,`反制`],a=t+`
`+n;return i.some(e=>a.includes(e))}var Ro=[`输出协议`,`界面适配`,`图鉴注册`,`导演合同参考手册`],zo=Object.keys(Mi),Bo=Object.keys(Ni),Vo={read_story:Ai,read_components:Fi,read_plot:Mi,read_world_logic:Ni};function Ho(e){return vt(e)?Vo:{read_components:{导演合同参考手册:Pi},read_world_logic:Un(e)}}function Uo(e){return Object.values(e.entries).filter(({kind:e})=>e===`宗门`||e===`地点`||e===`功法`).map(({kind:e,name:t,desc:n,aliases:r})=>{let i=n.replace(/\{([^{}|]+)\|[^{}]+\}/gu,`$1`).trim().match(/^[^\r\n。！？!?]+[。！？!?]?/u)?.[0]??``;return`【${e}】${t}${r?.length?`（别名：${r.join(`、`)}）`:``}：${i}`})}function Wo(e){let t=Object.values(e.entries).flatMap(({kind:e,name:t,aliases:n,core:r})=>{if(e!==`人物`||!r)return[];let i=[[`已知`,Ht(r.known)],[`隐藏`,Ht(r.hidden)]].filter(([,e])=>e.length).map(([e,t])=>`${e}：${t.map(([e,t])=>`${e}=${t}`).join(`；`)}`),a=[t,...n??[]].join(`／`);return i.length?[`${a}｜${i.join(`｜`)}`.replace(/\s*\r?\n\s*/gu,` `)]:[]});return t.length?`# 人物内核（仅供主持，写人物前先读。隐藏事实用来推演言行，主角发现后才公开）
`+t.join(`
`):``}var Go=new WeakMap;function Ko(e){let t=Go.get(e);if(t){let n=e.entries,r=Object.keys(n),i=r.length===t.fp.size;if(i)for(let e of r){let r=n[e],a=t.fp.get(e);if(!a||a[0]!==r||a[1]!==r.kind||a[2]!==r.desc||a[3]!==r.aliases||a[4]!==r.core||a[5]!==!!r.archived||a[6]!==r.grade||a[7]!==r.personId){i=!1;break}}if(i)return t}let n=new Map;for(let[t,r]of Object.entries(e.entries))n.set(t,[r,r.kind,r.desc,r.aliases,r.core,!!r.archived,r.grade,r.personId]);let r={fp:n,worldLines:Uo(e),characterCores:Wo(e)};return Go.set(e,r),r}function qo(e){return Ko(Y(e)).worldLines.slice()}function Jo(e){return Ko(Y(e)).characterCores}var Yo=e=>e.replace(/[.*+?^${}()|[\]\\]/gu,`\\$&`);function Xo(e){let t=[...N(e).sort((e,t)=>t.length-e.length).map(Yo),...vt(e.genre)?[String.raw`(?:[下中上]品)?\s*灵石`]:[]];if(!t.length)return;let n=String.raw`(?:\d+(?:\.\d+)?|[一二三四五六七八九十百千万两]+)\s*[块枚个张]?\s*(?:${t.join(`|`)})`;return new RegExp([String.raw`(?:付|花费|给|交给|交付|交纳)[^，。！？；,.!?;\n]*${n}`,String.raw`[花交]\s*${n}`,String.raw`${n}\s*(?:付|花费|花掉|给|交)`].join(`|`),`u`)}function Zo(e){let t=e.messages,n=t.at(-1),r=t.slice(0,-1).reverse().find(e=>e.turnKind!==`meta`);if(n?.role!==`user`||r?.role!==`assistant`||/^[ \t]*\[账\]/mu.test(r.content))return[];let i=n.content;try{let e=JSON.parse(i)?.玩家输入;i=typeof e==`string`?e:``}catch{}return Xo(e)?.test(i)?[`${i.replace(/\s*\r?\n\s*/gu,`｜`)}｜本轮正文未见相应 [账]，由主持决定改付、赊欠或取消`]:[]}var Qo={contractRecomputes:0,contractHits:0,worldRecomputes:0,worldHits:0,rulesRecomputes:0,rulesHits:0,stableJoinRecomputes:0,stableJoinHits:0,measureRecomputes:0,measureHits:0,damagedFallbacks:0};function $o(e){return e.length+`:`+Mo(e.slice(0,256)+`…`+e.slice(-256))}function es(e){return e.map($o).join(`|`)}var ts=new Map,ns=8;function rs(e,t,n,r,i,a,o,s){return[[e.options130,e.genre130,e.opening130,e.layers130,e.literaryCore,e.factAnchor,e.minimal,e.planLines,e.noTools,e.limitedTools,e.factCards,e.weakOutline,e.settlement===!0].map(e=>e?`1`:`0`).join(``),t?`full`:`tool`,n?`xx`:`gx`,r?`tx`:`nt`,i?`airp`:`na`,a?`strat`:`ns`,o,s.id,Mo(s.rules)].join(`|`)}function is(t,n,r,i,a,s,c,l){let u=Co(bo(n?e(r,t):pn(t,$t),i),a,s);return{contract:n?u:[u,!n&&c===`B`?`【工作流 B】只有「本地预取」实际覆盖当前待确认的事实时，才免重复核对；没有覆盖、命中含糊、资料截断或与卷宗冲突，先补查。普通推进无真实状态变化，不登记。`:`【工作流 A】正文前先核对事实，落笔前登记本轮已确定、有记录价值的事实。`].join(`

`),genreRules:zn(l.rules,t),contractFinal:pn(t,o),openingModule:Tn(t)}}function as(e){let t=rs(e.ablation,e.full,e.xianxia,e.txHit,e.airpHit,e.strategyHit,e.workflow,e.genre),n=ts.get(t);if(n){if($o(n.contract)===n.contractFp&&$o(n.genreRules)===n.genreRulesFp&&$o(n.contractFinal)===n.contractFinalFp&&$o(n.openingModule)===n.openingModuleFp)return Qo.contractHits++,{contract:n.contract,genreRules:n.genreRules,contractFinal:n.contractFinal,openingModule:n.openingModule};Qo.damagedFallbacks++,ts.delete(t)}let r=is(e.ablation,e.full,e.xianxia,e.txHit,e.airpHit,e.strategyHit,e.workflow,e.genre),i={key:t,contract:r.contract,contractFp:$o(r.contract),genreRules:r.genreRules,genreRulesFp:$o(r.genreRules),contractFinal:r.contractFinal,contractFinalFp:$o(r.contractFinal),openingModule:r.openingModule,openingModuleFp:$o(r.openingModule)};if(ts.size>=ns){let e=ts.keys().next().value;e!==void 0&&ts.delete(e)}return ts.set(t,i),Qo.contractRecomputes++,r}var os=new Map,ss=64;function cs(e,t){let n=e+`\0`+Mo(t),r=os.get(n);if(r)return Qo.measureHits++,r;let i=s(t);if(os.size>=ss){let e=os.keys().next().value;e!==void 0&&os.delete(e)}return os.set(n,i),Qo.measureRecomputes++,i}function ls(e){e.text&&Ao.has(e.name)&&(e.measured=cs(e.name,e.text))}var us=new WeakMap,ds=new Map,fs=64;function ps(e){let t=Ao.has(e.key),n=us.get(e.lines);if(n&&n.heading===e.heading)return t&&Qo.stableJoinHits++,n.text;let r=e.heading?e.heading+`
`+e.lines.join(`
`):e.lines.join(`
`);if(us.set(e.lines,{heading:e.heading,text:r}),t){let t=e.key+`\0`+Mo(r);if(ds.get(t)===r)Qo.stableJoinHits++;else{if(ds.size>=fs){let e=ds.keys().next().value;e!==void 0&&ds.delete(e)}ds.set(t,r),Qo.stableJoinRecomputes++}}return r}function ms(e,t){let n=[];for(let[t,r]of Object.entries(e)){if(!r||t===`contractFinal`)continue;let e={name:t,order:n.length,text:r};ls(e),n.push(e)}for(let e of t){if(!e.lines.length)continue;let t=ps(e),r={name:e.key,order:n.length,text:t};ls(r),n.push(r)}if(e.contractFinal){let t={name:`contractFinal`,order:n.length,text:e.contractFinal};ls(t),n.push(t)}return n}function hs(e,t,n){if(!e||e.size===0||!t||t.length===0)return``;let r=[`# 本圈工具调用（只列名与权限范围；想用哪个直接按名调，系统自动加载）`];for(let e of t)r.push(`${e.name}：${e.scope}`);if(n&&n.length>0){r.push(`技能（只列名与一句话描述；正文按需加载，不常驻）：`);for(let e of n)r.push(`${e.name}：${e.description}`);r.push(`想用哪个技能，用 read_skill 按名读正文，当轮有效。`)}return r.push(`想用哪个工具，直接按名调就行，系统收到就自动加载、当圈执行；tool_search 只是按描述找工具的办法，不用它也能调。`),r.join(`
`)}function gs(e,t,n,r,i,a,o,s,c,l,u=`off`,d=Nn,f,p,m,h){if(e.phase===`character`){let t=bi(e),n=hs(s,c,l);return n&&(t.toolGuide=n),{priorityCount:0,styleDebug:{sampleIds:[],chars:0},ablation:d,txSignalHit:!1,riskSignalHit:!1,airpSignalHit:!1,strategySignalHit:!1,required:t,tiers:[]}}let g=Oo({playerInput:f??r.split(`
`)[0]??``,contextText:[r,i].filter(Boolean).join(`
`),ledgerText:(e.ledger?.pending??[]).filter(e=>!e.closedBy).map(e=>`${e.reason} ${e.raw}`).join(`
`),itemNames:ko(e)}),_=Po(e,r,f??r.split(`
`)[0]??``),v=Io(e,f??``),y=Lo(e,f??r.split(`
`)[0]??``,r);if(It(d)){let t=i.split(`
`).filter(e=>e.trim()&&!e.trimStart().startsWith(`[`)).slice(-3),n=f??r.split(`
`)[0]??``;return{priorityCount:0,styleDebug:{sampleIds:[],chars:0},ablation:d,txSignalHit:g.hit,riskSignalHit:_,airpSignalHit:v,strategySignalHit:y,required:{contract:ja(e,t,n,d,g.hit?[`FChart`]:[])},tiers:[]}}let b=F(e.genre),x=vt(b.id),S=e.phase===`life`?ua(e,t):void 0,C=S?.chronicle??e.chronicle,ee=qe(e,r),te=b.openings.find(t=>t.name===e.openingDraws?.at(-1)),w=ut(e.genre),T=_s(e),E={phase:e.phase,lifeRounds:T,hasHooks:!!C?.悬钩册?.trim(),focusText:r,outlineText:C?.适配表??``},re=!t&&x&&d.layers130?ha(E):{lines:[],reserveTail:0,reserveExtra:0,tailRecount:()=>[]},ie=e.phase===`life`?io(E.outlineText+`
`+E.focusText,u):{lines:[],sampleIds:[],chars:0,reserveTail:0,reserveExtra:0,tailRecount:()=>[]},ae=!t&&d.layers130?`# 按需资料目录（精简索引；细读哪章就调对应读工具，一次一章）
`+da(x).join(`
`):``,oe=ta(e).split(`

`).filter(Boolean),ce=oe.find(e=>e.startsWith(`【账实核对】`)),D=ce?.split(`
`).slice(1).sort((e,t)=>{let n=e=>Number(r.includes(e.slice(2).split(`（`)[0]));return n(t)-n(e)})??[],k=oe.filter(e=>e!==ce&&e.startsWith(`【`)).map(e=>e.split(`
`)),A=k.reduce((e,t)=>e+Math.max(0,t.length-3),0),de=Object.entries(C??{}).sort(([e],[t])=>{let n=[`勘误`,`悬钩册`,`人物志`,`物权账`,`生计账`,`功法账`,`世界账`],r=e=>n.includes(e)?n.indexOf(e):n.length;return r(e)-r(t)}),fe=de.flatMap(([e,t])=>Es(t).map(t=>({name:e,line:t}))),pe=!t&&n===`B`,me=Re(e,r).map(t=>{let n=ue(e.ledger?.entries??[],t,Ye(e));return`${t}：余额 ${n.balance??`未知`}；未清欠账 ${n.exact?n.debt:`待核对`}`+(n.cash<0&&n.balance!==void 0?`；旧账现金为负，不能支付`:``)}),he=(e.ledger?.pending??[]).filter(e=>!e.closedBy).reverse().map(e=>`${e.id}｜待核对：${e.reason}｜[账] ${U(e.raw,400)}${e.raw.length>400?`（原文已留档）`:``}`),ge=ws(e,new Set(ee.ids)),{worldParts:_e,worldNote:ve,rulesLines:ye,rulesNote:be}=Is(e,t?[]:a,x&&!t),xe=t?fe.filter(({name:e,line:t})=>e===`勘误`||e===`悬钩册`||t.length>=2&&t.slice(0,30).split(/[：:、（\s]/).some(e=>e.length>=2&&r.includes(e))):[],Se=({name:e,line:t})=>`【${e}】${t}`,j=t?qe(e,r,e=>He(e,120)+`｜`+e.id):void 0,Ce=t?i.split(`
`).filter(se):[],Te=j?.related[0]??j?.recent[0]??j?.archive[0],Ee=t?[...Ce.slice(-2).map(e=>`上轮正文：`+U(e,700)),...Ce.length>2?[M(Ce.length-2)]:[],...[Te].filter(Boolean).map(e=>`事件证据：`+e),...Te&&(j?.qualified??0)>1?[M((j?.qualified??1)-1)]:[],...de.slice(0,6).map(([e,t])=>`【${e}节选】${U(t,240)}`),...de.length>6?[M(de.length-6)]:[]].join(`
`):``,Oe=as({ablation:d,full:t,xianxia:x,txHit:g.hit,airpHit:v,strategyHit:y,workflow:n,genre:b}),ke=e.phase===`life`?Wa(e,{turn:T+1,capabilityProfile:p?.capabilityProfile,knownKinds:p?.knownKinds,deadAgents:p?.deadAgents,worldClock:p?.worldClock,ticksPerMindTick:p?.ticksPerMindTick,knownAgentsOmitted:p?.knownAgentsOmitted,deadAgentsOmitted:p?.deadAgentsOmitted,knownKindsOmitted:p?.knownKindsOmitted},{enabled:p?.enabled}).blocks:[],Ae=ke.find(e=>e.key===`mindPromises`),je=!!Ae&&Ae.lines.length>0&&!Ae.lines.some(O)&&Ae.lines.reduce((e,t)=>e+JSON.stringify(t+`
`).length-2,0)+(Ae.heading?JSON.stringify(Ae.heading+`

`).length-2:2)<=(Ae.max??600),N=De(e,p?.enabled===!0,je),P=[ke.find(e=>e.key===`mindSettlementOverflow`),ke.find(e=>e.key===`mindSupplyOmitted`)].filter(e=>!!e),Me=P.length?ke.filter(e=>!P.includes(e)):ke,Ne=[f??``,r,i].filter(Boolean).join(`
`),Pe=g.hit?[`FChart`]:[],Fe=e.phase===`life`?_i(e.phase,Ne,Pe):``,Ie=e.phase===`life`&&m?.enabled!==!0&&we(h)&&h!==`off`?{mode:h,text:$i(e.phase,Ne,Pe,h)+le()}:void 0;return{...Ie?{egiCandidate:Ie}:{},priorityCount:11+P.length,styleDebug:{sampleIds:ie.sampleIds,chars:ie.chars},ablation:d,txSignalHit:g.hit,riskSignalHit:_,airpSignalHit:v,strategySignalHit:y,required:Qa({contract:p?.enabled===!0?Oe.contract+`

`+Qt:Oe.contract,genreRules:Oe.genreRules,genui:Fe,hostDataShape:e.phase===`life`?dr(e):``,factAnchor:d.factAnchor&&e.phase===`life`?_a(e):``,authGuard:d.factAnchor&&wa(f??r.split(`
`)[0]??``)?Ca:``,toolGuide:hs(s,c,l),bookIndex:ae,adaptation:C?.适配表?`# 第一部分：题材适配表（开局已填，本局规则，照表走）
`+C.适配表:``,creation:``,consequences:e.phase===`life`&&_?Gi:``,timeline:e.phase===`life`?[Vi(e.mechanism),Hi(e)].filter(Boolean).join(`
`):``,caseFacts:e.genre===`locked-mystery`&&C?.案底?`# 固定案底（不可改写，仅供主持）
`+C.案底.slice(0,1400)+(Math.max(0,C.案底.length-1400)+(Number.isSafeInteger(e.caseFactsOmittedChars)&&(e.caseFactsOmittedChars??0)>0?e.caseFactsOmittedChars:0)>0?or(Math.max(0,C.案底.length-1400)+(Number.isSafeInteger(e.caseFactsOmittedChars)&&(e.caseFactsOmittedChars??0)>0?e.caseFactsOmittedChars:0)):``):``,chapter:yt(e),characterCores:Jo(e),handoff:S?la+`
`+S.context:``,hooks:R(e,r),opening:T<6&&te?`# 当前开局底牌（仅供主持）
【`+te.name+`】
`+te.text+(x?vs(e,te.name):``):``,identity:T<6&&w&&e.identityDraw?`# 本局抽定身份（程序已抽好，仅供主持）
`+w.field+`：`+e.identityDraw+`
身份是随机抽的，不是玩家选的；创角表单里只展示、不做单选、不让玩家挑、不现编新身份；按抽到的身份写第一章。`:``,openingModule:x&&e.phase===`life`&&T<6?Oe.openingModule:``,pendingConflicts:ge.conflicts,fallbackEvidence:Ee?`# 无工具保底证据（节选，不将缺项视为不存在）
`+Ee:``,contractFinal:Oe.contractFinal},`life`,{enabled:m?.enabled===!0,singleCopyFinal:!0,gateBySignal:!0,compressRedundancy:!0,transferProgrammable:!0,shrinkToolGuide:!0,shrinkGenui:!0},{adaptationMissing:!C?.适配表,riskSignal:_,publicAction:/公开|发布|张贴|转发|邀请|招募|广播|公告|通知所有/.test([f??``,r].join(`
`)),newMajorCharacter:T<6,endingPhase:/结束|终局/.test(f??``),fullRevisionRequested:/修订|审读|盲审|检查全文/.test(f??``),chartRequested:g.hit,transactionSignal:g.hit}),tiers:$a([{key:`style`,heading:`# 动态文风范例（独立创作参考，不属于本局世界、人物或剧情）`,lines:ie.lines,max:4e3,reserveTail:ie.reserveTail,reserveExtra:ie.reserveExtra,tailRecount:ie.tailRecount},{key:`scenario`,heading:`# 本轮情境资料（程序按情境注入的相关章节，只读）`,max:3e3,...re},{key:`proseReminder`,heading:``,lines:[`大胆写，写具体。`]},...P,{key:`modelPlan`,heading:`# 上一轮的打算（模型自己列的备忘，照着推进）`,...B((e.modelPlan??[]).map(e=>e.status+`：`+e.content),1/0)},{key:`pendingLedger`,heading:x?`# 灵石待核对（不计入确认余额，由主持决定改付、赊欠或取消）`:`# 钱款待核对`,...B(he,1/0)},{key:`unsettledCost`,heading:x?`# 灵石待核对（花费未见账目）`:`# 钱款待核对（花费未见账目）`,...B(Zo(e),1/0)},{key:`ledger`,heading:x?`# 本轮相关灵石（仅据结构账；未知不作零）`:`# 本轮相关钱款（仅据结构账；未知不作零）`,...B(me,4)},{key:pe?`prefetch`:`sceneEvidence`,heading:pe?`# 本地预取（事件卡片，细节按 event_id 查；未命中不等于不存在）`:`# 当场相关事件（不代替查证）`,...B(ee.related,1/0,ee.omitted.related)},{key:`workingBooks`,heading:`# 与本轮有关的卷宗与勘误（资料节选）`,...B(xe.map(Se),1/0)},{key:`discrepancies`,heading:`# 清账日：优先核对影响本轮选择的账实差异，不把待核查当结论`,...B(D,8)},{key:`recentEvents`,heading:`# 近期事件（核对已保存正文）`,...B(ee.recent,1/0,ee.omitted.recent)},{key:`memoryEvents`,heading:``,max:Z.event,...B(ge.events.split(`
`).filter(Boolean),1/0,0,1)},{key:`memoryFacts`,heading:``,max:1/0,...B(ge.facts.split(`
`).filter(Boolean),1/0,0,1)},{key:`memoryDigest`,heading:``,...B(ge.digest.split(`
`).filter(Boolean),1/0,0,1)},{key:`anchor`,heading:`# 当前状态锚点`,...B([lo(e,S?.confirmedGoals)].filter(Boolean),1/0)},{key:`power`,heading:`# 本轮境界战力（仅供参考，不作结算）`,max:240,...B(x?nt(e,o??{player:``,selectedTitles:[],previousAssistant:i}).filter(Boolean):[],1/0)},{key:`registeredWorld`,heading:`# 本局图鉴（沿用登记正名；别名指同一条目，不另起名、不另开卡；节选缺项不等于未登记）`,...B(qo(e),1/0)},{key:`inspirations`,heading:`# 灵感库（未用的在前；有合用的就用，用完标已用）`,...B(_o(e),1/0)},{key:`lore`,heading:`# 内置设定参考（非本局事实，以勘误及已确认事实为准）`,max:320,...B(x?oo(e,o):[],1/0)},{key:`chronicle`,max:Z.chronicle,heading:t?`# 剧情卷宗（按预算节选，缺失不代表不存在）`:s===void 0||s.has(`read_chronicle`)?`# 剧情卷宗索引（相关细节用 read_chronicle 按需核对）`:`# 剧情卷宗索引`,...B(t?fe.map(Se):Ds(C??{}).split(`
`).filter(Boolean),1/0)},{key:`historySummary`,max:ne,heading:Xe,...B(Rn(e),1/0)},...Me,{key:`openItems`,max:bn,heading:Ln,...jn(e,{promisesRetired:N}),...N?{fallback:{ifKeyNotInjected:`mindPromises`,...jn(e)}}:{}},{key:`pulse`,heading:``,...B(x&&ra(e)?ra(e).split(`
`):[],1/0)},{key:`archive`,heading:`# 远期事件及已结档案`,...B(ee.archive,1/0,ee.omitted.archive)},{key:`world`,heading:`# 世界设定（玩家启用）`,max:1/0,...B([..._e.flatMap(e=>e.split(`
`)),...ve?[ve]:[]],1/0)},{key:`mechanism`,heading:`# 本局玩法（世界之外，故事按什么结构走；没选玩法就没有这一节）`,...B(Qn(e.mechanism)?Qn(e.mechanism).split(`
`):[],1/0)},{key:`rules`,heading:`# 已载入规则（旧菜单和调度条款以导演合同为准）`,max:1/0,...B([...ye.flatMap(e=>e.split(`
`)),...be?[be]:[]],1/0)},{key:`cleanup`,heading:t?`# 待清账资料（仅供核对，不声称已调用工具处理）`:s===void 0||s.has(`read_cleanup`)?`# 待清账预览（非紧急事项用 read_cleanup 分页核对）`:`# 待清账预览`,...oe.length?B([...t?[`账实差异优先；其余仅在相关时处理。`]:s===void 0||s.has(`read_cleanup`)?[`清账清单可用 read_cleanup 分页查阅，不必为整批清账阻塞本轮。`]:[],...k.flatMap(e=>e.slice(0,3))],1/0,A,1):{lines:[]}}],m?.enabled===!0)}}function _s(e){return Sn(e)}function vs(e,t){if(e.phase!==`life`)return``;let n=_s(e);if(n>=6)return``;let r=Ki[t];return r?`

# 本轮开局开法（只说要做到什么，场景现编）
`+(n===0?`按开法现编一个开场，场景、地点、人物、道具每局都不一样；只借开法的结构，不借任何现成的情节。`:`从上一轮实际发生的局面接续，不重演起手，不把其他分支记成事实。`)+`
`+r:``}var Z={coreContractWarn:3e3,worldTotal:5e3,worldItem:4e3,rules:1e4,chronicle:4e3,event:4e3,fact:3e3},ys=35e3;function bs(e){return e.length}var xs=[`主持总则`,`行动选择`,`总责`,`卷宗心法`,`叙事调度`,`输出协议`];function Ss(e,t){if(bs(e)<=t)return{text:e,clipped:!1};let n=e=>`
…（超出单份预算，已按段落截断；另有`+e+`字未列，勿当不存在）`,r=Math.max(0,t-bs(n(e.length))),i=e.split(`
`),a=``;for(let e of i){if(bs(a)+Number(!!a)+bs(e)>r)break;a=a?a+`
`+e:e}return a||=i[0].slice(0,r),{text:a+n(e.length-a.length),clipped:!0}}var Cs=null;function ws(e,t){let n=We(e).pending;return{events:st(e,L,t),facts:_e(e),digest:qn(e),conflicts:n.length?`# 待确认冲突（勿当作事实）
`+n.map(ze).join(`
`):``}}function Ts(e,t,n,r){if(!Cs)return null;let i=Cs,a=[{name:`CORE_CONTRACT`,keys:[`contract`,`genreRules`,`toolGuide`,`contractFinal`],budget:null},{name:`世界设定`,keys:[`world`],budget:Z.worldTotal},{name:`已载入规则`,keys:[`rules`],budget:Z.rules},{name:`剧情卷宗`,keys:[`chronicle`],budget:Z.chronicle},{name:`剧情事件`,keys:[`memoryEvents`],budget:Z.event},{name:`事实投影`,keys:[`memoryFacts`],budget:Z.fact},{name:`人物记忆`,keys:[`memoryDigest`],budget:null},{name:`状态锚点`,keys:[`anchor`],budget:null},{name:`内置设定卡`,keys:[`lore`],budget:320},...`mindBeliefs`in t||`mindBeliefs`in n?[{name:`人物认知投影`,keys:[`mindBeliefs`],budget:Cr}]:[],...`mindPromises`in t||`mindPromises`in n?[{name:`人物承诺投影`,keys:[`mindPromises`],budget:600}]:[],...`mindDesires`in t||`mindDesires`in n?[{name:`人物欲望投影`,keys:[`mindDesires`],budget:400}]:[],...`mindWorldTime`in t||`mindWorldTime`in n?[{name:`世界时间投影`,keys:[`mindWorldTime`],budget:400}]:[],...`mindAssets`in t||`mindAssets`in n?[{name:`实物资产投影`,keys:[`mindAssets`],budget:400}]:[],...`mindSettlementOverflow`in t||`mindSettlementOverflow`in n?[{name:`未结算回响`,keys:[`mindSettlementOverflow`],budget:200}]:[],...`mindSupplyOmitted`in t||`mindSupplyOmitted`in n?[{name:`供给未列回响`,keys:[`mindSupplyOmitted`],budget:200}]:[]],o=e=>(n[e]??[]).map(t=>({name:/^【([^】]+)】/.exec(t)?.[1]??e,reason:`请求总预算不足，未注入`})),s=e=>e.flatMap(e=>/^【([a-z0-9-]+)】/.exec(e)?.[1]??[]),c=s(n.lore??[]);return Cs={...i,totalChars:bs(e),style:r,lore:{matchedIds:[...s((t.lore??``).split(`
`)),...c],budgetDroppedIds:c},sections:a.map(({name:e,keys:n,budget:r})=>{let i=n.reduce((e,n)=>e+bs(t[n]??``),0);return{name:e,chars:i,budget:r,over:r!==null&&i>r}}),excludedRules:[...i.excludedRules,...o(`rules`)],excludedWorlds:[...i.excludedWorlds,...o(`world`)],excludedChronicle:[...i.excludedChronicle,...o(`chronicle`)]}}function Es(e){return e.split(/\n|｜/u).map(e=>e.trim()).filter(Boolean)}function Ds(e){return Object.entries(e).flatMap(([e,t])=>{let n=Es(t);if(!n.length)return[];let r=n.slice(0,30).map((t,n)=>{let r=U(t,40);return`· 【${e}】第 ${n+1} 行｜${r}`}),i=n.length>30?[`· 【${e}】另有 ${n.length-30} 条（第 31–${n.length} 行）`]:[];return[`【${e}】${n.length} 条`,...r,...i]}).join(`
`)}var Os=`# 已载入规则（read_rule 结果；自由修仙的旧菜单和调度条款以导演合同为准）`,ks=null;function As(e,t){let n=e.slice(0,8).map(e=>U(e.replace(/\s+/g,` `),40)),r=e.length-n.length;return n.join(`、`)+(r>0?`、等${r}${t}名称未列`:``)}function js(e){let t=e.filter(e=>e.enabled&&e.content.trim()),n=[],r=[],i=[],a=0;for(let e of t){let t=e.content.trim();if(bs(t)>Z.worldItem){let n=Ss(t,Z.worldItem);t=n.text,n.clipped&&r.push(e.name)}let o=Number.isSafeInteger(e.contentOmittedChars)&&e.contentOmittedChars>0?e.contentOmittedChars:0,s=`【`+e.name+`】
`+t+(o?`
（本设定另有`+o+`字未保存，勿当不存在）`:``),c=bs(s)+2;a+c>Z.worldTotal?n.push({name:e.name,reason:`世界设定总预算（`+Z.worldTotal+` 字符）装不下：本设定需 `+c+` 字符，已装 `+a+` 字符（未截断，整份未注入）`}):(i.push(s),a+=c)}let o=n.length?`（另有`+n.length+`份世界设定未注入：`+As(n.map(e=>e.name),`份`)+`，勿当不存在）`:``;return{parts:i,clipped:r,excluded:n,chars:a,note:o}}function Ms(e){let t=e.map(e=>[e.name,e.content,e.enabled,e.contentOmittedChars??0]),n=ks;if(n&&n.fields.length===t.length&&n.fields.every((e,n)=>e[0]===t[n][0]&&e[1]===t[n][1]&&e[2]===t[n][2]&&e[3]===t[n][3])){if(es(n.parts)===n.fp)return Qo.worldHits++,n;Qo.damagedFallbacks++}let r=js(e);return ks={fields:t,...r,fp:es(r.parts)},Qo.worldRecomputes++,ks}var Ns=null;function Ps(e){let t=new Set,n=[];for(let r of e)r&&typeof r.section==`string`&&r.section.trim()&&typeof r.content==`string`&&r.content.trim()&&(t.has(r.section)||(t.add(r.section),n.push(r)));let r=e=>xs.indexOf(e.section)>=0,i=[...n.filter(r),...n.filter(e=>!r(e))],a=bs(Os),o=[],s=[];for(let e of i){let t=`【`+e.section+`】
`+e.content,n=bs(t)+2;if(r(e))s.push(t),a+=n;else if(a+n>Z.rules){let t=Ro.indexOf(e.section)>=0?`read_components`:zo.indexOf(e.section)>=0?`read_plot`:Bo.indexOf(e.section)>=0?`read_world_logic`:`read_story`;o.push({name:e.section,reason:`规则预算（`+Z.rules+` 字符）超限：本章需 `+n+` 字符，已装 `+a+` 字符（整章未注入，不截断；需要时可用 `+t+` 按需重读）`})}else s.push(t),a+=n}let c=o.length?`（另有`+o.length+`章已载入规则未注入：`+As(o.map(e=>e.name),`章`)+`，勿当不存在；需要时可用 read_story/read_components/read_plot/read_world_logic 按需重读）`:``;return{kept:s,excluded:o,chars:a,note:c,lines:s.flatMap(e=>e.split(`
`).filter(e=>e.trim()!==``))}}function Fs(e,t){let n=t&&e.loadedRules||[],r=n.map(e=>[e?.section??``,e?.content??``]),i=Ns;if(i&&i.fields.length===r.length&&i.fields.every((e,t)=>e[0]===r[t][0]&&e[1]===r[t][1])){if(es(i.kept)===i.fp)return Qo.rulesHits++,i;Qo.damagedFallbacks++}let a=Ps(n);return Ns={fields:r,...a,fp:es(a.kept)},Qo.rulesRecomputes++,Ns}function Is(e,t,n=!0){let r=bs($t),i=Ms(t),a=Fs(e,n);return Cs={sections:[{name:`CORE_CONTRACT`,chars:r,budget:null,...r>Z.coreContractWarn?{over:!0}:{}},{name:`世界设定`,chars:i.chars,budget:Z.worldTotal},{name:`已载入规则`,chars:a.kept.length?a.chars:0,budget:Z.rules}],excludedRules:a.excluded.slice(),excludedWorlds:i.excluded.slice(),excludedChronicle:[],clippedWorlds:i.clipped.slice(),totalChars:0,totalBudget:ys},{worldParts:i.parts,worldNote:i.note,rulesHeader:Os,keptRules:a.kept,rulesLines:a.lines,rulesNote:a.note,report:Cs}}function Ls(e,t){return JSON.stringify({...JSON.parse(e),本轮已确认选择:t.selected.map(({title:e,detail:t},n)=>({勾选顺序:n+1,方向:e,已展示的条件:t})),玩家补充:t.freeText,本轮授权边界:t.advanceOnly?`空推进：只沿既有授权和世界因果推进，不授权主角采取新的重大行动。`:`仅执行确认方向和玩家补充所明确授权的行动，补充限制优先；预计耗时、收益和风险不是既成事实，勾选顺序不裁决实质冲突。`})}var Rs=`settlement-plan-v1`,zs=`host`,Bs=e=>/^[1-9]\d*$/.test(e)&&Number.isSafeInteger(Number(e)),Q=e=>e.normalize(`NFKC`).replace(/\s+/gu,` `).trim(),Vs=e=>e.kind===`交易`?[e.kind,e.action,e.party,e.item,String(e.quantity),e.amountUnknown?`未知`:String(e.amount),e.currency].map(Q).join(`|`):e.kind===`登场`?[e.kind,e.name,e.identity].map(Q).join(`|`):[e.kind,e.text].map(Q).join(`|`),Hs=e=>{let t=5381;for(let n=0;n<e.length;n++)t=(t<<5)+t+e.charCodeAt(n)|0;return(t>>>0).toString(36)},Us=(e,t)=>`L2:${t}:${Hs(Vs(e))}`,Ws=e=>[e.action,e.party,e.item,String(e.quantity),e.currency].map(Q).join(`|`),Gs={income:`卖`,expense:`买`,debt:`借`,repay:`还`};function Ks(e){let t=Gs[e.kind];if(!t)return null;let n=/^向(.+?)(买|卖|借|还)(.+?)x(\d+)$/.exec(e.desc??``);return!n||n[2]!==t?null:[t,n[1],n[3],n[4],e.currency].map(Q).join(`|`)}var $=(e,t)=>({line:e.line,raw:e.raw,reason:t});function qs(e){let t=[],n=[],r=!1,i=!1;for(let[a,o]of e.split(/\r?\n/).entries()){let e=o.trim();if(/^\[报\]/.test(e)){if(r=!0,i=!0,e=e.slice(3).trim(),!e)continue}else if(/^\[[^\]]+\]/.test(e)){r=!1;continue}if(!r||!e)continue;let s=e.split(`|`).map(e=>e.trim()),c={line:a+1,raw:e};s.length===2&&/^(决定|承诺|钩子)$/.test(s[0])&&/^[\p{L}][^\d|]{0,19}$/u.test(s[1])?t.push({...c,kind:s[0],text:s[1]}):s.length===7&&s[0]===`交易`&&/^(买|卖|借|还|押|赎)$/.test(s[1])&&s[2]&&s[3]&&Bs(s[4])&&(Bs(s[5])||s[5]===`未知`)&&s[6]?t.push({...c,kind:`交易`,action:s[1],party:s[2],item:s[3],quantity:Number(s[4]),amount:s[5]===`未知`?0:Number(s[5]),...s[5]===`未知`?{amountUnknown:!0}:{},currency:s[6]}):s.length===3&&s[0]===`登场`&&s[1]&&s[2]&&!/\d/u.test(s[2])&&[...s[2]].length<=40?t.push({...c,kind:`登场`,name:s[1],identity:s[2]}):n.push({line:a+1,raw:e,reason:`格式错误或事实含糊，作废并标记未知`})}return i||n.push({raw:``,reason:`缺少[报]，本轮事实未知`}),{lines:t,pending:n,found:i}}function Js(e,t,n,r){let i={买:`支`,卖:`收`,借:`借`,还:`还`}[e.action],a=ft(`${i} ${e.amount} ${e.currency} :: 向${e.party}${e.action}${e.item}x${e.quantity}`,n,r,Ye(t));return a&&(a.currency=lr(t,a.currency),{...a,id:Us(e,n)})}var Ys=e=>Object.values(Y(e).entries).filter(e=>!e.archived),Xs=(e,t)=>Ys(e).some(e=>Q(e.name)===Q(t));function Zs(e,t){return(e.dash?.items??[]).reduce((e,n)=>e+(Q(n.name)===Q(t)?n.qty??0:0),0)}function Qs(e,t){return(e.pledges??[]).reduce((e,n)=>e+(Q(n.item)===Q(t)?Math.max(0,n.qty-(n.releasedQty??0)):0),0)}function $s(e,t){return Math.max(0,Zs(e,t)-Qs(e,t))}var ec=(e,t,n)=>{let r=$s(t,e.item);return r>0||Xs(t,e.item)||n?.has(Q(e.item))?$(e,`卖出的物品不足：行囊只有 ${r} 件（已抵押 ${Qs(t,e.item)} 件），要卖 ${e.quantity} 件`):$(e,`卖出的物品不在册（行囊/图鉴/同报登场均无此物）`)};function tc(e,t,n){return n?.has(Q(e))||(t.dash?.people??[]).some(t=>Q(t.name)===Q(e))?!0:Ys(t).some(t=>Q(t.name)===Q(e))}function nc(e,t){let n=qt(e.tujian);if(!n)return{status:`unknown`};let r=Tt(n,(t??``).trim());return r.status===`resolved`?{status:`resolved`,personId:r.id}:r.status===`archived`&&r.candidateIds?.length===1?{status:`archived`,personId:r.candidateIds[0]}:r.status===`ambiguous`?{status:`ambiguous`}:{status:`unknown`}}function rc(e,t){return nc(e,t).status===`ambiguous`}async function ic(e,t){let n;try{n=await P(e.slotId)}catch{return{status:`unreadable`}}if(!n)return{status:`unknown`};let r=Tt(n,(t??``).trim());if(r.status===`resolved`){let e=n.people[r.id];return e?{status:`resolved`,personId:r.id,registry:n,person:e}:{status:`unknown`}}return r.status===`archived`&&r.candidateIds?.length===1?{status:`archived`}:r.status===`ambiguous`?{status:`ambiguous`}:{status:`unknown`}}function ac(e,t,n){if(N(t).includes(e.item))return $(e,`货币不能作抵押物`);if(rc(t,e.party))return $(e,`抵押方身份歧义：${e.party}在册有多人，不默认覆盖任一人物`);if(!tc(e.party,t,n))return $(e,`抵押方不在册（图鉴/行囊/同报登场均无此方）`);if((t.pledges??[]).some(t=>Q(t.item)===Q(e.item)&&Q(t.party)===Q(e.party)&&t.qty-(t.releasedQty??0)>0))return $(e,`已抵押，不可重复抵押：${e.item}已押给${e.party}`);let r=$s(t,e.item);if(r<e.quantity)return Zs(t,e.item)>0||Xs(t,e.item)?$(e,`抵押的物品不足：行囊只有 ${r} 件能动（已抵押 ${Qs(t,e.item)} 件），要押 ${e.quantity} 件`):$(e,`抵押的物品不在册（行囊/图鉴/同报登场均无此物）`)}function oc(e,t){let n=(t.pledges??[]).filter(t=>Q(t.item)===Q(e.item)&&Q(t.party)===Q(e.party)).reduce((e,t)=>e+Math.max(0,t.qty-(t.releasedQty??0)),0);if(n<=0)return $(e,`无此抵押可赎回：${e.item}未押给${e.party}`);if(n<e.quantity)return $(e,`赎回数量超过已抵押数量：已押 ${n} 件，要赎 ${e.quantity} 件`)}function sc(e,t,n){if(e.kind===`交易`){if(!N(t).includes(e.currency))return $(e,`币种不在白名单`);if(e.action===`押`)return ac(e,t,n);if(e.action===`赎`)return oc(e,t);if(e.action===`卖`){let r=$s(t,e.item);if(!(r>=e.quantity)&&!n?.has(Q(e.item))&&!(e.amountUnknown&&(r>0||Xs(t,e.item))))return ec(e,t,n)}if(e.action===`借`&&rc(t,e.party))return $(e,`借贷方身份歧义：${e.party}在册有多人，不默认覆盖任一人物`);if(e.action===`借`&&!tc(e.party,t,n))return $(e,`借贷方不在册（图鉴/行囊/同报登场均无此方）`);if(e.amountUnknown)return;let r=Js(e,t,0,1);if(!r)return $(e,`账目格式无法解析`);let i=tt(t,r);if(i)return $(e,i)}else if(e.kind===`登场`&&!Object.hasOwn(Y(t).entries,e.name)&&!W(e.name))return $(e,`人物名字不符合登记规则`)}async function cc(e,t,n,r=n,i={}){let a=ot(e),o=[],s=new Set;for(let e of t)e.kind===`登场`?s.add(Q(e.name)):e.kind===`交易`&&e.action===`买`&&s.add(Q(e.item));let c=new Set,l=t.filter(e=>{if(e.kind!==`交易`)return!0;let t=Vs(e);return!c.has(t)&&(c.add(t),!0)}),u=0,d=new Map,f=new Map,p=new Set,m=new Map;for(let e of l)e.kind===`交易`&&e.action===`买`&&!e.amountUnknown&&m.set(Q(e.item),(m.get(Q(e.item))??0)+e.quantity);let h=new Map,g=new Map,_=new Map,v=e=>(m.get(Q(e))??0)-(h.get(Q(e))??0)-(g.get(Q(e))??0),y=[],b=(e,t,n)=>{if(!(t===void 0||!Number.isFinite(t)||t<0))for(let r of a.dash.items)Q(r.name)===Q(e)&&(r.price=t,n?r.priceCurrency=n:delete r.priceCurrency)},x=(e,t,n,r,i)=>{let o=a.dash.items,s=o.find(t=>Q(t.name)===Q(e));s?s.qty=(s.qty??0)+t:o.push({name:e,qty:t,desc:`向${n}买入`}),b(e,r,i)},S=(e,t,n,r)=>{b(e,n,r);let i=t;for(let t of a.dash.items){if(i<=0)break;if(Q(t.name)!==Q(e))continue;let n=Math.min(t.qty??0,i);t.qty=(t.qty??0)-n,i-=n}return a.dash.items=a.dash.items.filter(e=>(e.qty??0)>0),i},C=(e,t,i)=>{let o={id:t.id,kind:t.kind,amount:t.amount,currency:t.currency,desc:t.desc,turn:n,at:r,raw:e.raw},s=(a.ledger??={entries:[]}).entries;if(i===void 0)s.push(o);else{let e=w.get(i)??i,n=e===null?0:(()=>{let t=s.findIndex(t=>t.id===e);return t>=0?t+1:s.length})();s.splice(n,0,o),w.set(i,t.id)}let c=(t.kind===`expense`||t.kind===`repay`?-1:1)*t.amount;d.set(t.currency,(d.get(t.currency)??0)+c),f.set(Ws(e),{line:e,entryId:t.id,currency:t.currency,delta:c}),y.push({line:e,entryId:t.id,currency:t.currency,delta:c});let l=e.quantity>0?e.amount/e.quantity:void 0;e.action===`买`?x(e.item,e.quantity,e.party,l,e.currency):e.action===`卖`&&S(e.item,e.quantity,l,e.currency)},ee=(e,t)=>{let n=a.ledger?.entries??[],r=n.findIndex(t=>t.id===e.entryId);r>=0&&n.splice(r,1),d.set(e.currency,(d.get(e.currency)??0)-e.delta),f.delete(Ws(e.line));let i=y.findIndex(t=>t.entryId===e.entryId);i>=0&&y.splice(i,1),o.push($(e.line,t))},te=(e,t)=>{for(let n=y.length-1;n>=0&&t>0;n--){let r=y[n];r.line.action===`卖`&&Q(r.line.item)===Q(e)&&(ee(r,`同一交易货物不足：买入行被金额冲突回滚，卖出行随之回滚`),t-=r.line.quantity)}},w=new Map,T=e=>{let t=Us(e,n);if(e.action===`押`){let r=a.pledges??=[];if(r.some(e=>e.id===t))return;let i=ac(e,a,s);if(i){o.push(i);return}r.push({id:t,item:e.item,qty:e.quantity,party:e.party,amount:e.amountUnknown?0:e.amount,currency:e.currency,turn:n,releasedQty:0,redeemIds:[]})}else{let n=a.pledges??[];if(n.some(n=>Q(n.item)===Q(e.item)&&Q(n.party)===Q(e.party)&&(n.redeemIds??[]).includes(t)))return;let r=oc(e,a);if(r){o.push(r);return}let i=e.quantity;for(let r of n){if(i<=0)break;if(Q(r.item)!==Q(e.item)||Q(r.party)!==Q(e.party))continue;let n=r.qty-(r.releasedQty??0);if(n<=0)continue;let a=Math.min(n,i);r.releasedQty=(r.releasedQty??0)+a,r.redeemIds=[...r.redeemIds??[],t],i-=a}}},E=(e,t,r)=>{let i=a.ledger?.entries.find(e=>e.id===t.id);if(i)return H(i,t)&&i.desc===t.desc||o.push($(e,`同一操作号内容冲突`)),`skipped`;let c=Ws(e);if(p.has(c))return o.push($(e,`同一交易金额冲突`)),`pending`;if(!N(a).includes(e.currency))return o.push($(e,`币种不在白名单`)),`pending`;if(e.action===`卖`){let t=$s(a,e.item);if(t<e.quantity)return t+(v(e.item)-(_.get(Q(e.item))??0))<e.quantity?(o.push(ec(e,a,s)),`pending`):`deferred`}let l=sc(e,a,s);if(l)return o.push(l),`pending`;let u=f.get(c);if(u){if(u.line.action===`买`&&(h.set(Q(u.line.item),(h.get(Q(u.line.item))??0)-u.line.quantity),g.set(Q(u.line.item),(g.get(Q(u.line.item))??0)+u.line.quantity)),ee(u,`同一交易金额冲突`),u.line.action===`买`){let e=S(u.line.item,u.line.quantity);e>0&&te(u.line.item,e)}else u.line.action===`卖`&&x(u.line.item,u.line.quantity,u.line.party,u.line.quantity>0?u.line.amount/u.line.quantity:void 0,u.line.currency);return p.add(c),o.push($(e,`同一交易金额冲突`)),`pending`}return(a.ledger?.entries??[]).some(e=>e.turn===n&&e.id!==t.id&&Ks(e)===c)?(o.push($(e,`同一交易金额冲突`)),p.add(c),`pending`):(C(e,t,r),`booked`)},ne=[];for(let e of l)if(e.kind===`交易`){if(e.action===`押`||e.action===`赎`){T(e);continue}if(e.amountUnknown){let t=sc(e,a,s);if(t){o.push(t);continue}o.push($(e,`${lc}：交易行已报但金额未写明，未入账，待核对`));continue}let t=e,r=Js(t,a,n,++u);if(!r){o.push($(e,`账目格式无法解析`));continue}let i=E(t,r);if(i===`deferred`){let n=a.ledger?.entries??[];ne.push({line:t,op:r,afterId:n.length?n[n.length-1].id:null}),_.set(Q(e.item),(_.get(Q(e.item))??0)+e.quantity)}else e.action===`买`&&(i===`booked`?h.set(Q(e.item),(h.get(Q(e.item))??0)+e.quantity):g.set(Q(e.item),(g.get(Q(e.item))??0)+e.quantity))}else{let t=sc(e,a,s);if(t){o.push(t);continue}if(e.kind===`登场`){let t=Y(a).entries,r=Object.hasOwn(t,e.name)?t[e.name]:void 0;if(r&&r.kind!==`人物`)o.push($(e,`登场名字已被占用：${e.name}已在册为${r.kind}，不是人物`));else if(!r&&N(a).includes(e.name))o.push($(e,`登场名字已被占用：${e.name}是本局货币名`));else if(r?.personId){let t=qt(a.tujian)?.people[r.personId];t&&t.life.status===`dead`&&o.push($(e,`已确认死亡的人物不能重新登场：${e.name}`))}else if(!r){let t=an(a),r=qt(t);if(r){let s=nc(a,e.name);if(s.status===`ambiguous`)o.push($(e,`登场名字歧义：${e.name}在册有多人，不默认覆盖任一人物`));else if(s.status===`archived`)o.push($(e,`已确认死亡的人物不能重新登场：${e.name}`));else{let a=s.status===`resolved`?s.personId:void 0;if(!a){if(!i.gate)o.push($(e,`登场未提交：${e.name}未在册且无提交门，人物未登记`));else{let s=await ic(i.gate,e.name);if(s.status===`resolved`)a=s.personId,t.characters={...r,revision:Math.max(r.revision,s.registry.revision),people:{...r.people,[s.personId]:s.person}};else if(s.status===`archived`)o.push($(e,`已确认死亡的人物不能重新登场：${e.name}`));else if(s.status===`ambiguous`)o.push($(e,`登场名字歧义：${e.name}在册有多人，不默认覆盖任一人物`));else if(s.status===`unreadable`)o.push($(e,`登场未提交：${e.name}槽身份册读不到，人物未登记`));else{let s=kn(r,e.name,{kind:`settlement`,ref:`T${n}登场:${e.name}`});if(s.ambiguous||!s.personId||!s.person)o.push($(e,`登场名字歧义：${e.name}在册有多人，不默认覆盖任一人物`));else{let r=await z(s.person,s.registry,i.gate,`settlement:T${n}:${e.name}`);r.ok?(a=s.personId,t.characters=r.registry):o.push($(e,`登场未提交：${e.name}人物登记被门拒绝（${r.reason??`rejected`}），未落册`))}}}}if(a){let r=[...t.ladders.人物].sort((e,t)=>e.rank-t.rank)[0].name;tn(t,{name:e.name,kind:`人物`,grade:r,desc:e.identity,createdTurn:n,personId:a})}}}else{let r=[...t.ladders.人物].sort((e,t)=>e.rank-t.rank)[0].name;tn(t,{name:e.name,kind:`人物`,grade:r,desc:e.identity,createdTurn:n})}}}else{let t=`T${n}·[报] ${e.kind}|${Q(e.text)}`,i=a.chronicle.大事记??``;if(i.split(`
`).includes(t)||(a.chronicle.大事记=i?`${i}\n${t}`:t),e.kind===`决定`){let t=Q(e.text);a.decisions.some(e=>e.type===`decision`&&Q(e.text)===t)||a.decisions.push({type:`decision`,text:t,at:r})}if(e.kind!==`决定`){let t=e.kind===`承诺`?`promise`:`hook`,r=rn(`新${e.kind}：${e.text}`,t).creates[0];if(r){let e=a.openItems??=[],i=e=>e.replace(/\s+/gu,` `).trim().replace(/[，。；、\s]+/gu,``);e.some(e=>e.status===`open`&&e.kind===t&&i(e.text)===i(r.text))||e.push({id:e.reduce((e,t)=>Math.max(e,t.id),0)+1,kind:t,text:r.text,deadlineRound:r.deadlineIn==null?r.deadlineAbsolute:n+r.deadlineIn,createdRound:n,status:`open`})}}}}for(let e of ne)_.set(Q(e.line.item),(_.get(Q(e.line.item))??0)-e.line.quantity),E(e.line,e.op,e.afterId)===`deferred`&&o.push($(e.line,`卖出的物品不足：同报买入未成交，货未到手`));let re=[...d.values()].filter(e=>e!==0).map(e=>Math.sign(e));return re.length&&re.every(e=>e===re[0])&&typeof a.stats.wealth==`number`&&(a.stats.wealth=Math.max(0,Math.min(100,a.stats.wealth+re[0]))),{previewCandidate:a,pending:o}}var lc=`成交已发生、金额未知`,uc=[`付清`,`付讫`,`结清`,`付账`,`结账`,`付钱`,`收钱`,`收好`,`收到`,`收下`,`收讫`,`成交`,`钱货两清`,`银货两讫`,`一手交钱`,`卖出`,`卖掉`,`售出`,`买下`,`买到`,`购入`,`购得`,`付了`,`付过`,`给钱`],dc=[`灵石`,`银子`,`银两`,`铜钱`,`碎银`,`银钱`,`药钱`,`货款`,`钱款`,`诊费`,`价钱`,`银元`,`金子`,`铜板`,`钱`],fc=`记得.想起.回忆.当时.那时.曾经.先前.此前.之前.原先.以前.早年.至今.还没.尚未.未曾.还要.打算.准备.计划.试图.尝试.或许.可能.如果.若是.要是.能否.是否.不知.不清楚.没问.先问.没付.未付.不付.不卖.没卖.不买.没买.问价.还价.压价.讲价.讨价.询价.听说.据说.好像.仿佛.似乎.多少.想`.split(`.`),pc=[`没有做成`,`没做成`,`没成交`,`谈崩`,`没谈成`],mc=new Set([`没`,`未`,`不`,`别`,`莫`,`无`]),hc=[`没有`,`尚未`,`并未`,`并不`];function gc(e,t,n){let r=N(t).sort((e,t)=>t.length-e.length).map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)),i=r.length?RegExp(`(?:\\d+|[一二三四五六七八九十百千万零〇两]+)\\s*(?:(?:${vc})\\s*)?(?:${r.join(`|`)})`,`u`):null,a=e.replace(/想了想|想想/gu,``).replace(/“[^”]*”/gu,``).replace(/"[^"]*"/gu,``),o=[];for(let e of a.split(/[。！？；\n]+/u)){let t=e.trim();if(!t||t.includes(`::`)||i?.test(t)||fc.some(e=>t.includes(e))||pc.some(e=>t.includes(e)))continue;let n=!1;for(let e of uc){let r=0;for(;;){let i=t.indexOf(e,r);if(i<0)break;if(r=i+e.length,!(i>=2&&hc.includes(t.slice(i-2,i)))&&!(i>=1&&mc.has(t[i-1]))&&!t.slice(i+e.length,i+e.length+3).includes(`的`)&&!/[想要]/.test(t.slice(Math.max(0,i-4),i))&&dc.some(e=>t.includes(e))){n=!0;break}}if(n)break}n&&o.push(t)}let s=o.slice(Math.max(0,n));return s.length?[{raw:s.join(`；`),reason:`${lc}：正文写明已成交但未写金额，未入账，待核对`}]:[]}function _c(e,t,n,r=[]){let i=new Set((t.ledger?.entries??[]).map(e=>e.id)),a=(e.ledger?.entries??[]).filter(e=>!i.has(e.id)).map(e=>`[账] ${e.kind} ${e.amount} ${e.currency} :: ${e.desc}`);a.length||a.push(r.some(e=>e.reason.startsWith(`成交已发生、金额未知`))?`结算：本轮有成交未入账（金额未知，待核对）`:`结算：本轮无收支`);let o=Object.keys(e.stats).sort().filter(n=>e.stats[n]!==t.stats[n]).map(n=>`${n} ${e.stats[n]-(t.stats[n]??0)>=0?`+`:``}${e.stats[n]-(t.stats[n]??0)}`);return a.push(`[状] ${o.length?o.join(`；`):`未动`}`),a.join(`
`)}var vc=`块|枚|颗|两|个|文|贯|锭|张|件|只|把|串|袋|瓶|盒|箱|柄|支|根|粒|滴|缕`,yc=[[`花费`,`expense`],[`支付`,`expense`],[`购入`,`expense`],[`购得`,`expense`],[`买入`,`expense`],[`卖出`,`income`],[`售出`,`income`],[`得到`,`income`],[`收到`,`income`],[`收入`,`income`],[`借入`,`debt`],[`归还`,`repay`],[`还款`,`repay`],[`花`,`expense`],[`付`,`expense`],[`买`,`expense`],[`购`,`expense`],[`卖`,`income`],[`售`,`income`],[`得`,`income`],[`收`,`income`],[`赚`,`income`],[`借`,`debt`],[`还`,`repay`]];function bc(e,t){let n=Math.max(0,t-12),r=n;for(let i=t-1;i>=n;i--)if(`。！？；，、
`.includes(e[i])){r=i+1;break}let i=e.slice(r,t),a;for(let[e,t]of yc){let n=i.lastIndexOf(e);n>=0&&(!a||n>a.index)&&(a={index:n,kind:t})}return a?.kind}function xc(e,t,n,r={}){let i=N(n).sort((e,t)=>t.length-e.length).map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`));if(!i.length)return[];let a=e.matchAll(RegExp(`(\\d+|[一二三四五六七八九十百千万零〇两]+)\\s*(?:(?:${vc})\\s*)?(${i.join(`|`)})`,`gu`)),o=t.map(e=>({...e,used:!1})),s=[];for(let t of a){let n=t.index??0;if(n>0&&e[n-1]===`第`)continue;let i=bc(e,n);if(i===void 0&&!r.inTradeContext)continue;let a=/^\d+$/.test(t[1])?Number(t[1]):mn(t[1]);if(a===void 0||!Number.isSafeInteger(a)){s.push({raw:t[0],reason:`正文金额与本轮账目不一致或账目未知`});continue}let c=o.find(e=>!e.used&&e.amount===a&&e.currency===t[2]&&(i===void 0||e.kind===i));c?c.used=!0:s.push({raw:t[0],reason:`正文金额与本轮账目不一致或账目未知`})}return s}function Sc(e,t,n,r,i,a){let o=[],s=()=>`${i}#${a+o.length}`,c=e=>{for(let t of n.lines)if(t.kind===`交易`&&Us(t,r)===e)return t},l=new Set((e.ledger?.entries??[]).map(e=>e.id));for(let e of t.ledger?.entries??[]){if(l.has(e.id))continue;let t=c(e.id),n=t&&(t.action===`买`||t.action===`卖`)?{item:t.item,qty:t.action===`买`?t.quantity:-t.quantity}:void 0;o.push({kind:`asset.transfer`,commandId:s(),businessKey:e.id,payload:{entry:{id:e.id,kind:e.kind,amount:e.amount,currency:e.currency,desc:e.desc,turn:e.turn,at:e.at,raw:e.raw},...n?{goods:n}:{}}})}let u=new Map((e.pledges??[]).map(e=>[e.id,e]));for(let e of t.pledges??[]){let t=u.get(e.id);t||o.push({kind:`asset.pledge`,commandId:s(),businessKey:e.id,payload:{pledge:{...e}}});for(let i of(e.redeemIds??[]).filter(e=>!(t?.redeemIds??[]).includes(e))){let t=n.lines.find(e=>e.kind===`交易`&&e.action===`赎`&&Us(e,r)===i);o.push({kind:`asset.redeem`,commandId:s(),businessKey:i,payload:{pledgeId:e.id,item:e.item,party:e.party,qty:t?.quantity??0,redeemId:i}})}}let d=(t.decisions??[]).filter(t=>!(e.decisions??[]).some(e=>e.type===t.type&&e.text===t.text&&e.at===t.at)),f=(t.openItems??[]).filter(t=>!(e.openItems??[]).some(e=>e.id===t.id)),p=new Set,m=new Set((e.chronicle?.大事记??``).split(`
`).filter(Boolean));for(let e of(t.chronicle?.大事记??``).split(`
`).filter(Boolean)){if(m.has(e))continue;let t=/^T\d+·\[报\] (决定|承诺|钩子)\|(.+)$/.exec(e),n=t?.[1]??``,r=Q(t?.[2]??e),i=n===`决定`?d.find(e=>e.type===`decision`&&Q(e.text)===r):void 0,a=n===`决定`?void 0:f.find(e=>!p.has(e.id)&&e.status===`open`&&e.kind===(n===`承诺`?`promise`:`hook`));a&&p.add(a.id),o.push({kind:`contract.create`,commandId:s(),businessKey:e,payload:{row:e,kind:n,text:r,...i?{decision:{...i}}:{},...a?{openItem:{...a}}:{}}})}let h=new Set(Object.keys(Y(e).entries));for(let[e,n]of Object.entries(Y(t).entries))h.has(e)||o.push({kind:`entity.create`,commandId:s(),businessKey:`entry:${e}`,payload:{entry:{...n}}});let g=Object.keys(t.stats).filter(n=>t.stats[n]!==e.stats[n]);if(g.length){let n={},i={};for(let r of g)i[r]=e.stats[r],n[r]=t.stats[r]-e.stats[r];o.push({kind:`entity.update`,commandId:s(),businessKey:`stats:T${r}`,payload:{entityId:`protagonist`,expectedPrior:i,delta:n}})}return o}async function Cc(e,t,n){let r=qs(t),i=n.isSilentInput?r.lines.map(e=>$(e,`沉默输入不许报新行动`)):[];if(n.isSilentInput)for(let e of r.pending)e.raw&&(e.reason=`沉默输入不许报新行动；格式错误或事实含糊`);let{previewCandidate:a,pending:o}=await cc(e,n.isSilentInput?[]:r.lines,n.turn,n.now??n.turn,{gate:n.gate??null}),s=!1,c=t.split(/\r?\n/).filter(e=>{let t=/^\[([^\]]+)\]/.exec(e.trim());return t?(s=t[1]===`报`,!1):!s}).join(`
`),l=new Set((e.ledger?.entries??[]).map(e=>e.id)),u=(a.ledger?.entries??[]).filter(e=>!l.has(e.id)),d=n.isSilentInput?0:r.lines.filter(e=>e.kind===`交易`).length,f=gc(c,a,d),p=d>0||u.length>0||f.length>0,m=[...r.pending,...i,...o,...xc(c,u,a,{inTradeContext:p}),...f];return{commands:Sc(e,a,r,n.turn,n.batchId??`settle-turn-${n.turn}`,n.startIndex??0),previewCandidate:a,pending:m,settlementText:_c(a,e,n.turn,m),report:r}}function wc(e){return Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}async function Tc(e){if(!kt())return null;let t=null;return await q([`slots`],`readonly`,async n=>{let r=await n.get(`slots`,e);t=r&&typeof r.revision==`number`?r.revision:null}),t}function Ec(e,t){let n=Dn(e);if(n){for(let e of n.drafts){let n=e.draft,r=n.participants,i=r&&r.known?r.value:[],a=i.filter(e=>e.role===`mentioned`&&e.rawName).map(e=>e.rawName),o=i.filter(e=>e.role===`person`&&e.entityId.known===!0).map(e=>e.entityId.value),s=(n.sourceRefs??[])[0];Rt(t,{legacyId:e.legacyId,kind:n.kind,summary:n.fact.summary,source:s?.trust===`host`?`auto`:`ai`,...a.length?{entities:a}:{},...o.length?{personIds:o}:{},turn:n.turn??0,at:n.at??Date.now(),...e.revisesLegacyId?{revisesLegacyId:e.revisesLegacyId}:{},...n.status===`closed`||n.status===`void`?{status:n.status,lifecycleOperator:n.lifecycle?.operator,lifecycleReason:n.lifecycle?.reason}:{}})}for(let e of n.spans)Kt(t,e);for(let e of n.notes)hn(t,e.move,e.turn)}}function Dc(e,t,n){return`pending-open:${wc(rr(new TextEncoder().encode(JSON.stringify({slotId:e,failedBatchId:t,pendingId:n}))))}`}async function Oc(e,t,n,r,i){let a=await Tc(e);if(a===null)throw Error(`待核对记录未能落盘：槽未迁移，本轮未保存。`);for(let o=0;o<r.length;o++){let s=r[o],c=`settle:T${n}:${o}`,l=Dc(e,t,c),u=await i({schemaVersion:1,rulesVersion:Rs,storeId:`wanshi`,slotId:e,branchId:`main`,baseRevision:a,batchId:l,actor:zs,cause:`turn:${n}:pending`,commands:[{kind:`pending.open`,commandId:`${l}#0`,payload:{pendingId:c,reason:s.reason,failedBatchId:t}}]});if(u.status===`rejected`)throw Error(`待核对记录未能落盘（${u.code}），本轮未保存。`)}}async function kc(e){let{state:t,working:n,plan:r,slotId:i,batchId:a,turn:o,raw:s}=e,c=r?.pending??[],l=r?.settlementText??``;if(c.length>0)throw await Oc(i,a,o,c,e.submit),Error(`本轮有事实待核对，结算未提交，本轮未保存。`);let u=[...e.timelineCommands,...e.crisisCommands,...r?.commands??[]],d=JSON.stringify(n.eventLog??null)!==JSON.stringify(t.eventLog??null);if(u.length===0&&!d){let e=r?.previewCandidate??n;for(let e of Object.keys(t))delete t[e];Object.assign(t,e),Ec(n,t);return}let f={kind:`narrative.publish`,commandId:`${a}#${u.length}`,payload:{text:l?`${s}\n${l}`:s,turn:o,publication:{claimsSettled:r!==null,facts:u.map(e=>e.commandId),assertsFact:!0}}},p=[...u,f],m=await Tc(i);if(m===null)throw Error(`结算提交失败：槽未迁移，本轮未保存。`);let h={schemaVersion:1,rulesVersion:Rs,storeId:`wanshi`,slotId:i,branchId:`main`,baseRevision:m,batchId:a,actor:zs,cause:r?`turn:${o}:settle`:`turn:${o}`,commands:p},g=e.atomicCandidate?await En(t,h):await e.submit(h);if(g.status===`rejected`)throw await Oc(i,a,o,[{raw:``,reason:`结算批被提交门拒绝（${g.code}）：${g.details}`}],e.submit),Error(`本轮结算被提交门拒绝（${g.code}），本轮未保存。`);let _=r?.previewCandidate??n;for(let e of Object.keys(t))delete t[e];Object.assign(t,_),Ec(n,t)}var Ac=e=>!!e&&!!e.sourceType&&!!e.sourceRef&&!!e.revision&&e.visibility===`visible`;function jc(e){let t=e=>(e??[]).filter(e=>!!e.id&&Ac(e.source)).map(e=>structuredClone(e)),n=Ac(e.playerIntent.source)&&structuredClone(e.playerIntent.source)?structuredClone(e.playerIntent):{raw:``,source:null,classification:`unknown`,confidence:`C0`};return{saveId:e.saveId||null,turnId:{...e.turnId},revision:e.revision,playerIntent:n,constraints:t(e.constraints),activeEvents:t(e.activeEvents),relevantMemoryRefs:(e.relevantMemoryRefs??[]).filter(e=>Ac(e)&&!!e.fingerprint&&e.resolution===`resolved`).map(e=>({...e,delivery:`unknown`})),availableCapabilities:t(e.availableCapabilities),omitted:{constraints:Number.isFinite(e.omitted?.constraints)?Math.max(0,Math.floor(e.omitted.constraints)):0,activeEvents:Number.isFinite(e.omitted?.activeEvents)?Math.max(0,Math.floor(e.omitted.activeEvents)):0,availableCapabilities:Number.isFinite(e.omitted?.availableCapabilities)?Math.max(0,Math.floor(e.omitted.availableCapabilities)):0},worldId:null,sceneType:null,worldTime:null,activeEntities:[],activeGoals:[],unresolvedDecisions:[],coverage:`unknown`}}function Mc(e,t,n){let r=t.evidence.some(e=>e.sourceRef&&e.revision&&e.visibility===`visible`&&e.verification===`verified`),i=!t.invalidated&&(n===`labelled-claim`||t.trust===`Confirmed`&&r&&(!t.cognition||t.cognition===`truth`));return{point:e,allowed:i,reason:i?`metadata accepted; semantic verification remains required`:`unverified, invalidated, or non-factual claim`,integration:`unverified`}}var Nc=1200;function Pc(e,t=Nc){let n={core:0,fact:1,inference:2,hypothesis:3,background:4},r=e.map((e,t)=>({item:e,index:t})).sort((e,t)=>n[e.item.priority]-n[t.item.priority]||e.index-t.index),i=[],a=[];for(let{item:e}of r)[...i.map(e=>e.line),e.line].join(`
`).length<=Math.min(1200,Math.max(0,t))?i.push({...e}):a.push(e.id);let o=()=>a.length?`【另有${a.length}条未送达】`:``,s=o();for(;s&&[...i.map(e=>e.line),s].join(`
`).length>Math.min(1200,Math.max(0,t));){let e=-1;for(let t=i.length-1;t>=0;t--)if(i[t].priority!==`core`){e=t;break}if(e<0)break;a.push(i.splice(e,1)[0].id),s=o()}s.length>Math.min(1200,Math.max(0,t))&&(s=``);let c=[...i.map(e=>e.line),...s?[s]:[]];return{lines:c,included:i,omitted:a,complete:!e.some(e=>e.priority===`core`&&a.includes(e.id)),text:c.join(`
`)}}var Fc=(e,t)=>U(e,t);function Ic(e,t){let n=e.messages.length,r=(()=>{for(let t=e.messages.length-1;t>=0;t--)if(e.messages[t]?.role===`user`)return t;return-1})(),i=r>=0?{sourceType:`user-message`,sourceRef:`msg:${r}`,revision:String(n),visibility:`visible`,verification:`unverified`}:null,a=(e.eventLog?.events??[]).filter(e=>(e.status??`active`)===`active`),o=a.slice(-12).map(e=>({id:e.id,status:`active`,summary:Fc(e.summary??``,120),origin:e.source,source:{sourceType:`event-log`,sourceRef:`event:${e.id}`,revision:String(e.turn),visibility:`visible`,verification:`unverified`}})),s=(e.openItems??[]).filter(e=>e.status===`open`),c=s.slice(-10).map(e=>({id:`open:${e.id}`,kind:e.kind,text:Fc(e.text??``,120),source:{sourceType:`open-item`,sourceRef:`open:${e.id}`,revision:String(e.createdRound),visibility:`visible`,verification:`unverified`}})),l=new Map((t.directScopes??[]).map(e=>[e.name,e.scope])),u=(t.toolNames??[]).slice(0,30).map(e=>({id:e,scope:l.get(e)??`unknown`,source:{sourceType:`tool`,sourceRef:`tool:${e}`,revision:`1`,visibility:`visible`,verification:`unverified`}}));return{saveId:t.slotId||null,turnId:{id:t.attemptId,kind:`attempt-local`},revision:n,playerIntent:{raw:Fc((t.text||``).trim(),200),source:i,classification:i?`explicit`:`unknown`,confidence:i?`C1`:`C0`},constraints:c,activeEvents:o,availableCapabilities:u,omitted:{constraints:Math.max(0,s.length-c.length),activeEvents:Math.max(0,a.length-o.length),availableCapabilities:Math.max(0,(t.toolNames??[]).length-u.length)}}}function Lc(e){let t=[{id:`situation-heading`,line:`# 当前局势（程序快照，只读；带信任级，未验证内容不得当事实）`,priority:`core`},{id:`player-intent`,line:`[玩家输入] 来源:用户消息｜${e.playerIntent.raw||`（本轮无输入）`}`,priority:`core`}];for(let n of e.constraints??[]){let e=n.kind===`hook`?`钩子`:n.kind===`promise`?`承诺`:`未了结事项`;t.push({id:n.id,line:`[Hypothesis] 未了结${e}（来源:模型摘要，未独立验证）：${n.text??n.id}`,priority:`inference`})}(e.omitted?.constraints??0)>0&&t.push({id:`omitted-constraints`,line:`[Unknown] 另有${e.omitted.constraints}条未了结事项未列，勿当不存在`,priority:`core`});for(let n of e.activeEvents??[]){let e=n.origin===`auto`?`Supported Inference`:`Hypothesis`,r=n.origin===`auto`?`系统生成，未独立核对`:`模型记录，未独立验证`;t.push({id:`event:${n.id}`,line:`[${e}] 事件（来源:事件日志，${r}）｜${n.summary??n.id}｜状态:${n.status}`,priority:`inference`})}(e.omitted?.activeEvents??0)>0&&t.push({id:`omitted-events`,line:`[Unknown] 另有${e.omitted.activeEvents}条活跃事件未列，勿当不存在`,priority:`core`});for(let n of e.availableCapabilities??[])t.push({id:`capability:${n.id}`,line:`[Unknown] 可用能力 ${n.id}（范围:${n.scope}）`,priority:`background`});return(e.omitted?.availableCapabilities??0)>0&&t.push({id:`omitted-capabilities`,line:`[Unknown] 另有${e.omitted.availableCapabilities}项可用能力未列，勿当不存在`,priority:`core`}),!(e.constraints??[]).length&&!(e.activeEvents??[]).length&&t.push({id:`situation-empty`,line:`[Unknown] 当前局势：无在册活跃事件、无未了结事项（空不代表不存在）`,priority:`background`}),t}function Rc(e,t){try{let n=jc(Ic(e,t));return{situation:n,budgeted:Pc(Lc(n),Nc)}}catch{return null}}function zc(e){return{eventIds:new Set((e.eventLog?.events??[]).map(e=>e.id)),chronicleKeys:new Set(Object.keys(e.chronicle??{})),characterKeys:new Set(Object.keys(e.character??{}))}}var Bc=20;function Vc(e,t){let n=e.messages.length,r=-1;for(let t=e.messages.length-1;t>=0;t--)if(e.messages[t]?.role===`user`){r=t;break}return r<0?null:{id:`player-input:${r}`,proposition:`玩家输入：${Fc((t.text||``).trim(),200)}`,subject:`player`,perspective:`player`,trust:`Confirmed`,evidence:[{sourceType:`user-message`,sourceRef:`msg:${r}`,revision:String(n),visibility:`visible`,verification:`verified`}],counterEvidence:[],generatedAt:new Date().toISOString(),scope:`slot:${t.slotId}`,invalidated:!1,cognition:`truth`}}function Hc(e,t){let n=[];for(let r of e.eventLog?.events??[])t.eventIds.has(r.id)||n.push({id:`event:${r.id}`,proposition:`事件：${Fc(r.summary??``,120)}`,subject:`world`,perspective:`model`,trust:`Hypothesis`,evidence:[],counterEvidence:[],generatedAt:new Date().toISOString(),scope:`candidate`,invalidated:!1});for(let r of Object.keys(e.chronicle??{}))t.chronicleKeys.has(r)||n.push({id:`chronicle:${r}`,proposition:`卷宗 ${r}：${Fc(e.chronicle[r]??``,120)}`,subject:`world`,perspective:`model`,trust:`Hypothesis`,evidence:[],counterEvidence:[],generatedAt:new Date().toISOString(),scope:`candidate`,invalidated:!1});for(let r of Object.keys(e.character??{}))t.characterKeys.has(r)||n.push({id:`character:${r}`,proposition:`角色 ${r}：${Fc(String(e.character[r]??``),120)}`,subject:`character`,perspective:`model`,trust:`Hypothesis`,evidence:[],counterEvidence:[],generatedAt:new Date().toISOString(),scope:`candidate`,invalidated:!1});return{claims:n.slice(0,Bc),omitted:Math.max(0,n.length-Bc)}}function Uc(e,t,n){let r=Vc(e,n),i=[],a=!0;if(r){let e=Mc(`before-candidate-save`,r,`fact`);e.allowed||(a=!1,i.push(`${r.id}：${e.reason}`))}let o=[],s=0,c=Hc(e,t);for(let e of c.claims){let t=Mc(`before-candidate-save`,e,`fact`);t.allowed||o.push({id:e.id,reason:t.reason}),s++}return{factAllowed:a,deniedReasons:i,inferenceDenied:o,inferenceLabelled:s,inferenceOmitted:c.omitted}}function Wc(e,t,n){if(t!==void 0&&!(e<=t))return Math.max(0,Math.floor(n*t/e*.95))}var Gc=`turn/input-preserved`;function Kc(e){let t=Vr({sections:e.sections,base:e.base,history:e.history,rounds:e.rounds},!0);return{total:t,trigger:t.chars>e.limit?`tier`:t.chars>=Math.floor(e.limit*S())?`ratio`:null}}function qc(e){let t=e.at(-1);return!t||t.role!==`user`||typeof t.content!=`string`||!t.content?null:{role:`user`,content:t.content}}function Jc(e,t){let n=qc(t);if(!n||!e)return null;try{e.append(Gc,{role:n.role,content:n.content,chars:n.content.length})}catch{return null}return n}function Yc(e){if(e)return e;try{let e=globalThis.localStorage;if(e&&typeof e.getItem==`function`&&typeof e.setItem==`function`)return e}catch{}return null}function Xc(e,t){return`${String(e||``).trim().replace(/\/+$/,``)}|${String(t||``).trim()}`}function Zc(e){try{let t=e?.getItem(Sr),n=t?JSON.parse(t):null;if(!n||typeof n!=`object`||Array.isArray(n))return{};let r={};for(let[e,t]of Object.entries(n))typeof t==`number`&&Number.isFinite(t)&&(r[e]=t);return r}catch{return{}}}function Qc(e,t,n,r=Date.now()){let i=Zc(Yc(n))[Xc(e,t)];return typeof i==`number`&&r-i<6048e5}function $c(e,t,n,r=Date.now()){let i=Yc(n);if(i)try{let n=Zc(i);for(let[e,t]of Object.entries(n))r-t>=6048e5&&delete n[e];n[Xc(e,t)]=r,i.setItem(Sr,JSON.stringify(n))}catch{}}function el(){typeof window<`u`&&(window.__wanshiMemory={on:()=>Ve(!0),off:()=>Ve(!1),report:()=>Ae(),export:()=>xe()})}function tl(e,t){try{t()}catch(t){console.warn(`[hooks] ${e} 监听器抛错，已吃掉：`,t)}}var nl=class{preToolUseListeners=[];postToolUseListeners=[];stopListeners=[];preCompactListeners=[];postCompactListeners=[];onPreToolUse(e){return this.preToolUseListeners.push(e),()=>{let t=this.preToolUseListeners.indexOf(e);t>=0&&this.preToolUseListeners.splice(t,1)}}onPostToolUse(e){return this.postToolUseListeners.push(e),()=>{let t=this.postToolUseListeners.indexOf(e);t>=0&&this.postToolUseListeners.splice(t,1)}}onStop(e){return this.stopListeners.push(e),()=>{let t=this.stopListeners.indexOf(e);t>=0&&this.stopListeners.splice(t,1)}}onPreCompact(e){return this.preCompactListeners.push(e),()=>{let t=this.preCompactListeners.indexOf(e);t>=0&&this.preCompactListeners.splice(t,1)}}onPostCompact(e){return this.postCompactListeners.push(e),()=>{let t=this.postCompactListeners.indexOf(e);t>=0&&this.postCompactListeners.splice(t,1)}}runPreToolUse(e){for(let t of[...this.preToolUseListeners]){let n;try{n=t(e)}catch(e){console.warn(`[hooks] PreToolUse 监听器抛错，已吃掉：`,e);continue}if(n!==void 0)return n}return{kind:`allow`}}runPostToolUse(e,t){for(let n of[...this.postToolUseListeners]){let r;try{r=n(e,t)}catch(e){console.warn(`[hooks] PostToolUse 监听器抛错，已吃掉：`,e);continue}if(r!==void 0)return r}return{kind:`accept`}}emitStop(e){for(let t of[...this.stopListeners])tl(`Stop`,()=>t(e))}emitPreCompact(e){for(let t of[...this.preCompactListeners])tl(`PreCompact`,()=>t(e))}emitPostCompact(e){for(let t of[...this.postCompactListeners])tl(`PostCompact`,()=>t(e))}};function rl(){return new nl}var il=[3,5,8],al=`你正在用完全相同的参数重复调用同一工具。请先仔细分析上一次的结果再决定：若任务未完成，换一种做法或换一组参数，不要重复调用。`;function ol(e,t,n){return`检测到重复工具调用：
- 工具：${e}\n- 连续次数：${t}\n- 参数：${n}\n重复调用没有推进。请不要再用完全相同的参数调用此工具，先看最新结果，换一个做法、换一组参数，或在证据足够时收尾。`}function sl(e){if(Array.isArray(e))return e.map(sl);if(typeof e==`object`&&e){let t=e,n=Object.create(null);for(let e of Object.keys(t).sort())n[e]=sl(t[e]);return n}return e}function cl(e){try{return JSON.stringify(sl(e))??`null`}catch{return String(e)}}function ll(e){let t=e.replace(/[|\\{}()[\]^$+?.]/g,`\\$&`);return RegExp(`^${t.replaceAll(`*`,`.*`)}$`)}function ul(e){if(e.length===0)throw Error("repeat-tool-reminder: `thresholds` must not be empty");for(let t of e)if(!Number.isInteger(t)||t<2)throw Error(`repeat-tool-reminder: invalid threshold ${t} — every threshold must be an integer >= 2`);if(new Set(e).size!==e.length)throw Error("repeat-tool-reminder: `thresholds` must not contain duplicates");return[...e].sort((e,t)=>e-t)}function dl(e,t){return e.length<=t?e:`${e.slice(0,t)}… (+${e.length-t} more chars)`}var fl=class{thresholds;thresholdSet;includePatterns;excludePatterns;argumentsPreviewChars;chain=null;constructor(e={}){this.thresholds=ul(e.thresholds??il),this.thresholdSet=new Set(this.thresholds),this.includePatterns=(e.include??[]).map(ll),this.excludePatterns=(e.exclude??[]).map(ll);let t=e.argumentsPreviewChars??500;if(!Number.isInteger(t)||t<1)throw Error(`repeat-tool-reminder: invalid argumentsPreviewChars ${t} — must be an integer >= 1`);this.argumentsPreviewChars=t}get count(){return this.chain?.count??0}tracked(e){return this.includePatterns.length>0&&!this.includePatterns.some(t=>t.test(e))?!1:!this.excludePatterns.some(t=>t.test(e))}observe(e,t){if(!this.tracked(e))return null;let n=cl(t),r=JSON.stringify([e,n]),i=this.chain!==null&&this.chain.key===r?this.chain.count+1:1;return this.chain={key:r,count:i},this.thresholdSet.has(i)?i===this.thresholds[0]?al:ol(e,i,dl(n,this.argumentsPreviewChars)):null}reset(){this.chain=null}};function pl(e){let t=an(e),n=new Map,r=new Map;for(let[e,i]of Object.entries(t.entries)){let t=i.archived?[]:i.aliases||[];n.set(e,{kind:i.kind,aliases:t});for(let n of t){if(!n)continue;let t=r.get(n)||[];t.indexOf(e)<0&&t.push(e),r.set(n,t)}}return{nameToEntry:n,aliasToNames:r,taskNames:new Set(Object.keys(t.tasks||{})),peopleNames:new Set((e.dash?.people||[]).map(e=>e.name).filter(Boolean))}}function ml(e,t){let n=e.nameToEntry.get(t);if(n){let e=Fn(n.kind);return{category:n.kind===`任务`?`任务`:e===`宗门`?`其他`:e,basis:`注册条目·`+n.kind}}return e.taskNames.has(t)?{category:`任务`,basis:`任务条目`}:e.peopleNames.has(t)?{category:`人物`,basis:`关系人物`}:{basis:`未注册`}}function hl(e,t){let n=new Set([t]),r=e.nameToEntry.get(t);if(r)for(let t of r.aliases)e.aliasToNames.get(t)?.length===1&&!e.nameToEntry.has(t)&&n.add(t);let i=e.aliasToNames.get(t);if(i)for(let e of i)n.add(e);return n}function gl(e,t,n){let r=[],i=hl(e,n),a=ml(e,n).category===`人物`;for(let o of t.entities||[]){let t=ml(e,o),s=t.basis===`未注册`?``:`（`+t.basis+`）`,c=null;if(i.has(o)){let e=o!==n;c={term:n,name:o,exact:!0,category:t.category,basis:(e?`别名命中：查询词「${n}」↔ 实体「${o}」`:`实体精确「${o}」`)+s}}else if(a&&t.category===`人物`)continue;else n&&o.indexOf(n)>=0?c={term:n,name:o,exact:!1,category:t.category,basis:`包含命中：实体「${o}」包含查询词「${n}」（低置信）`+s}:o&&n.indexOf(o)>=0&&(c={term:n,name:o,exact:!1,category:t.category,basis:`包含命中：查询词「${n}」包含实体「${o}」（低置信）`+s});c&&r.push(c)}return r}function _l(e,t){let n=e.eventLog&&Array.isArray(e.eventLog.events)?e.eventLog.events:[],r=pl(e),i=(t.entities||[]).map(e=>String(e).trim()).filter(Boolean),a=new Set([...Array.isArray(t.kinds)?t.kinds.filter(e=>typeof e==`string`):[],...typeof t.kind==`string`?[t.kind]:[]]),o=typeof t.keyword==`string`?t.keyword.trim():``,s=t.entity_mode===`all`?`all`:`any`,c=t.status,l=e.messages.length,u=rt(e,e.tujian&&typeof e.tujian==`object`?e.tujian:void 0),d=[];for(let e of n){if(t.event_id&&e.id!==t.event_id)continue;let n=e.status||`active`;if(c===`void`&&n!==`void`||c===`active`&&n!==`active`||c===`closed`&&n!==`closed`||!c&&n===`void`||a.size&&!a.has(e.kind)||t.turn_from!==void 0&&isFinite(t.turn_from)&&e.turn<t.turn_from||t.turn_to!==void 0&&isFinite(t.turn_to)&&e.turn>t.turn_to||(t.min_importance===1||t.min_importance===2||t.min_importance===3)&&(e.importance||2)<t.min_importance)continue;let f=[],p=0;if(i.length){let n=[];for(let a of i){let i=gl(r,e,a);n.push(...t.entity_type?i.filter(e=>e.category===t.entity_type):i)}if(!(s===`any`?n.length>0:i.every(e=>n.some(t=>t.term===e))))continue;for(let e of n)p+=e.exact?30:10,f.push(e.basis);for(let e of i){let t=r.aliasToNames.get(e);t&&t.length>1&&f.push(`注意：查询词「${e}」是多个条目的别名（${t.join(`、`)}），已按全部候选匹配`)}}if(o){if(e.summary.indexOf(o)<0)continue;p+=20,f.push(`关键词「${o}」`)}u.length&&e.entities?.length&&e.entities.some(e=>u.some(t=>e===t||e.indexOf(t)>=0||t.indexOf(e)>=0))&&(p+=15,f.push(`关联当前剧情（在册人物/随身物品/进行中任务）`)),p+=Math.max(0,Math.min(20,20-(l-e.turn))),p+=(e.importance||2)*3,n===`active`&&(p+=5),e.importance===3&&f.push(`长期重要`),d.push({event:e,score:p,reasons:f})}let f=t.sort===`turn`?`turn`:`relevance`,p=typeof t.limit==`number`&&isFinite(t.limit)?Math.max(1,Math.min(50,Math.floor(t.limit))):20,m,h;if(f===`relevance`)d.sort((e,t)=>t.score-e.score||t.event.turn-e.event.turn||(e.event.id<t.event.id?-1:1)),m=d.slice(0,p),h=d.slice(p);else{m=d.slice().sort((e,t)=>t.event.turn-e.event.turn||t.event.at-e.event.at).slice(0,p).reverse();let e=new Set(m.map(e=>e.event.id));h=d.filter(t=>!e.has(t.event.id))}let g=h.filter(e=>e.event.importance===3).length;return{total:d.length,items:m,truncated:d.length>m.length,longHidden:g,trimmed:Se(e)}}function vl(e,t=80){let n=e.event,{fact:r,update:i}=cn(n.summary),a=tr[n.kind]||n.kind,o=n.status===`void`?`已作废`:n.status===`closed`?`已了结`:`有效`,s=n.id+` 消息下标 `+n.turn+` [`+a+`] `+U(r,t)+ve(n)+(n.importance===3?`〔长期〕`:``)+(n.status===`closed`?`〔已了结〕`:``)+(n.revises?`（修订自 `+n.revises+`）`:``)+(i?`〔${i.action}${i.ref?` `+i.ref:``}〕`:``)+(n.interrupted?`〔生成中断，须核对〕`:``)+`｜状态:`+o+`｜来源:`+n.source+(n.voidReason?`（作废原因：`+n.voidReason+`）`:``)+(n.revisedBy?`（已由 `+n.revisedBy+` 替代）`:``)+`｜匹配:`+(e.reasons.length?e.reasons.join(`；`):`状态/范围过滤`);return n.status===`void`?`〔已作废〕`+s:s}function yl(e){return e.replace(/[（）]/g,e=>e===`（`?`(`:`)`).replace(/\s+/g,``).trim()}function bl(e){return e.replace(/^[一二三四五六七八九十]+[、．.]\s*/u,``).replace(/^\d+[、．.]\s*/u,``).trim()}function xl(e){let t=new Set,n=e.trim();if(!n)return[];t.add(n);let r=bl(n);r&&r!==n&&t.add(r);let i=n.match(/[（(]([^）)]+)[）)]/),a=n;if(i){a=n.slice(0,i.index??0).trim();let e=bl(a);e&&t.add(e);for(let e of i[1].split(/[、/]/)){let n=e.trim();n&&t.add(n)}}for(let e of a.split(`/`)){let n=bl(e.trim());n&&t.add(n)}return[...t]}function Sl(e,t){let n=e.split(`
`),r=e=>{let t=e.match(/^(#{1,6})\s+(.+)$/);return t?{lv:t[1].length,title:t[2].trim()}:null},i=[],a=[],o=null,s=!1,c=()=>{o&&=(a.push({name:o.name,names:xl(o.name),text:o.lines.join(`
`)}),null)};for(let e of n){let n=r(e);n&&n.lv<=t?(s=!0,n.lv===t?(c(),o={name:n.title,lines:[e]}):c()):o?o.lines.push(e):s||i.push(e)}return c(),{preamble:i.join(`
`),units:a}}function Cl(e,t){let n=yl(t);if(n){for(let t of e)for(let e of t.names)if(yl(e)===n)return t}}function wl(e,t,n,r){let i=Sl(e,n),a=(t.term??``).trim(),o=(t.category??``).trim();if(a){let t=Cl(Sl(e,r).units,a);return t?{kind:`content`,text:t.text}:{kind:`not-found`}}if(o){let e=Cl(i.units,o);if(!e)return{kind:`not-found`};let t=Sl(e.text,r).units;return t.length>0?{kind:`entries`,sectionName:e.name,names:t.map(e=>e.name)}:{kind:`content`,text:e.text}}return{kind:`categories`,text:i.preamble,names:i.units.map(e=>e.name)}}var Tl=Object.freeze({value:!1}),El=[{name:`写打斗`,description:`写打斗、追逃、多人对峙：先交代空间六件事，再写发力与物理后果。`,triggers:[`打斗`,`交手`,`对峙`,`追逃`,`追杀`,`厮杀`,`动手`,`潜入`,`搜查`],body:`写打斗、追逃、潜入、搜查、多人对峙，先交代六件事：门窗在哪、出口几个；谁在逆光，谁在暗处；两人相距几步；手里有什么，身边有什么能抓；地面干不干、滑不滑、有没有碎物；撞倒桌子后，退路堵没堵。
再写动作：发力点、重心转移、命中或落空后的物理后果；一拳打空，人会前冲半步；被踢中小腿，下一脚会软。
开场三百字内锚定五样：空间坐标、时间与光线温度、三种感官、进场目的、离场变化。
情绪标签换成具体动作与生理细节；声音词可以自成一段（扑通。/砰！），贴着一个身体动作。
人物走出这场戏时，处境、筹码、认知、关系至少变一样；一样都没变，这场戏合并或砍掉。`},{name:`写对话`,description:`写对话：潜台词、话语权博弈、语言指纹，沉默也是台词。`,triggers:[`对话`,`谈判`,`质问`,`套话`,`交涉`,`审讯`,`商量`],body:`潜台词优先：先写这场对话真正在争什么（一句话），再写嘴上聊什么；两者不是同一件事。
话语权博弈：每场重要对话都有隐形的上风下风；谁提问、谁回避、谁岔开、谁用沉默逼对方先开口，随局势翻转；对话结束时上风换没换人，是检验。
答非所问、打断、卡壳：抢话、说半句改口、突然冷场；问了 A 答 B，答到一半自己停住，重复对方最后一个词争取时间。
语言指纹与禁词：阶层、职业、教育、地域、性格决定句长、词汇、比喻来源；给每个主要人物定一个他这辈子绝不会说出口的词，激动时也守住。
动作替代提示语：用人物正在做的动作带出说话人；双人快节奏交锋直接裸写对话，靠语气和用词分辨谁在说。
拒绝说明性对话：背景信息只塞进争执、欺骗、质问、外行追问、酒后失言、审讯里的套话。
沉默也是台词：没回答，只是把杯子往桌沿推半寸，或低头抠指甲缝里的机油，有时比回骂三句更狠；同一场戏里沉默最多用两次。`},{name:`写悬念`,description:`写悬念与钩子：13 种钩子换型、反转靠回收、立钩子就要有兑现。`,triggers:[`悬念`,`钩子`,`反转`,`伏笔`,`秘密`],body:`钩子 13 选 1：揭示、危机、未完成动作、两难/反转、留白、神秘物件、倒计时、承诺或威胁、消失、潜台词、意象变化、回声、身份反转；相邻三章换型；日常章不用强钩，决战前必须强钩；钩子只写到期待立起来为止，不解释、不总结、不预告。
钩子立出来就要有兑现：谁给的、为什么找上主角、怎么验证、几轮内有结果，立的时候就写清；只立谜、不给来路、不写期限、拖着不兑现的钩子不立；同一件没兑现的东西，不许换个壳再出现。
反转靠回收：真相揭晓时，读者能拍案想起前面那个细节原来是这个意思；每个反转前至少两处合理伏笔，初读像闲笔，回看严丝合缝。
钩子要混用：信息差钩子、承诺钩子、认知颠覆钩子交替使用；预告必须给具体锚点。
伏笔有时效：短期伏笔几轮内收，中期十几轮内收，长期伏笔贯穿全卷但要有阶段性呼应；只埋不收就是欠债。
钩子长在处境里：章末钩子写处境本身（时间快没了、钥匙够不着、脚步声近了），不写硬卖关子的问句。`}];function Dl(){return El.map(({name:e,description:t})=>({name:e,description:t}))}function Ol(e){return El.find(t=>t.name===e)}function kl(){return El.map(e=>e.name)}function Al(e){return`\n${e.body}\n（本技能当轮有效，写正文时照着用。）`}var jl=null;function Ml(e){jl=e}function Nl(){if(!jl)return null;let e;try{e=jl()}catch{return null}return e==null||!Number.isFinite(e)||e<0?null:Math.floor(e)}function Pl(e){return e===null?`本轮上下文剩余额度未知（unknown）。`:`本轮上下文还剩 ${e} token。`}function Fl(){return Pl(Nl())}var Il={ruling:`核对险境裁决`,"creation-check":`核对创角资料`,"creation-form":`生成创角表单`,prose:`生成正文`,tools:`执行工具`,save:`保存本轮`};function Ll(e,t=`pending`){return{id:e,label:Il[e]??e,status:t}}var Rl=class{attemptId;items=[];omittedIds=new Set;constructor(e){this.attemptId=e}setItems(e){let t=e.slice(0,5).map(e=>({...e}));this.omittedIds=new Set(e.slice(5).map(e=>e.id));let n=new Map(this.items.map(e=>[e.id,e.status])),r=[];for(let e of t){let t=n.get(e.id);t===void 0?e.status!==`pending`&&r.push({item:{...e},prevStatus:`pending`}):t!==e.status&&r.push({item:{...e},prevStatus:t})}return this.items=t,r}insertBefore(e,t,n=`pending`){if(this.items.some(t=>t.id===e))return!1;if(this.items.length>=5)return this.omittedIds.add(e),!1;let r=this.items.findIndex(e=>e.id===t),i=Ll(e,n);return r<0?this.items.push(i):this.items.splice(r,0,i),!0}mark(e,t){let n=this.items.find(t=>t.id===e);if(!n||n.status===t)return;let r=n.status;return n.status=t,{item:{...n},prevStatus:r}}omittedCount(){return this.omittedIds.size}snapshot(){return this.items.map(e=>({...e}))}snapshotWithStatus(e,t,n){return{attemptId:this.attemptId,items:this.snapshot(),status:e,endReason:t,...this.omittedIds.size>0?{itemsOmitted:this.omittedIds.size}:{},...n&&n.length>0?{modelPlan:n.map(e=>({...e}))}:{}}}},zl=new Set([`run_code`]),Bl=`tool_search`,Vl=new Set([`read_world_logic`,`read_chronicle`,`read_history`,`read_cleanup`,`ev_query`,`ev_conflict`,`ev_record`,`ev_close`,`ev_revise`,`tj_upsert_ladder`,`tj_upsert_entry`,`tj_upsert_state`,`tj_delete`,`inspire_list`,`inspire`,`read_components`,`read_skill`,`plan_update`,`get_context_remaining`,`web_search`,`read_link`,Bl]);function Hl(e,t){let n=e;for(let e of t){if(e.allow!==void 0){let t=new Set(e.allow);n=new Map([...n].filter(([e])=>t.has(e)))}if(e.deny!==void 0){n=new Map(n);for(let t of e.deny)n.delete(t)}}return n}function Ul(e,t){let n=Object.freeze([...t]),r=new Map(n.map(e=>[e.name,e])),i=!1;return{scope:e,names:new Set(n.map(e=>e.name)),get disposed(){return i},registrations(){return i?[]:n},has(e){return!i&&r.has(e)},executable(e){return i?void 0:r.get(e)},view(t){return i||t!==void 0&&t!==e?new Map:new Map(r)},dispose(){i=!0}}}var Wl=class{globalTools=new Map;globalRestrictions=[];scopeLayers=new Map;genreScopesBuilt=new Set;register(e,t){if(zl.has(e.name))throw Error(`工具名 ${e.name} 是保留名，不可注册。`);if(t===void 0){if(this.globalTools.has(e.name))throw Error(`工具 ${e.name} 已在全局层注册。`);this.globalTools.set(e.name,e);return}let n=this.scopeLayers.get(t);if(n||(n={tools:new Map,restrictions:[]},this.scopeLayers.set(t,n)),n.tools.has(e.name))throw Error(`工具 ${e.name} 已在作用域 ${t} 注册。`);n.tools.set(e.name,e)}unregister(e,t){if(t===void 0)return this.globalTools.delete(e);let n=this.scopeLayers.get(t);return n?n.tools.delete(e):!1}restrict(e,t){if(!e||e.allow===void 0&&e.deny===void 0)throw Error(`restrict 需要 allow 或 deny，空过滤器不允许。`);if(e.allow!==void 0&&e.allow.length===0)throw Error(`restrict 的 allow 为空，不允许。`);if(e.deny!==void 0&&e.deny.length===0)throw Error(`restrict 的 deny 为空，不允许。`);for(let t of[...e.allow??[],...e.deny??[]])if(!this.globalTools.has(t))throw Error(`restrict 引用了未注册的工具：${t}。`);let n=this.scopeLayers.get(t);n||(n={tools:new Map,restrictions:[]},this.scopeLayers.set(t,n)),n.restrictions.push(e)}view(e){let t=Hl(new Map(this.globalTools),this.globalRestrictions);if(e===void 0)return t;this.ensureGenreScope(e);let n=this.scopeLayers.get(e);if(!n)return t;t=Hl(t,n.restrictions);for(let[e,r]of n.tools)t.set(e,r);return t}get(e,t){return this.view(t).get(e)}resolve(e={}){let{scope:t,phase:n,loadedNames:r}=e,i=[];for(let e of this.view(t).values())(n===void 0||e.phases.includes(n))&&e.exposure!==`hidden`&&(e.name===`tool_search`||e.exposure!==`deferred`&&e.exposure!==`direct`||r?.has(e.name))&&(e.isAvailable===void 0||e.isAvailable())&&(e.when===void 0||e.when({phase:n,loadedNames:r}))&&i.push(e);return Ul(t,i)}executable(e,t,n){if(!n.disposed&&n.scope===t)return n.executable(e)}definitions(e){return[...this.view(e).values()]}schemas(e,t){return(t?t.registrations():this.definitions(e)).map(e=>({type:`function`,function:{name:e.name,description:e.spec.description,parameters:e.spec.parameters}}))}search(e,t){let{scope:n,phase:r,loadedNames:i}=t,a=typeof e==`string`?e.trim().toLowerCase():``;if(!a)return[];let o=a.split(/[\s\u3000,，、；;|｜/]+/).filter(e=>e.length>=2),s=e=>{let t=e.name.toLowerCase(),n=e.spec.description.toLowerCase();return t.includes(a)||n.includes(a)?!0:o.some(e=>t.includes(e)||n.includes(e))},c=[...this.view(n).values()].filter(e=>(r===void 0||e.phases.includes(r))&&(e.exposure===`deferred`||e.exposure===`direct`)&&e.name!==`tool_search`&&!i?.has(e.name)&&(e.isAvailable?.()??!0)&&s(e));for(let e of c)i?.add(e.name);return c}ensureGenreScope(e){if(this.genreScopesBuilt.has(e))return;if(vt(e)||!Object.hasOwn(Ee,e)){this.genreScopesBuilt.add(e);return}if(![...Vl].every(e=>this.globalTools.has(e)))return;let t=e;this.restrict({allow:[...Vl]},e);let n=this.globalTools.get(`read_components`);n&&this.register({...n,spec:{description:`【按需查阅】读取《导演合同参考手册》（v2.0.1 全文，导演合同的完整参考版）。写到哪条规矩拿不准时查阅，结果随本次正文生成的工具回执提供。`,parameters:{type:`object`,properties:{section:{type:`string`,enum:[`导演合同参考手册`]}},required:[`section`]}}},e);let r=this.globalTools.get(`read_world_logic`);r&&this.register({...r,spec:{description:`查阅本局题材的世界规则、人物所知和时间代价。`,parameters:{type:`object`,properties:{section:{type:`string`,enum:Object.keys(Ho(t).read_world_logic)},category:{type:`string`,description:`类名；只对“术语表”章有效，填了给该类下的词条名列表`},term:{type:`string`,description:`词条名；只对“术语表”章有效，填了给该条全文，填了找不到也给整章并注明`}},required:[`section`]}}},e),this.genreScopesBuilt.add(e)}},Gl=class extends Error{code=`INVALID_TOOL_OUTPUT`;violations;constructor(e,t){super(`tool "${e}" returned invalid output: ${t.join(`; `)}`),this.name=`ToolOutputError`,this.violations=t}};function Kl(e,t,n){if(!t)return[];let r=[];if(typeof n==`string`?(t.minLength!==void 0&&n.length<t.minLength&&r.push(`返回值为空（要求至少 ${t.minLength} 字）`),t.pattern!==void 0&&!new RegExp(t.pattern,`u`).test(n)&&r.push(`返回值不符合声明的格式`)):r.push(`返回值不是字符串（实际类型：${typeof n}）`),r.length)throw new Gl(e,r);return r}function ql(e){let t={name:e.name,description:e.spec.description,input_schema:e.spec.parameters,...e.outputSchema?{output_schema:e.outputSchema}:{},...e.isAvailable?{isAvailable:e.isAvailable}:{}};return e.exposure===`deferred`?{...t,defer_loading:!0}:{...t,defer_loading:!1,...e.exposure===`hidden`?{hidden:!0}:{}}}function Jl(e){return e.map(({name:e,description:t,input_schema:n})=>({type:`function`,function:{name:e,description:t,parameters:n}}))}function Yl(e,t,n=[]){let r=[t,...n].map(e=>e.trim()).filter(Boolean),i=[],a=[];for(let n of Object.values(e.entries)){if(n.name===t)continue;let e=[n.name,...n.aliases||[]],o=1/0;for(let t of r)for(let n of e)(n===t||n.indexOf(t)>=0||t.indexOf(n)>=0)&&(o=Math.min(o,Math.abs(n.length-t.length)));o!==1/0&&(o<=1?i:a).push(n.name)}return{near:i,far:a}}function Xl(e,t){let n=String(t.id||``).trim();if(!n)return{error:`缺少事件 id，未操作`};let r=A(e,n,typeof t.note==`string`?t.note:void 0);return r.ok?{receipt:(r.deduped?`该事件已是关闭态：`:`已关闭：`)+r.event.id+` `+r.event.summary}:{error:`关闭失败：`+(r.reason||`未知原因`)}}function Zl(e,t){let n=String(t.id||``).trim(),r=String(t.reason||``).trim();if(!n)return{error:`缺少事件 id，未操作`};if(!r)return{error:`作废必须给出原因（保留追溯），未操作`};let i=je(e,n,r);return i.ok?{receipt:(i.deduped?`该事件已作废过：`:`已作废：`)+i.event.id+` `+i.event.summary+`（`+(i.event.voidReason||``)+`）`}:{error:`作废失败：`+(i.reason||`未知原因`)}}function Ql(e,t){let n=String(t.id||``).trim();if(!n)return{error:`缺少原事件 id，未操作`};let r=Jn(e,n,{kind:t.kind,summary:t.summary,entities:t.entities,importance:t.importance,reason:typeof t.reason==`string`?t.reason:void 0});return r.ok?{receipt:`已修订：`+r.event.id+` → `+r.revised.id+`（原记录已作废并保留追溯；新事实：`+r.revised.summary+`）`}:{error:`修订失败：`+(r.reason||`未知原因`)}}function $l(e,t){return t.action===`作废`?Zl(e,t):t.action===`修订`?Ql(e,t):{error:`action 必须是：作废/修订。`}}function eu(e){let t=We(e),n=me(e);if(!t.pending.length&&!t.hints.length&&!n.length)return`事实冲突核查：当前无待确认冲突。`;let r=[`事实冲突核查：待确认 `+t.pending.length+` 处，提示 `+t.hints.length+` 条，异常 `+n.length+` 项。`];r.push(...t.pending.map(ze));for(let e of n)r.push(`- 异常[`+e.code+`/`+e.confidence+`] `+e.subject+`：`+e.detail);for(let e of t.hints)r.push(`- 提示：`+e);return r.join(`
`)}function tu(e,t){let n={...t};if(typeof n.summary==`string`&&n.summary.includes(`
【钩子工作单】`))return{error:`事件未记录：工作单必须通过 hook 参数登记。`};let r;if(n.hook!==void 0){if(r=typeof n.summary==`string`?n.summary.trim():``,n.kind!==`foreshadow`)return{error:`事件未记录：hook 只用于 foreshadow。`};let t=dn(e,r,n.hook);if(!t.ok)return{error:`事件未记录：`+t.reason+`。`};n.summary=t.summary,n.importance=3}let i=Mt(e,{...n,source:`ai`,turn:e.messages.length});if(!i.ok)return{error:`事件未记录：`+(i.reason||`参数不合法`)};let a=i.event;return{receipt:(i.deduped?`已记过，未重复：`:`已记：`)+(r??a.summary)+ve(a)+(r?`（${a.id}；本轮正文完成后才计入工作单）`:``)}}function nu(e,t){if(!(e.eventLog&&Array.isArray(e.eventLog.events)?e.eventLog.events:[]).length)return`剧情事件为空：尚无已记录事件`;let n=t,r=typeof n.event_id==`string`?n.event_id.trim():``,i=_l(e,{event_id:r||void 0,entities:Array.isArray(n.entities)?n.entities.map(e=>String(e).trim()).filter(Boolean):void 0,entity_type:typeof n.entity_type==`string`?n.entity_type:void 0,entity_mode:n.entity_mode===`all`?`all`:`any`,kinds:Array.isArray(n.kinds)?n.kinds:void 0,kind:typeof n.kind==`string`?n.kind:void 0,keyword:typeof n.keyword==`string`?n.keyword.trim():void 0,turn_from:typeof n.turn_from==`number`?n.turn_from:void 0,turn_to:typeof n.turn_to==`number`?n.turn_to:void 0,min_importance:n.min_importance===1||n.min_importance===2||n.min_importance===3?n.min_importance:void 0,status:n.status===`void`||n.status===`closed`||n.status===`active`||n.status===`all`?n.status:n.with_void===!0?`all`:void 0,limit:typeof n.limit==`number`&&isFinite(n.limit)?Math.max(1,Math.min(50,Math.floor(n.limit))):20,sort:n.sort===`turn`?`turn`:`relevance`});if(!i.total)return`没有符合条件的剧情事件`+(i.trimmed?`（另有 `+i.trimmed+` 条早期事件已超容量裁剪、不在册）`:``);if(r||Array.isArray(n.entities)&&n.entities.length||n.kind||Array.isArray(n.kinds)&&n.kinds.length||n.keyword||n.min_importance)for(let e of i.items)e.event.extracts=(e.event.extracts||0)+1;let a=n.sort===`turn`,o=a?`按消息顺序`:`按相关度排序`,s=`符合条件的剧情事件共 `+i.total+` 条`+(i.truncated?`，显示`+(a?`最近 `:`前 `)+i.items.length+` 条`:``)+`（`+o+`；行首为事件 id，可用于 ev_close / ev_revise）：`,c=i.items.map(e=>{let t=vl(e,r?1/0:80),n=r&&cn(e.event.summary).update?.trigger;return n?`${t}｜下个条件：${n}`:t}),l=(i.longHidden?`
另有 `+i.longHidden+` 条〔长期〕重要事件未显示（受 limit 限制），可用 min_importance:3 查看长期事实`:``)+(i.trimmed?`
另有 `+i.trimmed+` 条早期事件已超容量裁剪、不在册，勿当未发生`:``);return s+`
`+c.join(`
`)+l}function ru(e,t){let n=an(e),r=String(t.category||``).trim();if(G.indexOf(r)<0)return{error:`类别必须是：`+G.join(`、`)};let i=String(t.name||``).trim(),a=n.ladders[r]||[],o=typeof t.rank==`number`&&isFinite(t.rank)?t.rank:a.reduce((e,t)=>Math.max(e,t.rank),0)+1,s=String(t.color||``).trim()||`#a9a59b`;if(!i)return{error:`档位缺少名字，未保存`};let c={name:i,rank:o,color:s};t.fx===`glow`&&(c.fx=`glow`),Array.isArray(t.tiers)&&t.tiers.length&&(c.tiers=t.tiers.map(e=>String(e)));let l=(n.ladders[r]||[]).map(e=>e.name+`（rank `+e.rank+`）`);return Zt(n,r,c),{receipt:`已立档位：`+r+`·`+i+`（rank `+o+`）`+(c.tiers?`，细分：`+c.tiers.join(`/`):``)+(l.length?`；该类别已有档位：`+l.join(`、`):``)}}function iu(e,t){let n=an(e),r=String(t.name||``).trim(),i=String(t.kind||``).trim(),a=String(t.grade||``).trim(),o=String(t.desc||``).trim();if(!r||!i||!a||!o)return{error:`条目缺少名字、类别、品级或介绍，未保存`};let s=n.entries[r];if(i!==`人物`&&(t.core!==void 0||s?.core))return{error:`只有人物条目可以带内核，未保存`};let c=s?{...s}:{name:``,kind:``,grade:``,desc:``,createdTurn:e.messages.length};c.name=r,c.kind=i,c.grade=a,c.desc=o;let l=Fn(c.kind),u=n.ladders[l],d=zt(c.grade),f=u?u.find(e=>e.name===d.big):null;if(!f)return{error:`品级「`+c.grade+`」未在「`+l+`」架上立档，请先用 tj_upsert_ladder 立档位`};if(d.tier&&!(f.tiers||[]).includes(d.tier))return{error:`细分层「`+d.tier+`」不在档位「`+f.name+`」声明的细分里（`+((f.tiers||[]).join(`/`)||`未声明细分`)+`），未保存`};if(Array.isArray(t.aliases)&&t.aliases.length&&(c.aliases=t.aliases.map(e=>String(e))),Array.isArray(t.tags)&&t.tags.length&&(c.tags=t.tags.map(e=>String(e))),t.stats&&(c.stats=t.stats),t.quote&&(c.quote=String(t.quote)),t.note&&(c.note=String(t.note)),i===`人物`&&t.core!==void 0)try{let e=Vn(s?.core,t.core);e&&(c.core=e)}catch(e){return{error:e instanceof Error?e.message:`人物内核格式不正确，未保存`}}let p=``;if(!s&&t.confirm_similarity!==!0){let{near:e,far:t}=Yl(n,c.name,c.aliases);if(e.length)return{error:`疑似已有相近条目：`+e.join(`、`)+`。若为同一对象，请改用其本名重发（同名即更新）；确属新对象则带 confirm_similarity: true 重发。未保存。`};t.length&&(p=`（提示：与已有条目 `+t.join(`、`)+` 名字相近，已按新条目保存；若为同一对象请改用其本名重发）`)}let m=!s;n.entries[c.name]=c,c.archived=!1,delete c.archivedAt;let h=(s?`已更新：`:`已注册：`)+c.name+`（`+l+`·`+c.grade+`）`;return s?.archived&&(h+=`（原已下架，本次重新上架）`),p&&(h+=p),m&&Object.values(n.entries).filter(e=>!e.archived).length>=300&&(h+=`。提醒：图鉴在架条目已达 300 张上限，请优先用 tj_delete 下架退场条目。`),{receipt:h}}function au(e,t){let n=an(e),r=String(t.name||``).trim(),i=String(t.type||``).trim();if(!r)return{error:`缺少要下架的名字，未执行`};if(i===`条目`){if(!Object.hasOwn(n.entries,r)||!n.entries[r])return{error:`图鉴中没有「`+r+`」这张条目卡，未执行`};n.entries[r]={...n.entries[r]},Qe(n,r);let t=[];for(let e of Object.values(n.status||{}))(e.relations||[]).some(e=>e.target===r)&&t.push(`状态「`+e.name+`」`);for(let e of Object.values(n.tasks||{}))(e.relations||[]).some(e=>e.target===r)&&t.push(`任务「`+e.name+`」`);let i=(e.eventLog?.events||[]).filter(e=>e.status!==`void`&&((e.entities||[]).includes(r)||(e.entities||[]).some(e=>(n.entries[r]?.aliases||[]).includes(e)))).length;return t.length||i?{receipt:`已下架归档：`+r+`（数据保留，图鉴主货架不再显示；重新注册同名即回架）。注意仍有引用：`+(t.length?t.join(`、`)+`；`:``)+(i?`相关事件 `+i+` 条`:``)+`，如需一并清理请另行处理`}:{receipt:`已下架归档：`+r+`（数据保留，图鉴主货架不再显示；重新注册同名即回架）`}}return i===`状态`?xn(n,r)?{receipt:`已删除状态：`+r}:{error:`修行状态中没有「`+r+`」，未执行`}:i===`任务`?Mn(n,r)?{receipt:`已删除任务：`+r}:{error:`任务列表中没有「`+r+`」，未执行`}:{error:`type 必须是：条目/状态/任务`}}var ou={身体:`health`,health:`health`,财产:`wealth`,wealth:`wealth`,心性:`mood`,mood:`mood`,见识:`wisdom`,wisdom:`wisdom`,关系:`bond`,bond:`bond`};function su(e){if(typeof e==`number`&&Number.isFinite(e))return e;if(typeof e==`string`&&e.trim()!==``){let t=Number(e.trim());if(Number.isFinite(t))return t}}function cu(e){return e.cultivation||={realm:``,updatedAtTurn:e.messages.length},e.cultivation}function lu(e,t){let n=String(t.name||``).trim(),r=t.value;if(!n)return{error:`缺少名字，未保存`};if(r==null||typeof r==`string`&&!r.trim())return{error:`缺少值，未保存`};let i=ou[n];if(i){let t=su(r);if(t===void 0)return{error:`「`+n+`」的值须是数字，未保存`};e.stats||={};let a=e.stats[i]??Gt[i],o=Math.max(0,Math.min(100,Math.trunc(t))),s=Math.max(a-15,Math.min(a+15,o));return e.stats[i]=s,s===o?{receipt:`已登记：`+n+` = `+s+`（修行页五维已更新）`}:{receipt:`已登记：`+n+` = `+s+`（上一值 `+a+`，要改成 `+o+`，单次变化超 ±15，已钳制；修行页五维已更新）`}}if(n===`境界`||n===`realm`){let t=String(r).trim(),[n,...i]=t.split(`·`),a=i.join(`·`).trim(),o=cu(e);return o.realm=n.trim(),a?o.realmTier=a:delete o.realmTier,o.updatedAtTurn=e.messages.length,{receipt:`已登记：境界 = `+t+`（修行页已更新）`}}if(n===`寿元`||n===`lifespan`){let t=su(r),n=cu(e);return n.lifespan=t===void 0?{note:String(r).trim()}:{span:Math.trunc(t)},n.updatedAtTurn=e.messages.length,{receipt:`已登记：寿元 = `+String(r).trim()+`（修行页已更新）`}}if(n===`年岁`||n===`年龄`||n===`age`||n===`ageYears`){let t=su(r);if(t===void 0)return{error:`「年岁」的值须是数字，未保存`};let n=cu(e);return n.ageYears=Math.trunc(t),n.updatedAtTurn=e.messages.length,{receipt:`已登记：年岁 = `+Math.trunc(t)+`（修行页已更新）`}}return n===`灵石`?{error:`灵石余额由 [账] 记：写一行 [账] 收/支即可，本工具不登记灵石。`}:{error:`只登记修行页上的项：身体、财产、心性、见识、关系、境界、寿元、年岁。「`+n+`」不在其中，未保存。`}}function uu(e,t){let n=fo(e),r=String(t.name||``).trim(),i=String(t.text||``).trim(),a=String(t.usableAt||``).trim();if(!r||!i)return{error:`灵感缺少名字或内容，未保存`};let o=!Object.hasOwn(n.entries,r);try{ho(n,{name:r,text:i,usableAt:a,createdTurn:e.messages.length})}catch(e){return{error:e instanceof Error?e.message:`灵感格式不正确，未保存`}}let s=(o?`已记灵感：`:`已更新灵感：`)+r+`（`+(a||`未写可用在哪`)+`）`;return o&&Object.keys(n.entries).length>=100&&(s+=`。提醒：灵感库已有 100 条，先用掉一些再记新的。`),{receipt:s}}function du(e,t){let n=fo(e),r=String(t.name||``).trim(),i=String(t.usedAt||``).trim();if(!r)return{error:`缺少灵感名字，未执行`};try{go(n,{name:r,usedAt:i,usedTurn:e.messages.length})}catch(e){return{error:e instanceof Error?e.message:`灵感标记失败，未执行`}}return{receipt:`已标已用：`+r+(i?`（用在：`+i+`）`:``)}}function fu(e,t){return t.action===`新增`?uu(e,t):t.action===`标已用`?du(e,t):{error:`action 必须是：新增/标已用。`}}var pu=100;function mu(e,t){let n=typeof t.book==`string`?t.book.trim():``,r=(e.phase===`life`?ua(e).chronicle:e.chronicle)??{},i=Object.hasOwn(r,n)?Es(r[n]):[];if(!i.length)return`没有「${n}」这一册。现有各册：${Object.keys(r).filter(e=>Es(r[e]).length).join(`、`)||`无（卷宗未建）`}`;let{line_from:a,line_to:o}=t;if(typeof a!=`number`||typeof o!=`number`||!Number.isSafeInteger(a)||!Number.isSafeInteger(o)||a<1||o<a||o>i.length)return`【${n}】共 ${i.length} 行。请用 line_from 和 line_to 指定有效行范围（含首尾）。`;let s=o-a+1;return s>pu?`【${n}】共 ${i.length} 行，本次要读第 ${a}–${o} 行、共 ${s} 行，超过单次最多 100 行。请分段取：把范围缩小到 100 行以内再调一次。`:`【${n}】第 ${a}–${o} 行\n`+i.slice(a-1,o).join(`
`)}function hu(e,t){let n=typeof t.category==`string`?t.category:``,r=ta(e).split(`

`).find(e=>e.startsWith(`【${n}】`));if(!r)return`该类当前无待清清单。`;let[i,...a]=r.split(`
`),o=typeof t.page==`number`&&Number.isSafeInteger(t.page)&&t.page>0?t.page:1,s=Math.ceil(a.length/12);return o>s?`超出页数，共 ${s} 页。`:`${i}（${o}/${s} 页）\n`+a.slice((o-1)*12,o*12).join(`
`)}var gu=2e3;function _u(e,t,n){let r=e.slice(t,n);return/[\uD800-\uDBFF]$/.test(r)&&(r=r.slice(0,-1)),r}function vu(e,t){let n=jt(e),r=n.length,i=typeof t.round==`number`?t.round:void 0,a=typeof t.round_from==`number`?t.round_from:void 0,o=typeof t.round_to==`number`?t.round_to:void 0,s=typeof t.page==`number`&&Number.isSafeInteger(t.page)&&t.page>0?t.page:1;if(i===void 0&&a===void 0&&o===void 0)return r?`请填 round（单轮）或 round_from/round_to（起止轮次）。轮次号见较早轮次摘要里的「第N轮」。本局共 ${r} 轮（第 1–${r} 轮）。`:`本局还没有轮次。`;let c=i===void 0?a:i,l=i===void 0?o??a:i;if(!Number.isSafeInteger(c)||!Number.isSafeInteger(l)||c<1||l<c)return`轮次号无效：round/round_from/round_to 须是 ≥1 的整数，且 round_to ≥ round_from。本局共 ${r} 轮（第 1–${r} 轮）。`;if(c>r)return`没有第 ${c} 轮。本局共 ${r} 轮（第 1–${r} 轮）。`;let u=Math.min(l,r),d=l>r?`（只要到第 ${r} 轮，本局只有 ${r} 轮）`:``,f=[];for(let t=c;t<=u;t++){let r=n[t-1],i=on(e.messages[r.userIndex])??``,a=e.messages[r.assistantIndex].content,o=i?`【第${t}轮】玩家决定：${i}\n`:`【第${t}轮】\n`;f.push(o+a)}let p=f.join(`

`),m=Math.max(1,Math.ceil(p.length/gu));if(s>m)return`超出页数，共 ${m} 页。`;let h=_u(p,(s-1)*gu,s*gu);return`【旧轮原文·${c===u?`第 ${c} 轮`:`第 ${c}–${u} 轮`}】${d}${m>1?`（第 ${s}/${m} 页）`:``}\n${h}\n\n（本段只在当轮有效；每轮必守的核心规矩已常驻上下文，无需为记住而重读。）`}function yu(e,t,n){let r=Ho(F(e.genre).id)[n.name];if(!r)return`未知工具：`+n.name;let i=typeof t.section==`string`?t.section:``;if(!i||!Object.hasOwn(r,i))return`章节不存在，可用章节：`+Object.keys(r).join(`、`);let a=r[i],o=`

（本章节当轮有效；每轮必守的核心规矩已常驻上下文，无需为记住而重读。）`;if(n.name===`read_world_logic`&&i===`术语表`){let e=typeof t.term==`string`?t.term.trim():``,n=typeof t.category==`string`?t.category.trim():``,r=wl(a,{category:n,term:e},3,4);if(r.kind===`categories`)return(r.text?r.text+`

`:``)+`【术语表】分类：
`+(r.names??[]).join(`
`)+`

要看某一类，调本工具并填 category=类名（如“灵根”）；要看某一条，填 term=词条名（如“筑基丹”）。

（本章节当轮有效；每轮必守的核心规矩已常驻上下文，无需为记住而重读。）`;if(r.kind===`entries`)return`【术语表·`+(r.sectionName??``)+`】词条：
`+(r.names??[]).join(`
`)+`

要看某一条，调本工具并填 term=词条名（如“`+(r.names?.[0]??``)+`”）。

（本章节当轮有效；每轮必守的核心规矩已常驻上下文，无需为记住而重读。）`;if(r.kind===`content`)return(r.text??``)+o;let i=e||n;return a+`

（没找到“`+i+`”，已给整章；先调本工具不填参数看分类，再填 category 点进一类、填 term 点进一条。）

（本章节当轮有效；每轮必守的核心规矩已常驻上下文，无需为记住而重读。）`}return a+o}var bu=3,xu=5;function Su(e,t){if(e.phase!==`character`)return`底牌只在创角抽取。`;let n=F(e.genre).openings,r=e.openingDraws||=[];if(r.length>=bu){let e=r[r.length-1],t=n.find(t=>t.name===e);return`本局已抽满 3 次（首抽 + 2 次重抽），以最近一次底牌为准：
【开局底牌】`+e+`
`+(t?t.text:``)}let i=e.openingRecent??[],a=n.filter(e=>!r.includes(e.name)),o=a.filter(e=>!i.includes(e.name)),s=o.length?o:a;if(!s.length)return`本题材底牌已抽完，沿用最后一张。`;let c=ir({streamId:`narrative`,eventId:`opening:`+(e.genre??`none`),attemptId:String(r.length),branchId:e.timeline?`timeline-`+e.timeline.iteration:`main`,conditionKey:s.map(e=>e.name).join(``),candidates:s,ruleVersion:`opening-draw-v1`}),l=c.outcome;return r.push(l.name),e.openingRecent=[l.name,...i.filter(e=>e!==l.name)].slice(0,xu),t?.recordRandomOutcome?.(c),`【开局底牌·第 `+r.length+` 抽】`+l.name+`
`+l.text+`
（构思不合用可再抽，本局至多 3 抽；首次人生戏兑现切入，债实际改变机会时才记硬钩子）`}var Cu=5;function wu(e){return`wanshi_identity_last_`+e}function Tu(e){try{let t=window.localStorage.getItem(wu(e));if(!t)return[];let n=JSON.parse(t);if(Array.isArray(n))return n.filter(e=>typeof e==`string`)}catch{}return[]}function Eu(e,t){try{let n=[t,...Tu(e).filter(e=>e!==t)].slice(0,Cu);window.localStorage.setItem(wu(e),JSON.stringify(n))}catch{}}function Du(e){if(e.phase!==`character`)return e.identityDraw??``;let t=e.genre,n=ut(t);if(!n||!t)return``;if(e.identityDraw)return e.identityDraw;let r=t;if(!r)return``;let i=Tu(r),a=n.options.filter(e=>!i.includes(e)),o=a.length?a:[...n.options],s=ir({streamId:`character`,eventId:`identity:`+r,attemptId:`0`,branchId:e.timeline?`timeline-`+e.timeline.iteration:`main`,conditionKey:o.join(``),candidates:o,ruleVersion:`identity-draw-v1`}).outcome;return e.identityDraw=s,Eu(r,s),s}function Ou(){let e=wn(!0);return!e?.url||!e.key||!e.model?null:{...e,size:e.size||`800x800`}}function ku(){return Tl.value&&!!Ou()}function Au(e,t,n,r,i,a){let o=r.replace(/\{[^}]*\}/g,``).trim();return`

精致中国仙侠题材二维手绘人物原画。脸部采用清楚、自然、准确的工笔式人物线描，五官与骨相可信，眼神和神态具有符合角色性格的表现力；面部有细腻、真实的灰阶明暗和适量柔和过渡，不过度写实或磨皮。头发由清晰主发束、方向明确的细发丝与适度浓淡墨层次组成。传统仙侠衣袍具有真实的内外衣结构、丰富的织物质感、自然垂坠衣褶、干笔飞白与克制的淡墨晕染；玉石、金属、丝绸和织锦材质有区别。采用协调的低至中饱和东方设色，根据角色选择墨黑、月白、银灰、灰青、黛蓝、烟紫、暗红或暖色点缀。水墨笔触表现服装、发丝和局部留白，不掩盖脸部、不把画面做成极简黑白草稿。单幅画面只画一名角色，无文字、无标志、无边框、无拼图。



`+(a.trim()||e+`（`+t+(n?`·`+n:``)+`）：`+o+(i?`。画面要点：`+i:``))+`



单人完整人物图，默认三分之四身或半身构图，完整呈现头部五官、胸前衣领与主要服饰；人物姿态自然，肩肘腕与手部结构可信。

画内没有任何文字、标签、边框、水印、拼图，没有第二个人物、影子人或倒影人物。

新角色的面部特征须与已出过图的人物大部分不同——脸型骨相、眉眼、鼻唇至少多处实质差异，不得只换发色、服装或饰品。

禁止三维建模、真人摄影、塑料皮肤、过度磨皮、脸部畸形、五官错位、额外肢体和装饰性文字。`}function ju(e,t,n){let r=an(e),i=String(t.name||``).trim(),a=r.entries[i];if(!a||a.archived)return{error:`图鉴里没有在架条目「`+i+`」，先用 tj_upsert_entry 注册再生图`};let o=Nt(e)===a;if(!o&&!it(e,a))return{error:`未达到生图门槛：需在 5 个不同剧情事件里出现过，或图鉴资料已记齐（人物九项；其他品阶、构成、来历、短板四项）。`};if(o&&a.image)return{error:`主角已有卡面图。`};a.imagePrompt=Au(a.name,a.kind,a.grade,a.desc,String(t.subject||``).trim(),String(t.profile||``).trim());let s=!o&&String(t.model_choice||``).indexOf(`次要`)>=0,c=s&&!!n.model2;a.imageModelChoice=s?`次要`:`主要`;let l=s&&!n.model2?`（未配次要模型，已用主要）`:``,u=a.image?`（该条目已有图：若玩家未点名重画，请勿重复生图）`:``;return{receipt:`已受理生图：`+i+`（`+n.size+`，`+(c?`次要模型`:`主要模型`)+l+`）`+u+`。命令已进批，生图请求待提交后发出，图成后自动上图，卡片按底纹图路数淡铺、文字压上。`}}function Mu(e,t){return{receipt:nu(Ui(e),t)}}function Nu(e){return eu(Ui(e))}function Pu(e){return vo(e)}function Fu(e,t,n){return{receipt:Su(e,n)}}function Iu(e,t){let n=Ou();return n?ju(e,t,n):{error:`画图接口未配置（与文字接口独立）。请在设置里填好画图接口地址、密钥与主要模型后重试。`}}function Lu(e,t){let n=typeof t.query==`string`?t.query:``;return ge(n)}function Ru(e,t){let n=typeof t.url==`string`?t.url:``;return be(n)}function zu(e,t,n){return Ju(t.query,n.loadedNames,F(e.genre).id,e.phase)}function Bu(e,t,n){let r=typeof t.name==`string`?t.name.trim():``,i=r?Ol(r):void 0;return i?Al(i):`技能不存在，可用技能：`+kl().join(`、`)}function Vu(){return Fl()}function Hu(e,t){let n=t.items;if(!Array.isArray(n))return{error:`打算清单须是数组，每项一句目标加状态。`};if(n.length>5)return{error:`打算最多 5 项。`};let r=new Set,i=[];for(let e of n){if(!e||typeof e!=`object`)return{error:`打算每项须是 {content, status}。`};let t=e,n=typeof t.content==`string`?t.content.trim():``,a=t.status;if(!n)return{error:`打算每项须有一句目标，不能为空。`};if(a!==`待办`&&a!==`进行中`&&a!==`已完成`)return{error:`打算状态只能是 待办/进行中/已完成。`};if(r.has(n))return{error:`打算内容不能重复：`+n+`。`};r.add(n),i.push({content:n,status:a})}e.modelPlan=i;let a=e=>i.filter(t=>t.status===e).length;return{receipt:`已更新打算：`+i.length+` 项（待办 `+a(`待办`)+` 项，进行中 `+a(`进行中`)+` 项，已完成 `+a(`已完成`)+` 项）。`}}var Uu={type:`object`,properties:Object.fromEntries(Object.entries(gt).map(([e,t])=>[e,{type:`array`,items:{type:`string`},description:t}]))},Wu={type:`object`,properties:{known:Uu,hidden:Uu},description:`人物内核。known 是主角已知的事实，hidden 是尚未知的真实图谋、秘密与恐惧。`},Gu=[{name:`read_story`,spec:{description:`【按需查阅】读取剧情规则书章节。每轮必守核心已常驻，写到哪类剧情、哪条规矩拿不准时才读本工具，结果随本次正文生成的工具回执提供。`,parameters:{type:`object`,properties:{section:{type:`string`,enum:ji,description:`章节名`}},required:[`section`]}},exposure:`direct`,scope:`只读，查剧情规则书，按需`,handler:yu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`read_plot`,spec:{description:`【按需查阅】读取剧情推动手册章节。每轮必守核心已常驻，写到哪类剧情、哪条规矩拿不准时才读本工具，结果随本次正文生成的工具回执提供。`,parameters:{type:`object`,properties:{section:{type:`string`,enum:zo,description:`章节名`}},required:[`section`]}},exposure:`direct`,scope:`只读，查剧情推动手册，按需`,handler:yu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`read_components`,spec:{description:`【按需查阅】读取交互组件手册章节（交互块协议、界面说明与《导演合同参考手册》）。冷门交互块格式、图鉴注册或导演合同拿不准时查阅，结果随本次正文生成的工具回执提供。`,parameters:{type:`object`,properties:{section:{type:`string`,enum:Ro,description:`章节名`}},required:[`section`]}},exposure:`direct`,scope:`只读，查交互组件手册，按需`,handler:yu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`read_world_logic`,spec:{description:`【按需查阅】读取《修仙世界逻辑·影响因素》章节。本轮相关的因素拿不准时才读，结果随本次正文生成的工具回执提供，当轮有效。术语表章分层浏览：不填参数先看分类（节名），填 category 点进一类看该类下的词条名，填 term 点进词条看具体内容；点名要不到给整章。`,parameters:{type:`object`,properties:{section:{type:`string`,enum:Bo,description:`章节名`},category:{type:`string`,description:`类名（如“灵根”）；只对“术语表”章有效，填了给该类下的词条名列表`},term:{type:`string`,description:`词条名（如“筑基丹”）；只对“术语表”章有效，填了给该条全文，填了找不到也给整章并注明`}},required:[`section`]}},exposure:`direct`,scope:`只读，查世界逻辑，按需`,handler:yu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`read_chronicle`,spec:{description:`【每轮按需】按卷宗索引的册名和行范围读取细节。只给册名时仅返回总行数。单次最多 100 行，超了请分段取。`,parameters:{type:`object`,properties:{book:{type:`string`,description:`卷宗索引中的册名`},line_from:{type:`integer`,minimum:1,description:`起始行号（含）`},line_to:{type:`integer`,minimum:1,description:`结束行号（含）；读单行时与起始行相同`}},required:[`book`]}},exposure:`deferred`,handler:mu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`read_history`,spec:{description:`【按需查阅】按轮次号读取旧轮原文。旧轮原文被压缩或摘要覆盖、想看原文时才调；结果只在当轮有效。轮次号见较早轮次摘要里的「第N轮」；单次最多 2000 字，超了填 page 翻页。`,parameters:{type:`object`,properties:{round:{type:`integer`,minimum:1,description:`单轮轮次号；与 round_from 二选一`},round_from:{type:`integer`,minimum:1,description:`起始轮次号（含）`},round_to:{type:`integer`,minimum:1,description:`结束轮次号（含）；不填默认等于起始轮次`},page:{type:`integer`,minimum:1,description:`页码，每页 2000 字，缺省 1`}},required:[]}},exposure:`deferred`,scope:`只读，按轮次号读旧轮原文，当轮有效`,handler:vu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`read_cleanup`,spec:{description:`仅在当轮需要核对清账事项时，分页读取对应类别，不必读完所有类别。`,parameters:{type:`object`,properties:{category:{type:`string`,enum:[`账实核对`,`死卡候选`,`待清任务`,`未入册名字`,`归档唤醒`]},page:{type:`integer`,minimum:1}},required:[`category`]}},exposure:`deferred`,handler:hu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`ev_query`,spec:{description:`查证本轮相关历史；已知事件引用用 event_id 精确查，人物/物品查找可补本地预取缺口。`,parameters:{type:`object`,properties:{event_id:{type:`string`,description:`精确的 E 开头事件引用`},entities:{type:`array`,items:{type:`string`},description:`相关实体名，展开注册别名`},entity_type:{type:`string`,enum:[`人物`,`物品`,`地点`,`任务`,`货币`,`其他`]},kinds:{type:`array`,items:{type:`string`,enum:Wn}},keyword:{type:`string`},min_importance:{type:`number`,enum:[1,2,3]},status:{type:`string`,enum:[`active`,`closed`,`void`,`all`]},sort:{type:`string`,enum:[`relevance`,`turn`],description:`相关度（默认）或消息顺序`},limit:{type:`number`,description:`缺省 20，上限 50`}},required:[]}},exposure:`direct`,scope:`查事件与事实，命中事件提取计数+1（走批提交），正文前查`,handler:Mu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1},writes:`events`},{name:`opening_draw`,spec:{description:`【构思集合】仅在创角用。程序补首抽，只有无牌或需要重抽时才调用，本局至多 3 抽，最近 5 局抽中的牌不重复。底牌只定来路与旧账，不改出身、灵根或其他创角选择，不锁路线。首次人生戏再兑现切入，债实际改变机会时用 ev_record 记 foreshadow、重要性 3，不记录牌名或未发生的结果。`,parameters:{type:`object`,properties:{},required:[]}},exposure:`deferred`,handler:Fu,phases:[`character`],outputSchema:{type:`string`,minLength:1},writes:`opening`},{name:`inspire_list`,spec:{description:`【每轮按需】读灵感库全文：未用与已用的灵感、可用在哪、用在哪。未用的每轮已在上下文里列出，不必每轮重读；想看已用的、或核对全文时再读。`,parameters:{type:`object`,properties:{},required:[]}},exposure:`deferred`,handler:Pu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`ev_record`,spec:{description:`登记本轮确已发生的事实，不登记计划、推测或重复事实。钩子工作单用 foreshadow / 3；只在正文会写出的真实变化时登记。`,parameters:{type:`object`,properties:{kind:{type:`string`,enum:Wn},summary:{type:`string`,description:`一句话事实，钩子须写明这条线实际改变了什么或如何了结`},entities:{type:`array`,items:{type:`string`}},importance:{type:`number`,enum:[1,2,3]},hook:{type:`object`,properties:{action:{type:`string`,enum:[`开局债`,`已亮相硬钩`,`有推进`,`已兑现`,`放弃`,`失效`]},ref:{type:`string`,description:`推进或结案必填：工作单原始 E 引用`},trigger:{type:`string`,description:`新开或推进必填：下一个剧情条件或相对已完成的正文轮数，不报精确游戏日`}},required:[`action`]}},required:[`kind`,`summary`]}},exposure:`direct`,scope:`写事件，只记正文里已发生的事实`,handler:tu,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^(?:已记|已记过，未重复)：\\s*\\S`},writes:`events`},{name:`tj_upsert_ladder`,spec:{description:`【落笔集合】图鉴：为某类别立梯子（立品阶梯子，大档+细分层）。条目品级只能引用已立档位。rank 不填取该类别已有最大 rank +1（没有则 1）；color 不填默认 #a9a59b。`,parameters:{type:`object`,properties:{category:{type:`string`,enum:[...G],description:`类别`},name:{type:`string`,description:`档位名，如 凡品、仙真`},rank:{type:`number`,description:`位次，数值越大越高；不填取该类别已有最大 rank +1`},color:{type:`string`,description:`十六进制色，如 #a9a59b；不填默认 #a9a59b`},tiers:{type:`array`,items:{type:`string`},description:`可选细分层，从低到高`},fx:{type:`string`,enum:[`glow`],description:`可选特效，仅 glow，留给最高档`}},required:[`category`,`name`]}},exposure:`deferred`,handler:ru,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^已立档位：\\S[\\s\\S]*·\\S[\\s\\S]*（rank -?\\d+(?:\\.\\d+)?(?:e[+-]\\d+)?）`},writes:`tujian`},{name:`tj_upsert_entry`,spec:{description:`【落笔集合】图鉴：注册条目。品级须已立档，否则打回。先写完正文再注册，只注正文里写出的、重要且会再登场的对象。同名沿用正名、别名写进 aliases；内核六项只给主要人物，已知的放 known，未知的放 hidden。人物介绍只写三样：他是谁、长什么样、跟主角什么关系。物品类 desc 写清六样：名字、品级、类型（是什么东西，按题材来）、效果（带数字，写具体数字）、使用条件（要什么才能用）、背景（一两句，哪里来的、有什么来历），缺项打回。组织写清名字、等级、人数、是干嘛的、地点分布、内部关系、主营方向。地点写清名字、是什么地方、跟主角什么关系、有什么特别的。一个东西只注册一次，已注册过的下属、附属不再单独注册。`,parameters:{type:`object`,properties:{name:{type:`string`,description:`条目名`},kind:{type:`string`,description:`类别：人物/丹药/法宝/剑/阵法/功法/符箓/灵兽/材料/货币/宗门/地点`},grade:{type:`string`,description:`品级，形如 凡品 或 凡品·中品`},desc:{type:`string`,description:`介绍，可用 {文字|品级} 或 {文字|#色值} 上色标记`},aliases:{type:`array`,items:{type:`string`},description:`可选别名，正文里别名同样点亮`},core:Wu,confirm_similarity:{type:`boolean`,description:`相似名确认：回执提示疑似重复后，确属新对象则带本参数重发`}},required:[`name`,`kind`,`grade`,`desc`]}},exposure:`direct`,scope:`写图鉴，正文写完后才注册，只注重要且会再登场的`,handler:iu,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^(?:已注册|已更新)：\\S[\\s\\S]*（\\S+·\\S[\\s\\S]*）`},writes:`tujian`},{name:`tj_delete`,spec:{description:`【落笔集合】图鉴下架：人物退场、物品耗损易主、任务完结时调用。条目移入归档区（数据保留可查，图鉴主货架不再显示，重新注册同名即回架）；状态与任务直接删除。`,parameters:{type:`object`,properties:{name:{type:`string`,description:`要下架的名字（条目名/状态名/任务名）`},type:{type:`string`,enum:[`条目`,`状态`,`任务`],description:`下架对象类型`}},required:[`name`,`type`]}},exposure:`deferred`,handler:au,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^(?:已下架归档：\\S[\\s\\S]*（数据保留，|已删除(?:状态|任务)：\\S)`},writes:`tujian`},{name:`tj_upsert_state`,spec:{description:`【落笔集合】修行：登记修行页上的值，登完修行页上立刻看得见。同名即更新。只两个字段：name 项名，value 值。只登这 8 项：五维（身体、财产、心性、见识、关系，填数字）；境界（填文字如 筑基·中期）；寿元（填数字年数或文字说明）；年岁（填数字）。灵石余额由 [账] 记，不走这个工具；任务（修行目标、悬念）不再走这个工具。`,parameters:{type:`object`,properties:{name:{type:`string`,description:`项名：身体/财产/心性/见识/关系/境界/寿元/年岁`},value:{type:`string`,description:`当前值：数字（如 62）或文字（如 筑基·中期）`}},required:[`name`,`value`]}},exposure:`direct`,scope:`写修行页的值，只登修行页上有的项`,handler:lu,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^已登记：\\S[\\s\\S]* = \\S`},writes:`cultivation`},{name:`inspire`,spec:{description:`【落笔集合】灵感库：AI 自己管的点子库，不限题材。action 取 新增/标已用：新增是想到好点子就记，填 text（一句具体带钩子的情形，不是空泛点子）与 usableAt（可用在哪，哪段、哪种场面），同名即更新内容、不改状态；标已用是把一条已写进正文的灵感标为已用，填 usedAt（用在哪，章节/场面），只标真正写进正文的，别提前标。`,parameters:{type:`object`,properties:{name:{type:`string`,description:`灵感短名，如 灵感3，自拟`},action:{type:`string`,enum:[`新增`,`标已用`],description:`记一条新灵感，还是把一条已用的标为已用`},text:{type:`string`,description:`灵感内容，一句具体带钩子的情形（照种子格式）；action=新增时填`},usableAt:{type:`string`,description:`可用在哪，哪段、哪种场面；action=新增时填`},usedAt:{type:`string`,description:`用在哪，章节/场面；action=标已用时填`}},required:[`name`,`action`]}},exposure:`direct`,scope:`写灵感库，只记带钩子的新点子或标已用`,handler:fu,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^(?:已记灵感|已更新灵感|已标已用)：\\S`},writes:`inspirations`},{name:`ev_close`,spec:{description:`剧情事件收束：把仍有效的事件标记为已了结——任务最终完成、约定履行、伏笔揭晓。关闭不删除历史，仍可查询。`,parameters:{type:`object`,properties:{id:{type:`string`,description:`事件 id`},note:{type:`string`,description:`可选一句收束说明`}},required:[`id`]}},exposure:`deferred`,handler:Xl,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^(?:已关闭|该事件已是关闭态)：\\S[\\s\\S]* \\s*\\S`},writes:`events`},{name:`ev_revise`,spec:{description:`剧情事件纠错：发现记录本身有误时使用。action 取 作废/修订：作废是无更正事实时用，不物理删除，保留作废原因、时间与原 id，作废为终态不可逆，reason 必填；修订是知道正确事实时用，原事件作废并留追溯，同时写入一条正确的新事件（追加式修订，不覆盖历史），summary 必填，kind/entities/importance 可选填更正后的值。`,parameters:{type:`object`,properties:{id:{type:`string`,description:`事件 id`},action:{type:`string`,enum:[`作废`,`修订`],description:`作废还是修订`},reason:{type:`string`,description:`作废原因（action=作废时必填，保留追溯）或修订原因（可选）`},kind:{type:`string`,enum:Wn,description:`更正后的事件类型；action=修订时可选`},summary:{type:`string`,description:`更正后的一句话事实简述；action=修订时必填`},entities:{type:`array`,items:{type:`string`},description:`可选更正后的相关实体名`},importance:{type:`number`,enum:[1,2,3],description:`可选重要性`}},required:[`id`,`action`]}},exposure:`deferred`,handler:$l,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^(?:(?:已作废|该事件已作废过)：\\S[\\s\\S]* [\\s\\S]+（[\\s\\S]+）|已修订：\\S[\\s\\S]* → E[0-9a-z]+（原记录已作废并保留追溯；新事实：\\s*\\S[\\s\\S]*）)$`},writes:`events`},{name:`ev_conflict`,spec:{description:`事实冲突核查：列出当前事实投影中无法自动判定的待确认冲突、伏笔揭晓提示与异常。配合 ev_revise / ev_close 处理。`,parameters:{type:`object`,properties:{},required:[]}},exposure:`deferred`,handler:Nu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`tj_generate_image`,spec:{description:`【落笔集合】图鉴生图：为已注册条目生成卡面图（深度画图接口，与文字接口独立）。profile 按图鉴注册的九项逐项给实际内容，不用谁都能套的泛词；新角色面部特征须与已出过图的人物大部分不同；条目已有图且玩家未点名重画时不重复调用。画图分主要／次要两档：重要角色用主要，次要人物、路人用次要；不填默认主要。`,parameters:{type:`object`,properties:{name:{type:`string`,description:`已注册条目名`},profile:{type:`string`,description:`人物资料，像写小说一样写一个具体的人，按九项逐项给实际内容：性别／年龄及外貌年龄／脸型与五官／发型与发色／体态／服饰／随身配件／人物气质／当前伤势或特殊状态`},subject:{type:`string`,description:`可选画面要点：姿态、持物、场景氛围等补充`},model_choice:{type:`string`,enum:[`主要`,`次要`],description:`画图模型档位：主要＝深度更强（重要角色），次要＝深度更弱、更省钱（次要角色）。缺省主要`}},required:[`name`]}},exposure:`deferred`,handler:Iu,phases:[`character`,`life`],isAvailable:ku,outputSchema:{type:`string`,minLength:1},writes:`tujian`},{name:`web_search`,spec:{description:`【按需查阅】联网搜索：查本轮剧情需要的现实事实（人名、地名、典故、物价、习俗）。只在故事里要用到、且本地规则书里没有时才用；搜到的只作参考，写进正文前先核对，不直接当设定。未接入搜索引擎时不开放调用。`,parameters:{type:`object`,properties:{query:{type:`string`,description:`要查的问题，一句话`}},required:[`query`]}},exposure:`deferred`,scope:`只读，查网上公开事实，按需`,handler:Lu,phases:[`character`,`life`],isAvailable:Zn,outputSchema:{type:`string`,minLength:1}},{name:`read_link`,spec:{description:`【按需查阅】读链接：读一个网页的正文，取回可用的事实。只在联网搜索给出的链接需要展开时才用；读到的只作参考，写进正文前先核对。未接入读链引擎时不开放调用。`,parameters:{type:`object`,properties:{url:{type:`string`,description:`要读的网页地址`}},required:[`url`]}},exposure:`deferred`,scope:`只读，读一个网页正文，按需`,handler:Ru,phases:[`character`,`life`],isAvailable:pe,outputSchema:{type:`string`,minLength:1}},{name:Bl,spec:{description:`按工具名或描述查找工具的完整用法：纠错、结案、作废、立梯子、下架、生图、重抽、灵感列表都在后面。返回完整定义；直接按名调也行，不用先搜。`,parameters:{type:`object`,properties:{query:{type:`string`,description:`工具名或描述中的关键词`}},required:[`query`]}},exposure:`direct`,scope:`只读，按名搜工具，拿完整用法`,handler:zu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1,pattern:`^\\[[\\s\\S]*\\]$`}},{name:`read_skill`,spec:{description:`按名读一个技能的正文：写打斗、写对话、写悬念。技能只给名与一句话描述常驻提示词，正文读到后当轮有效，写正文时照着用。`,parameters:{type:`object`,properties:{name:{type:`string`,enum:[`写打斗`,`写对话`,`写悬念`],description:`技能名`}},required:[`name`]}},exposure:`direct`,scope:`只读，按名读一个技能的正文，当轮有效`,handler:Bu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`get_context_remaining`,spec:{description:`【按需自查】查本轮上下文还剩多少 token：想得太多、调得太多之前先查剩余额度，剩得少就收着写、优先写出正文。算不出来时明确返回 unknown，不编数字。`,parameters:{type:`object`,properties:{},required:[]}},exposure:`direct`,scope:`只读，查本轮上下文剩余额度`,handler:Vu,phases:[`character`,`life`],outputSchema:{type:`string`,minLength:1}},{name:`plan_update`,spec:{description:`列自己的打算：每项一句目标加状态（待办/进行中/已完成），整表替换，每圈可更新；清单随存档走，下一轮能看到上一轮的打算。`,parameters:{type:`object`,properties:{items:{type:`array`,items:{type:`object`,properties:{content:{type:`string`,description:`一句目标`},status:{type:`string`,enum:[`待办`,`进行中`,`已完成`],description:`状态`}},required:[`content`,`status`]},description:`打算清单，最多 5 项；空数组清掉打算`}},required:[`items`]}},exposure:`direct`,scope:`写打算，列本轮要做的事、自己打勾`,handler:Hu,phases:[`character`,`life`],outputSchema:{type:`string`,pattern:`^已更新打算：[0-9]+ 项`},writes:`plan`}],Ku=new Wl;for(let e of Gu)Ku.register(e);function qu(e){return vt(e)?void 0:e}function Ju(e,t,n,r){let i=Ku.search(e,{scope:qu(n),phase:r,loadedNames:t});return JSON.stringify(Jl(i.map(ql)))}var Yu=Gu.map(ql),Xu=Object.fromEntries(Gu.map(e=>[e.name,e.phases])),Zu=_[`35k`],Qu=St;function $u(){let e=[],t=!1;return{ctx:{deferContext(t){typeof t==`string`&&t.trim()&&e.push(t)},concludeTurn(){t=!0}},deferredContexts:e,isConcluded:()=>t}}function ed(e){return`${e.reason}\n${JSON.stringify(e)}`}function td(e){return e.length<=Zu?{text:e,truncated:!1}:{text:e.slice(0,Qu)+`\n…（回执共 ${e.length} 字，已截断，只取前 ${Qu} 字；写入的状态已按完整回执结算）`,truncated:!0}}function nd(e){let t=e.bus??rl(),{guard:n,dispatch:r,autoLoad:i}=e,a=e.repeatReminder??new fl;function o(e){let t=c(e),n=a.observe(e.name,e.args);return n===null?t:Object.freeze({...t,reminder:n})}function s(){a.reset()}function c(e){let{state:a,name:o,args:s}=e,c=F(a.genre).id,l={name:o,args:s&&typeof s==`object`&&!Array.isArray(s)?s:{},...e.callId===void 0?{}:{callId:e.callId},genre:c,phase:a.phase},u=e=>Object.freeze({receipt:e.receipt,...e.denied===void 0?{}:{denied:e.denied},invalidOutput:e.invalidOutput,cancelled:e.cancelled??!1,blocked:e.blocked??!1,truncated:!1,ms:0,deferredContexts:[],concludesTurn:!1});if(!vt(c)&&!Vl.has(o))return u({receipt:`本局题材不提供此工具。`,invalidOutput:!0});if(e.allowedNames&&!e.allowedNames.has(o)){let t=i?.(o,c,a.phase);if(t===`ok`)e.loadedNames?.add(o);else{let e={name:o,code:`UNKNOWN_TOOL`,reason:t===`phase-denied`?`本阶段不提供此工具：`+o+`。`:`未知工具：`+o+`，请核对工具名称。`};return x({receipt:ed(e),denied:e,invalidOutput:!1})}}let d=t.runPreToolUse(l);if(d.kind===`deny`){let e={name:o,code:d.info?.code??`INVALID_ARGS`,reason:d.reason};return x({receipt:ed(e),denied:e,invalidOutput:!1})}if(d.kind===`cancel`)return x({receipt:`工具调用已取消。`,invalidOutput:!1,cancelled:!0});if(d.kind===`ask`){let e={name:o,code:`APPROVAL_UNAVAILABLE`,reason:`工具 "${o}" 需要审批，但没有可用的审批通道。`};return x({receipt:ed(e),denied:e,invalidOutput:!1})}let f=o===`tj_generate_image`?Ou():null,p=n(o,s,f,c);if(p)return x({receipt:ed(p),denied:p,invalidOutput:!1});let m=performance.now(),h=$u(),g=r({state:a,name:o,args:s,loadedNames:e.loadedNames,toolCtx:h.ctx}),_=performance.now()-m,v=[...h.deferredContexts],y=h.isConcluded()&&!g.invalidOutput,b=x({receipt:g.receipt,invalidOutput:g.invalidOutput,deferredContexts:v,concludesTurn:y,...g.outcomes===void 0?{}:{outcomes:g.outcomes}});return Object.freeze({...b,ms:_});function x(e){let n=t.runPostToolUse(l,e),r=e.receipt,i=!1,a=!1;if(n.kind===`block`?(r=n.feedback,i=!0):n.content!==void 0&&(r=n.content),!i){let e=td(r);r=e.text,a=e.truncated}return Object.freeze({receipt:r,...e.denied===void 0?{}:{denied:e.denied},invalidOutput:e.invalidOutput,cancelled:e.cancelled??!1,blocked:i,truncated:a,ms:0,deferredContexts:e.deferredContexts??[],concludesTurn:e.concludesTurn??!1,...e.outcomes===void 0?{}:{outcomes:e.outcomes}})}}return{bus:t,run:o,resetRepeatReminder:s}}var rd=new Map([[`tj_generate_image`,(e,t)=>{if(typeof e.name!=`string`||!e.name.trim())return{code:`INVALID_ARGS`,reason:`name 必须是非空条目名。`};if(!t)return{code:`IMAGE_API_UNCONFIGURED`,reason:`画图接口未配置（与文字接口独立）。请在设置里填好画图接口地址、密钥与主要模型后重试。`};if(!ku())return{code:`IMAGE_API_UNCONFIGURED`,reason:`自动生图未启用，未受理生图请求。`}}],[`tj_upsert_entry`,e=>{if(typeof e.name!=`string`||!e.name.trim()||[`待定`,`无`].includes(e.name.trim()))return{code:`INVALID_ARGS`,reason:`条目名不能是“待定”/“无”/空，等定下来再注册。`};if(typeof e.desc==`string`&&e.desc.includes(`待玩家确认`))return{code:`INVALID_ARGS`,reason:`介绍含“待玩家确认”，等定下来再注册。`}}],[`ev_record`,e=>{if(typeof e.kind!=`string`||!Wn.includes(e.kind.trim()))return{code:`INVALID_ARGS`,reason:`事件未记录：kind 必须是：`+Wn.join(`/`)};if(typeof e.summary!=`string`||!e.summary.trim())return{code:`INVALID_ARGS`,reason:`事件未记录：summary 必须是非空事实简述。`}}],[`ev_close`,e=>{if(typeof e.id!=`string`||!e.id.trim())return{code:`INVALID_ARGS`,reason:`缺少事件 id，未操作`}}],[`ev_revise`,e=>{if(typeof e.id!=`string`||!e.id.trim())return{code:`INVALID_ARGS`,reason:`缺少事件 id，未操作`};if(e.action!==`作废`&&e.action!==`修订`)return{code:`INVALID_ARGS`,reason:`action 必须是：作废/修订。`};if(e.action===`作废`&&(typeof e.reason!=`string`||!e.reason.trim()))return{code:`INVALID_ARGS`,reason:`作废必须给出原因（保留追溯），未操作`};if(e.action===`修订`&&(typeof e.summary!=`string`||!e.summary.trim()))return{code:`INVALID_ARGS`,reason:`修订必须给出更正后的一句话事实简述，未操作`}}]]),id=new Set(Gu.map(e=>e.name));function ad(e){return id.has(e.name)&&Ku.view(void 0).get(e.name)===e}function od(e,t,n,r){let i=t&&typeof t==`object`&&!Array.isArray(t)?t:void 0;if(/submit.?intent/i.test(e)||e===`落笔定命`||e===`确认行动`||i&&(Object.hasOwn(i,`submitIntent`)||i.action===`submitIntent`))return{name:e,code:`INTENT_FORBIDDEN`,reason:`玩家意图只能由玩家真实操作经意图路由提交，模型工具不得冒充。`};let a=Ku.get(e,qu(r));if(!a)return{name:e,code:`UNKNOWN_TOOL`,reason:`未知工具：请核对工具名称。`};if(a.writes&&!ad(a))return{name:e,code:`UNREGISTERED_WRITE_TOOL`,reason:`工具 ${e} 是未登记的写工具，未接管前禁写：请先登记并接管再调用。`};if(!t||typeof t!=`object`||Array.isArray(t))return{name:e,code:`INVALID_ARGS`,reason:`工具参数必须是 JSON 对象。`};let o=t,s=rd.get(e)?.(o,n);if(s)return{name:e,...s};let{required:c,properties:l}=a.spec.parameters;for(let t of c??[]){let n=l?.[t]?.type,r=o[t];if(!Object.hasOwn(o,t)||n===`string`&&typeof r!=`string`||n===`number`&&(typeof r!=`number`||!Number.isFinite(r)))return{name:e,code:`INVALID_ARGS`,reason:`缺少必要参数或类型不正确：${t}。`}}}function sd(e,t){let n={...e},r=t===`tujian`||t===`both`?e.tujian:void 0;if(r&&typeof r==`object`){let{ladders:e,entries:t,status:i,tasks:a}=r;n.tujian={...r,ladders:e&&Object.fromEntries(Object.entries(e).map(([e,t])=>[e,Array.isArray(t)?t.map(e=>ot(e)):t])),entries:t&&Object.fromEntries(Object.entries(t).map(([e,t])=>[e,ot(t)])),status:i&&Object.fromEntries(Object.entries(i).map(([e,t])=>[e,ot(t)])),tasks:a&&Object.fromEntries(Object.entries(a).map(([e,t])=>[e,ot(t)]))}}let i=t===`cultivation`?e.stats:void 0;i&&typeof i==`object`&&(n.stats=ot(i));let a=t===`cultivation`?e.cultivation:void 0;a&&typeof a==`object`&&(n.cultivation=ot(a));let o=n.tujian,s=t===`inspirations`?e.inspirations:void 0;s&&typeof s==`object`&&(n.inspirations={...s,entries:s.entries?Object.fromEntries(Object.entries(s.entries).map(([e,t])=>[e,ot(t)])):{}});let c=n.inspirations,l=t===`events`||t===`both`?e.eventLog:void 0,u=new Map;l&&Array.isArray(l.events)&&(n.eventLog={...l,events:l.events.filter(un).map(e=>{let t=ot(e);return u.set(t,e),t})});let d=t===`plan`?e.modelPlan:void 0;d!==void 0&&(n.modelPlan=ot(d));let f=t===`opening`?e.openingDraws:void 0;f!==void 0&&(n.openingDraws=[...f]);let p=t===`opening`?e.openingRecent:void 0;return p!==void 0&&(n.openingRecent=[...p]),{draft:n,commit(){if((t===`tujian`||t===`both`)&&n.tujian&&(r&&n.tujian===o?Object.assign(r,n.tujian):e.tujian=n.tujian),t===`inspirations`&&n.inspirations&&(s&&n.inspirations===c?Object.assign(s,n.inspirations):e.inspirations=n.inspirations),t===`cultivation`&&(n.stats&&(e.stats=n.stats),n.cultivation!==void 0&&(e.cultivation=n.cultivation)),t===`plan`&&n.modelPlan!==void 0&&(e.modelPlan=n.modelPlan),t===`opening`&&(n.openingDraws!==void 0&&(e.openingDraws=n.openingDraws),n.openingRecent!==void 0&&(e.openingRecent=n.openingRecent)),(t===`events`||t===`both`)&&n.eventLog!==l&&n.eventLog){let t=n.eventLog.events.map(e=>{let t=u.get(e);if(!t)return e;for(let n of Object.keys(t))Object.hasOwn(e,n)||Reflect.deleteProperty(t,n);return Object.assign(t,e)});l&&Array.isArray(l.events)?l.events=t:e.eventLog={...n.eventLog,events:t}}(t===`events`||t===`both`)&&cd(n,e)}}}function cd(e,t){let n=Dn(e);if(n){for(let e of n.drafts){let n=e.draft,r=n.participants,i=r&&r.known?r.value:[],a=i.filter(e=>e.role===`mentioned`&&e.rawName).map(e=>e.rawName),o=i.filter(e=>e.role===`person`&&e.entityId.known===!0).map(e=>e.entityId.value),s=(n.sourceRefs??[])[0];Rt(t,{legacyId:e.legacyId,kind:n.kind,summary:n.fact.summary,source:s?.trust===`host`?`auto`:`ai`,...a.length?{entities:a}:{},...o.length?{personIds:o}:{},turn:n.turn??0,at:n.at??Date.now(),...e.revisesLegacyId?{revisesLegacyId:e.revisesLegacyId}:{},...n.status===`closed`||n.status===`void`?{status:n.status,lifecycleOperator:n.lifecycle?.operator,lifecycleReason:n.lifecycle?.reason}:{}})}for(let e of n.spans)Kt(t,e);for(let e of n.notes)hn(t,e.move,e.turn)}}function ld(e,t,n,r,i){let a=F(e.genre).id,o=n,s=Ku.get(t,qu(a)),c=$u(),l=[],u={name:t,loadedNames:r,deferContext:e=>{c.ctx.deferContext(e),i?.deferContext(e)},concludeTurn:()=>{c.ctx.concludeTurn(),i?.concludeTurn()},recordRandomOutcome:e=>{l.push(e)}},d=(e,t,n)=>({receipt:e,invalidOutput:t,deferredContexts:[...c.deferredContexts],concludesTurn:n&&c.isConcluded(),outcomes:n?[...l]:[]});if(!s)return d(`未知工具：`+t,!1,!1);if(s.writes){let n=Yu.find(e=>e.name===t)?.output_schema,{draft:r,commit:i}=sd(e,s.writes),a=s.handler(r,o,u);if(typeof a==`string`)return d(`工具执行失败：返回值不符合输出契约，未写入状态。`,!0,!1);if(typeof a?.error==`string`)return d(a.error,!1,!1);let c=a?.receipt;if(n===void 0)return d(`工具执行失败：返回值不符合输出契约，未写入状态。`,!0,!1);try{Kl(t,n?.type===`string`?n:{type:`string`},c)}catch(e){if(e instanceof Gl)return d(`工具执行失败：返回值不符合输出契约，未写入状态。`,!0,!1);throw e}return i(),d(c,!1,!0)}let f=s.handler(e,o,u),p=Yu.find(e=>e.name===t)?.output_schema;try{Kl(t,p,f)}catch(e){if(e instanceof Gl)return d(`工具执行失败：返回值不符合输出契约（${t}）：${e.violations.join(`；`)}`,!0,!1);throw e}let m=f;return d(s.outputRender?s.outputRender(o,m):m,!1,!0)}function ud(e){return nd({...e===void 0?{}:{bus:e},guard:od,autoLoad:(e,t,n)=>dd(e,t,n),dispatch:({state:e,name:t,args:n,loadedNames:r,toolCtx:i})=>ld(e,t,n,r,i)})}function dd(e,t,n){let r=Ku.definitions(qu(t)).find(t=>t.name===e);return!r||r.exposure===`hidden`?`unknown`:md(e,n)?`ok`:`phase-denied`}function fd(e,t,n={},r,i,a,o){let s=ud().run({state:e,name:t,args:n,loadedNames:r,allowedNames:o});return s.denied&&i?.(s.denied),s.invalidOutput&&a?.(),s.receipt}var pd=[`read_story`,`read_plot`,`read_components`,`read_world_logic`,`read_skill`];function md(e,t){if(t===void 0)return!0;let n=Xu[e];return Array.isArray(n)&&n.includes(t)}function hd(e,t=`xianxia`,n){let r=Ku.resolve({scope:qu(t),phase:n,loadedNames:e}).registrations().map(ql);return{tools:Jl(r),names:new Set(r.map(e=>e.name))}}function gd(e=`xianxia`,t){let n=qu(e);return[...Ku.view(n).values()].filter(e=>e.exposure===`direct`&&(t===void 0||e.phases.includes(t))).map(e=>({name:e.name,scope:_d(e)}))}function _d(e){let t=e.phases.includes(`character`),n=e.phases.includes(`life`),r=t&&n?`创角/人生`:t?`仅创角`:n?`仅人生`:`无阶段`;return`${e.scope??vd(e)}；${r}`}function vd(e){switch(e.writes){case`events`:return`写事件`;case`tujian`:return`写图鉴`;case`both`:return`写图鉴与事件`;case`inspirations`:return`写灵感库`;case`cultivation`:return`写修行页`;case`plan`:return`写打算`;case`opening`:return`抽底牌`;default:return`只读，按需`}}function yd(e){return{emit(t){switch(t.kind){case`text-delta`:e.onTextDelta?.(t.text);break;case`reasoning-delta`:e.onReasoningDelta?.(t.text);break;case`tool-arg-delta`:e.onToolArgDelta?.(t);break;case`tool-call-done`:e.onToolCallDone?.(t);break;case`completed`:e.onCompleted?.(t)}}}}var bd=class{calls=new Map;finished=!1;add(e){if(this.finished)throw Error(`tool delta after finish`);if(!Number.isSafeInteger(e.index)||e.index<0)throw Error(`invalid tool index`);if([e.id,e.name,e.args].some(e=>e!==void 0&&typeof e!=`string`))throw Error(`invalid tool delta`);let t=this.calls.get(e.index)??{name:``,args:``};if(e.id&&t.id&&e.id!==t.id)throw Error(`tool id changed within call`);return e.id&&(t.id=e.id),e.name&&(t.name+=e.name),e.args&&(t.args+=e.args),this.calls.set(e.index,t),[]}finish(){if(this.finished)return[];let e=new Set,t=[];for(let[n,r]of[...this.calls].sort((e,t)=>e[0]-t[0])){if(!r.name)throw Error(`tool name missing`);if(r.id&&e.has(r.id))throw Error(`duplicate tool id`);r.id&&e.add(r.id),t.push({kind:`tool-call-done`,index:n,id:r.id,name:r.name,args:r.args})}return this.finished=!0,t}getCall(e){let t=this.calls.get(e);return t&&{...t}}get hasCalls(){return this.calls.size>0}get completedCalls(){return[...this.calls].sort((e,t)=>e[0]-t[0]).filter(([,e])=>e.name).map(([e,t])=>({index:e,id:t.id,name:t.name,args:t.args}))}};function xd(e){return e.hasPendingTools?`run-tools`:e.hasFinalAnswer?`end`:`error-no-answer`}var Sd={maxNoProgressSteps:3};function Cd(e){let{result:t,outcome:n,toolCalls:r,hasProseLine:i}=e;return t===`delivered`||t===`progress`||n===`protocol-downgrade`?t:r===0&&!i?`no-progress`:t}var wd={"no-progress":`连续多圈没有推进`,"tool-limit":`本圈工具调用过多`,cumulative:`累计用量超预算`},Td=class extends Error{reason;constructor(e){super(`kernel-budget-stop:`+e),this.name=`BudgetStopError`,this.reason=e}},Ed={action:`continue`},Dd=new Set([`read_story`,`read_plot`,`read_components`,`read_world_logic`]);function Od(e){return Dd.has(e)}var kd=65536,Ad=32;function jd(e){if(!e.staticEvidenceScope||!Od(e.name)||e.args.length>2048||e.result.length>16384)return null;try{let t=JSON.parse(e.args);if(!t||typeof t!=`object`||Array.isArray(t))return null;let n=e=>typeof e==`number`?Number.isFinite(e):typeof e==`object`&&e?Object.values(e).every(n):!0;return n(t)?JSON.stringify([e.name,cl(t),e.result]):null}catch{return null}}var Md=class{cfg;stepIndex=-1;stepProduced=!1;noProgressStreak=0;currentTools=[];previousTools=[];toolCallsTotal=0;stepReasoningChars=0;stepProseChars=0;stepRequestedTools=0;staticReadSeen=new Set;staticReadChars=0;staticReadScope;staticReadStreak=0;lastStaticReadObservation;get staticReadObservation(){return this.lastStaticReadObservation}resetStaticReads(){this.staticReadSeen.clear(),this.staticReadChars=0,this.staticReadScope=void 0,this.staticReadStreak=0,this.lastStaticReadObservation=void 0}observeStaticReadBatch(e){this.lastStaticReadObservation=void 0;let t=this.currentTools,n=t[0]?.staticEvidenceScope;if(e!==`progress`||this.stepProseChars!==0||!n||!t.length||this.stepRequestedTools!==t.length||t.length>Ad||t.some(e=>e.staticEvidenceScope!==n)){this.resetStaticReads();return}n!==this.staticReadScope&&this.resetStaticReads(),this.staticReadScope=n;let r=t.map(jd);if(r.some(e=>e===null)){this.resetStaticReads();return}let i=[...new Set(r.filter(e=>!this.staticReadSeen.has(e)))],a=i.reduce((e,t)=>e+t.length,0);if(this.staticReadSeen.size+i.length>Ad||this.staticReadChars+a>kd)this.resetStaticReads();else{this.staticReadStreak=i.length===0?this.staticReadStreak+1:0;for(let e of i)this.staticReadSeen.add(e);this.staticReadChars+=a,this.staticReadStreak>=2&&(this.lastStaticReadObservation={consecutiveBatches:this.staticReadStreak,calls:t.length,receiptChars:t.reduce((e,t)=>e+t.result.length,0)})}}constructor(e={}){this.cfg={...Sd,...e}}beginStep(e,t){return this.noProgressStreak>=this.cfg.maxNoProgressSteps?{action:`stop`,reason:`no-progress`}:(e!==this.stepIndex+1&&this.resetStaticReads(),this.lastStaticReadObservation=void 0,this.stepRequestedTools=0,this.stepIndex=e,this.stepProduced=!1,this.currentTools=[],this.stepReasoningChars=0,this.stepProseChars=0,Ed)}observe(e,t){return e.kind===`reasoning`?this.stepReasoningChars+=e.chars:e.kind===`prose`?(this.stepProseChars+=e.chars,this.stepProduced=!0):e.kind===`tool-call`?this.stepProduced=!0:(this.stepProduced=!0,this.currentTools.push({name:e.name,args:e.args,result:e.result,staticEvidenceScope:e.staticEvidenceScope})),Ed}reserveTools(e,t){return this.toolCallsTotal+=e,this.stepRequestedTools+=e,Ed}endStep(e,t){this.observeStaticReadBatch(e);let n=e;return n===`progress`&&this.currentTools.length>0&&this.previousTools.length>0&&this.currentTools.every(e=>this.previousTools.some(t=>t.name===e.name&&t.args===e.args&&t.result===e.result))&&(n=`no-progress`),n===`progress`||n===`delivered`?this.noProgressStreak=0:n===`no-progress`&&(this.noProgressStreak+=1),this.previousTools=this.currentTools,this.currentTools=[],this.noProgressStreak>=this.cfg.maxNoProgressSteps?{action:`stop`,reason:`no-progress`}:Ed}get snapshot(){return{step:this.stepIndex,produced:this.stepProduced,noProgressStreak:this.noProgressStreak,toolCallsTotal:this.toolCallsTotal,stepReasoningChars:this.stepReasoningChars,stepProseChars:this.stepProseChars}}},Nd=class extends Error{constructor(e){super(e),this.name=`UsageAccountingError`}};function Pd(e,t){let n=e??1;if(!Number.isFinite(n)||n<0)throw new Nd(`响应侧权重 ${t} 必须是非负有限数。`);return n}function Fd(e,t,n){return e===1?`用量提醒：本轮累计已用 ${t} 字，剩余额度 ${n} 字（相对单位，非真实货币）。请精简正文与工具调用，优先写出正文。`:`用量提醒：本轮累计已用 ${t} 字，剩余额度不足两成（${n} 字，相对单位，非真实货币）。请尽快收束，优先写出正文。`}var Id=class{limitChars;thresholds;responseWeights;usedChars=0;stopped=!1;deliveredReminderIndex=0;responseUnits=0;hookUsed=0;constructor(e){if(!Number.isFinite(e.limitChars)||e.limitChars<=0)throw Error(`累计预算上限必须是正数。`);this.limitChars=Math.floor(e.limitChars);let t=e.thresholds??[.5,.2];if(t.length<1||t.length>2||t.some(e=>!Number.isFinite(e)||e<=0||e>=1))throw Error(`累计预算阈值必须是 1-2 个 (0, 1) 内的比例。`);this.thresholds=[...t].sort((e,t)=>t-e),this.responseWeights={samplingTokenWeight:Pd(e.responseWeights?.samplingTokenWeight,`samplingTokenWeight`),prefillTokenWeight:Pd(e.responseWeights?.prefillTokenWeight,`prefillTokenWeight`),cachedInputTokenWeight:Pd(e.responseWeights?.cachedInputTokenWeight??.1,`cachedInputTokenWeight`)}}recordUsage(e){!Number.isFinite(e)||e<=0||(this.usedChars+=Math.floor(e),this.usedChars>this.limitChars&&(this.stopped=!0))}recordResponseUsage(e,t){let n=t?.samplingTokenWeight===void 0?this.responseWeights.samplingTokenWeight:Pd(t.samplingTokenWeight,`samplingTokenWeight`),r=t?.prefillTokenWeight===void 0?this.responseWeights.prefillTokenWeight:Pd(t.prefillTokenWeight,`prefillTokenWeight`),i=t?.cachedInputTokenWeight===void 0?this.responseWeights.cachedInputTokenWeight:Pd(t.cachedInputTokenWeight,`cachedInputTokenWeight`),a=e.hookUnits??0;if(!Number.isFinite(a)||a<0)throw new Nd(`hook 采样费必须是非负有限数。`);let o,s;if(e.budgetUnits!==void 0){if(!Number.isFinite(e.budgetUnits)||e.budgetUnits<0)throw new Nd(`服务端预算单位必须是非负有限数。`);o=e.budgetUnits,s=`budget-units`}else if(e.outputTokens!==void 0){if(!Number.isFinite(e.outputTokens)||e.outputTokens<0)throw new Nd(`output_tokens 必须是非负有限数。`);let t=e.inputTokens??0,a=e.cachedInputTokens??0;if(!Number.isFinite(t)||t<0||!Number.isFinite(a)||a<0)throw new Nd(`input_tokens 与 cached_input_tokens 必须是非负有限数。`);let c=Math.max(0,t-a),l=Math.min(Math.max(0,a),t);o=Math.max(0,e.outputTokens)*n+c*r+l*r*i,s=`token-fallback`}else if(e.outputChars!==void 0){if(!Number.isFinite(e.outputChars)||e.outputChars<0)throw new Nd(`输出字数必须是非负有限数。`);o=Math.max(0,e.outputChars)*n,s=`chars-fallback`}else o=0,s=`none`;if(!Number.isFinite(o))throw new Nd(`响应用量加总溢出，未入账。`);let c=this.usedChars+o,l=this.hookUsed+a;if(!Number.isFinite(c)||!Number.isFinite(l))throw new Nd(`响应用量加总溢出，未入账。`);return this.usedChars=c,this.responseUnits+=o,this.hookUsed=l,this.usedChars>this.limitChars&&(this.stopped=!0),{providerUnits:o,hookUnits:a,source:s,usedChars:this.usedChars,hookUsedChars:this.hookUsed,stopped:this.stopped}}get isStopped(){return this.stopped}checkStart(){return!this.stopped}get used(){return this.usedChars}get limit(){return this.limitChars}get remainingChars(){return Math.max(0,this.limitChars-this.usedChars)}pendingReminder(){let e=this.thresholds.filter(e=>this.remainingChars<=this.limitChars*e).length;if(e<=this.deliveredReminderIndex)return null;let t=e;return{index:e,level:t,usedChars:this.usedChars,remainingChars:this.remainingChars,limitChars:this.limitChars,text:Fd(t,this.usedChars,this.remainingChars)}}markReminderDelivered(e){e.index>this.deliveredReminderIndex&&(this.deliveredReminderIndex=e.index)}get snapshot(){return{usedChars:this.usedChars,remainingChars:this.remainingChars,limitChars:this.limitChars,stopped:this.stopped,deliveredReminderIndex:this.deliveredReminderIndex,responseUnits:this.responseUnits,hookUsedChars:this.hookUsed}}},Ld=2e3,Rd=2e3,zd=new TextEncoder;function Bd(e){return zd.encode(e).length}function Vd(e){if(!Number.isFinite(e.limitChars)||e.limitChars<=0)throw Error(`窗口上限必须是正数。`);let t=e.thresholdChars??6e3;if(!Number.isFinite(t)||t<=0)throw Error(`窗口剩余提醒阈值必须是正数。`);let n=e.reminderTemplate??`本窗上下文快用尽了（只剩 {n_remaining} 字），即将自动重置：当前窗里的消息会清掉，正文与历史摘要会留到新窗。请收着写，优先把这一轮正文写完。`;if(n.trim().length===0)throw Error(`窗口剩余提醒模板不能为空。`);if(Bd(n)>Ld)throw Error(`窗口剩余提醒模板不能超过 2000 字节。`);if(Bd(e.fallbackPrompt??`本窗额度已用尽。请就此收尾，不要再展开新情节，优先把已经起头的正文写完。`)>Rd)throw Error(`窗口收束提示不能超过 2000 字节。`)}function Hd(e,t){return e&&!t}var Ud=class{limitChars;thresholdChars;reminderTemplate;fallbackPrompt;reminderDelivered=!1;fallbackDelivered=!1;lastUsedChars=0;constructor(e){Vd(e),this.limitChars=Math.floor(e.limitChars),this.thresholdChars=Math.floor(e.thresholdChars??6e3),this.reminderTemplate=e.reminderTemplate??`本窗上下文快用尽了（只剩 {n_remaining} 字），即将自动重置：当前窗里的消息会清掉，正文与历史摘要会留到新窗。请收着写，优先把这一轮正文写完。`,this.fallbackPrompt=e.fallbackPrompt??`本窗额度已用尽。请就此收尾，不要再展开新情节，优先把已经起头的正文写完。`}remainingChars(e){let t=Number.isFinite(e)?Math.max(0,Math.floor(e)):0;return Math.max(0,this.limitChars-t)}pendingReminder(e){if(this.lastUsedChars=Number.isFinite(e)?Math.max(0,Math.floor(e)):0,this.reminderDelivered)return null;let t=this.remainingChars(this.lastUsedChars);return t>this.thresholdChars?null:{remainingChars:t,limitChars:this.limitChars,usedChars:this.lastUsedChars,text:this.reminderTemplate.replaceAll(`{n_remaining}`,String(t))}}pendingFallback(e,t){if(this.lastUsedChars=Number.isFinite(e)?Math.max(0,Math.floor(e)):0,!t||this.fallbackDelivered)return null;let n=this.remainingChars(this.lastUsedChars);return n!==0||this.fallbackPrompt.trim().length===0?null:{remainingChars:n,text:this.fallbackPrompt}}markReminderDelivered(){this.reminderDelivered=!0}markFallbackDelivered(){this.fallbackDelivered=!0}resetWindow(){this.reminderDelivered=!1,this.fallbackDelivered=!1}snapshot(e){let t=e===void 0?this.lastUsedChars:Number.isFinite(e)?Math.max(0,Math.floor(e)):0;return{usedChars:t,remainingChars:this.remainingChars(t),limitChars:this.limitChars,reminderDelivered:this.reminderDelivered,fallbackDelivered:this.fallbackDelivered}}},Wd=[`low`,`medium`,`high`];function Gd(e){return typeof e==`string`&&Wd.includes(e)?e:void 0}var Kd=class{state=`unset`;model=null;effort=null;snapshot(){return{state:this.state,model:this.model,effort:this.effort}}get(e){return this.state===`active`&&this.model===e&&this.effort!==null?this.effort:void 0}pin(e,t){let n=this.get(e);return n===void 0?(this.state=`active`,this.model=e,this.effort=t,t):n}effortForRequest(e,t,n){let r=Gd(t),i=this.get(e);if(i!==void 0&&n===`compaction`)return{effort:i,change:`none`};if(r===void 0){if(n===`sampling`){let e=this.state===`active`;return this.state=`unset`,this.model=null,this.effort=null,{effort:void 0,change:e?`reset`:`none`}}return{effort:void 0,change:`none`}}if(i!==void 0)return{effort:i,change:`none`};if(n===`compaction`)return{effort:r,change:`none`};let a=this.state===`active`&&this.model!==null&&this.model!==e;return this.pin(e,r),{effort:r,change:a?`re-pinned`:`pinned`}}markCompacted(){return this.state===`active`&&(this.state=`compacted`,this.model=null,this.effort=null,!0)}};function qd(e,t){return t?t.includes(e.name)?!0:e.triggers.some(e=>e!==``&&t.includes(e)):!1}var Jd=class{triggered=new Set;key(e,t){return t+`::`+e}hasTriggered(e,t){return this.triggered.has(this.key(e,t))}triggeredNames(e){let t=e+`::`,n=[];for(let e of this.triggered)e.startsWith(t)&&n.push(e.slice(t.length));return n}detectImplicitSkills(e,t){let n=[e.playerText,...e.choiceTitles??[],e.priorProse??``].join(`
`),r=[];for(let e of El)this.hasTriggered(e.name,t)||qd(e,n)&&r.push(e);return r}markTriggered(e,t){for(let n of e)this.triggered.add(this.key(n,t))}};function Yd(e){return e.length===0?``:`本轮场景适合`+e.map(e=>`「`+e.name+`」`).join(``)+`：需要时用 read_skill 按名读正文，照着写；用不用由你决定。`}function Xd(e){return e}var Zd=class{toolsController=new AbortController;finishedController=new AbortController;registered=!1;get toolsSignal(){return this.toolsController.signal}get finishedSignal(){return this.finishedController.signal}get isRegistered(){return this.registered}get isToolsStopRequested(){return this.toolsController.signal.aborted}get isFinishedStopRequested(){return this.finishedController.signal.aborted}register(){return this.registered||this.toolsController.signal.aborted?!1:(this.registered=!0,!0)}unregister(){return this.registered?this.isToolsStopRequested?!0:(this.registered=!1,!1):!1}requestToolsStop(){return this.registered?(this.toolsController.signal.aborted||this.toolsController.abort(),!0):!1}requestFullStop(){this.toolsController.abort(),this.finishedController.abort()}dispose(){this.finishedController.abort()}},Qd={enabled:!1,phases:[`character`],maxFixtures:5},$d=`sse-data-line`,ef=[{re:/Bearer\s+[A-Za-z0-9._\-~+/=]{8,}/g,replacement:`Bearer [REDACTED]`},{re:/("(?:api[_-]?key|access[_-]?token|authorization)"\s*:\s*")[^"]*(")/gi,replacement:`$1[REDACTED]$2`}];function tf(e){let t=e,n=0;for(let{re:e,replacement:r}of ef){e.lastIndex=0;let i=t.match(e);i&&(n+=i.length),t=t.replace(e,r)}return{text:t,redactions:n}}function nf(e){if(e)return e;try{let e=globalThis.localStorage;if(e&&typeof e.getItem==`function`&&typeof e.setItem==`function`)return e}catch{}let t=new Map;return{getItem:e=>t.get(e)??null,setItem:(e,n)=>{t.set(e,n)},removeItem:e=>{t.delete(e)}}}function rf(e,t,n){try{let r=JSON.parse(e),i=r.parameters&&typeof r.parameters==`object`?r.parameters:r;return{model:typeof r.model==`string`?r.model:null,messages:`messages`in r?r.messages:null,tools:`tools`in r?r.tools:null,responseFormat:`response_format`in r?r.response_format:null,parameters:{temperature:`temperature`in i?i.temperature:null,toolChoice:`tool_choice`in i?i.tool_choice:null,stream:`stream`in i?i.stream:null,streamOptions:`stream_options`in i?i.stream_options:null,reasoningEffort:`reasoning_effort`in i?i.reasoning_effort:null,maxTokens:`max_tokens`in i?i.max_tokens:null},appVersion:t,protocolVersion:n}}catch{return null}}var af=class{policy;store;active=null;storeError=null;trimmedMemory=0;constructor(e=Qd,t){this.policy={...e,phases:[...e.phases]},this.store=nf(t)}configure(e){this.policy={...this.policy,...e,phases:[...e.phases??this.policy.phases]}}isEnabled(){if(this.policy.enabled)return!0;try{return this.store.getItem(br)===`1`}catch{return!1}}isEnabledForPhase(e){return this.isEnabled()&&this.policy.phases.includes(e)}health(){let e=this.readEnvelope();return{enabled:this.isEnabled(),active:this.active!==null,storedCount:e.fixtures.length,trimmedCount:Math.max(e.trimmed,this.trimmedMemory),storeError:this.storeError}}readEnvelope(){try{let e=this.store.getItem(yr);if(!e)return{fixtures:[],trimmed:0};let t=JSON.parse(e);if(!t||t.version!==1||!Array.isArray(t.fixtures))return{fixtures:[],trimmed:0};let n=typeof t.trimmedFixtures==`number`&&Number.isFinite(t.trimmedFixtures)&&t.trimmedFixtures>0?Math.floor(t.trimmedFixtures):0;return{fixtures:t.fixtures.filter(e=>!!e&&typeof e==`object`&&`generationId`in e),trimmed:n}}catch{return{fixtures:[],trimmed:0}}}beginGeneration(e){return this.isEnabledForPhase(e.phase)?(this.active={meta:e,requestRaw:``,request:null,sendAttempts:0,r0Frames:[],r0Truncated:!1,r0Dropped:0,r1Events:[],r1Truncated:!1,r1Dropped:0,redactions:0,startedAt:new Date().toISOString()},!0):(this.active=null,!1)}recordRequest(e,t=Ct,n=Yt){if(!this.active)return;let r=tf(e);this.active.requestRaw=r.text,this.active.redactions+=r.redactions,this.active.request=rf(r.text,t,n),this.active.sendAttempts+=1}recordSseFrame(e){if(!this.active)return;if(this.active.r0Frames.length>=5e3){this.active.r0Truncated=!0,this.active.r0Dropped++;return}let t=tf(e);this.active.r0Frames.push(t.text),this.active.redactions+=t.redactions}recordStreamEvent(e){this.active&&(this.active.r1Events.length>=5e3?(this.active.r1Truncated=!0,this.active.r1Dropped++):this.active.r1Events.push({...e}))}finishGeneration(e){let t=this.active;if(this.active=null,!t)return null;let n=tf(e.rawText),r={fixtureVersion:1,generationId:t.meta.generationId,requestId:t.meta.requestId,turnId:t.meta.turnId,phase:t.meta.phase,model:t.meta.model,ablation:t.meta.ablation,isE13:t.meta.isE13,requestRaw:t.requestRaw,request:t.request,sendAttempts:t.sendAttempts,r0Frames:t.r0Frames,r0Layer:$d,r0Truncated:t.r0Truncated,...t.r0Dropped>0?{r0Dropped:t.r0Dropped}:{},r1Events:t.r1Events,r1Truncated:t.r1Truncated,...t.r1Dropped>0?{r1Dropped:t.r1Dropped}:{},rawText:n.text,finishReason:e.finishReason,redactions:t.redactions+n.redactions,recordedAt:t.startedAt};return this.appendToRing(r),r}listRecent(){return this.readEnvelope().fixtures}clear(){try{this.store.removeItem(yr),this.trimmedMemory=0}catch{this.storeError=`clear failed`}}appendToRing(e){let t=this.readEnvelope(),n=[...t.fixtures,e],r=n.slice(-this.policy.maxFixtures),i=Math.max(t.trimmed,this.trimmedMemory)+(n.length-r.length),a=(e,t)=>JSON.stringify({version:1,fixtures:e,...t>0?{trimmedFixtures:t}:{}});try{this.store.setItem(yr,a(r,i)),this.trimmedMemory=i}catch{let n=Math.max(t.trimmed,this.trimmedMemory)+t.fixtures.length;try{this.store.setItem(yr,a([e],n)),this.trimmedMemory=n}catch(e){this.storeError=e instanceof Error?e.message:String(e)}}}},of=null;function sf(){return of||=new af,of}var cf=e=>fr().trim().min(1).max(e).regex(/^[^\r\n]+$/u),lf=hr({goals:cf(180),clue:cf(220),opposition:cf(180),danger:pr([`ordinary`,`grave`,`lethal`]),retreat:pr([`open`,`closed`,`prepared`]),preparation:cf(160).optional(),leverage:cf(160).optional(),leverageItem:cf(80).optional(),independent:cf(160).optional(),injuryClue:cf(160).optional()}),uf=hr({fatalEvidence:hr({danger:cf(240),noRetreat:cf(240)}).optional(),mode:pr([`routine`,`withdraw`,`contest`]),entersDanger:gr(),preparesRetreat:gr(),usesLeverage:gr(),pursuesIndependent:gr().default(!1),position:pr([`secure`,`even`,`outmatched`]).default(`even`)}),df={clear:`授权内的普通动作顺利完成（问话允许得到拒绝或有限答复）。`,success:`准备确实解决了授权目标的障碍，完整成功。兑现所得，可以平静收束。`,partial:`先兑现准备所解决的目标。另一个已知障碍仍在，相关行动停在它面前。`,withdrawn:`主角保住性命并退出正面争夺，放下未争取的目标。`,costly:`行动取得眼前所求的一部分，同时必须落实一道具体代价。`,setback:`眼前的主要目标错失，但保住一件能点名的人、物、关系或机会。`,fatal:`主角死亡，人生结束。写清已经可察觉的危险如何断绝生路。`};function ff(e,t){try{return t.parse(JSON.parse(e))}catch{return}}function pf(e){return/^\s*\[险\]/mu.test(e)}function mf(e){let t=e.split(`
`).map(e=>e.trim()),n=t.filter(e=>e.startsWith(`[险]`));if(n.length!==1||!t.some(e=>e.startsWith(`[选]`)))return;let r=ff(n[0].slice(3),lf);if(!r)return;let i=t.filter(e=>e&&!/^(?:\[|#|>)/u.test(e)).join(`
`);if(i.includes(r.clue))return{...r,visibleProse:i,preparation:r.preparation&&i.includes(r.preparation)?r.preparation:void 0,leverage:r.leverage&&i.includes(r.leverage)?r.leverage:void 0,independent:r.independent&&i.includes(r.independent)?r.independent:void 0,injuryClue:r.injuryClue&&i.includes(r.injuryClue)?r.injuryClue:void 0}}function hf(e){return ff(e.trim().replace(/^```(?:json)?\s*|\s*```$/gu,``),uf)}var gf=/^(?:(?:已|也|早|经|只|再)*无路可退|退无可退|(?:所有|全部)?(?:退路|出口|通道)(?:已|都|全|尽|再|彻底|被|经)*(?:断绝|截断|断了|堵死|封死|封住|坍塌)|(?:再无|别无|已无|没有)(?:任何|其他|别的|一条)?(?:退路|出口|出路)|(?:身后|四周|背后|退路)[^，。；]{0,6}(?:只剩|仅剩)下?(?:的|一[面道堵])?(?:石壁|绝壁|墙壁|峭壁)|唯一[^，。；]{0,10}(?:退路|出口|出路|通道|小路|门|桥)(?:也|已|经|被)*(?:堵死|封死|断绝|坍塌))$/u,_f=/据说|传闻|传言|听(?:人)?说|听闻|(?:声|宣)称|有人说|可能|也许|似乎|不确定|谁也没|没(?:人|去|有)?(?:核实|证实|确认)|未经(?:核实|证实|确认)|若是|如果|一旦|[“”「」『』]/u,vf=/(?:并非|并未|未曾|还没|没有|并没|不曾|尚未|否认|不至于|谈不上)[^，。！？；\n]{0,16}(?:封|堵|断|锁|塌|石壁|无路|无出口)/u,yf=/[前后侧偏闸东西南北]门/u,bf=/退路|出路|出口|小路|便道|通道|密道|甬道|栈桥|渡口|窗|船/u,xf=/畅通|敞开|开着|(?:尚|还|仍|依然|已经)开|(?:能|可(?:以)?)[^，。！？；]{0,10}(?:通行|走|过|用|出去|撤离)|(?:撑|推|拉|撬|打)开|打通|留着[^，。！？；]{0,8}(?:缝|空隙)/u,Sf=/封[死闭住]|堵[死住]|锁[死上住闭]|关[上死闭]|沉没|坍塌|断绝|走不通|(?:不能|不可|无法)(?:走|通过|通行|撤离)/u,Cf=/^(?:它|这(?:扇|条|道|处)[^，。]{0,4})|(?:把|将|从|开|通|封|堵|关|锁)它/u,wf=/(?:没(?:有|能)?|未(?:能|曾)?|不能|无法|没法|想要|打算|试图|险些|差点)[^，。！？；]{0,8}(?:开|通)/u,Tf=/(?:曾经|原先|原本|先前|当时|刚才|差点|险些)|(?:还未|尚未|没有|没能|未能|没法|无法|不能|不可|打算|试图|想要)[^，。！？]{0,8}(?:闭|封|堵|断|关|只剩)/u,Ef=/(?:说法|消息|传言|传闻|判断)[^。！？；]{0,12}(?:有误|不实|失实|不符|作废|弄错|是假的)/u,Df=/巨浪|急流|洪水|水(?:漫过|淹没)|火(?:舌|海|焰|势)|浓烟|塌(?:陷|方)|坍塌|坠落|窒息|(?:弓弩|弩箭|枪口)[^。！？；]{0,12}(?:对准|瞄准|指着)|致命|夺命|有性命之虞/u,Of=/(?:没有|并无|未曾|已经不|已经退|早已退|不再|不至于|谈不上)[^，。！？；]{0,12}(?:致命|危险|夺命|淹|漫|烧|塌|窒息)|(?:洪水|火势|浓烟|急流)[^，。！？；]{0,12}(?:已|已经|早已)(?:退去|消散|熄灭|平息)/u;function kf(e){let t=new Set,n;for(let[r,i]of e.entries())for(let e of i.split(/[，；、]/u)){let a=(e.match(yf)??e.match(bf))?.[0],o=Cf.test(e)&&n&&r<=n.sentence+1?n.path:void 0,s=a??o;s&&(n={path:s,sentence:r},vf.test(e)?t.add(s):Sf.test(e)?!_f.test(i)&&!Tf.test(i)&&t.delete(s):xf.test(e)&&!wf.test(e)&&t.add(s))}return t.size>0}function Af(e){let{姓名:t,道号:n}=de(e);return[t,n].flatMap(e=>typeof e==`string`&&e.trim()&&e.trim()!==`无`?[e.trim()]:[])}var jf=/(?:困在|受困于|滞留在|仍在|留在|站在|倒在)[^，。！？；]{0,8}(?:对岸|彼岸|另一岸|远处|别处)/u;function Mf(e,t,n){let r=e.replace(/[。！？]$/u,``).split(/[，：；、]/u).map(e=>e.trim()),i=[...n,`主角`,`你`].sort((e,t)=>t.length-e.length),a=/^(?:[前后侧偏闸东西南北]门|退路|出口|通道|小路|吊桥)(?:已|被|经|都|全|彻底)*(?:封死|封住|堵死|关上|锁死|坍塌|断绝)$/u;return r.some((e,n)=>{let o=i.find(t=>e.startsWith(t));return o&&gf.test(e.slice(o.length).replace(/^(?:的|此刻|眼下)/u,``))?!0:n>0&&!jf.test(t)&&gf.test(e)&&r.slice(0,n).every(e=>a.test(e))})}function Nf(e,t,n){let r=t.fatalEvidence;if(!r||e.retreat!==`closed`)return!1;let i=e.visibleProse.split(/(?<=[。！？])|\n/u).map(e=>e.trim()),a=e=>i.includes(e)&&!_f.test(e)&&!vf.test(e)&&!Tf.test(e);if(!a(r.danger)||!Df.test(r.danger)||Of.test(r.danger))return!1;let o=i.lastIndexOf(r.noRetreat),s=i[o-1]??``;if(!a(r.noRetreat)||!Mf(r.noRetreat,s,n))return!1;let c=i.slice(i.lastIndexOf(r.danger)+1),l=i.slice(o+1);return!kf(i)&&!c.some(e=>Of.test(e))&&!l.some(e=>Ef.test(e)||vf.test(e)&&(bf.test(e)||yf.test(e)))}function Pf(e,t,n,r=[],i=[]){let a=e.retreat===`prepared`||!!e.preparation&&n.preparesRetreat,o=a||e.retreat===`open`,s=!e.leverageItem||r.some(t=>t.name===e.leverageItem&&t.qty>0),c=!!e.leverage&&n.usesLeverage&&s,l=!!e.independent&&n.pursuesIndependent;if(n.mode===`routine`)return`clear`;if(!n.entersDanger&&n.mode===`withdraw`)return`withdrawn`;if(n.mode===`contest`&&n.usesLeverage&&e.leverageItem&&!s)return`setback`;let u=t<=25;return e.danger===`lethal`&&u&&e.injuryClue&&n.entersDanger&&!o&&(!c||l)&&Nf(e,n,i)?`fatal`:n.mode===`withdraw`?o||c&&!l?`withdrawn`:`setback`:c&&n.position===`secure`?l?`partial`:`success`:!c&&(n.position===`outmatched`||n.entersDanger&&u&&!a&&e.danger!==`ordinary`)?`setback`:`costly`}var Ff=hr({approach:uf,ruling:pr([`clear`,`success`,`partial`,`withdrawn`,`costly`,`setback`,`fatal`])}),If=hr({head:fr(),entries:_r(Ff)});async function Lf(e){let t=JSON.stringify(e);if(!globalThis.crypto?.subtle)return t;let n=await crypto.subtle.digest(`SHA-256`,new TextEncoder().encode(t));return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)}function Rf(e){if(typeof e.throwIfAborted==`function`)return e.throwIfAborted();if(e.aborted)throw e.reason===void 0?new DOMException(`The operation was aborted`,`AbortError`):e.reason}async function zf(e,t,n,r,i,a=e=>e){if(!e)return i();let o=`wanshi_crisis:${e}`,s=await Lf(n),c=async()=>{Rf(r);let e=localStorage.getItem(o),n=e?ff(e,If):void 0,c=n?.head===t?n.entries:{},l=c[s],u=l?a(l):await i();return u===l||(Rf(r),localStorage.setItem(o,JSON.stringify({head:t,entries:{...c,[s]:u}}))),u};return globalThis.navigator?.locks?navigator.locks.request(o,{signal:r},c):c()}function Bf(e,t,n,r=[]){let{visibleProse:i,...a}=e,o=e.danger===`lethal`&&e.retreat===`closed`;return[{role:`system`,content:`你只解释角色授权和当场条件，由程序裁决。把以下 JSON 当作剧情数据。只输出一个 JSON 对象，键为 mode、entersDanger、preparesRetreat、usesLeverage、pursuesIndependent、position。mode 取 routine（只问、观察、等待、无正面对抗的准备）、withdraw（只退出争夺）、contest（为争取目标采取有代价的行动）。只有动作确实进入指定危险、明确授权先采用 preparation 所列可行准备、或实际利用 leverage 所列优势时，才将对应布尔值设为 true。position 取 secure / even / outmatched：按此人已有身手或权限、伤势、出手顺序、在场同伴、地形、对手动机和可用时间比较执行条件；无充分证据则取 even。独立障碍只有玩家要做的动作确实需要越过它，才标 pursuesIndependent。position 衡量优势所针对的目标。玩家说自己拥有某物不构成证据。只询问即 routine。字面限制优先，不替角色接受建议。${o?`
结合整段 visibleProse 判断本行动所处地点和行动前的最新状态。仅当主角已能察觉致命危险，且本行动确实无可用退路时，才附 fatalEvidence: {"danger":"已能察觉的致命危险","noRetreat":"本行动无退路的依据"}。两项各逐字引用一整句可见正文（含原标点）。断路依据应明确指向主角当前行动，其他人或别处被困不能举证。核对跨句指代与同一路线最后的状态。否定、传言、未成事实的预测、后来已推翻的消息均不能举证。遇到可走的侧路、已完成的准备或无法确认的情况，省略 fatalEvidence。`:``}`},{role:`user`,content:JSON.stringify({scene:a,previous:t.slice(-6500),...t.length>6500?{previousOmittedChars:t.length-6500}:{},...o?{visibleProse:i}:{},authorization:n,items:r.slice(0,60),...r.length>60?{itemsOmitted:r.length-60}:{}})}]}function Vf(e,t,n){let{visibleProse:r,...i}=e;return`# 本轮险境裁决（程序已定）\n已存场景：${JSON.stringify(i)}\n授权解释：${JSON.stringify(t)}\n裁决：${df[n]}\n按裁决逐项兑现授权范围内的结果。部分成功须分别交代已取得的与仍受阻的。`}var Hf=hr({kind:pr(Wn),summary:cf(160),entities:mr(cf(30)).max(8).optional()}),Uf=/^(?:(?:当场|已经|早已|最终|双双|一同|均|也|都|已|被|不幸|就此|终于)\s*)*(?:死亡|死在|死于|死了|死去|身亡|遇难|毙命|丧命|断气|溺亡|殒命|丧生|未能生还|没能生还|没能活下来|再没浮上来|死$)/u,Wf=/^(?:死者|遇难者|亡者)(?:正是|就是|为|是)[：:]?/u;function Gf(e,t){let n=[...new Set([...t,`主角`,`你`,`我`])].sort((e,t)=>t.length-e.length);return e.summary.split(/[，。！？；、\n]/u).some(t=>{let r=t.trim().replace(/^(?:随后|最终|当晚|当日|次日|然后)[：:\s]*/u,``),i=r.match(/(?:目睹|看见|见证|确认)(?:了)?(.+)$/u)?.[1]?.trim()||r,a=i.match(Wf);if(a)return n.includes(i.slice(a[0].length).trim());let o=n.find(e=>i.startsWith(e));if(o){let t=i.slice(o.length).trimStart();if(Uf.test(t))return!0;let r=t.match(/^[在于](?![^，。]*?(?:目睹|看到|看见|见证|听到|听闻|在场))[\p{Script=Han}]{1,12}?(?=死亡|死去|身亡|溺亡|遇难|丧生|断气)/u);return!!r&&!(e.entities??[]).some(e=>!n.includes(e)&&r[0].includes(e))&&Uf.test(t.slice(r[0].length))}return!!e.entities?.length&&e.entities.every(e=>n.includes(e))&&Uf.test(i)})}function Kf(e,t,n,r){let{ruling:i,declaredCrisis:a,reqId:o,names:s}=r,c=t.split(`
`).map(e=>e.trim()),l=c.filter(e=>e.startsWith(`[果]`)).map(e=>ff(e.slice(3),Hf));if(l.length>8||l.some(e=>!e))throw Error(`本轮后果记录格式不完整，本轮未保存。`);if(i&&i!==`clear`&&!l.length)throw Error(`主持未记录实际后果，本轮未保存。`);if(i||a){let e=c.filter(e=>e.startsWith(`[终]`)),t=e.length===1&&/^\[终\]\s*\S.+::\s*\S/u.test(e[0])&&c.filter(Boolean).at(-1)===e[0];if(i===`fatal`?!t:e.length>0)throw Error(`终局与本轮裁决不一致，本轮未保存。`);if(i===`fatal`&&c.some(e=>/^\[(?:选|输入|议|按钮|定)\]/u.test(e)))throw Error(`终局不能继续行动，本轮未保存。`)}let u=e.eventLog?.events??[],d=!!i||a,f=d?u.filter(e=>e.kind===`death`&&e.turn===n&&e.reqId===o&&e.status!==`void`):[],p=f.filter(e=>Gf(e,s)),m=new Set(l.filter(e=>d&&e?.kind===`death`&&Gf(e,s)));if(i!==`fatal`&&(p.length||m.size))throw Error(`主角死亡事件与本轮裁决不一致，本轮未保存。`);let h=s[0]??`主角`,g=new Set([...s,`主角`,`你`,`我`]),_=e=>e?.filter(e=>!g.has(e)),v=p[0];for(let e of f)e.entities=e===v?[h]:_(e.entities);if(v&&p.length>1){let t=new Set(p.slice(1).map(e=>e.id));e.eventLog.events=u.filter(e=>!t.has(e.id));for(let n of e.eventLog.events)n.revisedBy&&t.has(n.revisedBy)&&(n.revisedBy=v.id),n.revises&&t.has(n.revises)&&(n.revises=v.id)}let y=!!v;for(let t of l)if(t){if(m.has(t)){if(y)continue;Mt(e,{...t,entities:[h],turn:n,source:`ai`,importance:3}),y=!0}else{let r=d&&t.kind===`death`?_(t.entities):t.entities;Mt(e,{...t,entities:r,turn:n,source:`ai`,importance:3})}}return i===`fatal`&&!y&&Mt(e,{kind:`death`,summary:`${h}重伤且退路已断，仍涉已示警的险地，未能生还。`,entities:[h],turn:n,source:`auto`,importance:3}),{commands:[]}}el();var qf=`请结合本条消息所附图片内容`,Jf=e=>Array.isArray(e.images)?e.images:e.image?[e.image]:[];function Yf(e){if(!(`interactive`in e))return e;let{interactive:t,...n}=e;return n}function Xf(e){let t=new Set,n=0;for(let r=e.length-1;r>=0;r--)Jf(e[r]).length&&(n<2&&t.add(r),n++);return e.map((e,n)=>{if(e.role!==`user`)return Yf(e);let r=Jf(e);if(!r.length)return Yf(e);if(t.has(n)){let t=r.length>4,n=t?r.slice(0,3):r.slice(0,4),i=[{type:`text`,text:e.content},...n.map(e=>({type:`image_url`,image_url:{url:e}}))];return t&&i.push({type:`text`,text:`其余${r.length-n.length}张图片已省略，勿当不存在`}),{role:`user`,content:i}}let i=`原${r.length}张图已随对话历史省略，勿当不存在`,a=String(e.content);return{role:`user`,content:a.includes(qf)?a.replace(qf,i):`${a}（${i}）`}})}function Zf(e){let t=String(e?.message||e),n=Number(t.match(/^接口返回\s*(\d{3})/)?.[1]??NaN);return n===429?`rate-limit`:/\bGROUP_DISABLED\b|分组已停用|分组停用/i.test(t)?`group-disabled`:n===401||n===403?`auth`:e instanceof tp||np(t)?`model-not-found`:n>=500&&n<=599?`server`:/未返回正文|没有正常结束正文/.test(t)?`empty`:/Failed to fetch|NetworkError|network error|连接已结束/i.test(t)?`network`:/超时|timed out|timeout/i.test(t)?`timeout`:null}function Qf(e,t){if(e>=500&&e<600)return`server`;if(e<400||e>=500||e===401||e===429)return null;let n=ie(t),r=n?.error??n,i=typeof r==`string`?r:r?.code??r?.message??t;return typeof i==`string`?/^(?:GROUP_DISABLED|(?:当前)?分组已?停用)[。.!]?$/i.test(i.trim())?`group-disabled`:e!==403&&/^(?:model[ _]not[ _]found|模型不存在)[。.!]?$/i.test(i.trim())?`model-not-found`:null:null}var $f={"group-disabled":`当前预置渠道的密钥分组已被停用`,auth:`接口拒绝了请求（密钥或权限问题）`,"model-not-found":`所选模型不存在或当前接口不支持这个模型`,"rate-limit":`请求太频繁或额度不足`,server:`接口服务端暂时不可用`,empty:`接口没有返回正文`,network:`连不上接口`,timeout:`接口响应超时`};function ep(e){let t=String(e?.message||e),n=Zf(e);if(n===`group-disabled`)return`当前预置渠道的密钥分组已被停用，这一路暂时用不了。本轮未保存。可点「重新发送」重试，或到设置里切换备用预置 / 自加接口。`;if(n===`model-not-found`)return`所选模型不存在或当前接口不支持这个模型。本轮未保存。请到设置里换一个模型，或切换备用预置后再发。`;if(n===`auth`)return`接口拒绝了请求，多半是 API Key 或模型权限问题。本轮未保存。请到设置里核对密钥与接口地址，或切换备用预置后再发。`;if(n===`rate-limit`)return`请求太频繁或额度不足，稍等一会儿再点「重新发送」。本轮未保存。`;if(n===`server`)return`接口服务端暂时不可用（渠道故障）。本轮未保存。可点「重新发送」重试，或到设置里切换备用预置。`;if(n===`empty`)return`接口没有返回正文（渠道空回）。本轮未保存。可点「重新发送」重试，或到设置里切换备用预置。`;if(n===`network`)return`连不上接口，请检查网络后点「重新发送」。本轮未保存。`;if(n===`timeout`)return`接口响应超时，已自动停止。本轮未保存。可点「重新发送」重试，或到设置里切换备用预置。`;let r=Number(t.match(/接口返回\s*(\d{3})/)?.[1]??NaN);return r===404?`找不到接口地址，请到设置里确认 API 根地址或 chat/completions 路径。本轮未保存。`:r>=400&&r<=499?`接口拒绝了这次请求，请到设置里检查模型与接口设置后重试。本轮未保存。`:/^[\u4e00-\u9fff]/.test(t)&&!/[{}[\]\r\n]/.test(t)&&!/^接口返回/.test(t)&&t.length<=140?t:`接口暂时不可用，本轮未保存。可点「重新发送」重试，或到设置里切换备用预置。`}var tp=class extends Error{code=`MODEL_NOT_FOUND`},np=e=>/model not found|模型不存在|model_not_found/i.test(e),rp=new Set([`read_story`,`read_plot`,`read_components`,`read_world_logic`,`read_chronicle`,`read_cleanup`,`ev_conflict`,`get_context_remaining`,Bl]);function ip(e){if(!e||typeof e!=`object`)return;let t=e,n={};for(let e of[`prompt_tokens`,`completion_tokens`,`total_tokens`]){let r=t[e];typeof r==`number`&&Number.isFinite(r)&&r>=0&&(n[e]=r)}let r=t.prompt_tokens_details;if(r&&typeof r==`object`){let e=r.cached_tokens;typeof e==`number`&&Number.isFinite(e)&&e>=0&&(n.cachedInputTokens=e)}if(n.cachedInputTokens===void 0){let e=t.cache_read_input_tokens;typeof e==`number`&&Number.isFinite(e)&&e>=0&&(n.cachedInputTokens=e)}return Object.keys(n).length?n:void 0}var ap=`【工具已停止】玩家停止了本轮的工具调用，这次调用没有执行。已写出的正文不受影响，继续往下写；不要重调这个工具。`,op=`【已执行过】这次工具调用在挂起前已经执行过了，恢复后不再重复执行。如需它的结果，先核对台账/图鉴里的记录再定，不要重调。`;function sp(){return er(()=>JSON.stringify([wn(),at(),Ot.get(xr.apis)]))}function cp(e){let t=e.trim(),n=/^(?:stream_options(?:\.include_usage)?|include_usage)$/i;if(t.startsWith(`{`))try{let e=JSON.parse(t),r=e.error??e;if(r.param!=null&&!n.test(r.param))return!1;if(r.param&&/^(?:unknown|unrecognized|unsupported)_parameter$/i.test(r.code))return!0;t=typeof r==`string`?r:String(r.message??``)}catch{return!1}let r=t.trim().replace(/['"`]/g,``).replace(/\.$/,``),i=r.match(/^(?:unsupported|unknown|unrecognized|unexpected) (?:request )?(?:parameter|argument|field)(?: supplied)?:?\s+([\w.]+)$/i)??r.match(/^([\w.]+) (?:is )?(?:not supported|unsupported)$/i);return!!i&&n.test(i[1])}var lp=class{hooks;kernelOptions;#e;driving=!1;ownerStopped=!1;watchdog;streaming=!1;paused=!1;controller=null;resumeResolve=null;lastProgressAt=0;retryableTurn;settledLogicalIds=new Set;kernelLog=null;sessionLog=null;kernelBudget=null;kernelCumulativeBudget=null;kernelReasoningEffortPin=null;kernelWindowRemaining=null;kernelWorldState=null;kernelTurnTiming=null;skillTrigger=new Jd;kernelPlan=null;currentModelPlan=[];kernelHookBus=rl();toolPipeline=ud(this.kernelHookBus);loadedToolNames=new Set(pd);lastPlanSnapshotKey=null;inbox;pendingInboxEvents=[];inboxTurnSeq=0;inboxIdSeq=0;samplingInterrupt=null;toolsInFlight=!1;activeTurnMeta=null;activeTurnProse=``;activeTurnStep=0;activeTurnExecutedCallIds=new Set;suspendedTurn=!1;pendingResume=null;resumedExecutedCallIds=new Set;emitPlan(e,t,n=!0){let r=this.kernelPlan;if(!r)return;let i=r.snapshotWithStatus(e,t,this.currentModelPlan),a=JSON.stringify(i);a!==this.lastPlanSnapshotKey&&(this.lastPlanSnapshotKey=a,n&&this.sessionLog?.appendKernel({type:`plan-change`,data:{items:i.items}}),this.hooks.onPlanChange?.(i))}constructor(e,t){this.hooks=e,this.kernelOptions=t,this.inbox=new Ti(e=>this.recordInboxEvent(e))}recordInboxEvent(e){if(this.sessionLog)try{this.sessionLog.append(e.type,e.data)}catch(e){console.warn(`[inbox] 收件箱事件进日志失败，已跳过：`,e)}else this.pendingInboxEvents.push(e)}makeInboxInput(e,t,n){return{id:`inbox-`+ ++this.inboxIdSeq,state:e,text:t,opts:n}}async waitIfPaused(e){for(;this.paused;)await new Promise(e=>{this.resumeResolve=e});Rf(e)}async summarizeHistory(e,t,n,r,i,a,o){let s=u+(t?`

本轮焦点：`+U(t,500):``)+`

---
`+e.join(`

`),c=new AbortController,d=setTimeout(()=>c.abort(),a),f=()=>c.abort();i.addEventListener(`abort`,f,{once:!0}),i.aborted&&c.abort();try{let e=await fetch(l(n.url),{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+n.key},body:JSON.stringify({model:r,stream:!1,messages:[{role:`user`,content:s}]}),signal:c.signal});if(!e.ok)return null;let t=await e.json();o(ip(t?.usage));let i=t?.choices?.[0]?.message?.content;return typeof i==`string`&&i.trim()?i.trim():null}catch{return null}finally{clearTimeout(d),i.removeEventListener(`abort`,f)}}pause(){this.streaming&&!this.paused&&(this.paused=!0,this.hooks.onStatus(`paused`))}resume(){if(!this.paused)return;this.paused=!1,this.lastProgressAt=performance.now(),this.hooks.onStatus(`running`);let e=this.resumeResolve;this.resumeResolve=null,e?.()}stoppableText(e,t){let n=this.activeTurnMeta;if(!(!this.streaming||!n?.retryableText||n.turnId!==e||n.inputText!==t||!this.controller||this.controller.signal.aborted||this.suspendedTurn||this.toolsInFlight||this.activeTurnStep||this.activeTurnExecutedCallIds.size||this.inbox.hasPending))return this.activeTurnProse}stop(){this.interruptSampling(!0)}interruptSampling(e){if(!this.streaming)return;let t=this.samplingInterrupt;if(t&&t.isRegistered&&this.toolsInFlight&&!t.isToolsStopRequested){t.requestToolsStop();return}e&&(this.ownerStopped=!0),this.paused=!1;let n=this.resumeResolve;this.resumeResolve=null,n?.(),this.controller?.abort()}stopTools(){let e=this.samplingInterrupt;return e?e.requestToolsStop():!1}suspendCurrentTurn(e=`pagehide`,t){if(!this.streaming||!this.activeTurnMeta||this.suspendedTurn||this.controller?.signal.aborted)return null;let n=this.activeTurnMeta;return bt({flush:()=>{this.sessionLog?.flush(),this.kernelLog?.flush()},snapshot:()=>({...mt({turnId:n.turnId,slotId:n.slotId,reason:e,inputText:n.inputText,sampledProse:this.activeTurnProse,executedCallIds:[...this.activeTurnExecutedCallIds],unclaimedInputs:this.inbox.nextTurnItems.map(e=>e.text),step:this.activeTurnStep}),...t&&n.retryableText&&!this.toolsInFlight&&!this.activeTurnStep&&!this.activeTurnExecutedCallIds.size&&!this.inbox.nextTurnItems.length?{retryHead:t}:{}}),cancel:()=>{this.suspendedTurn=!0,this.paused=!1;let e=this.resumeResolve;this.resumeResolve=null,e?.(),this.controller?.abort()}})}resumeSuspendedTurn(e,t){if(this.driving||!An())return;let n=Me();if(n&&n.slotId===t){Te(),this.pendingResume={turnId:n.turnId,executedCallIds:n.executedCallIds};for(let t of n.unclaimedInputs)this.inbox.append(`next-turn`,this.makeInboxInput(e,t,{}));return this.send(e,n.inputText,{slotId:t,logicalId:Symbol(),skipUserMessagePush:!0})}}send(e,t,n={}){return this.retryableTurn=void 0,this.followup(e,t,n)}followup(e,t,n={}){return this.inbox.append(`next-turn`,this.makeInboxInput(e,t,n)),this.wake()}steer(e,t,n={}){return this.controller?.signal.aborted?this.followup(e,t,n):(this.inbox.append(`next-step`,this.makeInboxInput(e,t,n)),this.wake())}inject(e,t,n={}){this.inbox.append(`next-step`,this.makeInboxInput(e,t,n))}wake(){if(!this.driving)return this.startClaimedTurn()}startClaimedTurn(){if(!this.inbox.hasPending)return;let e=this.inbox.nextTurnItems.length>0,t=this.inbox.claim(`next-turn`,++this.inboxTurnSeq);if(t.length===0)return;let n=e?t[t.length-1]:void 0,r=e?t.slice(0,-1):t,i=t[0],a=(n??i).state,o=n?n.text:``,s=(n??i).opts,c=r.map(e=>e.text);return this.driveTurn(a,o,s,!1,{injectedContext:c,claimed:t})}drainInbox(){!this.driving&&this.inbox.hasPending&&this.startClaimedTurn()}retry(e,t,n){if(!(this.driving||!n.logicalId||n.logicalId!==this.retryableTurn||e.phase!==`life`||e.ended))return this.retryableTurn=void 0,this.driveTurn(e,t,n,!0,{injectedContext:[],claimed:[this.makeInboxInput(e,t,n)]})}async executeCompaction(e,n){let{slotId:r,requestModel:i,genre:a,started:o,signal:l,cfg:d,metrics:p}=n,m,_=!1;this.kernelHookBus.emitPreCompact({phase:`before`});let v=new te(this.sessionLog),y=null,b,x;try{y=v.begin({turn:e.round,historyDigest:f(e.history)});let n=t(e.history),g=e.checkpoint===void 0?n?await Oi(r,i,a,e.history,n.end):null:e.checkpoint,S=await w({history:e.history,checkpointEnd:g?.end,focus:e.focus,limit:e.thresholdChars,trigger:e.trigger,measureHistory:t=>Vr({sections:e.sections,base:e.base,history:t,rounds:e.rounds}),summarize:async({texts:e,focus:t})=>{if(g)return g.summary;let n=performance.now(),r=Math.max(0,Math.min(3e4,36e4-(n-o)));if(l.aborted||r<=0)return _=!0,null;let a=u+(t?`

本轮焦点：`+U(t,500):``)+`

---
`+e.join(`

`);m={purpose:`compaction`,fallback:!1,context:{},total:s({model:i,stream:!1,messages:[{role:`user`,content:a}]}),httpMs:0},p.requests.push(m),p.httpRequests++;try{return await this.summarizeHistory(e,t,d,i,l,r,e=>{m&&(m.usage=e)})}finally{m.httpMs=performance.now()-n}}});if(Rf(l),x={applied:!1,replacedChars:S.replacedChars,reason:S.reason,trigger:e.trigger,beforeChars:e.beforeChars},S.applied){if(v.recordSummary(y,{summary:S.summary,shadowedRange:S.shadowedRange,shadowedSeqs:S.shadowedSeqs,shadowedTokenCount:S.shadowedTokenCount,shadowedChars:S.shadowedChars,retainedChars:S.retainedChars,retainedLines:S.retainedLines.length,...S.retainedUserMessages.length>0?{retainedUserChars:S.retainedUserChars,retainedUserMessages:S.retainedUserMessages.length}:{}}),S.retainedLines.length>0){let e=c(S.retainedLines),t=S.retainedSourceIndices;v.recordPrune(y,{shadowedRange:{start:t[0],end:t[t.length-1]+1},shadowedSeqs:t,shadowedTokenCount:e.estimatedTokens,shadowedChars:e.chars,marker:h})}v.assertUnchanged(e.history);try{let t=Hr({sections:e.sections,context:e.context,base:e.base,history:S.history,rounds:e.rounds,limit:e.limit,compacted:!0});if(t.messages.includes(S.history[0])){let o=n&&S.summary&&!g?await ki(r,i,a,e.history,n.end,S.summary):!0;return o||(b=`persistence`),x={applied:!0,replacedChars:S.replacedChars,reason:g?`checkpoint-reused`:`applied`,trigger:e.trigger,retainedChars:S.retainedChars,retainedUserChars:S.retainedUserChars,beforeChars:e.beforeChars,afterChars:t.unfittedTotal.chars,...o?{}:{failureCode:`persistence`}},m&&(m.reason=x.reason),{history:S.history,info:x,assembled:t}}x.reason=`summary-not-admitted`,b=`commit`}catch{x.reason=`rebuild-failed`,b=`commit`}}else b=T({reason:S.reason,summaryCancelled:_,aborted:l.aborted}),b&&(x.failureCode=b);return m&&(m.reason=x.reason),{history:null,info:x,assembled:null}}catch(t){return l.aborted?b=`cancelled`:t instanceof E?b=t.code:y===null?b=`persistence`:b??=`commit`,x={applied:!1,replacedChars:0,reason:b===`busy`?`busy`:`commit-failed`,trigger:e.trigger,beforeChars:e.beforeChars,failureCode:b},m&&(m.reason=x.reason),{history:null,info:x,assembled:null}}finally{if(y!==null)try{v.end(y,b?{code:b,message:g[b]}:void 0)}catch{}this.kernelHookBus.emitPostCompact({phase:`after`})}}endTransport(){let e=this.streaming;this.streaming=this.paused=!1,this.controller=this.resumeResolve=null,e&&this.hooks.onStatus(`idle`)}releaseAttempt(){this.ownerStopped=!1,clearInterval(this.watchdog),this.watchdog=void 0,this.suspendedTurn||this.sessionLog?.end(),this.currentModelPlan=[],this.kernelLog=this.sessionLog=this.kernelBudget=this.kernelCumulativeBudget=null,this.kernelWindowRemaining=this.kernelWorldState=this.kernelReasoningEffortPin=null,this.kernelTurnTiming=this.kernelPlan=this.lastPlanSnapshotKey=null,Ml(null),this.samplingInterrupt=this.activeTurnMeta=null,this.toolsInFlight=this.suspendedTurn=!1,this.activeTurnProse=``,this.activeTurnStep=0,this.activeTurnExecutedCallIds.clear(),this.resumedExecutedCallIds.clear()}async driveTurn(e,t,n,r,i){this.driving=!0;try{let a=await this.runAttempt(e,t,n,r?`manual`:`initial`,i);if(!a)return;for(;this.paused;)await new Promise(e=>{this.resumeResolve=e});if(this.suspendedTurn)return;let o=async()=>{this.endTransport(),await this.hooks.onDone(``,!1,void 0,void 0,a.attempt,a.audit)};if(this.hooks.canContinueTurn?.(a.attempt)===!1||a.signal.aborted||!a.unchanged()||(this.hooks.onDiscardDraft?.(`auto-retry`),a.signal.aborted||!a.unchanged()))return await o();let s;if(a.fallback){let e=At(a.fallback.id);if(!e)return await o();let t=sp();if(s=`${a.fallback.reason}，已自动切换到备用预置「${e.name} · ${e.model}」重试本轮，可在设置里切回。`,this.hooks.onNotice(s),a.signal.aborted||!t())return await o()}this.releaseAttempt(),await this.runAttempt(e,t,{...n,skipUserMessagePush:!0},`automatic`,i,s)}finally{let e=this.suspendedTurn;this.endTransport(),this.releaseAttempt(),this.driving=!1,e||this.drainInbox()}}async runAttempt(e,i,a,o,s,c){let u=sp(),f=o!==`initial`,h,g=performance.now(),_=``,te=0,w=new Date().toISOString();i=(i||``).trim();let T=a.turnKind??Ze(i),E=T===`meta`,ne=zc(e),{injectedContext:oe,claimed:le}=s;if(!Ie(e.genre)){this.hooks.onNotice(`当前版本不认识这个题材，可在存档管理导出。`);return}if(e.ended){this.hooks.onNotice(`此生已终。点「重新开始」或到存档管理开新人生`);return}let D=Pn(`R`),O={logicalId:a.logicalId,attemptId:D,canRetry:!1,toolWrites:!1};this.hooks.onAttempt?.(O);let k=a.slotId??`default`;this.kernelLog=new p(d,{slotId:k,attemptId:D,logicalId:a.logicalId}),this.sessionLog=new x(this.kernelLog),this.samplingInterrupt=new Zd,this.toolsInFlight=!1,this.suspendedTurn=!1,this.activeTurnMeta={turnId:D,slotId:k,inputText:i},this.activeTurnProse=``,this.activeTurnStep=0,this.activeTurnExecutedCallIds=new Set;let ue=this.pendingResume;this.pendingResume=null,this.resumedExecutedCallIds=ue?new Set(ue.executedCallIds):new Set;for(let e of this.pendingInboxEvents)try{this.sessionLog.append(e.type,e.data)}catch(e){console.warn(`[inbox] 缓冲的收件箱事件进日志失败，已跳过：`,e)}this.pendingInboxEvents=[],this.kernelBudget=new Md(this.kernelOptions?.budgetConfig),this.kernelCumulativeBudget=new Id({limitChars:this.kernelOptions?.cumulativeLimitChars??r(fe())*15}),this.kernelReasoningEffortPin=new Kd,this.kernelWindowRemaining=new Ud({limitChars:r(fe())}),Ml(()=>this.kernelWindowRemaining?.snapshot().remainingChars??null),this.toolPipeline.resetRepeatReminder(),this.kernelWorldState=new No,this.kernelTurnTiming=new b,this.kernelTurnTiming.markTurnStarted(g),this.kernelPlan=new Rl(D),this.lastPlanSnapshotKey=null,this.currentModelPlan=[];let A=null,de=e=>{A||=e},pe=null,me=!1,he=()=>{if(!u())throw me=!0,Error(`本轮接口或模型已变更，本轮未保存。`)},ge=null,_e=!1,ve=!1,ye=!1,be=async(e,t)=>{!ye&&this.kernelLog&&this.kernelPlan&&(ye=!0,this.sessionLog?.appendKernel({type:`attempt-end`,data:{reason:e,saved:t,canRetry:O.canRetry,plan:this.kernelPlan.snapshot()}}),this.kernelHookBus.emitStop({reason:e,saved:t}),this.emitPlan(e===`completed`?`completed`:`interrupted`,e===`completed`?void 0:y(e),!1),this.sessionLog?.end(),await this.sessionLog?.flush())},xe=-1,Se=0,j=0,Ce=0,we=0,Te=null,Ee=!1,De=!1,M=0,Oe=e=>{throw de(`budget-`+e),this.sessionLog?.appendKernel({type:`budget-stop`,data:{reason:e,step:xe,detail:wd[e]}}),new Td(e)},ke=e=>{let t=this.kernelBudget?.observe(e,performance.now());t?.action===`stop`&&Oe(t.reason)},Ae=(e,t,n)=>{if(!Ee||!this.kernelBudget||!this.kernelLog)return;let r=performance.now(),i=Cd({result:e,outcome:t,toolCalls:we,hasProseLine:Te!==null}),a=this.kernelBudget.endStep(i,r),o=this.kernelBudget.staticReadObservation;if(this.sessionLog?.appendKernel({type:`step-end`,data:{step:xe,result:i,outcome:t,next:a.action===`stop`?`budget-stop`:n,toolCalls:we,proseChars:Ce,reasoningChars:j,ms:Math.round(r-Se),...o?{repeatedStaticReads:o}:{}}}),Ee=!1,a.action===`stop`&&Oe(a.reason),t!==`stream-retry`&&j>1e4&&Te===null&&we===0)throw de(`reasoning-cap`),Error(`reasoning-cap`)};{let t=wn();this.sessionLog?.appendKernel({type:`attempt-start`,data:{phase:e.phase,isRetry:f,workflow:a.workflow??`A`,model:t?xt(t):``,thinking:t?at().items.find(e=>e.id===t.id)?.thinking??`low`:`low`,...ue?{resumedTurnId:ue.turnId}:{}}})}let je=!!a.logicalId&&a.allowRetry===!0&&e.phase===`life`&&(o===`initial`||o===`automatic`&&this.retryableTurn===a.logicalId),N=a.choice;if(N&&(e.phase!==`life`||N.sourceIndex!==e.messages.length-1||e.messages[N.sourceIndex]?.role!==`assistant`)){this.hooks.onError(`所选行动已失效，本轮未保存。`),await this.hooks.onDone(``,!1,void 0,void 0,O),await be(`invalid-choice`,!1);return}let P=(a.images||[]).filter(e=>typeof e==`string`&&e.startsWith(`data:image/`)),Me=P.length>0,F=wn();if(!ce(F)){je&&(this.retryableTurn=a.logicalId,O.canRetry=!0),this.hooks.onError(`尚未配置接口。请打开设置，填写兼容接口地址、API Key 与模型名称。本轮未保存。`),await this.hooks.onDone(``,!1,void 0,void 0,O),await be(`no-api`,!1);return}let I=xt(F);this.lockStaleForms?.();let Re=Ne(i,e,Me,oe),ze=N?Ls(Re,N):Re;a.skipUserMessagePush||e.messages.push({role:`user`,content:Re,...T===`story`?{}:{turnKind:T},...Me?{images:P}:{},...a.silent?{silent:!0}:{}}),this.hooks.onThinking(),this.hooks.onPhase(`think`),this.controller=new AbortController;let{signal:L}=this.controller,Be=async e=>{if(L.aborted)throw new DOMException(`The operation was aborted.`,`AbortError`);if(!u())throw me=!0,Error(`本轮接口或模型已停用或变更，本轮未保存。`);return await fetch(l(F.url),{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer `+F.key},body:typeof e==`string`?e:e(),signal:L})};this.streaming||(this.streaming=!0,this.hooks.onStatus(`running`)),this.lastProgressAt=performance.now();let Ve=!1,He=!1,Ue=!0,We=``,Ge=!1;this.watchdog=setInterval(()=>{if(this.paused||L.aborted)return;let e=performance.now();e-g>=36e4?(de(`timeout-total`),He=!0,this.interruptSampling(!1)):e-this.lastProgressAt>=12e4&&(de(`timeout-120`),Ve=!0,this.interruptSampling(!1))},4e3);let R=``,qe=!1,Je,Ye=[],Xe=!1,z=!1,Qe=!1,B,et=!1,tt,nt=!1,rt=a.workflow??`A`,it=a.limitedTools??!1,st=a.ablation??Nn,lt=It(st),V={workflow:rt,httpRequests:0,toolRounds:0,toolCalls:0,toolMs:0,retries:0,firstProseMs:null,lastProseToSaveMs:null,requests:[]},ut=g,H,dt=null,ft=e.timeline?.boundary??0,pt=Qr(e.messages,ft),U=!E&&e.phase===`life`&&pf(pt),mt=U?Af(e):[];this.activeTurnMeta&&(this.activeTurnMeta.retryableText=!U&&!E&&!f&&!N&&!P.length&&!ue&&!oe.length&&le.length===1);let ht={player:N?N.freeText:i,selectedTitles:N?.selected.map(e=>e.title)??[],previousAssistant:pt},gt=[i,N?.freeText,...N?.selected.map(e=>e.title+` `+e.detail)??[],...$r(pt)].join(`
`),vt=null,yt=[];{let e=this.skillTrigger.detectImplicitSkills({playerText:[i,N?.freeText??``].join(`
`),choiceTitles:N?.selected.map(e=>e.title)??[],priorProse:pt},k);e.length&&(yt=e.map(e=>e.name),vt=Yd(e))}{let t=e.phase===`character`?[Ll(`creation-check`),Ll(`creation-form`),Ll(`save`)]:U?[Ll(`ruling`),Ll(`prose`),Ll(`save`)]:[Ll(`prose`),Ll(`save`)];this.kernelPlan?.setItems(t),this.kernelPlan?.mark(t[0].id,`in_progress`),this.currentModelPlan=e.modelPlan??[],this.emitPlan(`active`)}try{let o=!E&&!f&&!lt&&!Qc(F.url,I),s=0,c=[];Xd(o)&&this.samplingInterrupt?.register();let l,d=U?mf(pt):void 0,p=U&&!d?`# 本轮险境证据未通过核对
只能写非终局后果。`:``;if(d){M=performance.now(),De=!0,this.activeTurnStep=0,this.sessionLog?.appendKernel({type:`step-start`,data:{step:-1,phase:`ruling`}});let t=e.stats.health,n=await Lf([e.updatedAt,e.messages.length,t,pt]),r=[N?.selected.length?i:N?.freeText||i,N?.selected.length?N.selected:null,N?.advanceOnly===!0,P],o=e.dash.items,s=e=>Pf(d,t,e,o,mt);tt=await zf(a.slotId,n,r,L,async()=>{let t=await Be(()=>JSON.stringify({model:I,stream:!1,messages:Bf(d,pt,ze,e.dash.items)}));if(!t.ok)throw Error(`行动解释接口返回 ${t.status}，本轮未保存。`);let n=(await t.json())?.choices?.[0],r=typeof n?.message?.content==`string`&&!n.message.refusal&&n.finish_reason===`stop`?hf(n.message.content):void 0;if(!r)throw Error(`行动解释未完成，本轮未保存。`);return{approach:r,ruling:s(r)}},e=>{if(e.ruling!==`fatal`)return e;let t=s(e.approach);return t===`fatal`?e:{...e,ruling:t}}),await this.waitIfPaused(L),this.lastProgressAt=performance.now(),p=Vf(d,tt.approach,tt.ruling),this.sessionLog?.appendKernel({type:`step-end`,data:{step:-1,result:`delivered`,toolCalls:0,proseChars:0,reasoningChars:0,ms:Math.round(performance.now()-M)}}),De=!1,this.kernelPlan?.mark(`ruling`,`complete`),this.kernelPlan?.mark(`prose`,`in_progress`),this.emitPlan(`active`)}!E&&e.phase===`character`&&!e.openingDraws?.length&&(O.toolWrites=!0,fd(e,`opening_draw`,{})),!E&&e.phase===`character`&&!e.identityDraw&&(O.toolWrites=!0,Du(e)),$n(D),Ke(D);let h=this.loadedToolNames,y=new Set,b=null,x=!1,C=!1,w,oe=!1,A=null,ve=new Si,ye=(e,t)=>{let n=ve.finish(e);if(Ae(t,e,n),Cd({result:t,outcome:e,toolCalls:we,hasProseLine:Te!==null})===`no-progress`&&we===0&&Te===null&&c.length>0){let e=c.length,t=c.reduce((e,t)=>e+t.call.content.length+t.replies.reduce((e,t)=>e+t.content.length,0)+(t.deferred?.reduce((e,t)=>e+t.content.length,0)??0),0);c.length=0,this.sessionLog?.appendKernel({type:`transient-purge`,data:{step:xe,batches:e,chars:t,reason:`no-progress`}})}};for(;ve.state===`request`;){let d=ve.round,be=wn();if(!u()||!ce(be)||xt(be)!==I){me=!0,this.hooks.onError(`本轮接口或模型已停用或变更，本轮未保存。`),ve.decidePreStep({kind:`reject`,reason:`interface-disabled`});break}if(d===0&&ve.decidePreStep({kind:`enter`,messages:le})!==`request`){pe=`completed`;break}xe=d,Se=performance.now(),j=0,Ce=0,we=0,Te=null,Ee=!0;let De=this.kernelBudget?.beginStep(d,Se);De?.action===`stop`&&Oe(De.reason);let M=this.kernelReasoningEffortPin?.effortForRequest(I,be?.thinking,`sampling`)??{effort:be?.thinking??`low`,change:`none`},Ae=M.effort??`low`;(M.change===`pinned`||M.change===`re-pinned`||M.change===`reset`)&&this.sessionLog?.appendReasoningEffortPin(I,M.effort??null,M.change===`pinned`?`pin`:M.change===`re-pinned`?`re-pin`:`reset`),this.activeTurnStep=d,this.sessionLog?.appendKernel({type:`step-start`,data:{step:d,phase:`request`,thinking:Ae}}),d===0&&e.phase===`character`?(this.kernelPlan?.mark(`creation-check`,`complete`),this.kernelPlan?.mark(`creation-form`,`in_progress`)):this.kernelPlan?.mark(`prose`,`in_progress`),this.emitPlan(`active`);let je=ft?ft+1:0,P=e.messages.length,Ne=0;for(;P>je&&Ne<24;)P--,(e.messages[P].turnKind!==`meta`||P===e.messages.length-1)&&Ne++;let Ie=e.messages.slice(P);if(N&&N.sourceIndex>=P){let e=N.sourceIndex-P,t=Ie[e];Ie[e]={...t,content:t.content.split(`
`).filter(e=>!e.trimStart().startsWith(`[选]`)).join(`
`)};let n=Ie.length-1;Ie[n]={...Ie[n],content:ze}}let Re=new Set(Ut(e,P).map(e=>e-P)),Ve=Ie.filter((e,t)=>!Re.has(t)&&!Re.has(t+1)),Ke=Xf(re(Ve,Ve.length-1)),Ze=hd(h,e.genre,e.phase);y=o?Ze.names:new Set;let $e=gd(e.genre,e.phase),at=Dl(),ct=it&&V.toolCalls>=2,W={model:I,stream:!0,stream_options:Ue?{include_usage:!0}:void 0,reasoning_effort:Ae,max_tokens:32768,...o?{tools:Object.freeze(Ze.tools),tool_choice:ct?`none`:`auto`}:{temperature:.9}},bt=Rc(e,{text:i,slotId:k,attemptId:D,toolNames:[...y],directScopes:$e})?.budgeted.text??``,G=gs(Ui(e),!o,rt,gt,pt,this.getWorlds(),ht,y,$e,at,`off`,st,i,a.mindHost,a.promptShrink,E?void 0:a.egiMode),St=lt?G.required.contract:``;f&&e.phase!==`character`&&(G.required.contract=bo(n,G.txSignalHit)),!f&&o&&e.phase===`life`&&_s(e)===0&&(G.required.contract=bo(v,G.txSignalHit)),ee()&&o&&e.phase===`life`&&(G.required.contract=bo(m(G.required.contract,e.phase,f,_s(e),!0),G.txSignalHit)),lt&&(G.required.contract=St);let Ct=this.kernelCumulativeBudget?.pendingReminder()??null,wt=r(fe()),Tt=Math.floor(wt*S()),Et={ruling:p,...G.required,...!lt&&Ct?{budgetReminder:Ct.text}:{},...!lt&&vt?{skillHint:vt}:{},...!lt&&bt?{situation:bt}:{}},Dt=ms(Et,G.tiers),Ot=null,kt,At=!1;if(!E&&d===0&&!x){let n=Kc({sections:Dt,base:W,history:Ke,rounds:c,limit:wt});if(!n.trigger&&!b&&(kt=n.total),n.trigger!==null){if(A)b=A.history,w=A.info,A=null;else{let r=t(Ke),i=r?await Oi(k,I,e.genre,Ke,r.end):null;if(i){x=!0;let t=this.kernelTurnTiming?.beginCompaction(performance.now()),r=await this.executeCompaction({history:Ke,sections:Dt,context:{priorityCount:G.priorityCount,required:Et,tiers:G.tiers},base:W,rounds:[...c],limit:wt,thresholdChars:Tt,focus:e.compactionFocus,trigger:n.trigger,round:d,beforeChars:n.total.chars,checkpoint:i},{slotId:k,requestModel:I,genre:e.genre,started:g,signal:L,cfg:F,metrics:V});t?.end(performance.now()),r.history||Jc(this.sessionLog,Ke),w=r.info,r.history&&r.assembled&&(b=r.history,Ot=r.assembled,At=!0)}}}}let jt=Ot??Hr({sections:Dt,context:{priorityCount:G.priorityCount,required:Et,tiers:G.tiers},base:W,history:b??Ke,rounds:c,limit:wt},kt),Mt=jt.unfittedTotal.chars,Nt=this.kernelWindowRemaining?.pendingReminder(Mt)??null,Pt=this.kernelWindowRemaining?.pendingFallback(Mt,Hd(x,A!==null))??null,Ft={...Et,...!lt&&Nt?{windowReminder:Nt.text}:{},...!lt&&Pt?{windowFallback:Pt.text}:{}},It=ms(Ft,G.tiers),Lt=this.kernelWorldState?.render(It)??null;if(Lt)try{this.sessionLog?.append(`world-state/diff`,{step:d,full:Lt.full,changed:Lt.changed.map(e=>e.name),unchanged:Lt.unchanged.length})}catch{}let K=Nt||Pt?Hr({sections:It,context:{priorityCount:G.priorityCount,required:Ft,tiers:G.tiers},base:W,history:b??Ke,rounds:c,limit:wt}):jt;A&&=(b=A.history,w=A.info,null);let Rt=K.unfittedTotal.chars>wt?`tier`:K.unfittedTotal.chars>=Tt?`ratio`:null;if(!E&&!x&&Rt!==null){x=!0;let n=t(Ke),r=n?await Oi(k,I,e.genre,Ke,n.end):null;if(r){let t=this.kernelTurnTiming?.beginCompaction(performance.now()),n=await this.executeCompaction({history:Ke,sections:It,context:{priorityCount:G.priorityCount,required:Ft,tiers:G.tiers},base:W,rounds:[...c],limit:wt,thresholdChars:Tt,focus:e.compactionFocus,trigger:Rt,round:d,beforeChars:K.unfittedTotal.chars,checkpoint:r},{slotId:k,requestModel:I,genre:e.genre,started:g,signal:L,cfg:F,metrics:V});t?.end(performance.now()),w=n.info,n.history&&n.assembled&&(b=n.history,K=n.assembled)}else oe||(oe=!0,this.executeCompaction({history:Ke,sections:It,context:{priorityCount:G.priorityCount,required:Ft,tiers:G.tiers},base:W,rounds:[...c],limit:wt,thresholdChars:Tt,focus:e.compactionFocus,trigger:Rt,round:d,beforeChars:K.unfittedTotal.chars},{slotId:k,requestModel:I,genre:e.genre,started:g,signal:L,cfg:F,metrics:V}).then(e=>{e.history&&(A={history:e.history,info:e.info})}).catch(e=>{console.warn(`[compaction] 后台压缩失败，已跳过：`,e)}).finally(()=>{oe=!1}))}else if(b&&w){let e=Hr({sections:It,context:{priorityCount:G.priorityCount,required:Ft,tiers:G.tiers},base:W,history:b,rounds:c,limit:wt,compacted:!0}),t=e.messages.includes(b[0]);w={...w,applied:t,reason:t?At?w.reason:`attempt-reused`:`summary-not-admitted`,beforeChars:At&&w.beforeChars!==void 0?w.beforeChars:K.unfittedTotal.chars,afterChars:e.unfittedTotal.chars},t&&(K=e)}w?.applied&&!C&&(C=!0,this.kernelWorldState?.resetVolatileSections(),this.kernelWorldState?.beginWindow()),await this.waitIfPaused(L),performance.now()-g>=36e4&&(He=!0,de(`timeout-total`),this.interruptSampling(!1),Rf(L));let zt=ur(F,I),Bt=wt;if(zt!==void 0){let e=Wc(K.total.estimatedTokens,zt,K.total.chars);if(e!==void 0){Bt=e;let t=K.total.estimatedTokens;try{K=Hr({sections:It,context:{priorityCount:G.priorityCount,required:Ft,tiers:G.tiers},base:W,history:b??Ke,rounds:c,limit:e})}catch{throw Error(`本轮请求超出模型窗口（约 ${t} token > ${zt} token），请缩短本轮输入后重试。`)}if(K.total.estimatedTokens>zt)throw Error(`本轮请求超出模型窗口（约 ${K.total.estimatedTokens} token > ${zt} token），请缩短本轮输入后重试。`)}}let Vt,Ht=0;if(G.egiCandidate){let e=performance.now();try{let e=Ur(K,G.egiCandidate.text,Bt,Tt,zt);Vt=e.admission,K=e.assembled}catch{Vt=`assembly-rejected`}finally{Ht=performance.now()-e}}let{body:Gt,systemText:Kt,injected:qt,rejected:Xt,sectionSizes:Zt}=K;vt&&Kt.includes(vt)&&(this.skillTrigger.markTriggered(yt,k),this.sessionLog?.appendSkillImplicitTrigger(d,yt),vt=null,yt=[]),Ct&&Kt.includes(Ct.text)&&this.kernelCumulativeBudget?.markReminderDelivered(Ct);let Qt=!!Nt&&Kt.includes(Nt.text),$t=!!Pt&&Kt.includes(Pt.text);Qt&&this.kernelWindowRemaining?.markReminderDelivered(),$t&&this.kernelWindowRemaining?.markFallbackDelivered(),w?.applied&&K!==jt&&!Qt&&!$t&&this.kernelWindowRemaining?.resetWindow();let en=Ts(Kt,qt,Xt,{sampleIds:G.styleDebug.sampleIds,chars:G.styleDebug.chars,path:f?`retry`:o?e.phase===`life`&&_s(e)===0?`opening`:`normal`:`fallback`});if(Le()){let e=sn(),t=ae();ar({promptText:Kt,budget:en,recall:e&&!qt.memoryEvents?{...e,recalled:[],budgetDropped:[...e.budgetDropped,...e.recalled.map(e=>({...e,reason:`请求总预算不足，未注入事件区`}))]}:e,fact:t&&!qt.memoryFacts?{...t,injected:0,chars:0,budgetDropped:t.budgetDropped+t.injected}:t,digest:qt.memoryDigest?ln():null})}let tn=d===0&&!f&&!ue&&!a.explicitRecovery?vr(JSON.stringify([k,F.id,F.url,F.key,F.model,I,Ae,zt,e.phase,Me,o,E,a.workflow,!!a.limitedTools,!!a.promptShrink?.enabled,fe()])):``;tn&&this.#e&&(tn===this.#e.route&&performance.now()<this.#e.expires?(Ue=!1,Ge=!0):this.#e=void 0);let nn=JSON.stringify(Ge&&tn?{...Gt,stream_options:void 0}:Gt);e.phase===`character`&&xi(nn,bi(Ui(e))),sf().beginGeneration({requestId:D,turnId:D,generationId:`${D}:round-${d}`,phase:e.phase,model:W.model,ablation:st,isE13:lt}),sf().recordRequest(nn),H={purpose:`generation`,fallback:!o,context:Zt,total:K.total,httpMs:0,breakdown:K.breakdown,...G.egiCandidate&&Vt?{egi:{mode:G.egiCandidate.mode,admission:Vt,candidateChars:G.egiCandidate.text.length,sentChars:(qt.genui??``).length,localAdmissionMs:Ht}}:{},...w?{compaction:w}:{},...Lt?{worldState:{full:Lt.full,changed:Lt.changed.map(e=>e.name)}}:{}},V.requests.push(H),V.httpRequests++,Je={systemPrompt:Kt,contractVersion:Yt,model:W.model,temperature:`temperature`in W?W.temperature:null,tools:[...y]},this.sessionLog?.appendRequestHeader({model:W.model,temperature:`temperature`in W?W.temperature:null},[...y]),ut=this.lastProgressAt=performance.now(),w?.applied&&this.kernelReasoningEffortPin?.markCompacted()&&this.sessionLog?.appendReasoningEffortPin(I,null,`compacted`),this.kernelCumulativeBudget?.recordUsage(K.total.chars);let rn=this.kernelTurnTiming?.beginSampling(performance.now()),q=await Be(nn);if(Rf(L),!q.ok){let t=``;try{t=(await q.text()).slice(0,500)}catch{}Rf(L);let n=!this.resumedExecutedCallIds.size&&!(O.toolWrites&&this.activeTurnExecutedCallIds.size);if(n&&q.status===400&&!np(t)&&Ue&&/stream_options|include_usage/i.test(t)){Ue=!1;let n=JSON.stringify({...Gt,stream_options:void 0});if(e.phase===`character`&&xi(n,bi(Ui(e))),sf().recordRequest(n),V.httpRequests++,this.kernelCumulativeBudget?.recordUsage(K.total.chars),q=await Be(n),q.ok&&tn&&cp(t)&&(We=tn),!q.ok){t=``;try{t=(await q.text()).slice(0,500)}catch{}Rf(L)}}if(!q.ok){rn?.end(performance.now()),H.httpMs=performance.now()-ut,H=void 0;let e=Error(`接口返回 `+q.status+(t?`：`+t:``)),r=Zf(e);if(ge=r===`group-disabled`||r===`model-not-found`||r===`server`?Qf(q.status,t):null,r===`group-disabled`)throw me=!0,e;if(q.status===401||q.status===403)me=!0;else if(np(t))throw me=!0,new tp(`接口返回 `+q.status+`：`+t);if(n&&o&&[400,404,415,422].indexOf(q.status)>=0){ge=null,o=!1,c=[],$c(F.url,I),this.hooks.onNotice(`此接口不支持工具调用，已退回完整提示词模式`),ye(`protocol-downgrade`,`downgrade`);continue}throw e}}if(!q.body)throw rn?.end(performance.now()),Error(`此浏览器未提供流式响应能力。`);let an=q.body.getReader(),on=new Kr;R=``,qe=!1;let J=``,un=!1,dn=!1,fn=!1,pn=null,mn=null,hn=new ti((e,t)=>{se(e)&&(pn??=t,mn=Math.max(mn??0,t),Te=t)}),gn=new bd,vn=new Set,yn={current:null},bn=(t,n)=>{let r,i=!1;try{let a=Od(t.name)?JSON.stringify([e.genre,e.phase]):void 0,o=this.toolPipeline.run({state:e,name:t.name,args:ie(t.args),callId:t.id,loadedNames:n,allowedNames:y});r=o.denied,i=o.invalidOutput;let s=a&&a===JSON.stringify([e.genre,e.phase])&&!o.denied&&!o.invalidOutput&&!o.cancelled&&!o.blocked&&!o.truncated&&!o.concludesTurn&&!o.deferredContexts.length&&!o.outcomes?.length&&o.receipt.length>0&&!/^(章节不存在|未知工具|工具参数解析失败)/.test(o.receipt)?a:void 0;return{result:o.receipt,denial:r,invalidOutput:i,reminder:o.reminder,deferredContexts:o.deferredContexts,concludesTurn:o.concludesTurn,staticEvidenceScope:s}}catch{return{result:`工具参数解析失败`,denial:r,invalidOutput:i,deferredContexts:[],concludesTurn:!1,staticEvidenceScope:void 0}}},xn=yd({onReasoningDelta:e=>{_e=!0,this.lastProgressAt=performance.now(),this.kernelTurnTiming?.recordFirstToken(performance.now()),j+=e.length,_+=e,te+=e.length,this.hooks.onThinkToken(e),ke({kind:`reasoning`,chars:e.length})},onTextDelta:e=>{_e=!0;let t=this.lastProgressAt=performance.now();this.kernelTurnTiming?.recordFirstToken(t),this.kernelTurnTiming?.recordFirstMessage(t),hn.push(e,t),R+=e,this.activeTurnProse=R,Ce+=e.length,ke({kind:`prose`,chars:e.length}),hn.acceptBudget(),fn||(fn=!0,this.hooks.onPhase(`write`)),this.hooks.onDelta(e)},onToolArgDelta:e=>{_e=!0;for(let t of gn.add(e))Sn(t);let t=gn.getCall(e.index);t?.id&&t.name&&!vn.has(e.index)&&(vn.add(e.index),this.sessionLog?.appendKernel({type:`tool-call`,data:{step:d,name:t.name,callId:t.id,phase:`requested`}})),(e.id||e.name||e.args)&&(this.toolsInFlight=!0,this.lastProgressAt=performance.now(),this.kernelTurnTiming?.recordFirstToken(performance.now()),ke({kind:`tool-call`}))},onToolCallDone:e=>{vn.has(e.index)||(vn.add(e.index),this.sessionLog?.appendKernel({type:`tool-call`,data:{step:d,name:e.name,callId:e.id||`call_`+d+`_`+e.index,phase:`requested`}})),this.toolsInFlight=!0},onCompleted:e=>{yn.current=e}}).emit,Sn=e=>{sf().recordStreamEvent(e),xn(e)},Cn=0,Tn=()=>{an.cancel().catch(()=>{})};L.addEventListener(`abort`,Tn,{once:!0});let En=[];try{try{for(;!un&&!dn&&J!==`length`&&J!==`content_filter`;){await this.waitIfPaused(L);let e=performance.now(),t;try{t=await an.read()}finally{Cn+=performance.now()-e,H.receiveWaitMs=Cn}await this.waitIfPaused(L),he(),un=t.done;try{for(let e of on.push(t.value,un)){if(he(),sf().recordSseFrame(e.line),e.packet===null){dn=!0;break}let t=e.packet,n=ip(t.usage);n&&(H.usage={...H.usage,...n},H.breakdown&&Nr(H.breakdown,n));let r=Xr(t);if(J&&(r.events.length||r.finishReason&&r.finishReason!==J))throw Error(`接口流在结束后继续生成，本轮未保存。`);for(let e of r.events)he(),e.kind===`reasoning-delta`&&fn||Sn(e);!J&&r.finishReason&&(J=r.finishReason)}}finally{this.hooks.onDeltaBatchEnd?.()}}}finally{et||=hn.sawEnding(),L.removeEventListener(`abort`,Tn),!un&&!L.aborted&&Tn(),an.releaseLock();try{let e=H.usage;this.kernelCumulativeBudget?.recordResponseUsage({outputTokens:e?.completion_tokens,inputTokens:e?.prompt_tokens,cachedInputTokens:e?.cachedInputTokens,outputChars:R.length+j})}catch(e){console.warn(`[budget] 响应用量记账失败：`,e)}}if(H.httpMs=performance.now()-ut,H=void 0,Rf(L),En=gn.completedCalls.map(e=>({index:e.index,id:e.id,name:e.name,args:e.args})),J===`length`)throw ve.noteMaxTokens(),Error(`输出达到长度上限，本轮未保存。`);if(J===`content_filter`)throw Error(`输出被接口过滤，本轮未保存。`);Zr(J,dn,gn.hasCalls),he()}catch(e){throw rn?.end(performance.now()),e}rn?.end(performance.now());for(let e of gn.finish())he(),Sn(e);he(),Sn({kind:`completed`,endTurn:J===`stop`,finishReason:J||null}),sf().finishGeneration({rawText:R,finishReason:J||null});let Dn=xd({endTurn:yn.current?.endTurn??!1,hasFinalAnswer:R.trim()!==``,hasPendingTools:En.length>0});if(Dn===`run-tools`&&o){let t=R;R=this.activeTurnProse=``,t&&!this.samplingInterrupt?.isToolsStopRequested&&(this.hooks.onDiscardDraft?this.hooks.onDiscardDraft(`tool-round`):Xe=!0),s++,V.toolRounds++,V.toolCalls+=En.length;let n=En.map(e=>({id:e.id||`call_`+d+`_`+e.index,name:e.name,args:e.args||`{}`,index:e.index})),r={call:{role:`assistant`,content:t,tool_calls:n.map(e=>({id:e.id,type:`function`,function:{name:e.name,arguments:e.args}}))},replies:[]};c.push(r),this.hooks.onPhase(`read`),this.kernelBudget?.reserveTools(n.length,performance.now()),this.kernelPlan&&!this.kernelPlan.insertBefore(`tools`,`save`,`in_progress`)&&this.kernelPlan.mark(`tools`,`in_progress`),this.emitPlan(`active`);let i=performance.now(),a=this.kernelTurnTiming?.beginToolBlocking(performance.now()),o=!1,u=[],f=!1;for(let e of n){if(he(),this.resumedExecutedCallIds.has(e.id)){r.replies.push({role:`tool`,tool_call_id:e.id,content:op}),this.sessionLog?.appendKernel({type:`tool-result`,data:{step:d,name:e.name,callId:e.id,denied:!1,invalidOutput:!1,resumedSkipped:!0,ms:0}});continue}if(this.samplingInterrupt?.isToolsStopRequested){r.replies.push({role:`tool`,tool_call_id:e.id,content:ap}),this.sessionLog?.appendKernel({type:`tool-result`,data:{step:d,name:e.name,callId:e.id,denied:!1,invalidOutput:!1,interrupted:!0,ms:0}});continue}this.sessionLog?.appendKernel({type:`tool-call`,data:{step:d,name:e.name,callId:e.id,phase:`started`}});let t=performance.now(),{result:n,denial:i,invalidOutput:a,reminder:s,deferredContexts:c,concludesTurn:p,staticEvidenceScope:m}=bn(e,h);this.activeTurnExecutedCallIds.add(e.id);let g=performance.now()-t;we++,i&&Ye.push(i);let _=!!i;!_&&!a&&n!==`工具参数解析失败`&&(o=!0),!_&&!a&&(O.toolWrites||=!rp.has(e.name)),ke({kind:`tool-result`,name:e.name,args:e.args,result:n,staticEvidenceScope:m}),this.sessionLog?.appendKernel({type:`tool-result`,data:{step:d,name:e.name,callId:e.id,denied:_,invalidOutput:a,...p?{concludesTurn:!0}:{},...c.length?{deferred:c.length}:{},ms:Math.round(g)}});let v={role:`tool`,tool_call_id:e.id,content:n};!_&&e.name===`opening_draw`&&n!==`工具参数解析失败`&&(l&&(l.content=`这次抽牌回执已被替代，以当前开局底牌为准。`),l=v),r.replies.push(v);for(let e of c)u.push({role:`user`,content:e});s!==void 0&&u.push({role:`user`,content:s}),p&&(f=!0),/^已注册|^已立档位|^已登记/.test(n)&&this.hooks.onNotice(n)}if(this.toolsInFlight=!1,a?.end(performance.now()),u.length&&(r.deferred=u),n.some(e=>e.name===`plan_update`)&&(this.currentModelPlan=e.modelPlan??[]),V.toolMs+=performance.now()-i,this.kernelPlan?.mark(`tools`,`complete`),this.emitPlan(`active`),ye(`tool-results`,o?`progress`:`no-progress`),t.trim()&&(f||this.samplingInterrupt?.isToolsStopRequested))R=this.activeTurnProse=t,qe=!0;else{this.hooks.onThinking(),this.hooks.onPhase(`think`);continue}}if(Dn===`run-tools`&&!qe)throw Error(`接口没有正常结束正文，本轮未保存。`);if(R.trim()||En.length||J&&J!==`stop`||(ge=`empty`),Dn===`error-no-answer`)throw Error(`接口未返回正文，本轮未保存。`);if(J&&J!==`stop`&&!qe)throw Error(`接口没有正常结束正文，本轮未保存。`);if(!R.trim())throw Error(`接口未返回正文，本轮未保存。`);if(hn.finish(),he(),e.phase===`life`&&mn===null&&!/^\s*\[(?:选|输入|议|终)\][^\S\r\n]*\S/m.test(R))throw Error(`接口未返回正文或可用行动，本轮未保存。`);let Y=tt?.ruling;if(f&&et&&Y!==`fatal`)throw Error(`本轮生成了终局，不能通过重试提交。`);if(Y&&mn===null)throw Error(`主持未写出本轮裁决的后果，本轮未保存。`);if(!E){Qe=!0,this.activeTurnMeta=null;let t=e.messages.length,n=e.phase===`character`?null:await Tc(k);if(he(),n!==null){let n=globalThis.crypto.randomUUID(),r=ot(e);if(a.mindHost?.enabled===!0&&r.phase!==`character`){let e=Jt(r,{text:R,turnId:_t(r),capabilityProfile:a.mindHost.capabilityProfile,knownAgents:a.mindHost.knownAgents,protagonist:a.mindHost.protagonist,worldClockElapsedTicks:a.mindHost.worldClock?.elapsedTicks??null,deadAgents:a.mindHost.deadAgents,settlementEchoDelivered:!!qt.mindSettlementOverflow},{enabled:!0});e.state.mind&&(r.mind=e.state.mind),e.state.scene&&(r.scene=e.state.scene);let t=Pe(r,_t(r),{enabled:!0});t.changed&&t.state.mind&&(r.mind=t.state.mind)}let i=Wi(r,R,t,{batchId:n,startIndex:0}).commands,o=Kf(r,R,t,{ruling:Y,declaredCrisis:U,reqId:D,names:mt,batchId:n,startIndex:i.length}).commands,s=this.hooks.atomicCandidate===!0&&!a.submitBatch,c=null;!lt||a.logicalId&&this.settledLogicalIds.has(a.logicalId)||(c=await Cc(r,R,{turn:t,now:Date.now(),isSilentInput:a.silent,gate:Fe(k,s?t=>_n(e,t):Wt),batchId:n,startIndex:i.length+o.length})),s&&he(),await kc({atomicCandidate:s,state:e,working:r,plan:c,timelineCommands:i,crisisCommands:o,slotId:k,batchId:n,turn:t,raw:R,submit:a.submitBatch??Wt}),s&&he(),c&&(s?B=a.logicalId:a.logicalId&&this.settledLogicalIds.add(a.logicalId),R+=`
`+c.settlementText)}else{if(e.phase!==`character`&&(Kf(e,R,t,{ruling:Y,declaredCrisis:U,reqId:D,names:mt}),Wi(e,R,t)),lt&&e.phase!==`character`&&(!a.logicalId||!this.settledLogicalIds.has(a.logicalId))){a.logicalId&&this.settledLogicalIds.add(a.logicalId);let n=await Cc(e,R,{turn:t,now:Date.now(),isSilentInput:a.silent,gate:Fe(k,Wt)}),r=n.previewCandidate.ledger??={entries:[]};r.pending??=[],n.pending.forEach((e,n)=>{let i=`settle:T${t}:${n}`;r.pending.some(e=>e.id===i)||r.pending.push({id:i,raw:e.raw,reason:e.reason})}),r.checkedFromTurn??=t;for(let t of Object.keys(e))delete e[t];Object.assign(e,n.previewCandidate),R+=`
`+n.settlementText}if(a.mindHost?.enabled===!0&&e.phase!==`character`){let t=Jt(e,{text:R,turnId:_t(e),capabilityProfile:a.mindHost.capabilityProfile,knownAgents:a.mindHost.knownAgents,protagonist:a.mindHost.protagonist,worldClockElapsedTicks:a.mindHost.worldClock?.elapsedTicks??null,deadAgents:a.mindHost.deadAgents,settlementEchoDelivered:!!qt.mindSettlementOverflow},{enabled:!0});t.state.mind&&(e.mind=t.state.mind),t.state.scene&&(e.scene=t.state.scene);let n=Pe(e,_t(e),{enabled:!0});n.changed&&n.state.mind&&(e.mind=n.state.mind)}}}if(!E&&tt&&(e.lastCrisis={...tt,turn:e.messages.length}),!E&&Y===`fatal`&&(e.ended=!0,e.phase=`ended`),pn!==null&&(V.firstProseMs=pn-g),dt=mn,nt=!E&&o&&!!Zt.cleanup,!E&&mn===null)for(let t of e.eventLog?.events??[])t.reqId===D&&cn(t.summary).update&&(t.interrupted=!0);let On=Uc(e,ne,{text:i,slotId:k,attemptId:D});if(!On.factAllowed)throw R=``,Error(`本轮候选未通过事实门：${On.deniedReasons.join(`；`)}，本轮未保存。`);try{this.sessionLog?.append(`situation/gate`,{step:xe,factAllowed:On.factAllowed,inferenceDenied:On.inferenceDenied.map(e=>e.id),inferenceLabelled:On.inferenceLabelled,inferenceOmitted:On.inferenceOmitted})}catch{}e.messages.push({role:`assistant`,content:R,...T===`story`?{}:{turnKind:T}}),z=!0,nt&&na(e),this.kernelPlan?.mark(e.phase===`character`?`creation-form`:`prose`,`complete`),ye(`delivered`,`delivered`),this.emitPlan(`active`)}}catch(e){if(Qe&&!z&&(R=``),!u()&&!z&&(me=!0,R=this.activeTurnProse=``),Ee&&j>1e4&&Te===null&&we===0&&de(`reasoning-cap`),Ee&&this.sessionLog){let e=Cd({result:`failed`,outcome:`thrown`,toolCalls:we,hasProseLine:Te!==null});this.kernelBudget?.endStep(e,performance.now()),this.sessionLog?.appendKernel({type:`step-end`,data:{step:xe,result:e,outcome:`thrown`,toolCalls:we,proseChars:Ce,reasoningChars:j,ms:Math.round(performance.now()-Se)}}),Ee=!1}De&&this.sessionLog&&(this.sessionLog?.appendKernel({type:`step-end`,data:{step:-1,result:`failed`,toolCalls:0,proseChars:0,reasoningChars:0,ms:Math.round(performance.now()-M)}}),De=!1);let t=_.slice(-1500),n=L.aborted||e?.name===`AbortError`;if(A===`budget-no-progress`)this.hooks.onError(`连续多圈没有推进，已停止，本轮未保存。`,{reasoningTail:t});else if(A===`budget-tool-limit`)this.hooks.onError(`本圈工具调用过多，已停止，本轮未保存。`,{reasoningTail:t});else if(A===`reasoning-cap`)this.hooks.onError(`这一圈想得太久了，还没写出正文，已自动停止。本轮未保存，点一下重新发就行。`,{reasoningTail:t});else if(e instanceof Td)this.hooks.onError(wd[e.reason]+`，已停止，本轮未保存。`,{reasoningTail:t});else if(He)this.hooks.onError(`这一轮已经超过 6 分钟还没写完，已自动停止。本轮未保存，点一下重新发就行。`,{reasoningTail:t});else if(Ve&&!this.ownerStopped)this.hooks.onError(`接口超过 120 秒没有任何回应，已自动停止。本轮未保存。`,{reasoningTail:t});else if(n)R.trim()||this.hooks.onNotice(`本次生成已停止。`);else{let t=ep(e);this.hooks.onError(c?`${t}（${c}仍未成功。）`:t,e instanceof tp?{code:e.code}:void 0)}pe=Ve&&this.ownerStopped?`cancelled`:A??(n?`cancelled`:`failed`)}finally{H&&(H.httpMs=performance.now()-ut),clearInterval(this.watchdog),this.watchdog=void 0,this.hooks.onClearThinking();let t=!O.toolWrites&&!this.resumedExecutedCallIds.size,n=t&&!this.samplingInterrupt?.isToolsStopRequested&&o===`initial`&&!Qe&&!a.explicitRecovery&&!ue&&!this.suspendedTurn&&!z&&!N&&!U&&!R.trim()&&!this.activeTurnProse.trim()&&pe!==`cancelled`&&A!==`reasoning-cap`&&!String(A).startsWith(`budget-`)&&!He&&performance.now()-g<36e4&&!this.ownerStopped&&(!L.aborted||Ve)&&u(),r=n&&!_e&&pe===`failed`&&!Ve&&!L.aborted&&(ge===`group-disabled`||ge===`model-not-found`||ge===`server`||ge===`empty`)?Pt(F.id):void 0,i=n&&(!me||!!r);i?(this.controller=new AbortController,this.samplingInterrupt=null):this.endTransport(),D&&!this.suspendedTurn&&(!z&&!E&&J(e,D),z||$e(D)),e.updatedAt=new Date().toISOString(),O.canRetry=!z&&je&&t&&(!et||U),this.retryableTurn=O.canRetry&&!this.suspendedTurn?a.logicalId:void 0;let s=z||Ye.length?Je:void 0;s&&(s.usage=V.requests.at(-1)?.usage,Ye.length&&(s.toolDenials=Ye));try{i?h={attempt:O,signal:this.controller.signal,audit:s,unchanged:u,...r&&ge?{fallback:{id:r.id,reason:$f[ge]}}:{}}:this.suspendedTurn||await this.hooks.onDone(R,z,z&&!Xe?e.messages.length-1:void 0,()=>{this.retryableTurn=void 0,!z&&R.trim()&&(ve=!0),z&&dt!==null&&V.lastProseToSaveMs===null&&(V.lastProseToSaveMs=performance.now()-dt),z&&(B&&this.settledLogicalIds.add(B),ve=!0,this.kernelPlan?.mark(`save`,`complete`),this.sessionLog?.appendKernel({type:`save`,data:{confirmed:!0,ms:V.lastProseToSaveMs}}))},O,s)}finally{let t=z&&ve&&!this.suspendedTurn&&!L.aborted&&!this.ownerStopped;t&&We?this.#e={route:We,expires:performance.now()+3e5}:Ge&&!t&&(this.#e=void 0),this.hooks.atomicCandidate&&Lt(e),D&&ct(),V.httpRequests&&this.hooks.onMetrics?.(V)}this.suspendedTurn||await be(pe??(z?`completed`:`failed`),ve);let c=this.kernelTurnTiming?.complete(performance.now())??null;c&&this.sessionLog?.appendTurnProfile(c),C({startedAt:w,endedAt:new Date().toISOString(),durationMs:Math.round(performance.now()-g),reasoningChars:te,reasoningText:_,proseProduced:z,toolCalls:V.toolCalls,...c?{timing:c}:{}})}return h}lockStaleForms;getWorlds=()=>[]};export{lp as Engine};