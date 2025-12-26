<template>
  <view class="container">
    <button class="scan-button" @click="startScan">点击扫码</button>
    
    <view v-if="scanResult" class="result-container">
      <text class="result-label">扫描结果:</text>
      <text class="result-text">{{ scanResult }}</text>
      <button class="btn" @click="scanCode(false)">出库</button>
      <button class="btn" @click="scanCode(true)">入库</button>
    </view>
    
    <view v-else class="placeholder">
      <text>尚未扫描任何内容</text>
    </view>
		<!-- <button @click="scanCode(false)">测试</button> -->
    
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {useProdsStore} from "@/store/prodStore";
import apiFuns from "@/utils/apiFuns";
import type { ScanResult, ProdType } from "@/utils/dataType";

// 响应式数据
const scanResult = ref<string>('');
const pStore = useProdsStore()
// 开始扫描
const startScan = async () => {
  try {
    // 调用uni-app的扫码API
    const res = await uni.scanCode({
      onlyFromCamera: true, // 只允许从相机扫码
      scanType: ['qrCode','barCode'], // 只扫描条形码
    }) as unknown as ScanResult; // 类型断言
   console.log('scancode Res :',res) 
    // 处理扫描结果
	let isok = false
	if(res.scanType === 'QR_CODE'){
		isok = res.result?.length>=8 
	}else if(res.scanType === 'CODE_128'){
		isok = res.result?.length>=13 && res.result[0]==='6'
	}
    if (res.result && isok) {
      scanResult.value = res.result;
      uni.showToast({
        title: '扫描成功',
        icon: 'success',
        duration: 2000
      });
			//跳转结果页
			// await getScanRes(scanResult.value)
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

//根据扫码结果获取数据
const scanCode = async (way: boolean) => {
  const code = scanResult.value;
	// const code = '6931571094751'
  pStore.setScancodeWay(way);
	pStore.setScancode(code)
	uni.showLoading()
	const res = await apiFuns.getScanRes(code,way)
	console.log('scan res :',res)
	uni.hideLoading()
	if(res!= null){
		const list  = res as Array<ProdType>
    pStore.setScanList(list)
    if (way) { //入库
      uni.navigateTo({
		url:'/pages/receiving/openProdsPage'
	  })
    } else {//出库
      uni.navigateTo({
      	url:'/pages/receiving/prodOutPage'
      })
    }
	}
}
const getAll = async()=>{
	const res = await apiFuns.getAllIp()
	console.log('get all ip :',res);
}
</script>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
  height: 100%;
  background-color: #f5f5f5;
}

.title {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 40rpx;
  color: #333;
}

.scan-button {
  width: 80%;
  height: 80rpx;
  line-height: 80rpx;
  background-color: #007AFF;
  color: white;
  border-radius: 10rpx;
  margin-bottom: 40rpx;
}

.scan-button:active {
  background-color: #0056CC;
}

.result-container {
  width: 80%;
  padding: 30rpx;
  background-color: white;
  border-radius: 10rpx;
  margin-top: 30rpx;
}

.result-label {
  font-size: 28rpx;
  color: #666;
  display: block;
  margin-bottom: 15rpx;
}

.result-text {
  font-size: 32rpx;
  color: #333;
  word-break: break-all;
}

.placeholder {
  width: 80%;
  padding: 30rpx;
  text-align: center;
  color: #999;
  font-size: 28rpx;
}
</style>