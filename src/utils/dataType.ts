export interface IpType{
	coverImage:string,
	description:string,
	id:number,
	name:string
}
export interface ScanResult {
  result?: string;
  scanType?: string;
  charSet?: string;
  path?: string;
}
export interface alarmProds{
	ipName: string,
	seriesName: string,
	productName: string,
	productSum: string,
	seriesId?:number,
	ids?:string,
}
export interface ProdType{
	id: number,
	productCode: string,
	productName: string,
	sellingPrice: number,
	seriesId: number,
	unitCost: number,
	isDelete: number,
}
export interface MergedItemType {
  text: string; // ipName
  value: string; // ipid
  children: {
    text: string; // seriesName
    value: string; // seriesName
  }[];
}
export interface UsbDevice {
  deviceId: string;
  vendorId: number;
  productId: number;
  deviceName: string;
}

export interface PrintResult {
  success: boolean;
  message?: string;
}

declare const usbPrinter: {
  searchDevices(): Promise<UsbDevice[]>;
  connectDevice(deviceId: string): Promise<boolean>;
  printRawData(data: number[]): Promise<PrintResult>;
  disconnect(): void;
  isConnected(): boolean;
};

export default usbPrinter;
