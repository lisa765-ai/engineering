import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/purchasesheetdetail/${url}`, ...arg)

export default {
	getPage(data) {
		return request('page', data, 'get')
	},
}
