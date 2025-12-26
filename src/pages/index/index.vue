<template>
	<view class="container">
		<view class="">
			<!-- <button>调起摄像头识别条形码</button> -->
			<ScanVue></ScanVue>
		</view>
		<!-- <ipListVue></ipListVue> -->
	</view>
</template>

<script lang="ts" setup>
	// import ipListVue from '../prods/ipList/ipList.vue';
	import ScanVue from "@/pages/qrcode/index.vue"
</script>

<style>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}
</style>
