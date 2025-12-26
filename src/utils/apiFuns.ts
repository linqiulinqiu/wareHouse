

import request from "./request";
const preurl = 'http://47.109.69.17:20012'
// const preurl = 'http://192.168.3.10:20012'


//获取扫码结果

async function getScanRes(code:string,way:boolean){
	// const url = `/api/meteInventoryInfo/scanCode?code=${code}`
	if (way) { // true--扫码入库
		const url = `${preurl}/meteInventoryInfo/scanCodeIn?code=${code}`
		const res = await request.get(url)
		if(res.status === 200){
	  		return res.data
	  	}
		return null;
	} else {// false--扫码出库
		const url = `${preurl}/meteInventoryInfo/scanCodeOut?code=${code}`
		const res = await request.get(url)
		if(res.status === 200){
	  		return res.data
	  	}
		return null;	
	}
	
}

async function getAllIp(isTree?:boolean){
	const url =`${preurl}/tbAnimeIp/findParamsAll`
	const res = await request.get(url)
	if(res.status === 200){
		if(isTree !=undefined && isTree==true){
			const list = mergeTreeData(res.data)
			console.log('list Vue:',list)
			return list
		}else{
			const list = mergeData(res.data)
			console.log('list Vue:',list)
			return list
		}

	  }
	return null;
}
//处理IP数据
interface IPType {
  createTime: string;
  id: number;
  ipName: string;
  modifyTime: string;
  seriesName: string;
}
interface MergedItemType {
  text: string; // ipName
  value: string; // ipName
  children: {
    text: string; // seriesName
    value: number; 
	children?:{
		text: string; // Name
		value: number;
	}[]// id
  }[];
}
function mergeData(data: IPType[]): MergedItemType[] {
  const mergedMap = new Map<string, MergedItemType>();
  data.forEach(item => {
    const { ipName, seriesName,id } = item;
    if (!mergedMap.has(ipName)) {
      mergedMap.set(ipName, {
        text: ipName,
        value: ipName,
        children: []
      });
    }
 
    const group = mergedMap.get(ipName)!;
    group.children.push({
      text: seriesName,
      value: id
    });
  });
  return Array.from(mergedMap.values());
}
//fix prodstore 
async function fixProd(item:any){
	const data = item
	const url = preurl+'/meteInventoryInfo/saveOrUpdate'
	const res = await request.post(url,data,'')
	console.log('fixprod :',res)
	if(res.status === 200){
	  	return true
	  }
	return null;
}
// async function scancodeOut(item:any){
// 	const data = item
// 	const url = preurl+'/meteInventoryInfo/scanCodeOut'
// 	const res = await request.post(url,data,'')
// 	console.log('scanCode out :',res)
// 	if(res.status === 200){
// 	  	return true
// 	  }
// 	return null;
// }

async function loadAlarm(){
	const url = preurl+'/meteInventoryInfo/alarm'
	const res = await request.get(url)
	if(res.status === 200){
	  	return res.data
	  }
	return null;
}
//根据ID查询库存表
async function getDataById(id:any) {
	console.log('id:',id)
	const url = preurl + `/meteInventoryInfo/selectWareInfoBySeriesId?seriesId=${id}`
	const res = await request.get(url)
		if(res.status === 200){
	  	return res.data
	  }
	return null;
}
//根据名字查询
async function getInfoByName(name:string,seriesId:any){
	const url = preurl+`/meteInventoryInfo/getInfoByName?productName=${name}&seriesId=${seriesId}`
	const res = await request.get(url);
	if(res.status === 200){
		return res.data
	}
	return null
}
//清除采购历史
async function clearBuy(ids:string){
	const url = preurl + `/wareHistory/deleteWareInfo?ids=${ids}`
	const res = await request.get(url);
	if(res.status === 200){
		return res.data
	}
	return null
}
//采购状态为虚假
async function fixBuyState(name:string,sid:any,sum:any){
	const url = `${preurl}/wareHistory/insertWareInfoState?productName=${name}&seriesId=${sid}&productSum=${sum}`
	const res = await request.get(url);
	if(res.status === 200){
		return res.data
	}
	return null
}
//热销预警
async function hotWarning(){
	const url = preurl+'/meteInventoryInfo/hotSalesWarning'
	const res = await request.get(url);
	if(res.status === 200){
		return res.data
	}
	return null
}
//获取采购历史
async function loadWareInfo(){
	const url = preurl+'/wareHistory/selectWareHistory'
	const res = await request.get(url);
	if(res.status === 200){
		return res.data
	}
	return null
}

//三级联动
// 规格数据类型（根据后台返回调整）
interface SpecType {
  productName: string; // 规格名称
  productSum: number; // 库存/数量
  specId: number; // 规格ID
  price?: number; // 价格（新增，用于输入框绑定）
}

// 三级规格选项类型
interface SpecItemType {
  text: string; // 规格名称
  value: number; // 规格ID
  productSum: number; // 库存
}

// 二级系列选项类型（包含三级规格）
interface SeriesItemType {
  text: string; // 系列名称
  value: number; // 系列ID
  children: SpecItemType[]; // 三级规格列表
}

// 一级IP选项类型
interface MergeItemType {
  text: string; // IP名称
  value: string; // IP名称
  children: SeriesItemType[]; // 二级系列列表
}
// 改造mergeData函数（异步，仅构建一二级结构，三级懒加载）
function mergeTreeData(data: IPType[]): MergeItemType[] {
  const mergedMap = new Map<string, MergeItemType>();
  data.forEach(item => {
    const { ipName, seriesName, id } = item;
    if (!mergedMap.has(ipName)) {
      mergedMap.set(ipName, {
        text: ipName,
        value: ipName,
        children: []
      });
    }

    const ipGroup = mergedMap.get(ipName)!;
    // 避免重复添加系列
    const hasSeries = ipGroup.children.some(s => s.value === id && s.text === seriesName);
    if (!hasSeries) {
      ipGroup.children.push({
        text: seriesName,
        value: id,
        children: [] // 预留三级规格位置
      });
    }
  });
  return Array.from(mergedMap.values());
}



export default{
	getScanRes,
	getAllIp,
	fixProd,
	loadAlarm,
	getDataById,
	getInfoByName,
	clearBuy,
	fixBuyState,
	hotWarning,
	loadWareInfo,
	mergeTreeData,
	// scancodeOut,
}