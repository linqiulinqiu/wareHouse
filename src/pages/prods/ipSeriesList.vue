<template>
	<view>
		<uni-card>
			<!-- <uni-data-picker class="prod-ipt" @change="changeIp" placeholder="请选择IP" popup-title="请选择信息" :localdata="list" v-model="prodIp"></uni-data-picker> -->
			<view class="" v-if="prods.length>0">
				<uni-list>
					<uni-list-item 
						title="名字 ： 编码"
						badge-text="价格"
						:show-badge="true"
						:badge-style="{
							backgroundColor: '#FFF',
							color: 'green',
							fontSize: '46rpx'
						}"
						></uni-list-item>
					<uni-list-item v-for="(item,index) in prods" :key="index" :index='index'
						:title="item.productName + ' ：' +item.productCode"
						:note="`id:${item.id}`"
						:show-badge="true"
						clickable
						@click="clickProd(item)"
					>	 
						<template v-slot:footer>
							<p style="color: green">{{item.unitCost}}</p>
						</template>
					</uni-list-item>
				</uni-list>
			</view>
			<view class="" v-else>
				<p style="margin-top: 10rpx;">此分类下未查询到商品</p>
			</view>
		</uni-card>
		<uni-popup ref="openRef" class="pop-box" type="center" background-color="white" border-radius="10px">
			<view class="pop-box">
			 <p>商品：{{selectItem.productName}}</p>	  
				<p class="m-top"> 商品状态: {{JSON.stringify(isDelete)}}
					<uni-data-checkbox v-model="isDelete" :localdata="prodState"></uni-data-checkbox>
					<!-- <uni-easyinput v-model.number="isDelete"/> -->
				</p>
			 <p class="m-top">	商品编码:
					<uni-easyinput v-model="code" />
				</p>
				<p class="m-top" v-if="isDelete===0">	进货价格:
					<uni-easyinput v-model="costPrice" />
				</p>
				<p class="m-top" v-if="isDelete===1">	售卖价格:
					<uni-easyinput v-model="sellPrice" />
				</p>
				<p class="m-top" v-if="isDelete===2">	进货价格:
					<uni-easyinput v-model="costPrice" />
				</p>
				<button class="sr-btn"  @click="fixProd">修改</button>
				<button size="mini" @click="cancelPop">取消</button>
			</view>
		</uni-popup>
	</view>
</template>

<script setup lang="ts">
	import { onMounted, ref } from 'vue';
	import apiFuns from '@/utils/apiFuns';
	import { useProdsStore } from '@/store/prodStore';
	import type { ProdType } from '@/utils/dataType';
	const pstore = useProdsStore()
	const prods = ref<Array<ProdType>>([])
	const selectItem = ref<ProdType>({
		id: 0,
		productCode: '',
		productName: '',
		sellingPrice: 0,
		seriesId: 0,
		unitCost: 0,
		isDelete: 0
	})
	const prodState = [
		{text:'有库存',value:0},
		{text:'已卖出',value:1},
		{text:'采购中',value:2},
	];
	const openRef = ref<any>()
	const code = ref<string>()
	const isDelete = ref<number>()
	const costPrice = ref<number>()
	const sellPrice = ref<number>()
	
	onMounted(async() => {
		if(pstore.prodInfo.length>0){
			prods.value =pstore.prodInfo
		}
	});

	async function clickProd(item:ProdType){
		console.log('item：',item)
		selectItem.value = item
		code.value = selectItem.value.productCode
		isDelete.value = selectItem.value.isDelete
		costPrice.value = selectItem.value.unitCost
		openRef.value.open('center')
	}
	async function fixProd(){
		const i = selectItem.value
		let item ={}
		if(sellPrice.value==null || sellPrice.value==undefined|| sellPrice.value <= 0){
			uni.showToast({
				title:'请填写正确的价格',
				icon:'none'
			})
			return;
		}
		if(isDelete.value === 1){
			item = {
				id:i.id,
				isDelete:isDelete.value,
				productCode:code.value,	
				sellingPrice:Number(sellPrice.value),
				seriesId:i.seriesId
			}
		}else{
			item = {
				id:i.id,
				isDelete:isDelete.value,
				productCode:code.value,	
				unitCost:Number(costPrice.value),
				seriesId:i.seriesId
			}
		}
		
		console.log('item:',item)
		const res = await apiFuns.fixProd(item)
		if(res){
			openRef.value.close()
			uni.showToast({
				icon:"success"
			})
		await	reData(i.productName,i.seriesId)
		}else{
			uni.showToast({
				icon:"error"
			})
		}
	}
	function cancelPop(){
				 openRef.value.close()
				 selectItem.value = {
					 id: 0,
					 productCode: '',
					 productName: '',
					 sellingPrice: 0,
					 seriesId: 0,
					 unitCost: 0,
					 isDelete: 0
				 };
	}
	async function reData(name:string,seriesId:any){
		uni.showLoading();
		const res = await apiFuns.getInfoByName(name,seriesId)
		console.log('res:',res)
		uni.hideLoading()
		if(res!=null){
			pstore.setProd(res)
			prods.value = res
			console.log('prods:',prods.value)
		}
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
