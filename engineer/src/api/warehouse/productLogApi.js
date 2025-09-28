import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/stockchange/${url}`, ...arg)

export default {
	// 获取仓库库存分页
	getPage(data) {
		return request('page', data, 'get')
	}
}
