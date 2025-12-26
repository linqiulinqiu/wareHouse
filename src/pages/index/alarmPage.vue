<template>
	<view class="container">
		<uni-card>
			<uni-data-checkbox
				v-model="opval"
			  mode="tag"
				:localdata="opRange"
				@change="changeList"
			/>
		</uni-card>
		<uni-card>
			<uni-list>
				<uni-list-item v-for="(item,index) in list" :key="index" :index='index'
					@click="openPop(item)"
					clickable
					:note="`${item.ipName}--${item.seriesName}`"
					:title="item.productName"
					:badge-text="item.productSum.toString()"
					:show-badge="true"
					:badge-style="{
						backgroundColor: '#FFF',
						color: 'red',
						fontSize: '22px'
					}"
				>	
				</uni-list-item>
			</uni-list>
		</uni-card>
		<uni-popup ref="openRef" class="pop-box" type="center" background-color="white" border-radius="10px">
			<view class="pop-box" v-if="opval!=2">
			 <h4>商品：{{sItem.productName}}</h4>	  
				<p class="m-top">	采购数目:
					<uni-easyinput v-model.number="count" @change="maxChange"/>
				</p>
			  <button class="sr-btn m-top"  @click="fixBuyState">修改</button>
				<button size="mini" class="m-top" @click="cancelPop">取消</button>
			</view>
			<view class="pop-box" v-else>
			 <h4>商品：{{sItem.productName}}</h4>	  
				<p class="m-top">	采购数目:<text>不超过 {{sItem.productSum}} 个</text>
					<uni-easyinput v-model.number="count" @change="maxChange"/>
				</p>
			  <button class="sr-btn m-top"  @click="clearBuy">修改</button>
				<button size="mini" class="m-top" @click="cancelPop">取消</button>
			</view>
		</uni-popup>
	</view>
</template>

<script lang="ts" setup>
	import { onMounted, ref } from 'vue';
	import {useProdsStore} from "@/store/prodStore";
	import apiFuns from "@/utils/apiFuns";
	import type{alarmProds} from "@/utils/dataType";
	const opRange=[
		{"value":0,"text":"更新预警"},
		{"value":1,"text":"爆款预警"},
		{"value":2,"text":"更新已采购"},
	];
	const opval = ref<number>(0)
	const list = ref<Array<alarmProds>>([{		
		    "ipName": "dimoo",
		    "seriesName": "梦里梦外系列",
		    "productName": "月夜航海家",
		    "productSum": "1",
				"seriesId":0,
				"ids":'',
	}])
	const sItem =  ref<alarmProds>({
		ipName: '',
		seriesName: '',
		productName: '',
		productSum: "",
		seriesId:0
	})
	const openRef = ref()
	const count = ref<number>(1)
	
	onMounted(async() => {
		opval.value == 0
		await alarmProd()
	});
	async function changeList(e:any){
		const val = e.detail.value
		opval.value = val
		await opClick()
	}
	async function opClick(){
		const val = opval.value
		if(val === 0){
			await alarmProd()
		}else if(val === 1){
			await hotWarning()
		}else if(val === 2){
			// await clearBuy()
			await loadWare()
		}
	}
	async function alarmProd(){
		const alarm  = await apiFuns.loadAlarm();
		console.log('alarm res:',alarm)
		list.value = alarm
	}
	async function hotWarning(){
		const alarm  = await apiFuns.hotWarning();
		console.log('hotwarning res:',alarm)
		list.value = alarm
	}
	async function loadWare(){
		const wareList = await apiFuns.loadWareInfo()
		console.log('loadWare res:',wareList)
		list.value = wareList
	}
	async function clearBuy(){
		uni.showLoading()
		const idsList = sItem.value.ids?.split(',');
		const selectIds = idsList?.slice(0,count.value);
		const selectIdsString = selectIds?.join(',')??''
		const res = await apiFuns.clearBuy(selectIdsString)
		uni.hideLoading()
		if(res){
			await loadWare()
			uni.showToast({
				icon:'success'
			})
			cancelPop()
		}else{
			uni.showToast({
				icon:'error',
				title:'清除失败'
			})
		}
	}
	function openPop(item:alarmProds){
		sItem.value = item
		count.value = 1
		console.log('item:',sItem.value)
		// if(opval.value!=2){
			openRef.value.open('center')
		// }
	}
	function cancelPop(){
		sItem.value = {
			ipName: '',
			seriesName: '',
			productName: '',
			productSum: "",
			seriesId:0,
			ids:''
		}
		openRef.value.close()
		count.value = 1
	}
	
	async function fixBuyState(){
		if(count.value <= 0){
			uni.showToast({
				icon:'error',
				title:'数量无效'
			})
			return ;
		}
		if(opval.value===2 && count.value >Number(sItem.value.productSum)){
			uni.showToast({
				icon:'error',
				title:'数量过大'
			})
			return ;
		}
		
		const item = {...sItem.value}
		item.productSum = count.value.toString();
		uni.showLoading()
		const res = await apiFuns.fixBuyState(item.productName,item.seriesId,item.productSum);
		uni.hideLoading()
		if(res){
			uni.showToast({
				icon:'success'
			})
			if(opval.value === 0){
				await alarmProd()
			}else if(opval.value === 1){
				await hotWarning()
			}
			cancelPop()
		}else{
			uni.showToast({
				icon:'error',
				title:'清除失败'
			})
		}
	}
	//采购数目最大输入
	function maxChange(){
		if(opval.value === 2){
			
		}
	}
	
</script>

<style>
	.container {
		padding: 5px;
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
