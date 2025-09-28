import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/warestransfer/${url}`, ...arg)

export default {
	// 仓库调拨
	getPage(data) {
		return request('page', data, 'get')
	},
	addOrEdit(cmd, data) {
		return request(cmd, data, 'post')
	},
	delPromaterial(data) {
		return request('delete', data, 'post')
	},
	detail(data) {
		return request('detail', data, 'get')
	},
	approvePass(data) {
		return request('approvePass', data, 'post')
	},
	approveRefuse(data) {
		return request('approveRefuse', data, 'post')
	}
}
