// src/utils/ajax.js
import $ from 'jquery';

// 默认配置
const defaults = {
  baseURL: '', // 可以设置基础URL
  headers: {
    'Content-Type': 'application/json'
  }
};

/**
 * 封装jQuery的$.ajax为Promise
 * @param {Object} options - 请求配置
 * @returns {Promise} - 返回Promise对象
 */
export function ajax(options) {
  // 合并默认配置和传入配置
  const config = {
    ...defaults,
    ...options
  };
  
  // 如果配置中有baseURL，则拼接URL
  if (config.baseURL && !config.url.startsWith('http')) {
    config.url = config.baseURL + config.url;
  }

  return new Promise((resolve, reject) => {
    $.ajax({
      ...config,
      success: (data, textStatus, jqXHR) => {
        resolve({
          data,
          status: jqXHR.status,
          statusText: textStatus,
          headers: jqXHR.getAllResponseHeaders()
        });
      },
      error: (jqXHR, textStatus, errorThrown) => {
        reject({
          error: errorThrown,
          status: jqXHR.status,
          statusText: textStatus,
          headers: jqXHR.getAllResponseHeaders()
        });
      }
    });
  });
}

// 封装GET请求
export function get(url, params, config = {}) {
  return ajax({
    url,
    method: 'GET',
    data: params,
    ...config
  });
}

// 封装POST请求
export function post(url, data, config = {}) {
  return ajax({
    url,
    method: 'POST',
    data: data,
    ...config
  });
}

// 可以继续封装PUT、DELETE等
