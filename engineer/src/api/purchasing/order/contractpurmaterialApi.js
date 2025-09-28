import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/contractpurmaterial/${url}`, ...arg)

export default {
	getPage(data) {
		return request('remain', data, 'get')
	}
}
