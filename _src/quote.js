
// Xero item code and Karen's quote tool sheet for a PU item. Draft mapping (Xero items import of 06/10/2026 and Karens_Quote_Tool_v4); Karen to confirm.
function xeroRef(slug,size,ring,extras){
  size=(size||'').toLowerCase(); ring=(ring||'').toLowerCase(); extras=(extras||'').toLowerCase();
  var custom=/custom/.test(size), a5=/a5/.test(size), m, t08=/0\.8 mm/.test(extras), t06=/0\.6 mm/.test(extras);
  var r=function(code,tool){return {code:code,tool:tool};};
  switch(slug){
    case 'ring-binders':
      if(custom)return r('PU-PB-41117 (custom)','Binders A4');
      var p=a5?'PU-A5-':'PU-A4-', tool=a5?'Binders A5':'Binders A4';
      if((m=/(\d+) mm/.exec(ring)))return (a5&&['15','20','25','38','50','65'].indexOf(m[1])<0)?r('PU-PB-41117 (A5 '+m[1]+' mm not on price list)',tool):r(p+'RING-BINDER-2D-'+m[1],tool);
      if(/lever/.test(ring))return a5?r('PU-PB-41117 (A5 lever arch not on price list)',tool):r('PU-A4-LEVER-ARCH',tool);
      if(/no rings/.test(ring))return r(p+'FOLDER',tool);
      return r(p+'RING-BINDER-2D-(ring size)',tool);
    case 'glovebox-wallets': return custom?r('PU-GBW-41113 (custom)','Glove Box Wallets'):r('PU-GLOVE-BOX-WALLET-STD','Glove Box Wallets');
    case 'travel-wallets': return custom?r('PU-TW-41114 (custom)','Travel Wallets'):r('PU-TRAVEL-WALLET-36','Travel Wallets');
    case 'tab-wallets': return r('PU-TAB-WALLET-78','TAB Wallets');
    case 'id-tags':
      if(/small/.test(size))return r('PU-CONF-ID-TAG-SMALL-203','Conference ID Tags');
      if(/large/.test(size))return r('PU-CONF-ID-TAG-LARGE-34','Conference ID Tags');
      if(/card wallet/.test(size))return r('PU-CARD-WALLET-21','Card Wallets');
      return r('PU-IH-41139 (custom)','Conference ID Tags');
    case 'music-folders': return custom?r('PU-MF-41112 (custom)','Music Folders'):r('PU-MUSIC-FOLDER-341','Music Folders');
    case 'notebook-covers': return custom?r('PU-PNC-41111 (custom)','Pocket Note Book'):r(/hard cover/.test(extras)?'PU-PNBC-TOPSIDE-BOARD':'PU-PNBC-TOPSIDE-NOBOARD','Pocket Note Book');
    case 'tally-books': return /small/.test(size)?r('PU-TALLY-SMALL-UNPRINTED','Tally Covers Small'):r('PU-TALLY-LARGE-UNPRINTED','Tally Covers Large');
    case 'clipboard-folders': return custom?r('PU-POLYCB-41130 or PU-PVCCB-41129 (custom)','Binders A4'):(a5?r('PU-A5-CLIPBOARD-FOLDER','Binders A5'):r('PU-A4-CLIPBOARD-FOLDER','Binders A4'));
    case 'certificate-pockets': return custom?r('PU-CP-41159 (custom)','Certificate Pockets A4'):r(/cord/.test(extras)?'PU-A4-CERTPKT-UNPRINTED-CORD':'PU-A4-CERTPKT-UNPRINTED','Certificate Pockets A4');
    case 'pvc-satchels':
      if(/job bag/.test(size))return r(/both sides/.test(extras)?'PU-JOB-BAG-A4-POCKET-2SIDE':/one side/.test(extras)?'PU-JOB-BAG-A4-POCKET-1SIDE':'PU-JOB-BAG-NO-POCKETS','Job Bags');
      if(/v-flap/.test(size))return r('PU-PVC-SATCHEL-VFLAP-S508','PVC Satchels');
      if(/tear drop/.test(size))return r('PU-PVC-SATCHEL-TEARDROP-8','PVC Satchels');
      if(/zip/.test(size))return r('PU-PVC-SATCHEL-ZIP-85','PVC Satchels');
      return r('PU-PS-41126 (custom)','PVC Satchels');
    case 'polypropylene-satchels':
      var th=t08?'08':t06?'06':'038';
      if(/envelope/.test(size))return r('PU-A4-POLY-ENVELOPE-'+th,'Poly Envelopes A4');
      if(/box satchel/.test(size))return r('PU-A4-POLY-BOX-SATCHEL-'+th,'Poly Box Satchels A4');
      return r('PU-PS-41119 (custom)','Poly Box Satchels A4');
    case 'luggage-tags': return r('PU-LUGGAGE-TAG-39','Luggage Tags');
    case 'noren-tags': return r(/large/.test(size)?'PU-NOREN-TAG-LARGE':/small/.test(size)?'PU-NOREN-TAG-SMALL':'PU-NOREN-TAG-STANDARD','Noren Tag Holders');
    case 'presentation-folders':
      if((m=/(\d+) × (\d+)/.exec(size)))return r('PU-DIARY-COVER-'+(t08?'08':'06')+'PP-'+m[1]+'X'+m[2],'Diary Covers');
      return r('PU-DC-41123 (custom)','Diary Covers');
    case 'promotional-products':
      if(/business card/.test(size))return r('PU-POLY-BUSCARD','Poly Business Cards');
      if(/mouse mat/.test(size))return r('PU-MOUSE-MAT','Mouse Mats');
      return r('PU-MPP-41146 (custom)','');
  }
  return null;
}
// Form emails: every form sends one plain-text "request" block laid out for Xero, plus the email field (for Reply) and any file.
// Radio groups carry data-group instead of a name so they are not listed separately in the email; names are added here
// for the browser to group them and removed again on submit.
var BPCF=(function(){
  [].forEach.call(document.querySelectorAll('input[data-group]'),function(r){r.name=r.getAttribute('data-group');});
  function el(f,id){return f.querySelector('#'+id);}
  function val(f,id){var e=el(f,id);if(!e)return '';if(e.type==='checkbox')return e.checked?'Yes':'';return (e.value||'').trim();}
  function radio(f,g){var e=f.querySelector('input[data-group="'+g+'"]:checked');return e?e.parentNode.textContent.trim():'';}
  function dmy(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?m[3]+'/'+m[2]+'/'+m[1]:(s||'');}
  function row(L,k,v){if(v)L.push(k+': '+v);}
  // Contact block in the order Xero's new contact screen asks for it
  function contact(L,c){
    var p=(c.name||'').trim().split(/\s+/), first=p.shift()||'', last=p.join(' ');
    L.push('','CONTACT DETAILS');
    row(L,'Contact name',c.org||c.name); row(L,'First name',first); row(L,'Last name',last);
    row(L,'Email',c.email); row(L,'Phone',c.phone);
    (c.more||[]).forEach(function(x){row(L,x[0],x[1]);});
  }
  function finish(f,subject,L){
    var src=window.BPC_SRC_LINE||'';
    if(src)L.push('','Source: '+src);
    f.querySelector('[name=request]').value=L.join('\n').replace(/\n{3,}/g,'\n\n').trim();
    var s=f.querySelector('[name=subject]'); if(s&&subject)s.value=subject.slice(0,150);
    [].forEach.call(f.querySelectorAll('input[data-group]'),function(r){r.removeAttribute('name');});
  }
  function plural(n,w){return n+' '+w+(n===1?'':'s');}
  return {el:el,val:val,radio:radio,dmy:dmy,row:row,contact:contact,finish:finish,plural:plural};
})();

