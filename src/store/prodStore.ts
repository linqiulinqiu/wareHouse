//stores/member.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type{ ProdType } from '@/utils/dataType'
export const useProdsStore = defineStore(
  'prodList', 
  () => {
    // const ipList = ref<Array<IpType>>([])
		const scancode = ref<string>();
		const setScancode = (code:string)=>{
			scancode.value = code
		}
		const scanList = ref<Array<ProdType>>()
		const setScanList = (data:Array<ProdType>)=>{
				scanList.value = data
			// uni.setStorageSync('isAddBox',isBox);
		}
		const scancodeWay = ref<boolean>(true);
	  	const setScancodeWay = (way: boolean) => {
		  scancodeWay.value = way //true:入库，false：出库
	   }
		const prodInfo = ref<Array<ProdType>>([{
			id: 0,
			productCode: '',
			productName: '',
			sellingPrice: 0,
			seriesId: 0,
			unitCost: 0,
			isDelete: 0
		}]);
		const setProd = (prod:Array<ProdType>)=>{
			prodInfo.value = prod
		}
		const selectProd=ref()
		const setSelectProd=(prod:any)=>{
			selectProd.value = prod
		}
		const mode = ref<string>('')
		const setMode = (m:string)=>{
			mode.value = m
		}
		return{
			scancode,
			setScancode,
			scanList,
			setScanList,
			scancodeWay,
			setScancodeWay,
			prodInfo,
			setProd,
			selectProd,
			setSelectProd,
			mode,
			setMode,
		}
		
  },
  // 默认持续化保存
  // {
  //   persist:{
		// 	enabled:true,
  //     storage: {
  //       getItem(key) {
  //         return uni.getStorageSync(key)
  //       },
  //       setItem(key, value) {
  //         uni.setStorageSync(key,value)
  //       },
  //     }
  //   }
  // }
)
