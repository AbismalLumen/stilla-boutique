/* DATOS DE DEMOSTRACIÓN — precios, tallas, nombres y disponibilidad son ilustrativos (demo_data:true).
   Para actualizar el catálogo edite solo este archivo. Estados: 'available' | 'sold_out'. confia_code: null hasta recibir los datos reales de Marian. */
const CATS=['Perfumes','Carteras y Monederos','Accesorios','Lentes','Jeans y pantalones','Blazers','Chaquetas','Sets','Vestidos','Bragas','Blusas','Trajes de baño','Pijamas','Pañoletas'];
const CATIMG={'Perfumes':'c_perfumes','Carteras y Monederos':'bag.png','Accesorios':'c_acc','Lentes':'c_lentes','Jeans y pantalones':'c_jeans','Blazers':'p3','Sets':'p5','Vestidos':'p1a','Blusas':'p6a','Pañoletas':'c_panol'};
const SUB={'Accesorios':'Correas · bisutería · sombreros y gorros · botones imantados','Carteras y Monederos':'Carteras · monederos · tarjeteros'};
const P0={confia_code:null,subcategory:null,description:'',demo_data:true,quantity_available:null};
const PRODUCTS=[
{...P0,id:'ST-0101',confia_code:'DEMO-0101',name:'Vestido estampado geométrico',category:'Vestidos',price_eur:32,sizes:['S','M','L'],status:'available',photos:['p1a','p1'],entry_date:'2026-12-01',is_new:true,accent:'#E8622C'},
{...P0,id:'ST-0102',confia_code:'DEMO-0102',name:'Top acanalado y short celeste',category:'Sets',price_eur:36,sizes:['S','M'],status:'available',photos:['p1b','p1'],entry_date:'2026-12-01',is_new:true,accent:'#7FA7C9'},
{...P0,id:'ST-0103',confia_code:'DEMO-0103',name:'Suéter polo de rayas guinda',category:'Blusas',price_eur:30,sizes:['M','L','XL'],status:'available',photos:['p2'],entry_date:'2026-11-20',is_new:false,accent:'#7A1F2B'},
{...P0,id:'ST-0104',confia_code:'DEMO-0104',name:'Set de lino celeste',category:'Sets',price_eur:44,sizes:['S','M','L'],status:'available',photos:['p3'],entry_date:'2026-12-01',is_new:true,accent:'#A9C4E4'},
{...P0,id:'ST-0105',confia_code:'DEMO-0105',name:'Conjunto de cuadros azules',category:'Sets',price_eur:42,was_eur:52,sizes:['S','M','L','XL'],status:'available',photos:['p5'],entry_date:'2026-11-20',is_new:false,accent:'#2F4FA8'},
{...P0,id:'ST-0106',confia_code:'DEMO-0106',name:'Vestido estampado veraniego',category:'Vestidos',price_eur:34,sizes:['S','L'],status:'available',photos:['p6b','p6'],entry_date:'2026-12-01',is_new:true,accent:'#F06A8F'},
{...P0,id:'ST-0107',confia_code:'DEMO-0107',name:'Suéter polo de rayas rosa',category:'Blusas',price_eur:30,was_eur:38,sizes:['S','M','L'],status:'available',photos:['p6c','p6'],entry_date:'2026-11-20',is_new:false,accent:'#D63A78'},
{...P0,id:'ST-0108',confia_code:'DEMO-0108',name:'Conjunto de rayas fucsia',category:'Sets',price_eur:40,sizes:['M','L'],status:'sold_out',photos:['p6a','p6'],entry_date:'2026-11-20',is_new:false,accent:'#D63A78'}
];