// Quote request: "Add to quote request" buttons collect products (kept in this browser only).
// On /contact each chosen product becomes an item block with its standard inclusions and extras.
// On /hospital/order chosen Sov products fill the order lines.
(function(){
  var STANDARD=__STANDARD__, HINTS=__HINTS__, GENERIC=__GENERIC__;
  var K='bpc_quote', list=[];
  function load(){try{list=JSON.parse(localStorage.getItem(K)||'[]')||[];}catch(e){list=[];}}
  function save(){try{localStorage.setItem(K,JSON.stringify(list));}catch(e){}}
  function has(k){return list.some(function(x){return x.key===k;});}
  function drop(k){list=list.filter(function(x){return x.key!==k;});save();}
  load();
  var path=location.pathname;
  if(/\/thanks(\.html)?\/?$/.test(path)){list=[];save();return;}
  var onContact=/^\/contact/.test(path), onOrder=/^\/hospital\/order/.test(path);

  // Floating link to the chosen items
  var pill=document.createElement('a'); pill.className='quote-pill';
  document.body.appendChild(pill);
  function renderButtons(){
    var sovOnly=list.length&&list.every(function(x){return x.key.indexOf('sov:')===0;});
    pill.href=sovOnly?'/hospital/order':'/contact';
    pill.textContent='Your chosen items ('+list.length+')';
    pill.hidden=!list.length||onContact||onOrder;
    [].forEach.call(document.querySelectorAll('.add-quote'),function(b){
      var on=has(b.getAttribute('data-key'));
      b.textContent=on?'Added to quote request':'Add to quote request'; b.classList.toggle('on',on);});
    [].forEach.call(document.querySelectorAll('input[name=quote_list]'),function(i){i.value=list.map(function(x){return x.name;}).join('\n');});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.add-quote'); if(!b)return;
    var k=b.getAttribute('data-key');
    if(has(k))drop(k); else {list.push({key:k,name:b.getAttribute('data-name')});save();}
    renderButtons();
  });
  renderButtons();

  // ---- /contact: item blocks (general products only; hospital and UV printing have their own forms) ----
  var form=document.querySelector('form[name=quote-request]');
  if(form){
    var items=[].slice.call(form.querySelectorAll('.item')), addBtn=document.getElementById('add-item');
    function opt(sel){return sel.options[sel.selectedIndex];}
    function v(div,suffix){var e=div.querySelector('#item_'+div.getAttribute('data-n')+'_'+suffix);return e?e.value.trim():'';}
    function checked(div,cls){return [].map.call(div.querySelectorAll(cls+' input:checked'),function(c){return c.value;}).join(', ');}
    function onProduct(div){
      var o=opt(div.querySelector('.item-product'));
      if(o&&o.getAttribute('data-go')){location.href=o.getAttribute('data-go');return;}
      var slug=o?o.getAttribute('data-slug'):'', g=o?o.getAttribute('data-group'):'';
      var std=STANDARD[slug], p=div.querySelector('.item-std'), wrap=div.querySelector('.item-extras-wrap'), box=div.querySelector('.item-extras');
      if(std){p.textContent='Comes with: '+std.desc; p.hidden=false;} else {p.textContent=''; p.hidden=true;}
      var dl=div.querySelector('datalist'), sizes=(std&&std.sizes)||[]; dl.innerHTML='';
      sizes.forEach(function(x){var op=document.createElement('option');op.value=x;dl.appendChild(op);});
      div.querySelector('.size-hint').textContent=sizes.length?'pick a standard size, or type the closed size (or the notebook it fits)':'closed size as used, W × H mm';
      var rw=div.querySelector('.item-ring-wrap'), rs=div.querySelector('#item_'+div.getAttribute('data-n')+'_ring'), rings=(std&&std.rings)||[], rk=rs.value;
      rs.innerHTML='<option value="">Choose one</option>'; rings.forEach(function(x){var op=document.createElement('option');op.text=x;rs.add(op);}); rs.value=rk; rw.hidden=!rings.length;
      var keep=checked(div,'.item-extras').split(', ');
      box.innerHTML='';
      if(std&&std.extras.length){
        std.extras.forEach(function(x){var l=document.createElement('label');var c=document.createElement('input');c.type='checkbox';c.value=x;c.checked=keep.indexOf(x)>=0;l.appendChild(c);l.appendChild(document.createTextNode(' '+x));box.appendChild(l);});
        wrap.hidden=false;
      } else wrap.hidden=true;
      div.querySelector('.item-notes').placeholder=HINTS[g]||GENERIC;
    }
    var COLOURS=__COLOURS__;
    function onMaterial(div){
      var n=div.getAttribute('data-n'), m=div.querySelector('#item_'+n+'_material').value, cs=div.querySelector('#item_'+n+'_colour'), keep=cs.value;
      var r=COLOURS[m]||COLOURS['Standard PVC'], link=div.querySelector('.chart-link');
      cs.innerHTML='<option value="">Choose one</option>';
      r.list.forEach(function(x){var op=document.createElement('option');op.text=x;cs.add(op);});
      (r.chart==='pvc'||!r.chart?['Clear','Other (add to notes)']:['Other (add to notes)']).forEach(function(x){var op=document.createElement('option');op.text=x;cs.add(op);});
      cs.value=keep; if(cs.value!==keep)cs.selectedIndex=0;
      if(r.chart==='pvc'){link.href='#colour-chart';link.removeAttribute('target');link.textContent='see colour chart';}
      else if(r.chart){link.href='/products/printing-and-finishing#colours-'+r.chart;link.target='_blank';link.textContent='see colour chart (new tab)';}
      else{link.href='/products/printing-and-finishing#colours';link.target='_blank';link.textContent='all colour charts (new tab)';}
    }
    function show(div){div.hidden=false; addBtn.hidden=items.every(function(d){return !d.hidden;});}
    function selectSlug(div,slug){var s=div.querySelector('.item-product');for(var i=0;i<s.options.length;i++){if(s.options[i].getAttribute('data-slug')===slug){s.selectedIndex=i;break;}}onProduct(div);}
    items.forEach(function(div){
      div.querySelector('.item-product').addEventListener('change',function(){onProduct(div);});
      div.querySelector('#item_'+div.getAttribute('data-n')+'_material').addEventListener('change',function(){onMaterial(div);});
      var r=div.querySelector('.item-remove');
      if(r)r.addEventListener('click',function(){
        var k=div.getAttribute('data-key'); if(k){drop(k);div.removeAttribute('data-key');renderButtons();}
        [].forEach.call(div.querySelectorAll('input,select,textarea'),function(f){if(f.type==='checkbox')f.checked=false;else if(f.tagName==='SELECT')f.selectedIndex=0;else f.value='';});
        onProduct(div); div.hidden=true; addBtn.hidden=false;
      });
    });
    addBtn.addEventListener('click',function(){var d=items.filter(function(x){return x.hidden;})[0]; if(d){show(d); d.querySelector('.item-product').focus();}});
    // Fill from ?product= and from the chosen items. Hospital items belong on the hospital order form.
    var q=new URLSearchParams(location.search).get('product');
    var queue=list.filter(function(x){return x.key.indexOf('pu:')===0;});
    if(q&&!queue.some(function(x){return x.key==='pu:'+q;}))queue.unshift({key:'pu:'+q,fromLink:true});
    queue.slice(0,items.length).forEach(function(x,i){var div=items[i]; show(div); if(!x.fromLink)div.setAttribute('data-key',x.key); selectSlug(div,x.key.slice(3));});
    var routeSov=document.getElementById('route-sov'), hasSov=list.some(function(x){return x.key.indexOf('sov:')===0;}), pastSel=document.getElementById('past');
    function updRoute(){routeSov.hidden=!(hasSov||/Sov/.test(pastSel.value));}
    pastSel.addEventListener('change',updRoute); updRoute();
    items.forEach(function(d){if(!d.hidden)onProduct(d);});

    // On send: one plain block for the email, contact details first, then one line per item ready for a Xero quote line
    form.addEventListener('submit',function(){
      var F=BPCF, f=form, L=[], val=function(id){return F.val(f,id);};
      var kind=(f.querySelector('input[data-group=enquiry_type]:checked')||{}).value||'quote';
      var who=val('company')||val('name'), n=0, subject;
      var KIND={quote:'QUOTE REQUEST',repeat:'REPEAT ORDER',order:'ORDER',general:'GENERAL ENQUIRY'};
      var head=[KIND[kind]||'REQUEST'];
      var needed=F.dmy(val('needed_by'));
      var lines=[];
      if(kind==='repeat'){
        lines.push('','REPEAT ORDER');
        F.row(lines,'Previous job, invoice or PO',val('repeat_ref')); F.row(lines,'Product',val('repeat_product'));
        F.row(lines,'Quantity',val('repeat_qty')); F.row(lines,'Changes',val('repeat_same')); F.row(lines,'What has changed',val('repeat_changes'));
        subject='Repeat order: '+who+(val('repeat_ref')?', ref '+val('repeat_ref'):'');
      } else {
        lines.push('','ITEMS');
        items.forEach(function(div){
          if(div.hidden)return; var ps=div.querySelector('.item-product'); if(!ps.value)return; n++;
          var pr=v(div,'print'), pos=checked(div,'.item-pos'), ink=v(div,'ink'), ex=checked(div,'.item-extras');
          var printing=pr?pr+(pos?' on '+pos.toLowerCase():'')+(ink?', ink '+ink:''):'';
          var desc=[opt(ps).text,v(div,'size'),v(div,'ring'),v(div,'material'),v(div,'colour'),printing,ex].filter(function(x){return x&&!/^Choose/.test(x);}).join(', ');
          lines.push('',n+'. Qty '+(v(div,'qty')||'not given'));
          lines.push('   '+desc);
          var xr=xeroRef(opt(ps).getAttribute('data-slug'),v(div,'size'),v(div,'ring'),ex);
          if(xr)lines.push('   Xero: '+xr.code+'  |  Quote tool: '+xr.tool);
          if(v(div,'notes'))lines.push('   Notes: '+v(div,'notes'));
        });
        if(!n)lines.push('No product chosen');
        head.push(F.plural(n,'item'));
        subject=(kind==='order'?'Order: ':kind==='general'?'Enquiry: ':'Quote request: ')+who+(n?', '+F.plural(n,'item'):'');
      }
      if(needed){head.push('needed by '+needed);subject+=', needed '+needed;}
      var hospText=[val('company'),val('email'),val('details'),val('repeat_product')].concat(items.map(function(d){return d.hidden?'':v(d,'notes');})).join(' ');
      if(/Sov/.test(val('past'))||/hospital|health|ward\b|medical|clinic|nurs|aged care|patient|theatre|chart folder/i.test(hospText)){
        L.push('*** CHECK: POSSIBLE HOSPITAL (SOV SERVICES) CUSTOMER. Sov chart folders are polypropylene: quote from the Sov price list, not as PVC. ***','');
        subject='HOSPITAL? '+subject;
      }
      L.push(head.join(' · '));
      F.contact(L,{org:val('company'),name:val('name'),email:val('email'),phone:val('phone'),more:[
        ['Delivery suburb and postcode',val('postcode')],['Customer PO',val('reference')],
        ['Prefers',val('contact_pref')],['Ordered before',val('past')]]});
      L=L.concat(lines);
      var other=[]; F.row(other,'File link',val('file_link')); F.row(other,'Notes',val('details')); F.row(other,'News opt-in',val('news_optin'));
      if(other.length)L=L.concat(['','OTHER'],other);
      F.finish(f,subject,L);
    });
  }

  // ---- /hospital/order: fill order lines from chosen Sov products ----
  var ord=document.querySelector('form[name=hospital-order]');
  if(ord){
    var lines=[].slice.call(ord.querySelectorAll('tr.order-line')), addLine=document.getElementById('add-line');
    var MAP={}; try{MAP=JSON.parse(document.getElementById('order-map').textContent);}catch(e){}
    function refreshAdd(){if(addLine)addLine.hidden=lines.every(function(r){return !r.hidden;});}
    function freeLine(){for(var i=0;i<lines.length;i++){var s=lines[i].querySelector('.ol-item');if(!s.value){lines[i].hidden=false;refreshAdd();return s;}}return null;}
    function pick(sel,text){for(var j=0;j<sel.options.length;j++){if(sel.options[j].text===text||sel.options[j].text.indexOf(text)===0){sel.selectedIndex=j;return true;}}return false;}
    if(addLine)addLine.addEventListener('click',function(){var r=lines.filter(function(x){return x.hidden;})[0];if(r){r.hidden=false;r.querySelector('.ol-item').focus();}refreshAdd();});
    var left=[], wanted=[];
    var it=new URLSearchParams(location.search).get('item'); if(it&&MAP[it])wanted.push({text:MAP[it]});
    list.filter(function(x){return x.key.indexOf('sov:')===0;}).forEach(function(x){
      var id=x.key.slice(4); if(id===it)return;
      wanted.push(MAP[id]?{text:MAP[id]}:{name:x.name});
    });
    wanted.forEach(function(w){
      if(!w.text){left.push(w.name);return;}
      var s=freeLine(); if(!s||!pick(s,w.text))left.push(w.text);
    });
    if(left.length){var n=ord.querySelector('#notes'); if(n&&!n.value)n.value='Also: '+left.join('; ');}
    refreshAdd();
  }
})();

