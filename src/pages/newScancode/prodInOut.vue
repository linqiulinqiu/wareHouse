<template>
	<view class="main">
		<uni-card>
			<view class="">
				<text>名字：{{prod.productName}}</text>
				<br />
				<text>编码：{{prod.productCode}}</text>
				<br />
				价格：
				<uni-easyinput v-model.number="price" placeholder="请输入价格"/>
			</view>
			<view class="" style="margin-top: 10rpx;">
				<button @click="inOutStore">{{mode}}</button>
				<!-- <button @click="outStore">出库</button> -->
			</view>
		</uni-card>
	</view>
</template>

<script lang="ts" setup>
	import { onMounted, ref } from 'vue';
	import apiFuns from '@/utils/apiFuns';
	import { useProdsStore } from '@/store/prodStore';
	import type { ScanResult, ProdType } from "@/utils/dataType";
	
	const pstore = useProdsStore()
	const prod = ref<ProdType>({
		id: 0,
		productCode: '00000000',
		productName: '旗袍',
		sellingPrice: 0,
		seriesId: 155,
		unitCost: 0,
		isDelete: 0	
	});
	const price = ref<number>()
	const mode = ref<string>('')
	onMounted(()=>{
	  prod.value = pstore.selectProd
	  console.log('prod info :',prod.value)
	  mode.value = pstore.scancodeWay?'入库':'出库'
	})
	async function inOutStore(){
		if(pstore.scancodeWay){
			await inStore()
		}else{
			await outStore()
		}
	}
	async function inStore(){
		const item = {
			"productCode": prod.value.productCode,
			"productName": prod.value.productName,
			"seriesId": prod.value.seriesId,
			"unitCost": price.value,
		}
		
		// const emptyKey = findEmptyKey(item)
		// if (emptyKey) {
		// 	console.log(`The key with an empty value is: ${emptyKey}`);
		// 	uni.showToast({ title: `${emptyKey}为空` })
		// 	return;
		// } 
		uni.showLoading()
		console.log('inStore item :',item)
		const res = await apiFuns.fixProd(item)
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
	async function outStore(){
		if (price.value == null) {
		  uni.showToast({title:"请填写价格"})
		  return;
		}
		const item = {
		    id: prod.value.id,
		    isDelete: 1,
		    productCode:prod.value.productCode,
		    // productName: sprod.value.productName,
		    sellingPrice: price.value,
		    // seriesId:sprod.value.seriesId
		}
		console.log('修改后的数据：', item)
		uni.showLoading()
		const res = await apiFuns.fixProd(item)		
		uni.hideLoading()
		if (res) {
		    price.value = null
			uni.navigateBack()
		}else{
			uni.showToast({title:'修改失败，请重试'})
		}	
	}
</script>

<style>
</style>