// request.ts
async function request(url: string, options: any) {
	let baseUrl = url;
	// https://www.chddk.com
  return new Promise(
	(resolve, reject) => {
    uni.request({
      url: baseUrl,
      method: options.method || 'GET',
      header: options.headers || {},
      data: options.body || {},
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          reject({
            status: res.statusCode,
            message: res.errMsg || 'Request failed',
          });
        }
      },
      fail: (err) => {
        reject({
          status: err.status || 500,
          message: err.errMsg || 'Request failed',
        });
      },
    });
  });
}

async function get(url: string,urlhead?:string) {
  try {
    const response: any = await request(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

		console.log('URL = ', url,'get Res : ', response,);

    // 检查业务状态码（假设成功状态码是 200）
    if (response.status !== 200) {
      uni.showToast({
        title: response.data || '请求失败，请重试',
        icon: 'none',
      });
      return { 
				error: {
					message: response.message || 'Request failed' ,
					data: response.data || 'Request failed'
				} 
			};
    }

    return response;
  } catch (error: any) {
    console.error(`Request failed. Url = ${url} . Message = ${error.message}`);
    uni.showToast({
      title: '网络错误，请检查连接',
      icon: 'none',
    });
    return { error: { message: 'Request failed' } };
  }
}

async function post(url: string, data: any, mode: string) {
  const headers: any = {
    Accept: 'application/json',
  };

  if (mode === 'formData') {
    headers['Content-Type'] = 'multipart/form-data';
  } else {
    headers['Content-Type'] = 'application/json';
  }

  const options: any = {
    method: 'POST',
    headers: headers,
    body: mode === 'formData' ? data : JSON.stringify(data),
  };

  try {
    const postRes: any = await request(url, options);
    console.log('URL = ', url,'data=', data,'post Res : ', postRes,postRes.message ,postRes.data);

    if (postRes.status !== 200) {
      uni.showToast({
        title: postRes.data || '请求失败，请重试',
        icon: 'none',
      });
      return { 
				error: {
					message: 'Request failed: ' + postRes.data ,
					data: postRes.data || 'Request failed'
				}
			};
    }

    return postRes;
  } catch (error: any) {
    console.error(`Request failed. Url = ${url} . Message = ${error.message}`);
    uni.showToast({
      title: '网络错误，请检查连接',
      icon: 'none',
    });
    return { error: { message: 'Request failed' } };
  }
}

export default {
  post,
  get,
};

// request.ts
// import { ref } from 'vue';

// // 基础URL配置
// const baseUrls = {
//   default: 'https://www.chddk.com/api',
//   // 可以添加其他环境的URL
// };

// // 当前使用的baseUrl
// const currentBaseUrl = ref<string>(baseUrls.default);

// // 设置baseUrl
// export const setBaseUrl = (url: string) => {
//   currentBaseUrl.value = url;
// };

// // 获取baseUrl
// export const getBaseUrl = () => {
//   return currentBaseUrl.value;
// };

// // 请求拦截器
// const requestInterceptors: ((options: any) => any)[] = [];
// // 响应拦截器
// const responseInterceptors: ((response: any) => any)[] = [];

// // 添加请求拦截器
// export const addRequestInterceptor = (interceptor: (options: any) => any) => {
//   requestInterceptors.push(interceptor);
// };

// // 添加响应拦截器
// export const addResponseInterceptor = (interceptor: (response: any) => any) => {
//   responseInterceptors.push(interceptor);
// };

// // 执行请求拦截器
// const runRequestInterceptors = (options: any) => {
//   let processedOptions = { ...options };
//   requestInterceptors.forEach(interceptor => {
//     processedOptions = interceptor(processedOptions) || processedOptions;
//   });
//   return processedOptions;
// };

// // 执行响应拦截器
// const runResponseInterceptors = (response: any) => {
//   let processedResponse = { ...response };
//   responseInterceptors.forEach(interceptor => {
//     processedResponse = interceptor(processedResponse) || processedResponse;
//   });
//   return processedResponse;
// };

// // 网络请求状态检查
// // const checkNetworkStatus = async (): Promise<boolean> => {
// //   return new Promise((resolve) => {
// //     // #ifdef APP-PLUS
// //     plus.networkinfo.getCurrentType((type) => {
// //       if (type === plus.networkinfo.CONNECTION_NONE) {
// //         uni.showToast({
// //           title: '网络不可用，请检查网络连接',
// //           icon: 'none'
// //         });
// //         resolve(false);
// //       } else {
// //         resolve(true);
// //       }
// //     });
// //     // #endif
    
// //     // #ifdef H5
// //     if (navigator.onLine) {
// //       resolve(true);
// //     } else {
// //       uni.showToast({
// //         title: '网络不可用，请检查网络连接',
// //         icon: 'none'
// //       });
// //       resolve(false);
// //     }
// //     // #endif
// //   });
// // };

// // 核心请求函数
// async function request(url: string, options: any, urlhead?: string) {
//   // 检查网络状态
//   // const isNetworkAvailable = await checkNetworkStatus();
//   // if (!isNetworkAvailable) {
//   //   return Promise.reject({
//   //     status: 0,
//   //     message: 'Network not available'
//   //   });
//   // }

//   let baseUrl = urlhead ? `${urlhead}/api` : currentBaseUrl.value;
  
//   // 处理URL（避免双斜杠）
//   const formattedUrl = `${baseUrl.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
  
//   // 准备请求选项
//   let requestOptions: any = {
//     url: formattedUrl,
//     method: options.method || 'GET',
//     header: {
//       'Accept': 'application/json',
//       ...options.headers
//     },
//     data: options.data || {},
//     timeout: options.timeout || 15000 // 默认15秒超时
//   };

//   // 执行请求拦截器
//   requestOptions = runRequestInterceptors(requestOptions);

//   return new Promise((resolve, reject) => {
//     uni.request({
//       ...requestOptions,
//       success: (res: any) => {
//         // 执行响应拦截器
//         const processedResponse = runResponseInterceptors(res);
        
//         if (processedResponse.statusCode >= 200 && processedResponse.statusCode < 300) {
//           resolve(processedResponse.data);
//         } else {
//           reject({
//             status: processedResponse.statusCode,
//             message: processedResponse.errMsg || 'Request failed',
//             data: processedResponse.data
//           });
//         }
//       },
//       fail: (err: any) => {
//         reject({
//           status: err.statusCode || 500,
//           message: err.errMsg || 'Request failed',
//           data: err.data
//         });
//       }
//     });
//   });
// }

// // GET请求
// async function get(url: string, params?: Record<string, any>, urlhead?: string) {
//   try {
//     // 将参数添加到URL
//     let queryString = '';
//     if (params && Object.keys(params).length > 0) {
//       queryString = '?' + Object.keys(params)
//         .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
//         .join('&');
//     }
    
//     const fullUrl = url + queryString;
//     const response: any = await request(fullUrl, {
//       method: 'GET'
//     }, urlhead);

//     // 检查业务状态码（假设成功状态码是 200）
//     if (response.status !== 200) {
//       uni.showToast({
//         title: response.data || '请求失败，请重试',
//         icon: 'none',
//       });
//       return { 
//         error: {
//           message: response.message || 'Request failed',
//           data: response.data || 'Request failed'
//         } 
//       };
//     }

//     return response;
//   } catch (error: any) {
//     console.error(`Request failed. Url = ${url} . Message = ${error.message}`);
    
//     // 只在非超时情况下显示Toast
//     if (error.status !== 0) {
//       uni.showToast({
//         title: '网络错误，请检查连接',
//         icon: 'none',
//       });
//     }
    
//     return { error: { message: error.message || 'Request failed', status: error.status } };
//   }
// }

// // POST请求
// async function post(url: string, data: any, mode: string = 'json', urlhead?: string) {
//   const headers: any = {
//     'Accept': 'application/json',
//   };

//   if (mode === 'formData') {
//     headers['Content-Type'] = 'multipart/form-data';
//   } else {
//     headers['Content-Type'] = 'application/json';
//   }

//   try {
//     const response: any = await request(url, {
//       method: 'POST',
//       headers: headers,
//       data: mode === 'formData' ? data : data
//     }, urlhead);

//     if (response.status !== 200) {
//       uni.showToast({
//         title: response.data || '请求失败，请重试',
//         icon: 'none',
//       });
//       return { 
//         error: {
//           message: 'Request failed: ' + response.data,
//           data: response.data || 'Request failed'
//         }
//       };
//     }

//     return response;
//   } catch (error: any) {
//     console.error(`Request failed. Url = ${url} . Message = ${error.message}`);
    
//     // 只在非超时情况下显示Toast
//     if (error.status !== 0) {
//       uni.showToast({
//         title: '网络错误，请检查连接',
//         icon: 'none',
//       });
//     }
    
//     return { error: { message: error.message || 'Request failed', status: error.status } };
//   }
// }

// // 上传文件
// async function uploadFile(url: string, filePath: string, formData?: Record<string, any>, urlhead?: string) {
//   try {
//     let baseUrl = urlhead ? `${urlhead}/api` : currentBaseUrl.value;
//     const formattedUrl = `${baseUrl.replace(/\/$/, '')}/${url.replace(/^\//, '')}`;
    
//     const uploadTask = await uni.uploadFile({
//       url: formattedUrl,
//       filePath: filePath,
//       name: 'file',
//       formData: formData,
//       header: {
//         'Accept': 'application/json'
//       }
//     });
    
//     // 处理上传响应
//     if (uploadTask.statusCode >= 200 && uploadTask.statusCode < 300) {
//       let data = uploadTask.data;
//       // 尝试解析JSON响应
//       try {
//         data = JSON.parse(uploadTask.data);
//       } catch (e) {
//         // 如果不是JSON，保持原样
//       }
      
//       return data;
//     } else {
//       throw new Error(uploadTask.errMsg || 'Upload failed');
//     }
//   } catch (error: any) {
//     console.error(`Upload failed. Url = ${url} . Message = ${error.message}`);
//     uni.showToast({
//       title: '上传失败，请重试',
//       icon: 'none',
//     });
//     return { error: { message: error.message || 'Upload failed' } };
//   }
// }

// // 默认添加一个请求拦截器，添加token
// addRequestInterceptor((options) => {
//   // 从存储中获取token
//   const token = uni.getStorageSync('token');
//   if (token) {
//     options.header = {
//       ...options.header,
//       'Authorization': `Bearer ${token}`
//     };
//   }
//   return options;
// });

// // 默认添加一个响应拦截器，处理token过期
// addResponseInterceptor((response) => {
//   if (response.statusCode === 401) {
//     // token过期，跳转到登录页
//     uni.showModal({
//       title: '提示',
//       content: '登录已过期，请重新登录',
//       showCancel: false,
//       success: () => {
//         uni.navigateTo({
//           url: '/pages/login/login'
//         });
//       }
//     });
//   }
//   return response;
// });

// export default {
//   // request,
//   get,
//   post,
//   // uploadFile,
//   // setBaseUrl,
//   // getBaseUrl,
//   // addRequestInterceptor,
//   // addResponseInterceptor
// };