// Products page finder: filter cards by name, description or item code
(function(){
  var q=document.getElementById('prod-search'); if(!q)return;
  var cards=[].slice.call(document.querySelectorAll('.pgroup li')), count=document.getElementById('prod-count');
  q.addEventListener('input',function(){
    var t=q.value.trim().toLowerCase(), n=0;
    cards.forEach(function(li){var hit=!t||li.textContent.toLowerCase().indexOf(t)>=0;li.hidden=!hit;if(hit)n++;});
    [].forEach.call(document.querySelectorAll('.pgroup'),function(s){s.hidden=t&&!s.querySelector('li:not([hidden])');});
    count.textContent=t?(n+' matching product'+(n===1?'':'s')):'';
    clearTimeout(q._t); q._t=setTimeout(function(){var f=document.querySelector('.pgroup:not([hidden])');
      if(t&&f){var r=f.getBoundingClientRect(); if(r.top>window.innerHeight*0.6)window.scrollBy({top:r.top-120,behavior:'smooth'});}},600);
  });
})();

// Long galleries: show the first 12 photos, then all on request
(function(){
  [].forEach.call(document.querySelectorAll('.show-photos'),function(b){
    b.addEventListener('click',function(){var g=b.closest('.wrap').querySelector('.gallery');
      [].forEach.call(g.querySelectorAll('.more-photo'),function(f){f.hidden=false;}); b.parentNode.remove();});
  });
})();

