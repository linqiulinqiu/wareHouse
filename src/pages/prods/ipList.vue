<template>
	<view>
		<button class="w-btn" @click="reData" type="primary" plain="true">更新列表</button>
		<uni-card>
			<uni-data-picker 
				class="prod-ipt" 
				@change="changeIp" 
				placeholder="请选择IP" 
				popup-title="请选择信息" 
				:localdata="list" 
				v-model="prodIp"
				:ellipsis="false"
				:popup-style="{bottom: '100px'}"
			>
			</uni-data-picker>
			<view class="" v-if="prods.length>0">

				<uni-list>
					<uni-list-item v-for="(item,index) in prods" :key="index" :index='index'
						:title="item.productName"
						:badge-text="item.productSum"
						:show-badge="true"
						:badge-style="{
							backgroundColor: '#FFF',
							color: 'green',
							fontSize: '30rpx'
						}"
						clickable
						@click="clickProd(item.productName)"
					/>
				</uni-list>
			</view>
			<view class="" v-else>
				<p style="margin-top: 10rpx;">此分类下未查询到商品</p>
			</view>
			
		</uni-card>
	</view>
</template>

<script setup lang="ts">
	import { onMounted, ref } from 'vue';
	import apiFuns from '@/utils/apiFuns';
	import { useProdsStore } from '@/store/prodStore';
	const pstore = useProdsStore()
	const list = ref<any>()
	const ipSeriesId = ref<number|null>()
	const prodIp = ref()
	const prods = ref<any>([])
	onMounted(async() => {
		const res = await apiFuns.getAllIp()
		list.value = res
		console.log('res',list.value)
	});
	async function changeIp(e:any){
		console.log('changeIP:',e)
		if(e.detail.value.length!=0){
			ipSeriesId.value = e.detail.value[1].value
			console.log('changePRod:',e.detail.value[1].value,ipSeriesId.value)
			const res = await apiFuns.getDataById(ipSeriesId.value)
			if(res!=null){
				prods.value = res
			}
		}
	}
	async function reData(){
		if(ipSeriesId.value!=null){
			uni.showLoading({
				mask:true
			})
			const res = await apiFuns.getDataById(ipSeriesId.value)
			uni.hideLoading()
			if(res!=null){
				prods.value = res
			}
		}
		
	}
	async function clickProd(name:string){
		console.log('点击：',name)
		const res = await apiFuns.getInfoByName(name,ipSeriesId.value)
		if(res!=null){
			pstore.setProd(res)
		}
		uni.navigateTo({
			url:"/pages/receiving/ipSeriesPage"
		})
	}
</script>

<style scoped>
	.ip-list{
		list-style: none;
		background-color: antiquewhite;
		padding: none !important;
	}
	.list-item{
		border: 1rpx gray solid;
		margin: 5rpx;
		border-radius: 8rpx;
		width: 150px;
		height: 100px;
		/* float: left; */
	}      
	.item-box{
		text-align: center;
		padding-top: 10px;
	}
	.item-box button{
		
	}
	.w-btn{
		width: 90%; 
		margin: 15rpx auto;
	}
</style>
