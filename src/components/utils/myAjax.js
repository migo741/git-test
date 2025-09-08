import $ from 'jquery'

// 默认配置
const defaults = {
    baseUrl:'',
    Headers:{
        'Content-Type':'application/json'
    }
}
/** 
 * 封装jQuery的$.ajax为Promise
 * @param {Object} options - 请求配置
 * @returns {Promise} - 返回Promise对象 
 */
export function ajax(options){
    const config = {
        ...defaults,
        ...options
    }
    return new Promise((resolve,reject) => {
        $.ajax({
            ...config,
            success: (data) => {
                resolve(data)
            },
            error: (err) => {
                reject(err)
            }
        })
    })
}

export function get(url,config={}){
    return ajax({
        url,
        method:"GET",
        ...config
    })
}

export function post(url,data,config={}){
    return ajax({
        url,
        method:"POST",
        data,
        ...config
    })
}