// Repeat orders: show the short repeat fields instead of the full item specification
(function(){
  var f=document.querySelector('form[name=quote-request]'); if(!f)return;
  var rep=f.querySelector('.repeat-fs'), items=f.querySelector('.items-fs'), ref=f.querySelector('#repeat_ref');
  var flag=f.querySelector('#repeat_same'), chg=f.querySelector('.repeat-changes');
  function upd(){
    var r=(f.querySelector('input[name=enquiry_type]:checked')||{}).value==='repeat';
    rep.hidden=!r; items.hidden=r; ref.required=r;
    chg.hidden=flag.value.indexOf('Some')<0;
  }
  f.addEventListener('change',function(e){if(e.target.name==='enquiry_type'||e.target===flag)upd();});
  upd();
})();

// Hospital order form: colour choices follow the item chosen on each line
(function(){
  var ord=document.querySelector('form[name=hospital-order]'); if(!ord)return;
  var FOLDER=['Light Grey 2 (was Sov Grey 07)','Navy Blue 4 (was Sov Navy 06)','Pink 5 (was Sov Pink 10)','Yellow 6 (was Sov Yellow 03)','Orange 7 (was Sov Orange 09)','Purple 8 (was Sov Purple 04)','Red 9 (was Sov Red 02)','Apple Green 10 (was Sov Apple Green 11)','Aqua Blue 13 (was Sov Sky Blue 13)','Oxford Blue 14 (was Sov Oxford Blue 01)','Black 16 (on request)'];
  function allowed(t){
    t=t.toLowerCase();
    if(!t)return null;
    if(t.indexOf('holder')>=0)return ['Black gloss','White gloss'];
    if(t.indexOf('clipboard')>=0)return ['White'];
    if(t.indexOf('chest support')>=0)return ['Clear'];
    if(t.indexOf('custom tab divider')>=0)return ['Standard colours (white, red, orange, green, yellow)','Another colour from the range (add it to the notes)'];
    if(t.indexOf('divider')>=0)return ['Not applicable'];
    return FOLDER;
  }
  [].forEach.call(ord.querySelectorAll('tr.order-line'),function(row){
    var item=row.querySelector('.ol-item'), col=row.querySelector('.ol-colour');
    var all=[].map.call(col.options,function(o){return o.text;});
    function upd(){
      var a=allowed(item.options[item.selectedIndex].value?item.options[item.selectedIndex].text:''), keep=col.value;
      col.innerHTML='';
      var list=a||all.slice(1);
      var o0=document.createElement('option');o0.value='';o0.text='Colour';col.add(o0);
      list.forEach(function(t){var o=document.createElement('option');o.text=t;col.add(o);});
      if(list.length===1)col.selectedIndex=1; else if(list.indexOf(keep)>=0)col.value=keep;
    }
    item.addEventListener('change',upd); upd();
    // Print fields follow the item: custom folders take front and spine wording, custom dividers take tab labels,
    // everything else has no wording. Typing wording on a blank or standard folder switches the line to custom print.
    var fr=row.querySelector('.ol-front'), sp=row.querySelector('.ol-spine'), note=document.getElementById('ol-switch');
    function txt(){return item.value?item.options[item.selectedIndex].text:'';}
    function set(el,on,ph){el.disabled=!on;el.placeholder=ph;if(!on)el.value='';}
    function fields(){
      var t=txt(), m=t.match(/^SOV-(PH?F)-(\d+)-(BLANK|STD|CUSTOM)/);
      if(m&&m[3]==='CUSTOM'){set(fr,true,'e.g. Ward 4B, Bed 1');set(sp,true,'e.g. 4B Bed 1');}
      else if(m){set(fr,true,'Custom print only');set(sp,true,'Custom print only');}
      else if(/TAB-CUSTOM/.test(t)){set(fr,true,'Each tab: label and colour, e.g. Obs Blue, Meds Red');set(sp,false,'Not applicable');}
      else{set(fr,false,t?'Not applicable':'Custom print only');set(sp,false,t?'Not applicable':'Custom print only');}
    }
    function toCustom(){
      var m=txt().match(/^SOV-(PH?F)-(\d+)-(BLANK|STD)/); if(!m||!(fr.value.trim()||sp.value.trim()))return;
      var want='SOV-'+m[1]+'-'+m[2]+'-CUSTOM';
      for(var j=0;j<item.options.length;j++){if(item.options[j].text.indexOf(want+' ')===0){item.selectedIndex=j;break;}}
      upd();fields();
      if(note)note.textContent='Changed to custom print ('+want+') because you added wording. Standard print always reads WARD and BED.';
    }
    item.addEventListener('change',fields); fr.addEventListener('change',toCustom); sp.addEventListener('change',toCustom); fields();
  });
})();

