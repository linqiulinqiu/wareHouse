<template>
	<view class="container">
		<h4>扫码结果：{{ scancode }}</h4>
		<uni-card> 
			<p>商品列表:</p>
			<view class="prod-list" v-if="names.length>0">
				<uni-grid :column="3" :square="false" :show-border="false">
					<uni-grid-item v-for="(item,index) in names" :key="index">
						<view class="add-prod" @click="changeOpen(item)">
							<h4> {{item.productName}} </h4>
						</view>
					</uni-grid-item>
				</uni-grid>
			</view>
      <view v-else>
        <h4>商品还没有入库，请先入库</h4>
      </view>
		</uni-card>
	</view>
	<!-- 出入库弹窗 -->
	<uni-popup ref="openRef" class="pop-box" type="center" background-color="white" border-radius="10px">
		<view class="pop-box">
		 <p>名字：{{sprod.productName}}</p>	  
				价格：<uni-easyinput v-model.number="outPrice" placeholder="请输入价格" />
		    <button class="sr-btn"  @click="outProd">出库</button>
			<button size="mini" @click="cancelPop">取消</button>
		</view>
	</uni-popup>
</template>

<script lang="ts" setup>
	import { ref } from 'vue';
	import apiFuns from "@/utils/apiFuns";
	import {useProdsStore} from "@/store/prodStore";
	import type{ScanResult,ProdType,MergedItemType} from "@/utils/dataType";

	const openRef = ref();
	const pStore = useProdsStore()
	const scancode = pStore.scancode;
	const list = ref<any>([])
	const names = ref<Array<ProdType>>(pStore.scanList??[])
	const outPrice = ref<number|null>(); 
	const sprod = ref<ProdType>({
		id: 0,
		productCode: '',
		productName: '',
		sellingPrice: 0,
		seriesId: 0,
		unitCost: 0,
		isDelete: 0
	});
	async function changeOpen (item:ProdType){
		//选择的商品：
		sprod.value = item
		openRef.value.open('center')
	}
	function cancelPop(){
		openRef.value.close()
	}
	//获取所有IP
	const getAll = async()=>{
		const res = await apiFuns.getAllIp()
		console.log('get all ip :',res);
		list.value = res
	}

    //出库商品
  async function outProd() { 
    if (outPrice.value ==null) {
      uni.showToast({title:"请填写价格"})
      return;
    }
        const item = {
            id: sprod.value.id,
            isDelete: 1,
            productCode:sprod.value.productCode,
            // productName: sprod.value.productName,
            sellingPrice: outPrice.value,
            seriesId:sprod.value.seriesId
        }
        console.log('修改后的数据：', item)
        uni.showLoading()
		const res = await apiFuns.fixProd(item)		
		uni.hideLoading()
        if (res) {
            outPrice.value = null
			openRef.value.close()
			uni.navigateBack()
		}else{
			uni.showToast({title:'修改失败，请重试'})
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