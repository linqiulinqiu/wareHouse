<template>
	<view class="container">
		<h4>扫码结果：{{ scancode }}</h4>
		<uni-card> 
		<p>商品列表:</p>
		<view class="prod-list">
			<uni-grid :column="3" :square="false" :show-border="false">
				<uni-grid-item v-for="(item,index) in names" :key="index">
					<view class="add-prod" @click="inOrNewProd(true,item)">
						<h4> {{item.productName}} </h4>
					</view>
				</uni-grid-item>
			</uni-grid>
			<view class="add-prod">
				<button type="primary" :plain="true" @click="inOrNewProd(false,null)">
					添加
				</button>
			</view>
		</view>
	</uni-card>
	</view>
	<!-- 添加新商品 -->
	<uni-popup ref="openAddRef" background-color="white"  type="center" border-radius="10px">
		<view v-if="!inOrNewWay" class="pop-box">
			ip信息：
			<uni-data-picker class="prod-ipt" @change="changeIp" placeholder="请选择IP" popup-title="请选择信息" :localdata="list" v-model="prodIp"></uni-data-picker>
			商品:  <uni-easyinput class="prod-ipt" v-model="addProdName" />
			价格： <uni-easyinput class="prod-ipt" v-model="addProdPrice" />
			<button  @click="addProds">添加</button>
			<button size="mini" class="prod-ipt" @click="cancelPop" >取消</button>
		</view> 
		<view v-else class="pop-box">
			<p class="m-top">商品名字：{{ addProd.productName }} </p>
			<p class="m-top">商品编码：{{ addProd.productCode }}</p>
			<p class="m-top">价格：<uni-easyinput v-model.number="addProdPrice" placeholder="请输入价格" /></p>
			<button class="m-top" @click="addProds">添加</button>
			<button size="mini" class="prod-ipt" @click="cancelPop" >取消</button>		
		</view>
	</uni-popup>
</template>

<script lang="ts" setup>
	import { ref } from 'vue';
	import apiFuns from "@/utils/apiFuns";
	import {useProdsStore} from "@/store/prodStore";
	import type{ScanResult,ProdType,MergedItemType} from "@/utils/dataType";
	
	const inOrNewWay = ref<boolean>(false)//true:原有的，false:新加品
	const openAddRef = ref();
	const pStore = useProdsStore()
	const scancode = pStore.scancode;
	
	const list = ref<any>([])
	const names = ref<Array<ProdType>>(pStore.scanList ?? [])
	const addProdName = ref<string>('')
	const addProdPrice = ref<number | null>()
	const addProdSeriesId = ref<number | null>()
	const addProd = ref<ProdType>({
		id: 0,
		productCode: '',
		productName: '',
		sellingPrice: 0,
		seriesId: 0,
		unitCost: 0,
		isDelete: 0
	})
	const prodIp = ref()
	
		//入库原有的或者新加辨别
	async function inOrNewProd(way:boolean,item:ProdType|null) {
		inOrNewWay.value = way
		console.log('way:',way)
		if (!way) {
			await getAll();
		}
		if (item != null) {
			addProd.value=item
		}
		openAddRef.value.open('center')
	}
	function cancelPop() {
		//初始化数据
		addProdName.value = '';
		addProdPrice.value = null;
		addProdSeriesId.value = null;
		addProd.value = {
			id: 0,
			productCode: '',
			productName: '',
			sellingPrice: 0,
			seriesId: 0,
			unitCost: 0,
			isDelete: 0
		};
	openAddRef.value.close();
	}
	//获取所有IP
	const getAll = async()=>{
		const res = await apiFuns.getAllIp()
		console.log('get all ip :',res);
		list.value = res
	}
	
	function changeIp(e:any){
		addProdSeriesId.value = e.detail.value[1].value
		console.log('changePRod:',e.detail.value[1].value,addProdSeriesId.value)
	}
	//检测填写是否完成
	function findEmptyKey(item: Record<string, any>): string | null {
    	for (const key in item) {
        	if (item[key] === undefined || item[key] === null || item[key] === '') {
            	return key;
        	}
    	}
    	return null; // 如果没有空值，返回 null
	}
	//添加新品
	async function addProds(){
		const item = {
			"productCode": inOrNewWay.value?addProd.value.productCode:scancode,
			"productName": inOrNewWay.value?addProd.value.productName:addProdName.value,
			"seriesId": inOrNewWay.value?addProd.value.seriesId:addProdSeriesId.value,
			"unitCost": addProdPrice.value??addProd.value.unitCost,
		}
		
		const emptyKey = findEmptyKey(item)
		if (emptyKey) {
			console.log(`The key with an empty value is: ${emptyKey}`);
			uni.showToast({ title: `${emptyKey}为空` })
			return;
		} 
		uni.showLoading()
		console.log('item :',item)
		const res = await apiFuns.fixProd(item)
		cancelPop();
		uni.hideLoading()
		if(res){
			uni.showToast({
				icon:'success'
			}).finally(() => {
				uni.navigateBack()
			})
		}else{
			uni.showToast({ title: '修改失败，请重试',icon:'error' });
		};
	}
</script>

<style scoped>
	.container{
		padding: 15rpx;
	}
	.sr-btn{
		width: 200px;
		margin:20px auto ;
	}
	.pop-box{
		background-color: white;
		padding: 20px ;
		border-radius: 10px;
		min-height: 300px;
		width: 300px;
	}
	.add-prod{
		background-color: aliceblue;
		height: 150rpx;
		margin: 5rpx;
		padding: 5rpx;
		display: flex;
		align-items: center;
		justify-content: center;	
		font-weight: bold;
	}
	.add-icon{
	}
	.prod-ipt{
		margin: 10px auto;
	}
	.m-top{
		margin-top: 15rpx;
	}
</style>