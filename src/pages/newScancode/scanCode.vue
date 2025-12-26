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
					>	
					  
					</uni-list-item>
				</uni-list>
			</view>
			<view class="" v-else>
				<p style="margin-top: 10rpx;">此分类下未查询到商品</p>
			</view>
		</uni-card>
	</view>
	<uni-popup ref="openAddRef" background-color="white"  type="center" border-radius="10px">
		<view class="pop-box">
			<p class="m-top">扫码结果：{{scanResult}} </p>
			<button class="m-top" @click="inOutProd(false)">出库</button>
			<button class="m-top" @click="inOutProd(true)">入库</button>
			<button size="mini" class="prod-ipt" @click="cancelPop" >取消</button>		
		</view>
	</uni-popup>
</template>

<script setup lang="ts">
	import { onMounted, ref } from 'vue';
	import apiFuns from '@/utils/apiFuns';
	import { useProdsStore } from '@/store/prodStore';
	import type { ScanResult, ProdType } from "@/utils/dataType";	
	const pstore = useProdsStore()
	const list = ref<any>()
	const openAddRef = ref();
	const ipSeriesId = ref<number|null>()
	const prodIp = ref()
	const prods = ref<any>([])
	const selectProd = ref<ProdType>({
		id: 0,
		productCode: '',
		productName: '',
		sellingPrice: 0,
		seriesId: 0,
		unitCost: 0,
		isDelete: 0	
	})
	// 响应式数据
	const scanResult = ref<string>('');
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
	//点击扫码// 开始扫描
	const startScan = async () => {
	  try {
	    // 调用uni-app的扫码API
	    const res = await uni.scanCode({
	      onlyFromCamera: true, // 只允许从相机扫码
	      scanType: ['qrCode'], // 只扫描条形码
	    }) as unknown as ScanResult; // 类型断言
	    
	    // 处理扫描结果
	    if (res.result && res.result.length >= 8) {
	      scanResult.value = res.result;
	      uni.showToast({
	        title: '扫描成功',
	        icon: 'success',
	        duration: 2000
	      });
		  console.log('scancode : ',scanResult)
		  selectProd.value.productCode = scanResult
		  pstore.setSelectProd(selectProd.value)
		  openAddRef.value.open('center')
 
	    } else {
	      throw new Error('未获取到扫描结果');
	    }
	  } catch (error) {
	    console.error('扫描失败:', error);
	    
	    // 处理用户取消扫描的情况
	    if ((error as any).errMsg === 'scanCode:fail cancel') {
	      uni.showToast({
	        title: '已取消扫描',
	        icon: 'none',
	        duration: 1500
	      });
	    } else {
	      uni.showToast({
	        title: '扫描失败，请重试',
	        icon: 'none',
	        duration: 2000
	      });
	    }
	    
	    scanResult.value = '';
	  }
	};
	async function inOutProd(way:boolean){		
		pstore.setScancodeWay(way)	
		console.log('inout prod way:',way)
		if(!way){
			uni.showLoading()
			const res = await apiFuns.getScanRes(scanResult.value,way)
			console.log('get scan res :',res)
			uni.hideLoading()
			if(res!= null){
				const list  = res as Array<ProdType>
				if(list.length>0){
					selectProd.value.id = list[0].id
					selectProd.value.isDelete = list[0].isDelete
					selectProd.value.sellingPrice = list[0].sellingPrice
					selectProd.value.unitCost = list[0].unitCost
				}else{
					uni.showToast({
						icon:'none',
						title:'请先入库'
					})
					return;
				}
				
			}
		}
		openAddRef.value.close()
		uni.navigateTo({
			url:'/pages/newScancode/prodInOut'
		})
	}
	async function clickProd(name:string){
		console.log('点击：',name)
		selectProd.value.seriesId = ipSeriesId.value
		selectProd.value.productName = name
		await startScan()
	}
	function cancelPop(){
		openAddRef.value.close()
	}
</script>

<style scoped>
	.pop-box{
		background-color: white;
		padding: 20px ;
		border-radius: 10px;
		min-height: 300px;
		width: 300px;
	}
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
	.m-top{
		margin-top: 15rpx;
	}
</style>
