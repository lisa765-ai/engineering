import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/aptitude/${url}`, ...arg)

export default {
	// 资质荣誉
	getPage(data) {
		return request('page', data, 'get')
	},
	addOrEdit(cmd, data) {
		return request(cmd, data, 'post')
	},
	delete(data) {
		return request('delete', data, 'post')
	}
}