// Hospital order form email
(function(){
  var f=document.querySelector('form[name=hospital-order]'); if(!f)return;
  f.addEventListener('submit',function(){
    var F=BPCF, val=function(id){return F.val(f,id);}, L=[], n=0, items=['','ITEMS'];
    [].forEach.call(f.querySelectorAll('tr.order-line'),function(r){
      var it=r.querySelector('.ol-item'); if(!it.value)return; n++;
      var c=r.querySelector('.ol-colour').value, pf=r.querySelector('.ol-front').value.trim(), ps=r.querySelector('.ol-spine').value.trim(), q=r.querySelector('.ol-qty').value.trim();
      items.push('',n+'. Qty '+(q||'not given'),'   '+[it.options[it.selectedIndex].text,c&&c!=='Not applicable'?c:'',pf?(/TAB-CUSTOM/.test(it.options[it.selectedIndex].text)?'tabs: ':'front: ')+pf:'',ps?'spine: '+ps:''].filter(Boolean).join(', '));
    });
    var type=F.radio(f,'order_type'), needed=F.dmy(val('needed_by'));
    L.push(['HOSPITAL ORDER',type,F.plural(n,'line'),needed?'needed by '+needed:''].filter(Boolean).join(' · '));
    F.contact(L,{org:val('facility'),name:val('name'),email:val('email'),phone:val('phone'),more:[
      ['Ward or department',val('ward')],['Delivery address',val('delivery').replace(/\s*\n\s*/g,', ')],['Customer PO',val('po')]]});
    L=L.concat(items);
    var other=[]; F.row(other,'Notes',val('notes')); F.row(other,'Send vendor details to supply team',val('new_supplier_details'));
    if(other.length)L=L.concat(['','OTHER'],other);
    var kind=(f.querySelector('input[data-group=order_type]:checked')||{}).value;
    F.finish(f,'Hospital '+(kind==='reorder'?'reorder':kind==='quote'?'quote':'order')+': '+[val('facility'),val('ward')].filter(Boolean).join(', ')+', '+F.plural(n,'line')+(needed?', needed '+needed:''),L);
  });
})();

