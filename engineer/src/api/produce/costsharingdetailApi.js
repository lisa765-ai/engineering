import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/costsharingdetail/${url}`, ...arg)

export default {
	downloadImportCostTemplate() {
		return request('downloadImportCostTemplate', {}, 'get', {
			responseType: 'blob'
		})
	},
	import(data) {
		return request('import', data)
	}
}
