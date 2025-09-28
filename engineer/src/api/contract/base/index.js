import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/contractbase/${url}`, ...arg)

export default {
	page(data) {
		return request('page', data, 'get')
	}
}
