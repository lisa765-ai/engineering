import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/procompetitor/${url}`, ...arg)

export default {
	// 列表 竞争对手
	getPage(data) {
		return request('page', data, 'get')
	},
	addOrEdit(cmd, data) {
		return request(cmd, data, 'post')
	},
	delPromaterial(data) {
		return request('delete', data, 'post')
	}
}
