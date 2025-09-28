import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/supplier/${url}`, ...arg)

export default {
	//供应商
	getPage(data) {
		return request('page', data, 'get')
	},
	addOrEdit(cmd, data) {
		return request(cmd, data, 'post')
	},
	delete(data) {
		return request('delete', data, 'post')
	},
	getDetail(data) {
		return request('detail', data, 'get')
	}
}