// UV print quote email
(function(){
  var f=document.querySelector('form[name=print-quote]'); if(!f)return;
  f.addEventListener('submit',function(){
    var F=BPCF, val=function(id){return F.val(f,id);}, L=[], needed=F.dmy(val('pq-date'));
    var size=val('pq-size'), th=val('pq-thick');
    L.push(['UV PRINT QUOTE',F.radio(f,'customer_type').split(' (')[0],needed?'needed by '+needed:''].filter(Boolean).join(' · '));
    F.contact(L,{org:val('pq-company'),name:val('pq-name'),email:val('pq-email'),phone:val('pq-phone'),more:[['Delivery suburb and postcode',val('pq-post')]]});
    var prod=val('pq-product'); prod=(prod&&prod!=='Something else')?prod:'';
    L.push('','JOB','','1. Qty '+(val('pq-qty')||'not given')+(prod?' · '+prod:''),
      '   '+['UV print: '+val('pq-use'),size?size+' mm':'',th?th+' mm thick':'',val('pq-material'),'material: '+val('pq-supply').toLowerCase(),val('pq-sides'),val('pq-cut'),val('pq-where').toLowerCase()].filter(Boolean).join(', '));
    var other=[]; F.row(other,'Repeat work',val('pq-repeat')); F.row(other,'File link',val('file_link')); F.row(other,'Notes',val('pq-notes')); F.row(other,'News opt-in',val('news_optin')); F.row(other,'Form page',val('pq-page'));
    L=L.concat(['','OTHER'],other);
    F.finish(f,'UV print quote: '+(val('pq-company')||val('pq-name'))+', '+(prod||val('pq-use'))+(needed?', needed '+needed:''),L);
  });
})();

// Sign product cards: "Quote this" fills the print quote form
(function(){
  var f=document.querySelector('form[name=print-quote]'); if(!f)return;
  function set(id,v){var el=f.querySelector('#'+id); if(!el||v==null)return;
    if(el.tagName==='SELECT'){for(var i=0;i<el.options.length;i++){if(el.options[i].text===v){el.selectedIndex=i;break;}}}else{el.value=v;}}
  document.querySelectorAll('a.pick').forEach(function(a){a.addEventListener('click',function(){
    set('pq-product',a.dataset.product); set('pq-use','Sign or panel'); set('pq-material',a.dataset.material);
    set('pq-size',a.dataset.size); set('pq-thick',a.dataset.thick); set('pq-sides',a.dataset.sides);
  });});
})();
