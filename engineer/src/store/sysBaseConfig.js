
import configApi from '@/api/dev/configApi'
import { message } from 'ant-design-vue'

const formData = ref({
	admin_SYS_LOGO: '',
	admin_SYS_BACK_IMAGE: '',
	admin_SYS_NAME: '',
	admin_SYS_VERSION: '',
	admin_SYS_COPYRIGHT: '',
	admin_SYS_COPYRIGHT_URL: '',
	admin_SYS_DEFAULT_FILE_ENGINE: 'LOCAL',
	admin_SYS_DEFAULT_CAPTCHA_OPEN: false,
	admin_SYS_DEFAULT_PASSWORD: ''
})

const param = {
	category: 'SYS_BASE'
}

const getSysBaseConfig = () => {
	configApi.configList(param).then((data) => {
		if (data) {
			data.forEach((item) => {
				formData.value[item.configKey] = item.configValue ? '' : item.configValue
			})
		} else {
			message.warning('表单项不存在，请初始化数据库')
		}
	})
}
